import Stripe from "stripe";
import type { Express } from "express";
import { TLFG_PRICING, WHITE_LABEL_PRICING } from "@shared/white-label-config";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

// Product and Price IDs (create these in Stripe Dashboard)
const STRIPE_PRODUCTS = {
  locationAnalysis: {
    single: process.env.STRIPE_PRICE_LOCATION_SINGLE || "price_location_single",
    multi: process.env.STRIPE_PRICE_LOCATION_MULTI || "price_location_multi", 
    enterprise: process.env.STRIPE_PRICE_LOCATION_ENTERPRISE || "price_location_enterprise"
  },
  serviceGuyAI: {
    basic: process.env.STRIPE_PRICE_SERVICE_BASIC || "price_service_basic",
    professional: process.env.STRIPE_PRICE_SERVICE_PROFESSIONAL || "price_service_professional",
    enterprise: process.env.STRIPE_PRICE_SERVICE_ENTERPRISE || "price_service_enterprise"
  },
  whiteLabelSetup: {
    aiServiceTech: process.env.STRIPE_PRICE_WL_AI_SETUP || "price_wl_ai_setup",
    locationAnalysis: process.env.STRIPE_PRICE_WL_LOCATION_SETUP || "price_wl_location_setup", 
    fullPlatform: process.env.STRIPE_PRICE_WL_PLATFORM_SETUP || "price_wl_platform_setup"
  },
  whiteLabelMonthly: {
    aiServiceTech: process.env.STRIPE_PRICE_WL_AI_MONTHLY || "price_wl_ai_monthly",
    locationAnalysis: process.env.STRIPE_PRICE_WL_LOCATION_MONTHLY || "price_wl_location_monthly",
    fullPlatform: process.env.STRIPE_PRICE_WL_PLATFORM_MONTHLY || "price_wl_platform_monthly"
  }
};

export function setupStripeRoutes(app: Express) {
  // TLFG Location Analysis Payment Intent
  app.post("/api/stripe/location-analysis", async (req, res) => {
    try {
      const { tier, customerInfo } = req.body;
      const pricing = TLFG_PRICING.locationAnalysis[tier as keyof typeof TLFG_PRICING.locationAnalysis];
      
      if (!pricing) {
        return res.status(400).json({ error: "Invalid pricing tier" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: pricing.price * 100, // Convert to cents
        currency: "usd",
        metadata: {
          type: "location_analysis",
          tier,
          customer_email: customerInfo?.email || "",
          customer_name: customerInfo?.name || ""
        },
        description: `TLFG Location Analysis - ${tier.charAt(0).toUpperCase() + tier.slice(1)} Tier`
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        amount: pricing.price,
        tier
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // TLFG Service Guy AI Subscription
  app.post("/api/stripe/service-guy-subscription", async (req, res) => {
    try {
      const { tier, customerInfo } = req.body;
      const pricing = TLFG_PRICING.serviceGuyAI[tier as keyof typeof TLFG_PRICING.serviceGuyAI];
      
      if (!pricing) {
        return res.status(400).json({ error: "Invalid pricing tier" });
      }

      // Create customer first
      const customer = await stripe.customers.create({
        email: customerInfo.email,
        name: customerInfo.name,
        metadata: {
          type: "service_guy_ai",
          tier
        }
      });

      // Create subscription
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{
          price_data: {
            currency: "usd",
            product: {
              name: `TLFG Service Guy AI - ${tier.charAt(0).toUpperCase() + tier.slice(1)}`
            },
            unit_amount: pricing.monthly * 100,
            recurring: {
              interval: "month"
            }
          }
        }],
        payment_behavior: 'default_incomplete',
        payment_settings: {
          save_default_payment_method: 'on_subscription'
        },
        expand: ['latest_invoice.payment_intent'],
      });

      const latestInvoice = subscription.latest_invoice as Stripe.Invoice;
      const paymentIntent = latestInvoice?.payment_intent as Stripe.PaymentIntent;
      
      res.json({
        subscriptionId: subscription.id,
        clientSecret: paymentIntent?.client_secret,
        customerId: customer.id
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // White-Label Setup Payment
  app.post("/api/stripe/white-label-setup", async (req, res) => {
    try {
      const { product, partnerInfo } = req.body; // aiServiceTech, locationAnalysis, fullPlatform
      const pricing = WHITE_LABEL_PRICING[product as keyof typeof WHITE_LABEL_PRICING];
      
      if (!pricing) {
        return res.status(400).json({ error: "Invalid white-label product" });
      }

      const setupFee = (pricing as any).unlimited?.setupFee || (pricing as any).enterprise?.setupFee;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: setupFee * 100,
        currency: "usd",
        metadata: {
          type: "white_label_setup",
          product,
          partner_email: partnerInfo?.email || "",
          partner_company: partnerInfo?.company || ""
        },
        description: `White-Label Setup Fee - ${product}`
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        amount: setupFee,
        product
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // White-Label Monthly Subscription
  app.post("/api/stripe/white-label-subscription", async (req, res) => {
    try {
      const { product, partnerInfo } = req.body;
      const pricing = WHITE_LABEL_PRICING[product as keyof typeof WHITE_LABEL_PRICING];
      
      if (!pricing) {
        return res.status(400).json({ error: "Invalid white-label product" });
      }

      const monthlyFee = (pricing as any).unlimited?.monthlyLicense || (pricing as any).enterprise?.monthlyLicense;

      const customer = await stripe.customers.create({
        email: partnerInfo.email,
        name: partnerInfo.company,
        metadata: {
          type: "white_label_partner",
          product,
          setup_completed: "true"
        }
      });

      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{
          price_data: {
            currency: "usd",
            product: {
              name: `White-Label License - ${product}`
            },
            unit_amount: monthlyFee * 100,
            recurring: {
              interval: "month"
            }
          }
        }],
        payment_behavior: 'default_incomplete',
        payment_settings: {
          save_default_payment_method: 'on_subscription'
        },
        expand: ['latest_invoice.payment_intent'],
      });

      const latestInvoice2 = subscription.latest_invoice as Stripe.Invoice;
      const paymentIntent2 = latestInvoice2?.payment_intent as Stripe.PaymentIntent;

      res.json({
        subscriptionId: subscription.id,
        clientSecret: paymentIntent2?.client_secret,
        customerId: customer.id
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Webhook to handle successful payments
  app.post("/api/stripe/webhook", async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!endpointSecret) {
      return res.status(400).send('Webhook secret not configured');
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err: any) {
      console.log(`Webhook signature verification failed.`, err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Payment succeeded:', paymentIntent.metadata);
        // TODO: Update database with successful payment
        break;
      
      case 'invoice.payment_succeeded':
        const invoice = event.data.object as Stripe.Invoice;
        console.log('Subscription payment succeeded:', invoice.id);
        // TODO: Update subscription status in database
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  });
}

export { stripe };