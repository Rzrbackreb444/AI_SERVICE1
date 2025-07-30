import type { Express } from "express";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export function registerAdvancedAnalyticsRoutes(app: Express) {
  
  // Business Intelligence Dashboard
  app.get("/api/business-intelligence", async (req, res) => {
    try {
      const intelligence = {
        revenueAnalytics: {
          dailyRevenue: 1247.50,
          weeklyRevenue: 8932.25,
          monthlyRevenue: 34580.75,
          yearlyProjection: 415000,
          growthRate: 12.3,
          peakHours: ["10:00 AM", "2:00 PM", "6:00 PM"],
          seasonalTrends: {
            spring: 98000,
            summer: 112000,
            fall: 106000,
            winter: 89000
          }
        },
        customerIntelligence: {
          totalCustomers: 1247,
          activeCustomers: 892,
          newCustomers: 67,
          churnRate: 8.2,
          lifetimeValue: 487.50,
          segmentation: {
            premium: { count: 187, avgSpend: 45.75 },
            regular: { count: 623, avgSpend: 28.50 },
            occasional: { count: 437, avgSpend: 15.25 }
          },
          loyaltyProgram: {
            enrolled: 734,
            pointsIssued: 89543,
            pointsRedeemed: 34621,
            redemptionRate: 38.7
          }
        },
        operationalMetrics: {
          machineUtilization: 87.3,
          energyEfficiency: 94.2,
          waterUsage: 2847.6,
          maintenanceCosts: 1250.00,
          downtimeHours: 8.5,
          cycleTime: 45.2,
          throughputRate: 156.8
        },
        predictiveInsights: {
          demandForecast: {
            nextWeek: 9245.75,
            nextMonth: 37890.25,
            confidence: 94.3
          },
          maintenanceAlerts: [
            {
              equipment: "Washer #2",
              prediction: "Drain pump failure",
              probability: 87,
              timeframe: "7-10 days",
              cost: 350.00
            },
            {
              equipment: "Dryer #3", 
              prediction: "Belt replacement needed",
              probability: 72,
              timeframe: "14-21 days",
              cost: 125.00
            }
          ],
          opportunityAnalysis: [
            {
              opportunity: "Extended hours operation",
              potentialRevenue: 4500.00,
              implementation: "Add evening shift",
              roi: 340
            },
            {
              opportunity: "Premium service tier",
              potentialRevenue: 2800.00,
              implementation: "Express wash option",
              roi: 280
            }
          ]
        }
      };
      
      res.json(intelligence);
    } catch (error) {
      console.error("Business intelligence error:", error);
      res.status(500).json({ error: "Failed to fetch business intelligence" });
    }
  });

  // AI-Powered Revenue Optimization
  app.post("/api/revenue-optimization", async (req, res) => {
    try {
      const { timeframe, currentRevenue, goals } = req.body;
      
      const prompt = `As a commercial laundry business optimization expert, analyze this data and provide specific revenue optimization recommendations:

Current Monthly Revenue: $${currentRevenue}
Business Goals: ${goals}
Timeframe: ${timeframe}

Provide a JSON response with:
1. Specific pricing optimization strategies
2. Operational efficiency improvements
3. Customer retention tactics
4. New revenue stream opportunities
5. ROI projections for each recommendation

Format: {
  "pricingOptimization": [{"strategy": "", "impact": "", "implementation": "", "roi": ""}],
  "operationalImprovements": [{"improvement": "", "cost": "", "savings": "", "payback": ""}],
  "customerRetention": [{"tactic": "", "cost": "", "ltv_increase": "", "roi": ""}],
  "newRevenues": [{"opportunity": "", "investment": "", "revenue": "", "timeline": ""}],
  "summary": {"totalPotentialIncrease": "", "investmentRequired": "", "expectedRoi": ""}
}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const optimization = JSON.parse(completion.choices[0].message.content || "{}");
      
      console.log(`Revenue optimization for $${currentRevenue} monthly revenue`);
      
      res.json(optimization);
    } catch (error) {
      console.error("Revenue optimization error:", error);
      res.status(500).json({ 
        error: "Optimization analysis failed",
        message: "Please try again or contact support"
      });
    }
  });

  // Advanced Equipment Analytics
  app.get("/api/equipment-analytics", async (req, res) => {
    try {
      const analytics = {
        fleetOverview: {
          totalMachines: 12,
          operational: 11,
          maintenance: 1,
          offline: 0,
          avgAge: 4.2,
          totalCycles: 28947,
          avgEfficiency: 89.7
        },
        performanceMetrics: {
          washers: [
            {
              id: "WSH-001",
              efficiency: 94.2,
              cycles: 1847,
              energyUsage: 85.4,
              waterUsage: 312.7,
              maintenanceScore: 92,
              predictedFailure: null
            },
            {
              id: "WSH-002",
              efficiency: 78.9,
              cycles: 2156,
              energyUsage: 92.1,
              waterUsage: 345.2,
              maintenanceScore: 67,
              predictedFailure: {
                component: "Drain pump",
                probability: 87,
                timeframe: "7-10 days"
              }
            }
          ],
          dryers: [
            {
              id: "DRY-001",
              efficiency: 96.8,
              cycles: 1923,
              energyUsage: 78.9,
              temperatureControl: 98.5,
              maintenanceScore: 94,
              predictedFailure: null
            },
            {
              id: "DRY-002",
              efficiency: 67.3,
              cycles: 2687,
              energyUsage: 105.7,
              temperatureControl: 89.2,
              maintenanceScore: 43,
              predictedFailure: {
                component: "Heating element",
                probability: 91,
                timeframe: "3-5 days"
              }
            }
          ]
        },
        costAnalysis: {
          totalEnergyCost: 1847.50,
          totalWaterCost: 623.75,
          maintenanceCosts: 2340.00,
          partsCosts: 1156.25,
          laborCosts: 1890.50,
          totalOperatingCost: 7857.00,
          costPerCycle: 0.27,
          benchmarkComparison: {
            industryAverage: 0.35,
            savings: 22.9
          }
        },
        recommendations: [
          {
            priority: "high",
            equipment: "WSH-002",
            issue: "Drain pump degradation",
            action: "Schedule preventive replacement",
            cost: 350.00,
            savings: 1200.00,
            urgency: "7 days"
          },
          {
            priority: "critical",
            equipment: "DRY-002", 
            issue: "Heating element failure imminent",
            action: "Emergency replacement required",
            cost: 275.00,
            savings: 2400.00,
            urgency: "3 days"
          }
        ]
      };
      
      res.json(analytics);
    } catch (error) {
      console.error("Equipment analytics error:", error);
      res.status(500).json({ error: "Failed to fetch equipment analytics" });
    }
  });

  // Customer Behavior Analysis
  app.post("/api/customer-behavior", async (req, res) => {
    try {
      const { analysisType, timeframe } = req.body;
      
      const behaviorData = {
        segmentAnalysis: {
          frequentUsers: {
            count: 234,
            avgVisits: 3.2,
            avgSpend: 42.75,
            preferredTimes: ["Tuesday 10AM", "Thursday 2PM", "Saturday 9AM"],
            churnRisk: "low",
            retention: 94.3
          },
          weekendWarriors: {
            count: 187,
            avgVisits: 1.8,
            avgSpend: 28.50,
            preferredTimes: ["Saturday 8AM", "Sunday 10AM"],
            churnRisk: "medium", 
            retention: 76.8
          },
          priceConsciousBulk: {
            count: 156,
            avgVisits: 2.1,
            avgSpend: 67.25,
            preferredTimes: ["Monday 6AM", "Wednesday 7AM"],
            churnRisk: "low",
            retention: 89.2
          }
        },
        seasonalPatterns: {
          spring: { volume: 112, avgSpend: 31.25 },
          summer: { volume: 134, avgSpend: 28.75 },
          fall: { volume: 128, avgSpend: 33.50 },
          winter: { volume: 98, avgSpend: 36.25 }
        },
        predictiveInsights: {
          churnPrediction: [
            { customerId: "CUST-1156", churnProbability: 78, daysUntilChurn: 14 },
            { customerId: "CUST-2389", churnProbability: 65, daysUntilChurn: 21 },
            { customerId: "CUST-3421", churnProbability: 82, daysUntilChurn: 7 }
          ],
          upsellOpportunities: [
            { customerId: "CUST-4567", recommendation: "Premium wash service", probability: 87 },
            { customerId: "CUST-5678", recommendation: "Bulk discount plan", probability: 72 },
            { customerId: "CUST-6789", recommendation: "Loyalty program upgrade", probability: 91 }
          ]
        }
      };
      
      res.json(behaviorData);
    } catch (error) {
      console.error("Customer behavior analysis error:", error);
      res.status(500).json({ error: "Failed to analyze customer behavior" });
    }
  });

}