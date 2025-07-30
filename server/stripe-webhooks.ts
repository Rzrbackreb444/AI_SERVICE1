import type { Request, Response } from "express";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    return res.status(400).send('Missing signature or webhook secret');
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err: any) {
    console.log('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  console.log('Stripe webhook received:', event.type);

  switch (event.type) {
    case 'customer.subscription.created':
      await handleSubscriptionCreated(event.data.object as Stripe.Subscription);
      break;
    
    case 'customer.subscription.updated':
      await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
      break;
    
    case 'customer.subscription.deleted':
      await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
      break;
    
    case 'invoice.upcoming':
      await handleUpcomingInvoice(event.data.object as Stripe.Invoice);
      break;
    
    case 'invoice.payment_failed':
      await handlePaymentFailed(event.data.object as Stripe.Invoice);
      break;
    
    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
}

async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  console.log('New subscription created:', subscription.id);
  
  // Get customer details
  const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
  
  // Send welcome email with cancellation instructions
  await sendWelcomeEmail({
    email: customer.email!,
    name: customer.name || 'Valued Customer',
    subscriptionId: subscription.id,
    trialEnd: subscription.trial_end ? new Date(subscription.trial_end * 1000) : null,
    tier: getPlanNameFromPriceId(subscription.items.data[0].price.id),
  });
  
  // Schedule trial reminder emails if in trial
  if (subscription.status === 'trialing' && subscription.trial_end) {
    await scheduleTrialReminders(subscription);
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  console.log('Subscription updated:', subscription.id);
  
  // Handle trial ending
  if (subscription.status === 'active' && subscription.current_period_start) {
    const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
    await sendTrialEndedEmail({
      email: customer.email!,
      name: customer.name || 'Valued Customer',
      subscriptionId: subscription.id,
    });
  }
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log('Subscription canceled:', subscription.id);
  
  const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
  
  // Send cancellation confirmation with re-activation offer
  await sendCancellationEmail({
    email: customer.email!,
    name: customer.name || 'Valued Customer',
    subscriptionId: subscription.id,
    accessEnd: subscription.current_period_end ? new Date(subscription.current_period_end * 1000) : new Date(),
  });
}

async function handleUpcomingInvoice(invoice: Stripe.Invoice) {
  // Send trial ending reminder
  if (invoice.subscription) {
    const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);
    const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
    
    if (subscription.status === 'trialing') {
      await sendTrialEndingEmail({
        email: customer.email!,
        name: customer.name || 'Valued Customer',
        subscriptionId: subscription.id,
        trialEnd: subscription.trial_end ? new Date(subscription.trial_end * 1000) : new Date(),
        amount: invoice.amount_due / 100,
      });
    }
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  console.log('Payment failed for invoice:', invoice.id);
  
  if (invoice.subscription) {
    const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);
    const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
    
    await sendPaymentFailedEmail({
      email: customer.email!,
      name: customer.name || 'Valued Customer',
      subscriptionId: subscription.id,
      amount: invoice.amount_due / 100,
    });
  }
}

async function scheduleTrialReminders(subscription: Stripe.Subscription) {
  if (!subscription.trial_end) return;
  
  const trialEnd = new Date(subscription.trial_end * 1000);
  const now = new Date();
  
  // Calculate reminder dates
  const threeDaysBefore = new Date(trialEnd.getTime() - 3 * 24 * 60 * 60 * 1000);
  const oneDayBefore = new Date(trialEnd.getTime() - 1 * 24 * 60 * 60 * 1000);
  
  // In production, you'd use a job queue like Bull or schedule these with cron
  console.log('Trial reminders scheduled for:', {
    threeDaysBefore: threeDaysBefore.toISOString(),
    oneDayBefore: oneDayBefore.toISOString(),
    trialEnd: trialEnd.toISOString(),
  });
}

function getPlanNameFromPriceId(priceId: string): string {
  // Map your actual Stripe price IDs to plan names
  const priceMap: Record<string, string> = {
    'price_starter': 'Starter',
    'price_professional': 'Professional', 
    'price_enterprise': 'Enterprise',
  };
  
  return priceMap[priceId] || 'Unknown Plan';
}

// Email sending functions (implement with your preferred email service)
async function sendWelcomeEmail(data: {
  email: string;
  name: string;
  subscriptionId: string;
  trialEnd: Date | null;
  tier: string;
}) {
  console.log('Sending welcome email to:', data.email);
  
  // TODO: Implement with SendGrid, Mailgun, or your preferred email service
  const emailContent = `
    Welcome to LaundryIQ ${data.tier}!
    
    Your 10-day free trial is now active${data.trialEnd ? ` until ${data.trialEnd.toLocaleDateString()}` : ''}.
    
    🔒 Easy Cancellation: Visit laundryiq.solutions/subscription anytime to cancel with one click.
    📧 Trial Reminders: We'll email you before your trial ends.
    🤝 No Surprises: Your card will only be charged after your trial ends.
    
    Need help? Reply to this email or call (479) 883-4314.
    
    Start using LaundryIQ: https://laundryiq.solutions/dashboard
  `;
  
  // In production, send actual email here
  console.log('Welcome email content:', emailContent);
}

async function sendTrialEndingEmail(data: {
  email: string;
  name: string;
  subscriptionId: string;
  trialEnd: Date;
  amount: number;
}) {
  console.log('Sending trial ending email to:', data.email);
  
  const emailContent = `
    Hi ${data.name},
    
    Your LaundryIQ free trial ends ${data.trialEnd.toLocaleDateString()}.
    
    Your card will be charged $${data.amount} tomorrow unless you cancel.
    
    ✅ Keep LaundryIQ: Do nothing - you're all set!
    ❌ Cancel: Visit laundryiq.solutions/subscription (takes 30 seconds)
    
    Questions? Reply to this email or call (479) 883-4314.
  `;
  
  console.log('Trial ending email content:', emailContent);
}

async function sendTrialEndedEmail(data: {
  email: string;
  name: string;
  subscriptionId: string;
}) {
  console.log('Sending trial ended email to:', data.email);
  
  const emailContent = `
    Welcome to paid LaundryIQ, ${data.name}!
    
    Your trial has ended and your subscription is now active.
    
    🎯 Your Next Steps:
    1. Complete your business setup
    2. Connect your equipment
    3. Start saving money with AI diagnostics
    
    Remember: Cancel anytime at laundryiq.solutions/subscription
    
    Let's make your laundromat more profitable!
  `;
  
  console.log('Trial ended email content:', emailContent);
}

async function sendCancellationEmail(data: {
  email: string;
  name: string;
  subscriptionId: string;
  accessEnd: Date;
}) {
  console.log('Sending cancellation email to:', data.email);
  
  const emailContent = `
    Hi ${data.name},
    
    Your LaundryIQ subscription has been canceled.
    
    📅 Access Until: ${data.accessEnd.toLocaleDateString()}
    🔄 Reactivate Anytime: Visit laundryiq.solutions/subscription
    
    We'd love to win you back with a 50% discount - reply "COMEBACK" to this email.
    
    Thank you for trying LaundryIQ!
  `;
  
  console.log('Cancellation email content:', emailContent);
}

async function sendPaymentFailedEmail(data: {
  email: string;
  name: string;
  subscriptionId: string;
  amount: number;
}) {
  console.log('Sending payment failed email to:', data.email);
  
  const emailContent = `
    Hi ${data.name},
    
    We couldn't process your $${data.amount} payment for LaundryIQ.
    
    🔧 Fix Payment: Update your card at laundryiq.solutions/subscription
    ⏰ Account Access: You have 3 days before service is suspended
    
    Questions? Reply to this email or call (479) 883-4314.
  `;
  
  console.log('Payment failed email content:', emailContent);
}