import { Router } from "express";
import OpenAI from "openai";

const router = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Simple equipment diagnostic endpoint
router.post("/api/diagnose-equipment", async (req, res) => {
  try {
    const { equipmentType, symptoms } = req.body;

    if (!equipmentType || !symptoms) {
      return res.status(400).json({ error: "Equipment type and symptoms required" });
    }

    const prompt = `You are an expert commercial laundry equipment technician with 30+ years experience. 

Equipment: ${equipmentType}
Symptoms: ${symptoms}

Provide a diagnostic analysis in this JSON format:
{
  "diagnosis": "Most likely cause of the problem",
  "confidence": 85,
  "estimatedCost": 350,
  "urgency": "high",
  "actionSteps": ["Step 1", "Step 2", "Step 3"],
  "preventionTips": ["Prevention tip 1", "Prevention tip 2"],
  "whenToCallTech": "Call a technician if..."
}

Base your diagnosis on real commercial laundry equipment issues. Be specific and practical.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");
    
    // Log usage for billing/analytics
    console.log(`Diagnostic performed: ${equipmentType} - ${symptoms.substring(0, 50)}...`);
    
    res.json(result);
  } catch (error) {
    console.error("Equipment diagnostic error:", error);
    res.status(500).json({ 
      error: "Diagnostic failed",
      message: "Please try again or contact support"
    });
  }
});

export { router as equipmentDiagnosticsRouter };