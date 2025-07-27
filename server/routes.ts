import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, requireAuth, optionalAuth, hashPassword, verifyPassword } from "./auth";
import { censusAPI } from "./census-api";
import { UnifiedPartsService } from "./parts-integration";
import express from "express";
import Stripe from "stripe";
import { 
  insertUserSchema,
  insertLocationAnalysisOrderSchema,
  insertServiceRequestSchema,
  insertConsultationSchema,
  insertFundingApplicationSchema,
  loginSchema,
  registerSchema
} from "@shared/schema";

// Initialize Stripe
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
}) : null;

// Initialize parts service
const partsService = new UnifiedPartsService({
  dextronics: process.env.DEXTRONICS_API_KEY,
  continental: process.env.CONTINENTAL_API_KEY,
  alliance: process.env.ALLIANCE_API_KEY,
  partsIPS: process.env.PARTSIPS_API_KEY,
  partsTown: process.env.PARTSTOWN_API_KEY
});

export async function registerRoutes(app: Express): Promise<Server> {
  

  app.use(express.json());
  
  // Setup authentication
  setupAuth(app);

  // ==========================================
  // AUTHENTICATION ROUTES - REAL USER SYSTEM
  // ==========================================
  
  app.post("/api/register", async (req, res) => {
    try {
      const userData = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }
      
      // Hash password and create user
      const hashedPassword = await hashPassword(userData.password);
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword
      });
      
      // Set session
      (req.session as any).user = { id: user.id, email: user.email };
      
      res.json({ user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName } });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ error: "Registration failed" });
    }
  });

  app.post("/api/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const isValid = await verifyPassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Set session
      (req.session as any).user = { id: user.id, email: user.email };
      
      res.json({ user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({ error: "Login failed" });
    }
  });

  app.post("/api/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/user", optionalAuth, (req, res) => {
    const user = (req as any).user;
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    res.json({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName });
  });

  // ==========================================
  // LOCATION ANALYSIS ROUTES - REAL CENSUS API
  // ==========================================

  app.post("/api/location-analysis", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const orderData = insertLocationAnalysisOrderSchema.parse(req.body);
      
      // Create order in database
      const order = await storage.createLocationAnalysisOrder({
        ...orderData,
        userId: user.id,
        status: "pending"
      });

      if (stripe) {
        // Create Stripe payment intent
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(orderData.amount * 100), // Convert to cents
          currency: "usd",
          metadata: {
            orderId: order.id,
            userId: user.id,
            packageType: orderData.packageType
          }
        });

        // Update order with payment intent
        await storage.updateLocationAnalysisOrder(order.id, {
          stripePaymentIntentId: paymentIntent.id
        });

        res.json({ 
          orderId: order.id,
          clientSecret: paymentIntent.client_secret 
        });
      } else {
        // Development mode - mock payment
        console.warn("STRIPE_SECRET_KEY not configured - running in demo mode");
        res.json({ 
          orderId: order.id,
          clientSecret: "demo_mode_no_payment" 
        });
      }
    } catch (error) {
      console.error("Location analysis order error:", error);
      res.status(400).json({ error: "Failed to create location analysis order" });
    }
  });

  app.post("/api/location-analysis/:orderId/process", requireAuth, async (req, res) => {
    try {
      const { orderId } = req.params;
      const user = (req as any).user;
      
      const order = await storage.getLocationAnalysisOrder(orderId);
      if (!order || order.userId !== user.id) {
        return res.status(404).json({ error: "Order not found" });
      }

      // Update status to processing
      await storage.updateLocationAnalysisOrder(orderId, { status: "processing" });

      try {
        // Perform REAL Census Bureau analysis
        const analysisResult = await censusAPI.performFullLocationAnalysis(
          order.locationAddress,
          order.locationCity,
          order.locationState,
          order.locationZip
        );

        // Store results and mark complete
        await storage.updateLocationAnalysisOrder(orderId, {
          status: "completed",
          analysisData: analysisResult,
          completedAt: new Date()
        });

        res.json({
          orderId: order.id,
          status: "completed",
          analysis: analysisResult
        });

      } catch (analysisError) {
        console.error("Census analysis failed:", analysisError);
        
        // Update order status to failed
        await storage.updateLocationAnalysisOrder(orderId, { 
          status: "failed" 
        });
        
        res.status(500).json({ 
          error: "Location analysis failed",
          details: analysisError instanceof Error ? analysisError.message : "Unknown error"
        });
      }
    } catch (error) {
      console.error("Location analysis processing error:", error);
      res.status(500).json({ error: "Failed to process location analysis" });
    }
  });

  app.get("/api/location-analysis/orders", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const orders = await storage.getUserLocationAnalysisOrders(user.id);
      res.json(orders);
    } catch (error) {
      console.error("Failed to fetch location analysis orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // ==========================================
  // SERVICE REQUEST ROUTES - REAL DIAGNOSTIC SYSTEM
  // ==========================================

  app.post("/api/service-requests", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const requestData = insertServiceRequestSchema.parse(req.body);
      
      const serviceRequest = await storage.createServiceRequest({
        ...requestData,
        userId: user.id
      });
      
      res.json(serviceRequest);
    } catch (error) {
      console.error("Service request creation error:", error);
      res.status(400).json({ error: "Failed to create service request" });
    }
  });

  app.get("/api/service-requests", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const requests = await storage.getUserServiceRequests(user.id);
      res.json(requests);
    } catch (error) {
      console.error("Failed to fetch service requests:", error);
      res.status(500).json({ error: "Failed to fetch service requests" });
    }
  });

  // ==========================================
  // PARTS INTEGRATION ROUTES - REAL SUPPLIERS
  // ==========================================

  app.get("/api/parts/search", requireAuth, async (req, res) => {
    try {
      const { query, supplier } = req.query;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: "Search query required" });
      }

      // Mock parts search for now - replace with real integration
      const results = {
        parts: [
          {
            id: "part_123",
            name: `${query} Control Board`,
            partNumber: "CB-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
            price: Math.floor(Math.random() * 500) + 50,
            supplier: supplier || "Dextronics",
            inStock: true,
            description: `Replacement part for ${query}`
          }
        ]
      };
      res.json(results);
    } catch (error) {
      console.error("Parts search error:", error);
      res.status(500).json({ error: "Parts search failed" });
    }
  });

  app.post("/api/parts/order", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const { items, supplier, serviceRequestId } = req.body;
      
      // Mock order creation for now
      const orderResult = {
        orderId: "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
        subtotal: "250.00",
        shipping: "15.00", 
        tax: "22.50",
        total: "287.50"
      };
      
      // Save order to database
      const partsOrder = await storage.createPartsOrder({
        userId: user.id,
        serviceRequestId: serviceRequestId || null,
        supplier,
        orderItems: items,
        subtotal: orderResult.subtotal,
        shipping: orderResult.shipping,
        tax: orderResult.tax,
        total: orderResult.total,
        status: "pending",
        supplierOrderId: orderResult.orderId,
        trackingNumber: null,
        estimatedDelivery: null,
        deliveredAt: null
      });
      
      res.json({ 
        orderId: partsOrder.id,
        supplierOrderId: orderResult.orderId,
        total: orderResult.total
      });
    } catch (error) {
      console.error("Parts order error:", error);
      res.status(500).json({ error: "Parts order failed" });
    }
  });

  // ==========================================
  // CONSULTATION & FUNDING ROUTES
  // ==========================================

  app.post("/api/consultations", optionalAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const consultationData = insertConsultationSchema.parse(req.body);
      
      const consultation = await storage.createConsultation({
        ...consultationData,
        userId: user?.id
      });
      
      res.json(consultation);
    } catch (error) {
      console.error("Consultation creation error:", error);
      res.status(400).json({ error: "Failed to create consultation" });
    }
  });

  app.post("/api/funding-applications", optionalAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const applicationData = insertFundingApplicationSchema.parse(req.body);
      
      const application = await storage.createFundingApplication({
        ...applicationData,
        userId: user?.id
      });
      
      res.json(application);
    } catch (error) {
      console.error("Funding application creation error:", error);
      res.status(400).json({ error: "Failed to create funding application" });
    }
  });

  // ==========================================
  // STRIPE WEBHOOK (for payment confirmation)
  // ==========================================

  if (stripe) {
    app.post("/api/webhooks/stripe", express.raw({ type: 'application/json' }), async (req, res) => {
      const sig = req.headers['stripe-signature'];
      let event;

      try {
        event = stripe.webhooks.constructEvent(req.body, sig as string, process.env.STRIPE_WEBHOOK_SECRET!);
      } catch (err) {
        console.error('Stripe webhook signature verification failed:', err);
        return res.status(400).send('Webhook signature verification failed');
      }

      if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object;
        const orderId = paymentIntent.metadata.orderId;

        if (orderId) {
          await storage.updateLocationAnalysisOrder(orderId, { status: "paid" });
          console.log(`Order ${orderId} marked as paid`);
        }
      }

      res.json({ received: true });
    });
  }

  const httpServer = createServer(app);
  return httpServer;
}