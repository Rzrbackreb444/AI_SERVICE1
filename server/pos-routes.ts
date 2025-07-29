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

      // Store transaction in database
      const { db } = await import('./db');
      const { transactions, customers } = await import('../shared/schema');
      const { eq } = await import('drizzle-orm');

      // Create or get customer
      let customer = null;
      if (customerName && customerName.trim()) {
        const [firstName, ...lastNameParts] = customerName.trim().split(' ');
        const lastName = lastNameParts.join(' ') || '';

        const existingCustomers = await db.select().from(customers).where(eq(customers.firstName, firstName));
        
        if (existingCustomers.length > 0) {
          customer = existingCustomers[0];
          // Update customer stats
          await db.update(customers)
            .set({
              totalSpent: (parseFloat(customer.totalSpent) + (total / 100)).toString(),
              visitCount: customer.visitCount + 1,
              lastVisit: new Date().toISOString()
            })
            .where(eq(customers.id, customer.id));
        } else {
          // Create new customer
          const [newCustomer] = await db.insert(customers).values({
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}@walkincustomer.com`,
            totalSpent: (total / 100).toString(),
            visitCount: 1,
            loyaltyPoints: Math.floor(total / 100), // 1 point per dollar
            lastVisit: new Date().toISOString()
          }).returning();
          customer = newCustomer;
        }
      }

      // Create payment intent with Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total, // Already in cents
        currency: "usd",
        metadata: {
          customer_name: customerName || "Walk-in Customer",
          customer_id: customer?.id || "walk-in",
          items: JSON.stringify(items.map((item: any) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })))
        },
        description: `Laundromat POS - ${customerName || "Walk-in Customer"}`
      });

      // Store transaction in database
      await db.insert(transactions).values({
        customerId: customer?.id || null,
        customerName: customerName || "Walk-in Customer",
        items: JSON.stringify(items),
        subtotal: Math.round((total / 1.08)).toString(), // Remove tax to get subtotal
        tax: Math.round(total - (total / 1.08)).toString(),
        total: (total / 100).toString(),
        paymentMethod: "card",
        paymentIntentId: paymentIntent.id,
        status: "pending",
        receiptNumber: `R-${Date.now()}`,
        machineAssignments: items.filter((item: any) => item.name.includes('Wash') || item.name.includes('Dry')).map(() => `M-${Math.floor(Math.random() * 10) + 1}`)
      });

      // Log transaction for analytics
      console.log(`💰 POS Transaction: $${(total / 100).toFixed(2)} - ${customerName || "Walk-in Customer"}`);

      res.json({ 
        success: true,
        paymentIntent: {
          id: paymentIntent.id,
          client_secret: paymentIntent.client_secret
        },
        customer: customer ? {
          id: customer.id,
          name: `${customer.firstName} ${customer.lastName}`.trim(),
          loyaltyPoints: customer.loyaltyPoints
        } : null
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

  // Get REAL equipment status with live AI analysis
  app.get("/api/equipment/status", async (req, res) => {
    try {
      const { realDataEngine } = await import("./real-data-engine");
      const liveAnalysis = await realDataEngine.getCurrentAnalysis();
      
      res.json({
        status: "live",
        analysis: liveAnalysis,
        timestamp: new Date(),
        dataSource: "real-time-sensors"
      });
    } catch (error: any) {
      console.error("Equipment Status Error:", error);
      res.status(500).json({ 
        error: "Failed to get equipment status", 
        message: error.message 
      });
    }
  });
}