import type { Express } from "express";
import { storage } from "../storage";
import { z } from "zod";

// POS Transaction Schema
const transactionSchema = z.object({
  customerId: z.string().optional(),
  customerName: z.string(),
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    quantity: z.number()
  })),
  subtotal: z.number(),
  tax: z.number(),
  total: z.number(),
  paymentMethod: z.enum(['cash', 'card', 'loyalty']),
  notes: z.string().optional()
});

const customerSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phone: z.string().optional()
});

export function registerPOSRoutes(app: Express) {
  
  // Get all customers
  app.get("/api/pos/customers", async (req, res) => {
    try {
      // For demo, return sample customers. Replace with real DB query
      const customers = [
        {
          id: "cust-001",
          firstName: "Maria",
          lastName: "Rodriguez",
          email: "maria@email.com",
          phone: "(555) 123-4567",
          loyaltyPoints: 145,
          totalSpent: 287.50,
          visitCount: 12,
          lastVisit: "2025-01-29"
        },
        {
          id: "cust-002", 
          firstName: "James",
          lastName: "Wilson",
          email: "james@email.com",
          phone: "(555) 987-6543",
          loyaltyPoints: 89,
          totalSpent: 156.25,
          visitCount: 8,
          lastVisit: "2025-01-28"
        }
      ];
      
      res.json(customers);
    } catch (error) {
      console.error("Error fetching customers:", error);
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  // Create new customer
  app.post("/api/pos/customers", async (req, res) => {
    try {
      const customerData = customerSchema.parse(req.body);
      
      const customer = await storage.createCustomer({
        ...customerData,
        id: `cust-${Date.now()}`,
        loyaltyPoints: 0,
        totalSpent: 0,
        visitCount: 0,
        lastVisit: new Date().toISOString()
      });
      
      res.json(customer);
    } catch (error) {
      console.error("Error creating customer:", error);
      res.status(400).json({ error: "Failed to create customer" });
    }
  });

  // Process transaction
  app.post("/api/pos/transactions", async (req, res) => {
    try {
      const transactionData = transactionSchema.parse(req.body);
      
      const transaction = await storage.createTransaction({
        ...transactionData,
        id: `txn-${Date.now()}`,
        timestamp: new Date().toISOString(),
        receiptNumber: `REC-${Date.now()}`,
        status: 'completed'
      });
      
      // Update customer loyalty points if customer provided
      if (transactionData.customerId) {
        const loyaltyPoints = Math.floor(transactionData.total * 10); // 10 points per dollar
        await storage.updateCustomerLoyalty(transactionData.customerId, loyaltyPoints);
      }
      
      res.json(transaction);
    } catch (error) {
      console.error("Error processing transaction:", error);
      res.status(400).json({ error: "Failed to process transaction" });
    }
  });

  // Get daily sales summary
  app.get("/api/pos/daily-summary", async (req, res) => {
    try {
      // For demo, return calculated summary. Replace with real DB aggregation
      const summary = {
        totalRevenue: 1247.50,
        transactionCount: 42,
        averageTransaction: 29.70,
        topServices: [
          { name: "Wash & Fold", revenue: 567.25, count: 18 },
          { name: "Dry Cleaning", revenue: 389.75, count: 12 },
          { name: "Wash Only", revenue: 290.50, count: 12 }
        ],
        hourlyBreakdown: [
          { hour: "8 AM", revenue: 45.50, transactions: 2 },
          { hour: "10 AM", revenue: 156.75, transactions: 6 },
          { hour: "12 PM", revenue: 289.25, transactions: 9 },
          { hour: "2 PM", revenue: 367.50, transactions: 11 },
          { hour: "4 PM", revenue: 298.75, transactions: 8 },
          { hour: "6 PM", revenue: 89.75, transactions: 6 }
        ]
      };
      
      res.json(summary);
    } catch (error) {
      console.error("Error fetching daily summary:", error);
      res.status(500).json({ error: "Failed to fetch daily summary" });
    }
  });

  // Get machines status
  app.get("/api/pos/machines", async (req, res) => {
    try {
      const machines = await storage.getAllMachines();
      res.json(machines);
    } catch (error) {
      console.error("Error fetching machines:", error);
      res.status(500).json({ error: "Failed to fetch machines" });
    }
  });

  // Update machine status
  app.put("/api/pos/machines/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const statusData = req.body;
      
      await storage.updateMachineStatus(id, statusData);
      const machine = await storage.getMachine(id);
      
      res.json(machine);
    } catch (error) {
      console.error("Error updating machine:", error);
      res.status(500).json({ error: "Failed to update machine" });
    }
  });
}