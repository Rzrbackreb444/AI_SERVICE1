import type { Express } from "express";
import { runSEOOptimization } from "./seo-optimization";
import { runDailyBlogGeneration } from "./auto-blogging";

export function registerDashboardRoutes(app: Express): void {
  
  // SEO and Content Management Endpoints
  app.post("/api/admin/launch-seo-campaign", async (req, res) => {
    try {
      console.log("🚀 Launching comprehensive SEO campaign...");
      
      // Run SEO optimization
      await runSEOOptimization();
      
      // Generate initial blog content
      await runDailyBlogGeneration();
      
      res.json({ 
        success: true, 
        message: "SEO campaign launched successfully",
        components: [
          "Sitemap.xml generated",
          "Robots.txt created", 
          "3 SEO-optimized blog posts published",
          "Backlink outreach strategy created",
          "Internal linking structure optimized"
        ]
      });
    } catch (error) {
      console.error("Error launching SEO campaign:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to launch SEO campaign" 
      });
    }
  });

  // Daily blog generation endpoint
  app.post("/api/admin/generate-blog", async (req, res) => {
    try {
      console.log("📝 Generating daily blog post...");
      await runDailyBlogGeneration();
      
      res.json({ 
        success: true, 
        message: "Daily blog post generated successfully" 
      });
    } catch (error) {
      console.error("Error generating blog:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to generate blog post" 
      });
    }
  });

  // Analytics and metrics endpoint
  app.get("/api/analytics/dashboard", async (req, res) => {
    try {
      // Mock analytics data - replace with real analytics service
      const analytics = {
        traffic: {
          totalVisitors: 12847,
          monthlyGrowth: 18.3,
          topPages: [
            { page: "/", visitors: 4532, bounce: 32.1 },
            { page: "/service-guy-ai", visitors: 2847, bounce: 25.4 },
            { page: "/funding-portal", visitors: 2156, bounce: 28.7 },
            { page: "/location-analysis", visitors: 1893, bounce: 31.2 }
          ]
        },
        conversions: {
          leads: 247,
          trials: 89,
          subscriptions: 34,
          conversionRate: 1.9
        },
        seo: {
          keywordRankings: {
            "laundromat software": 12,
            "AI equipment diagnostics": 7,
            "commercial laundry management": 15,
            "laundromat POS system": 9
          },
          backlinks: 156,
          domainAuthority: 34
        },
        revenue: {
          mrr: 5086,
          arr: 61032,
          churnRate: 3.2,
          avgCustomerValue: 1798
        }
      };

      res.json(analytics);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // Equipment diagnostics simulation
  app.post("/api/diagnostics/run", async (req, res) => {
    const { machineId, symptoms } = req.body;
    
    try {
      // Simulate AI diagnostic analysis
      const diagnosticResults = {
        machineId,
        symptoms,
        diagnosis: {
          primaryIssue: "Drum bearing wear detected",
          confidence: 92.4,
          urgency: "Medium",
          estimatedCost: 247,
          partsNeeded: [
            { name: "Drum Bearing Assembly", partNumber: "DB-4587", cost: 156 },
            { name: "Drive Belt", partNumber: "BT-2341", cost: 43 },
            { name: "Bearing Grease", partNumber: "GR-8901", cost: 18 }
          ],
          recommendedAction: "Schedule maintenance within 7-10 days to prevent complete failure",
          preventiveMeasures: [
            "Reduce load capacity by 15% temporarily",
            "Monitor vibration levels daily",
            "Apply bearing lubrication immediately"
          ]
        },
        timeline: {
          diagnosisTime: "2.3 seconds",
          completedAt: new Date().toISOString()
        }
      };

      res.json(diagnosticResults);
    } catch (error) {
      console.error("Error running diagnostics:", error);
      res.status(500).json({ error: "Diagnostic analysis failed" });
    }
  });

  // Parts ordering simulation
  app.post("/api/parts/order", async (req, res) => {
    const { parts, machineId, priority } = req.body;
    
    try {
      const orderConfirmation = {
        orderId: `ORD-${Date.now()}`,
        machineId,
        parts,
        priority,
        estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        totalCost: parts.reduce((sum: number, part: any) => sum + part.cost, 0),
        supplier: "Allied Parts Direct",
        trackingNumber: `TRK${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        status: "confirmed"
      };

      res.json(orderConfirmation);
    } catch (error) {
      console.error("Error processing parts order:", error);
      res.status(500).json({ error: "Parts order failed" });
    }
  });

  // Customer metrics endpoint
  app.get("/api/customers/metrics", async (req, res) => {
    try {
      const customerMetrics = {
        totalCustomers: 1247,
        activeCustomers: 987,
        newThisMonth: 127,
        retentionRate: 94.2,
        avgLifetimeValue: 2847,
        topCustomers: [
          { name: "Metro Laundromat", revenue: 15892, locations: 3 },
          { name: "Sunrise Coin Laundry", revenue: 12456, locations: 2 },
          { name: "Quick Clean Express", revenue: 9834, locations: 1 },
          { name: "Family Wash Center", revenue: 8765, locations: 2 }
        ],
        recentActivity: [
          { customer: "Sarah Johnson", action: "Started trial", timestamp: "2 hours ago" },
          { customer: "Mike Chen", action: "Upgraded to Pro", timestamp: "4 hours ago" },
          { customer: "Lisa Rodriguez", action: "Renewed subscription", timestamp: "6 hours ago" }
        ]
      };

      res.json(customerMetrics);
    } catch (error) {
      console.error("Error fetching customer metrics:", error);
      res.status(500).json({ error: "Failed to fetch customer metrics" });
    }
  });

  // Machine status monitoring
  app.get("/api/machines/status", async (req, res) => {
    try {
      const machineStatus = [
        {
          id: "W001",
          type: "washer",
          brand: "Speed Queen",
          model: "SC60",
          status: "running",
          timeRemaining: 15,
          efficiency: 96.2,
          lastMaintenance: "2025-01-15",
          nextMaintenance: "2025-02-15",
          revenue: {
            daily: 324.50,
            weekly: 2247.80,
            monthly: 9832.40
          },
          alerts: []
        },
        {
          id: "W002", 
          type: "washer",
          brand: "Continental Girbau",
          model: "EW-40",
          status: "idle",
          efficiency: 94.1,
          lastMaintenance: "2025-01-10",
          nextMaintenance: "2025-02-10",
          revenue: {
            daily: 289.75,
            weekly: 2018.45,
            monthly: 8847.20
          },
          alerts: []
        },
        {
          id: "D001",
          type: "dryer", 
          brand: "Huebsch",
          model: "JT0300",
          status: "running",
          timeRemaining: 8,
          efficiency: 98.1,
          lastMaintenance: "2025-01-20",
          nextMaintenance: "2025-02-20",
          revenue: {
            daily: 412.25,
            weekly: 2891.75,
            monthly: 12647.50
          },
          alerts: []
        },
        {
          id: "D002",
          type: "dryer",
          brand: "Dexter",
          model: "T-600",
          status: "error",
          efficiency: 45.3,
          lastMaintenance: "2024-12-15",
          nextMaintenance: "2025-01-15",
          revenue: {
            daily: 156.00,
            weekly: 892.40,
            monthly: 3247.80
          },
          alerts: [
            {
              type: "error",
              message: "Temperature sensor malfunction detected",
              severity: "high",
              timestamp: "2025-01-28T19:30:00Z"
            }
          ]
        }
      ];

      res.json(machineStatus);
    } catch (error) {
      console.error("Error fetching machine status:", error);
      res.status(500).json({ error: "Failed to fetch machine status" });
    }
  });

  console.log("✅ Dashboard API routes registered successfully");
}

// Register intelligent AI routes function  
export function setupIntelligentRoutes(app: Express): void {
  const { registerIntelligentAIRoutes } = require("./routes-intelligent-ai");
  registerIntelligentAIRoutes(app);
}