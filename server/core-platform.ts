// CORE PLATFORM - Streamlined AlphAIOmegAI Industrial
// Single file containing only working, essential functionality for Ryan Smith demo

import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";
import Stripe from "stripe";
import { storage } from "./storage";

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
  
  // ==================== AI DIAGNOSTIC ENGINE ====================
  app.post("/api/equipment-diagnosis", async (req, res) => {
    if (!openai) {
      return res.status(503).json({ error: "AI diagnostic service not configured" });
    }
    
    try {
      const { symptoms, equipmentType, machineModel } = req.body;

      if (!symptoms || !equipmentType) {
        return res.status(400).json({ error: "Symptoms and equipment type required" });
      }

      const prompt = `As a commercial laundry equipment expert, analyze these symptoms:
Equipment: ${equipmentType} ${machineModel || ''}
Symptoms: ${symptoms}

Provide a JSON response with:
- issue: Brief description of the problem
- confidence: Percentage (0-100) of diagnostic confidence
- severity: "low", "medium", "high", or "critical"
- recommendation: Specific action to take
- estimatedCost: Estimated repair cost in USD (if applicable)
- urgency: "immediate", "within_week", "within_month", or "routine"`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 500,
        temperature: 0.3
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      res.json({
        diagnosis: {
          issue: result.issue,
          confidence: Math.min(100, Math.max(0, result.confidence)),
          severity: ['low', 'medium', 'high', 'critical'].includes(result.severity) ? result.severity : 'medium',
          recommendation: result.recommendation,
          estimatedCost: result.estimatedCost || undefined,
          urgency: ['immediate', 'within_week', 'within_month', 'routine'].includes(result.urgency) ? result.urgency : 'within_week'
        },
        timestamp: new Date().toISOString(),
        service: 'alphaiomagaai-industrial'
      });

    } catch (error) {
      console.error('AI diagnosis failed:', error);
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
          ai_diagnostics: !!openai,
          payment_processing: !!stripe,
          database: !!process.env.DATABASE_URL,
          email_automation: !!process.env.SENDGRID_API_KEY,
          sms_notifications: !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN)
        }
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

  // ==================== AI CHAT SUPPORT ====================
  app.post("/api/ai-chat", async (req, res) => {
    if (!openai) {
      return res.status(503).json({ error: "AI chat service not configured" });
    }
    
    try {
      const { message, context } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message required" });
      }

      const systemPrompt = `You are a helpful assistant for AlphAIOmegAI Industrial, a laundromat equipment intelligence platform. 
Provide helpful, accurate information about laundromat operations, equipment maintenance, and business management.
${context ? `Context: ${context}` : ''}`;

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