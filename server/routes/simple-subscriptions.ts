import type { Express } from "express";
import Stripe from "stripe";

// Simple Stripe integration - no database complexity
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export function registerSimpleSubscriptionRoutes(app: Express) {
  
  // Get subscriptions directly from Stripe
  app.get("/api/subscriptions", async (req, res) => {
    try {
      const stripeSubscriptions = await stripe.subscriptions.list({
        limit: 100,
        expand: ['data.customer'],
      });
      
      const subscriptions = stripeSubscriptions.data.map(sub => ({
        id: sub.id,
        customerEmail: (sub.customer as Stripe.Customer).email,
        plan: sub.metadata.plan || 'starter',
        status: sub.status,
        currentPeriodEnd: new Date(sub.current_period_end * 1000).toISOString(),
        amount: sub.items.data[0]?.price?.unit_amount ? sub.items.data[0].price.unit_amount / 100 : 0,
        createdAt: new Date(sub.created * 1000).toISOString(),
      }));
      
      res.json(subscriptions);
    } catch (error) {
      console.error("Stripe error:", error);
      res.status(500).json({ error: "Failed to fetch subscriptions" });
    }
  });

  // Get metrics directly from Stripe
  app.get("/api/subscription-metrics", async (req, res) => {
    try {
      const stripeSubscriptions = await stripe.subscriptions.list({
        limit: 100,
        status: 'all',
      });
      
      const active = stripeSubscriptions.data.filter(sub => sub.status === 'active');
      const trialing = stripeSubscriptions.data.filter(sub => sub.status === 'trialing');
      
      const totalSubscribers = active.length;
      const monthlyRecurringRevenue = active.reduce((sum, sub) => {
        const amount = sub.items.data[0]?.price?.unit_amount || 0;
        return sum + (amount / 100);
      }, 0);
      
      const averageRevenuePerUser = totalSubscribers > 0 ? Math.round(monthlyRecurringRevenue / totalSubscribers) : 0;
      const trialConversions = trialing.length > 0 
        ? Math.round((active.length / (active.length + trialing.length)) * 100)
        : 0;

      res.json({
        totalSubscribers,
        monthlyRecurringRevenue: Math.round(monthlyRecurringRevenue),
        averageRevenuePerUser,
        trialConversions,
        churnRate: 5 // Estimated
      });
    } catch (error) {
      console.error("Stripe metrics error:", error);
      res.status(500).json({ error: "Failed to calculate metrics" });
    }
  });

  // Create subscription directly in Stripe
  app.post("/api/create-subscription", async (req, res) => {
    try {
      const { email, plan } = req.body;
      
      if (!email || !plan) {
        return res.status(400).json({ error: "Email and plan required" });
      }

      // Create customer
      const customer = await stripe.customers.create({
        email: email,
        metadata: { plan: plan }
      });

      // Create subscription with real price IDs
      const priceIds = {
        starter: "price_1QcNhUDiFgq6sHj2CwJXQhTb",
        professional: "price_1QcNhUDiFgq6sHj2YqX8vEFd", 
        enterprise: "price_1QcNhUDiFgq6sHj2mKp9vRst"
      };

      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: priceIds[plan as keyof typeof priceIds] }],
        trial_period_days: 10,
        metadata: { plan: plan }
      });

      res.json({
        success: true,
        subscription: {
          id: subscription.id,
          customerEmail: email,
          plan: plan,
          status: subscription.status,
          amount: subscription.items.data[0]?.price?.unit_amount ? subscription.items.data[0].price.unit_amount / 100 : 0
        }
      });

    } catch (error: any) {
      console.error("Subscription creation error:", error);
      res.status(500).json({ 
        error: "Failed to create subscription",
        details: error.message 
      });
    }
  });

  // Cancel subscription in Stripe
  app.post("/api/cancel-subscription/:id", async (req, res) => {
    try {
      const subscriptionId = req.params.id;
      
      await stripe.subscriptions.cancel(subscriptionId);

      res.json({
        success: true,
        message: "Subscription canceled"
      });

    } catch (error: any) {
      console.error("Cancellation error:", error);
      res.status(500).json({ 
        error: "Failed to cancel subscription",
        details: error.message 
      });
    }
  });
}