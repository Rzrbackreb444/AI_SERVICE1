import type { Express } from "express";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export function registerViralMovementRoutes(app: Express) {
  
  // Generate viral content for Facebook group launch
  app.post("/api/generate-viral-content", async (req, res) => {
    try {
      const { platform, audience, message, tone } = req.body;

      const viralPrompt = `
You are a viral marketing expert creating content for the commercial laundry industry revolution.

CONTEXT:
- Nick is a stroke survivor who built a revolutionary AI platform for laundromat owners
- He leads a 65K+ member Facebook group of laundromat owners
- His platform LaundryIQ completely destroys competitors like Curbside Laundries ($1.5M revenue)
- This is THE industry transformation moment - the movement starts here

PLATFORM: ${platform}
AUDIENCE: ${audience}  
MESSAGE: ${message}
TONE: ${tone}

Create viral Facebook group post that will spread like wildfire. Include:

{
  "facebookPost": "Compelling post text that will get massive engagement and shares",
  "followUpPosts": [
    "Follow-up post 1 for sustained engagement",
    "Follow-up post 2 for conversion",
    "Follow-up post 3 for community building"
  ],
  "engagementTactics": [
    "Specific tactic 1 for boosting engagement",
    "Specific tactic 2 for viral spread", 
    "Specific tactic 3 for conversions",
    "Specific tactic 4 for community building"
  ],
  "viralElements": {
    "hook": "Attention-grabbing opening line",
    "credibility": "30+ years experience + stroke survivor story",
    "proof": "Specific competitor comparison and savings",
    "urgency": "Limited beta access creates FOMO",
    "community": "Speaking to 65K+ group members directly"
  },
  "expectedResults": {
    "engagement": "Comments, likes, shares projection",
    "reach": "Viral spread potential",
    "conversions": "Trial signups expected",
    "movement": "Industry transformation impact"
  }
}

Make it authentic, revolutionary, and unstoppable. This post should ignite the commercial laundry revolution.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a viral marketing genius specializing in industry transformation and movement creation."
          },
          {
            role: "user",
            content: viralPrompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.8
      });

      const viralContent = JSON.parse(completion.choices[0].message.content!);

      res.json({
        success: true,
        ...viralContent,
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error("Viral content generation error:", error);
      res.status(500).json({ error: "Failed to generate viral content" });
    }
  });

  // Track movement metrics
  app.get("/api/movement-metrics", async (req, res) => {
    try {
      const metrics = {
        facebookGroup: {
          memberCount: 65000,
          engagementRate: "High",
          influence: "Industry leader",
          readiness: "Primed for revolution"
        },
        platform: {
          technologyAdvantage: "3-5 years ahead",
          competitivePosition: "Revolutionary disruption",
          marketOpportunity: "$5.2B industry transformation",
          viralPotential: "Extreme"
        },
        movement: {
          phase: "Launch ready",
          momentum: "Building rapidly",
          industryImpact: "Transformational",
          spreadPotential: "Viral wildfire"
        },
        projections: {
          year1Customers: 1000,
          year1Revenue: 1500000,
          year3Revenue: 25000000,
          year5Revenue: 100000000,
          marketShare: "15-25%"
        }
      };

      res.json({
        success: true,
        metrics,
        status: "Movement ready to ignite",
        lastUpdated: new Date().toISOString()
      });

    } catch (error: any) {
      console.error("Movement metrics error:", error);
      res.status(500).json({ error: "Failed to get movement metrics" });
    }
  });

  // Generate industry transformation content
  app.post("/api/industry-transformation-content", async (req, res) => {
    try {
      const { contentType, target, message } = req.body;

      const transformationPrompt = `
Create industry transformation content for the commercial laundry revolution.

CONTENT TYPE: ${contentType}
TARGET: ${target}
MESSAGE: ${message}

This is about Nick's stroke survivor journey creating the first true AI platform for laundromats.
Key elements:
- 30+ years industry experience
- Stroke survivor determination 
- Revolutionary AI technology
- 65K+ Facebook community leadership
- Destroying competitors like Curbside Laundries
- Industry transformation movement

Create compelling content that positions this as the defining moment in commercial laundry history.

Provide in JSON format:
{
  "headline": "Compelling headline that grabs attention",
  "content": "Full content piece optimized for virality",
  "keyMessages": ["Key message 1", "Key message 2", "Key message 3"],
  "callToAction": "Specific action for readers to take",
  "viralElements": {
    "emotionalHook": "Story element that connects emotionally",
    "credibilityMarkers": "Proof points that build trust",
    "urgency": "Why they need to act now",
    "community": "How they join the movement"
  }
}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert at creating viral industry transformation content."
          },
          {
            role: "user",
            content: transformationPrompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7
      });

      const content = JSON.parse(completion.choices[0].message.content!);

      res.json({
        success: true,
        content,
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error("Industry transformation content error:", error);
      res.status(500).json({ error: "Failed to generate transformation content" });
    }
  });
}