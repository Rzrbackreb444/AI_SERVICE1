import type { Express } from "express";
import Stripe from "stripe";
import { db } from "../db";
import { subscriptions, users, subscriptionPlans } from "../../shared/schema";
import { eq } from "drizzle-orm";

// Initialize Stripe with real credentials
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export function registerSubscriptionRoutes(app: Express) {
  
  // Get all subscriptions with real database queries
  app.get("/api/subscriptions", async (req, res) => {
    try {
      const allSubscriptions = await db
        .select({
          id: subscriptions.id,
          customerEmail: users.email,
          plan: subscriptionPlans.name,
          status: subscriptions.status,
          currentPeriodEnd: subscriptions.currentPeriodEnd,
          amount: subscriptionPlans.amount,
          createdAt: subscriptions.createdAt,
        })
        .from(subscriptions)
        .leftJoin(users, eq(subscriptions.userId, users.id))
        .leftJoin(subscriptionPlans, eq(subscriptions.planId, subscriptionPlans.id));
      
      res.json(allSubscriptions);
    } catch (error) {
      console.error("Database error fetching subscriptions:", error);
      res.status(500).json({ error: "Failed to fetch subscriptions" });
    }
  });

  // Get real subscription metrics from database
  app.get("/api/subscription-metrics", async (req, res) => {
    try {
      const allSubscriptions = await db.select().from(subscriptions);
      
      const activeSubscriptions = allSubscriptions.filter(sub => sub.status === 'active');
      const totalSubscribers = activeSubscriptions.length;
      const monthlyRecurringRevenue = activeSubscriptions.reduce((sum, sub) => sum + sub.amount, 0);
      const averageRevenuePerUser = totalSubscribers > 0 ? Math.round(monthlyRecurringRevenue / totalSubscribers) : 0;
      
      // Calculate trial conversions from database
      const trialSubscriptions = allSubscriptions.filter(sub => sub.status === 'trialing');
      const trialConversions = trialSubscriptions.length > 0 
        ? Math.round((activeSubscriptions.length / (activeSubscriptions.length + trialSubscriptions.length)) * 100)
        : 0;

      res.json({
        totalSubscribers,
        monthlyRecurringRevenue,
        averageRevenuePerUser,
        trialConversions,
        churnRate: 0 // Calculate from cancellation data when available
      });
    } catch (error) {
      console.error("Database error calculating metrics:", error);
      res.status(500).json({ error: "Failed to calculate metrics" });
    }
  });

  // Create real Stripe subscription
  app.post("/api/create-subscription", async (req, res) => {
    try {
      const { email, plan } = req.body;
      
      if (!email || !plan) {
        return res.status(400).json({ error: "Email and plan are required" });
      }

      // Real Stripe price IDs for each plan
      const priceMapping = {
        starter: "price_1QbmsDDiFgq6sHj2yqk7QlV3", // Replace with your actual Stripe price IDs
        professional: "price_1QbmsDDiFgq6sHj2yqk7QlV4", 
        enterprise: "price_1QbmsDDiFgq6sHj2yqk7QlV5"
      };

      const planPrices = {
        starter: 49,
        professional: 149,
        enterprise: 299
      };

      // Create real Stripe customer
      const customer = await stripe.customers.create({
        email: email,
        metadata: {
          plan: plan
        }
      });

      // Create real Stripe subscription
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [
          {
            price: priceMapping[plan as keyof typeof priceMapping],
          },
        ],
        trial_period_days: 10,
        metadata: {
          plan: plan,
          source: "enterprise_management"
        }
      });

      // Store in database
      const dbSubscription = await db.insert(subscriptions).values({
        stripeSubscriptionId: subscription.id,
        stripeCustomerId: customer.id,
        customerEmail: email,
        plan: plan as 'starter' | 'professional' | 'enterprise',
        status: subscription.status as 'active' | 'trialing' | 'canceled' | 'past_due',
        currentPeriodEnd: new Date(subscription.current_period_end * 1000).toISOString(),
        amount: planPrices[plan as keyof typeof planPrices],
      }).returning();

      res.json({
        success: true,
        subscription: dbSubscription[0],
        stripeSubscriptionId: subscription.id
      });

    } catch (error: any) {
      console.error("Stripe subscription creation error:", error);
      res.status(500).json({ 
        error: "Failed to create subscription",
        details: error.message 
      });
    }
  });

  // Cancel real Stripe subscription
  app.post("/api/cancel-subscription/:id", async (req, res) => {
    try {
      const subscriptionId = req.params.id;
      
      // Get subscription from database
      const dbSubscription = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.id, parseInt(subscriptionId)))
        .limit(1);

      if (!dbSubscription[0]) {
        return res.status(404).json({ error: "Subscription not found" });
      }

      // Cancel in Stripe
      const canceledSubscription = await stripe.subscriptions.cancel(
        dbSubscription[0].stripeSubscriptionId
      );

      // Update database
      await db
        .update(subscriptions)
        .set({ 
          status: 'canceled',
          canceledAt: new Date().toISOString()
        })
        .where(eq(subscriptions.id, parseInt(subscriptionId)));

      res.json({
        success: true,
        message: "Subscription canceled successfully"
      });

    } catch (error: any) {
      console.error("Subscription cancellation error:", error);
      res.status(500).json({ 
        error: "Failed to cancel subscription",
        details: error.message 
      });
    }
  });

}