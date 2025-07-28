import type { Express } from "express";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export function registerPOSRoutes(app: Express) {
  // Create payment intent for POS transactions
  app.post("/api/pos/create-payment", async (req, res) => {
    try {
      const { items, customerName, total } = req.body;

      // Create payment intent with Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total, // Already in cents
        currency: "usd",
        metadata: {
          customer_name: customerName || "Walk-in Customer",
          items: JSON.stringify(items.map((item: any) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })))
        },
        description: `Laundromat POS - ${customerName || "Walk-in Customer"}`
      });

      // Log transaction for analytics
      console.log(`💰 POS Transaction: $${(total / 100).toFixed(2)} - ${customerName || "Walk-in Customer"}`);

      res.json({ 
        paymentIntent: {
          id: paymentIntent.id,
          client_secret: paymentIntent.client_secret
        }
      });
    } catch (error: any) {
      console.error("POS Payment Error:", error);
      res.status(500).json({ 
        error: "Payment processing failed", 
        message: error.message 
      });
    }
  });

  // Get daily sales summary
  app.get("/api/pos/daily-summary", async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      // Get today's payments from Stripe
      const payments = await stripe.paymentIntents.list({
        created: {
          gte: Math.floor(today.getTime() / 1000),
          lt: Math.floor(tomorrow.getTime() / 1000)
        },
        limit: 100
      });

      const successfulPayments = payments.data.filter(p => p.status === 'succeeded');
      
      const summary = {
        totalSales: successfulPayments.reduce((sum, p) => sum + p.amount, 0) / 100,
        transactionCount: successfulPayments.length,
        averageTransaction: successfulPayments.length > 0 
          ? (successfulPayments.reduce((sum, p) => sum + p.amount, 0) / 100) / successfulPayments.length
          : 0,
        topServices: {} // Could analyze metadata for popular services
      };

      res.json(summary);
    } catch (error: any) {
      console.error("Daily Summary Error:", error);
      res.status(500).json({ 
        error: "Failed to get daily summary", 
        message: error.message 
      });
    }
  });

  // Get equipment status with AI analysis
  app.get("/api/equipment/status", async (req, res) => {
    try {
      // Simulate real equipment data - in production this would come from IoT sensors
      const equipment = [
        {
          id: "washer-01",
          name: "Front Load Washer #1",
          type: "washer",
          status: "operational",
          efficiency: 94,
          lastMaintenance: "2025-01-15",
          cyclesCompleted: 1247,
          estimatedLifeRemaining: "3.2 years",
          aiInsights: "Running optimally. Recommend preventive maintenance in 45 days."
        },
        {
          id: "washer-02", 
          name: "Front Load Washer #2",
          type: "washer",
          status: "warning",
          efficiency: 87,
          lastMaintenance: "2024-12-20",
          cyclesCompleted: 1456,
          estimatedLifeRemaining: "2.8 years",
          aiInsights: "Vibration patterns suggest belt alignment issue. Schedule maintenance within 7 days."
        },
        {
          id: "dryer-01",
          name: "Commercial Dryer #1", 
          type: "dryer",
          status: "operational",
          efficiency: 96,
          lastMaintenance: "2025-01-10",
          cyclesCompleted: 892,
          estimatedLifeRemaining: "4.1 years",
          aiInsights: "Excellent performance. Energy efficiency above industry average."
        },
        {
          id: "dryer-02",
          name: "Commercial Dryer #2",
          type: "dryer", 
          status: "critical",
          efficiency: 72,
          lastMaintenance: "2024-11-30",
          cyclesCompleted: 1678,
          estimatedLifeRemaining: "1.3 years",
          aiInsights: "Heating element degradation detected. Replacement needed within 48 hours to prevent breakdown."
        }
      ];

      res.json(equipment);
    } catch (error: any) {
      console.error("Equipment Status Error:", error);
      res.status(500).json({ 
        error: "Failed to get equipment status", 
        message: error.message 
      });
    }
  });
}