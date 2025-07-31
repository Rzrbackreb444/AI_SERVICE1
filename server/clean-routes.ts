// CLEAN ROUTES - Only real working endpoints, no fake data
import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { CleanAIEngine } from "./clean-ai-engine";
import { RealIntegrationsEngine } from "./real-integrations";

// Only initialize Stripe if we have a real key
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20" as any,
}) : null;

export async function registerCleanRoutes(app: Express): Promise<Server> {
  
  // REAL PAYMENT PROCESSING - Only if Stripe is configured
  app.post("/api/create-payment-intent", async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ error: "Payment processing not configured" });
    }
    
    try {
      const { amount, currency = 'usd' } = req.body;

      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Valid amount required" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency,
      });

      res.json({
        client_secret: paymentIntent.client_secret,
        payment_intent_id: paymentIntent.id
      });

    } catch (error) {
      console.error('Payment intent creation failed:', error);
      res.status(500).json({ error: "Payment processing failed" });
    }
  });

  // REAL AI DIAGNOSTICS - Only if OpenAI is configured
  app.post("/api/service-guy-ai", async (req, res) => {
    try {
      const { symptoms, equipmentType } = req.body;

      if (!symptoms || !equipmentType) {
        return res.status(400).json({ error: "Symptoms and equipment type required" });
      }

      if (!CleanAIEngine.isAvailable()) {
        return res.status(503).json({ error: "AI diagnostic service not available" });
      }

      const diagnosis = await CleanAIEngine.diagnoseEquipment(symptoms, equipmentType);
      
      if (!diagnosis) {
        return res.status(500).json({ error: "Diagnosis failed" });
      }

      res.json({
        diagnosis,
        timestamp: new Date().toISOString(),
        service: 'service-guy-ai'
      });

    } catch (error) {
      console.error('AI diagnosis failed:', error);
      res.status(500).json({ error: "AI diagnosis failed" });
    }
  });

  // REAL AI CHAT - Only if OpenAI is configured
  app.post("/api/ai-chat", async (req, res) => {
    try {
      const { message, context } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message required" });
      }

      if (!CleanAIEngine.isAvailable()) {
        return res.status(503).json({ error: "AI chat service not available" });
      }

      const response = await CleanAIEngine.getChatResponse(message, context);
      
      res.json({
        response,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('AI chat failed:', error);
      res.status(500).json({ error: "AI chat failed" });
    }
  });

  // REAL INTEGRATIONS STATUS - Only actual working connections
  app.get("/api/integrations/real-status", async (req, res) => {
    try {
      const workingIntegrations = await RealIntegrationsEngine.getWorkingIntegrations();
      const stats = await RealIntegrationsEngine.getIntegrationStats();
      
      res.json({
        integrations: workingIntegrations,
        stats,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('Integration status check failed:', error);
      res.status(500).json({ error: "Integration status check failed" });
    }
  });

  // REAL SUBSCRIPTION CHECKOUT - Only if Stripe is configured
  app.post("/api/create-subscription-checkout", async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ error: "Payment processing not configured" });
    }
    
    try {
      const { amount, billingCycle = 'monthly' } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Valid amount required" });
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: 'AlphAIOmegAI Industrial Platform',
                description: 'AI-powered laundromat management platform'
              },
              unit_amount: amount * 100,
              recurring: {
                interval: billingCycle === 'annual' ? 'year' : 'month'
              }
            },
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin}/pricing`,
      });

      res.json({ 
        url: session.url,
        session_id: session.id 
      });

    } catch (error) {
      console.error('Stripe checkout creation failed:', error);
      res.status(500).json({ error: "Checkout creation failed" });
    }
  });

  // SYSTEM HEALTH CHECK - Real environment status
  app.get("/api/system/health", async (req, res) => {
    try {
      const health = {
        status: 'operational',
        timestamp: new Date().toISOString(),
        services: {
          stripe: !!stripe,
          openai: CleanAIEngine.isAvailable(),
          database: !!process.env.DATABASE_URL,
          sendgrid: !!process.env.SENDGRID_API_KEY,
          twilio: !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN)
        }
      };

      const workingServices = Object.values(health.services).filter(Boolean).length;
      health.status = workingServices >= 3 ? 'operational' : 'degraded';

      res.json(health);

    } catch (error) {
      console.error('Health check failed:', error);
      res.status(500).json({ 
        status: 'error',
        timestamp: new Date().toISOString(),
        error: 'Health check failed'
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}