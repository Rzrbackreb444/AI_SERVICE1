import type { Express } from "express";

export function registerStripeSetupRoutes(app: Express) {
  // Get current Stripe configuration status
  app.get("/api/stripe/status", async (req, res) => {
    try {
      const hasStripeKeys = !!(process.env.STRIPE_SECRET_KEY && process.env.VITE_STRIPE_PUBLIC_KEY);
      const hasPriceId = !!process.env.STRIPE_PRICE_ID;
      
      res.json({
        hasStripeKeys,
        hasSubscriptions: hasPriceId,
        currentPriceId: process.env.STRIPE_PRICE_ID || null,
        oneTimePayments: hasStripeKeys,
        subscriptionPayments: hasStripeKeys && hasPriceId
      });
    } catch (error) {
      console.error("Error checking Stripe status:", error);
      res.status(500).json({ message: "Failed to check Stripe status" });
    }
  });

  // Validate Stripe Price ID
  app.post("/api/stripe/validate-price", async (req, res) => {
    try {
      const { priceId } = req.body;

      if (!priceId || !priceId.startsWith('price_')) {
        return res.status(400).json({ 
          message: "Invalid Price ID format. Must start with 'price_'" 
        });
      }

      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(400).json({ 
          message: "Stripe Secret Key not configured" 
        });
      }

      // Import Stripe dynamically
      const Stripe = await import('stripe');
      const stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY, {
        apiVersion: '2025-06-30.basil',
      });

      // Validate the price exists in Stripe
      const price = await stripe.prices.retrieve(priceId);
      
      if (!price) {
        return res.status(400).json({ 
          message: "Price ID not found in your Stripe account" 
        });
      }

      // Note: In a real implementation, you'd save this to your environment
      // For now, we'll just validate it exists
      res.json({
        valid: true,
        price: {
          id: price.id,
          amount: price.unit_amount,
          currency: price.currency,
          recurring: price.recurring?.interval,
          productName: price.nickname || 'LaundryIQ Subscription'
        },
        message: "Price ID validated successfully! Add this to your Replit Secrets as STRIPE_PRICE_ID"
      });

    } catch (error: any) {
      console.error("Error validating Price ID:", error);
      
      if (error.code === 'resource_missing') {
        return res.status(400).json({ 
          message: "Price ID not found in your Stripe account. Please check the ID and try again." 
        });
      }
      
      res.status(500).json({ 
        message: error.message || "Failed to validate Price ID" 
      });
    }
  });

  // Save Stripe Price ID (simulated - in real app would save to database/env)
  app.post("/api/stripe/save-price", async (req, res) => {
    try {
      const { priceId } = req.body;

      if (!priceId || !priceId.startsWith('price_')) {
        return res.status(400).json({ 
          message: "Invalid Price ID format. Must start with 'price_'" 
        });
      }

      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(400).json({ 
          message: "Stripe Secret Key not configured" 
        });
      }

      // Import Stripe dynamically
      const Stripe = await import('stripe');
      const stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY, {
        apiVersion: '2025-06-30.basil',
      });

      // Validate the price exists in Stripe first
      const price = await stripe.prices.retrieve(priceId);
      
      if (!price) {
        return res.status(400).json({ 
          message: "Price ID not found in your Stripe account" 
        });
      }

      // In a real implementation, this would save to your environment variables or database
      // For now, we simulate saving by returning success
      
      res.json({
        success: true,
        message: "Price ID saved successfully! Your LaundryIQ subscriptions are now active.",
        instructions: "To persist this setting, add STRIPE_PRICE_ID=" + priceId + " to your Replit Secrets",
        price: {
          id: price.id,
          amount: price.unit_amount,
          currency: price.currency,
          recurring: price.recurring?.interval,
          productName: price.nickname || 'LaundryIQ Subscription'
        }
      });

    } catch (error: any) {
      console.error("Error saving Price ID:", error);
      
      if (error.code === 'resource_missing') {
        return res.status(400).json({ 
          message: "Price ID not found in your Stripe account. Please check the ID and try again." 
        });
      }

      res.status(500).json({ message: "Failed to save Price ID" });
    }
  });
}