// CORE PLATFORM - Streamlined AlphAIOmegAI Industrial
// Single file containing only working, essential functionality for Ryan Smith demo

import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";
import Stripe from "stripe";
import { storage } from "./storage";
import { DualAIEngine } from "./dual-ai-engine";

// Initialize services only if API keys exist
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20" as any,
}) : null;

// Core diagnostic result interface
interface DiagnosticResult {
  issue: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
  estimatedCost?: number;
  urgency: 'immediate' | 'within_week' | 'within_month' | 'routine';
}

export async function registerCorePlatform(app: Express): Promise<Server> {
  
  // ==================== DUAL AI DIAGNOSTIC ENGINE ====================
  app.post("/api/equipment-diagnosis", async (req, res) => {
    if (!DualAIEngine.isAvailable()) {
      return res.status(503).json({ error: "Dual AI diagnostic service not fully configured" });
    }
    
    try {
      const { symptoms, equipmentType, machineModel } = req.body;

      if (!symptoms || !equipmentType) {
        return res.status(400).json({ error: "Symptoms and equipment type required" });
      }

      // Use dual AI for high-rate forecasting
      const dualResult = await DualAIEngine.diagnoseWithDualAI(symptoms, equipmentType);
      
      res.json({
        diagnosis: dualResult.consensus,
        dualAIAnalysis: {
          gptAnalysis: dualResult.primaryResult,
          claudeAnalysis: dualResult.secondaryResult,
          confidence: dualResult.confidence,
          forecastAccuracy: dualResult.forecastAccuracy,
          processingTime: dualResult.processingTime
        },
        timestamp: new Date().toISOString(),
        service: 'alphaiomagaai-industrial-dual-ai'
      });

    } catch (error) {
      console.error('Dual AI diagnosis failed:', error);
      res.status(500).json({ error: "Equipment diagnosis failed" });
    }
  });

  // ==================== PAYMENT PROCESSING ====================
  app.post("/api/create-payment", async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ error: "Payment processing not configured" });
    }
    
    try {
      const { amount, currency = 'usd', description = 'AlphAIOmegAI Industrial Subscription' } = req.body;

      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Valid amount required" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency,
        metadata: { service: 'alphaiomagaai-industrial' }
      });

      res.json({
        client_secret: paymentIntent.client_secret,
        payment_intent_id: paymentIntent.id
      });

    } catch (error) {
      console.error('Payment creation failed:', error);
      res.status(500).json({ error: "Payment processing failed" });
    }
  });

  // ==================== SUBSCRIPTION CHECKOUT ====================
  app.post("/api/create-subscription", async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ error: "Subscription service not configured" });
    }
    
    try {
      const { planType, amount, billingCycle = 'monthly' } = req.body;
      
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
                name: `AlphAIOmegAI Industrial - ${planType || 'Professional'}`,
                description: 'AI-powered equipment intelligence platform'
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
      console.error('Subscription creation failed:', error);
      res.status(500).json({ error: "Subscription creation failed" });
    }
  });

  // ==================== BUSINESS ANALYTICS ====================
  app.get("/api/business-metrics", async (req, res) => {
    try {
      const analytics = await storage.getBusinessAnalytics();
      
      res.json({
        ...analytics,
        platform: 'alphaiomagaai-industrial',
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('Analytics fetch failed:', error);
      res.status(500).json({ error: "Analytics fetch failed" });
    }
  });

  // ==================== SYSTEM STATUS ====================
  app.get("/api/system-status", async (req, res) => {
    try {
      const status = {
        platform: 'AlphAIOmegAI Industrial',
        status: 'operational',
        timestamp: new Date().toISOString(),
        services: {
          dual_ai_diagnostics: DualAIEngine.isAvailable(),
          gpt4o_engine: !!openai,
          claude_sonnet4: !!process.env.ANTHROPIC_API_KEY,
          payment_processing: !!stripe,
          database: !!process.env.DATABASE_URL,
          email_automation: !!process.env.SENDGRID_API_KEY,
          sms_notifications: !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN)
        },
        aiStatus: DualAIEngine.getServiceStatus()
      };

      const workingServices = Object.values(status.services).filter(Boolean).length;
      status.status = workingServices >= 3 ? 'operational' : 'degraded';

      res.json(status);

    } catch (error) {
      console.error('System status check failed:', error);
      res.status(500).json({ 
        status: 'error',
        timestamp: new Date().toISOString(),
        error: 'System status check failed'
      });
    }
  });

  // ==================== EQUIPMENT HEALTH FORECASTING ====================
  app.post("/api/equipment-forecast", async (req, res) => {
    if (!DualAIEngine.isAvailable()) {
      return res.status(503).json({ error: "Dual AI forecasting service not fully configured" });
    }
    
    try {
      const { equipmentData } = req.body;

      if (!equipmentData) {
        return res.status(400).json({ error: "Equipment data required for forecasting" });
      }

      // Use dual AI for equipment health forecasting
      const forecasts = await DualAIEngine.forecastEquipmentHealth(equipmentData);
      
      res.json({
        forecasts,
        forecastTimestamp: new Date().toISOString(),
        processingEngine: 'dual-ai-forecasting',
        totalEquipment: forecasts.length
      });

    } catch (error) {
      console.error('Equipment forecasting failed:', error);
      res.status(500).json({ error: "Equipment forecasting failed" });
    }
  });

  // ==================== AI CHAT SUPPORT ====================
  app.post("/api/ai-chat", async (req, res) => {
    if (!DualAIEngine.isAvailable()) {
      return res.status(503).json({ error: "Dual AI chat service not configured" });
    }
    
    try {
      const { message, context } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message required" });
      }

      const systemPrompt = `You are a helpful assistant for AlphAIOmegAI Industrial, a laundromat equipment intelligence platform. 
Provide helpful, accurate information about laundromat operations, equipment maintenance, and business management.
${context ? `Context: ${context}` : ''}`;

      if (!openai) {
        return res.status(503).json({ error: "OpenAI service not available" });
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        max_tokens: 300,
        temperature: 0.7
      });

      res.json({
        response: response.choices[0].message.content || 'Unable to generate response',
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('AI chat failed:', error);
      res.status(500).json({ error: "AI chat failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}