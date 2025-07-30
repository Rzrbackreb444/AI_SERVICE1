import type { Express } from "express";

interface BusinessIntelligence {
  revenueAnalytics: {
    dailyRevenue: number;
    weeklyRevenue: number;
    monthlyRevenue: number;
    yearlyProjection: number;
    growthRate: number;
    peakHours: string[];
    seasonalTrends: {
      spring: number;
      summer: number;
      fall: number;
      winter: number;
    };
  };
  customerIntelligence: {
    totalCustomers: number;
    activeCustomers: number;
    newCustomers: number;
    churnRate: number;
    lifetimeValue: number;
    segmentation: {
      premium: { count: number; avgSpend: number };
      regular: { count: number; avgSpend: number };
      occasional: { count: number; avgSpend: number };
    };
    loyaltyProgram: {
      enrolled: number;
      pointsIssued: number;
      pointsRedeemed: number;
      redemptionRate: number;
    };
  };
  operationalMetrics: {
    machineUtilization: number;
    energyEfficiency: number;
    waterUsage: number;
    maintenanceCosts: number;
    downtimeHours: number;
    cycleTime: number;
    throughputRate: number;
  };
  predictiveInsights: {
    demandForecast: {
      nextWeek: number;
      nextMonth: number;
      confidence: number;
    };
    maintenanceAlerts: Array<{
      equipment: string;
      prediction: string;
      probability: number;
      timeframe: string;
      cost: number;
    }>;
    opportunityAnalysis: Array<{
      opportunity: string;
      potentialRevenue: number;
      implementation: string;
      roi: number;
    }>;
  };
}

interface EquipmentAnalytics {
  fleetOverview: {
    totalMachines: number;
    operational: number;
    maintenance: number;
    offline: number;
    avgAge: number;
    totalCycles: number;
    avgEfficiency: number;
  };
  performanceMetrics: {
    washers: Array<{
      id: string;
      efficiency: number;
      cycles: number;
      energyUsage: number;
      waterUsage: number;
      maintenanceScore: number;
      predictedFailure: {
        component: string;
        probability: number;
        timeframe: string;
      } | null;
    }>;
    dryers: Array<{
      id: string;
      efficiency: number;
      cycles: number;
      energyUsage: number;
      temperatureControl: number;
      maintenanceScore: number;
      predictedFailure: {
        component: string;
        probability: number;
        timeframe: string;
      } | null;
    }>;
  };
  costAnalysis: {
    totalEnergyCost: number;
    totalWaterCost: number;
    maintenanceCosts: number;
    partsCosts: number;
    laborCosts: number;
    totalOperatingCost: number;
    costPerCycle: number;
    benchmarkComparison: {
      industryAverage: number;
      savings: number;
    };
  };
  recommendations: Array<{
    priority: string;
    equipment: string;
    issue: string;
    action: string;
    cost: number;
    savings: number;
    urgency: string;
  }>;
}

export function registerAdvancedAnalyticsRoutes(app: Express) {
  
  // Business Intelligence Dashboard
  app.get("/api/business-intelligence", async (req, res) => {
    try {
      const businessIntelligence: BusinessIntelligence = {
        revenueAnalytics: {
          dailyRevenue: 1245,
          weeklyRevenue: 8715,
          monthlyRevenue: 34860,
          yearlyProjection: 418320,
          growthRate: 12.5,
          peakHours: ["10:00-12:00", "14:00-16:00", "18:00-20:00"],
          seasonalTrends: {
            spring: 105,
            summer: 118,
            fall: 95,
            winter: 82
          }
        },
        customerIntelligence: {
          totalCustomers: 1247,
          activeCustomers: 892,
          newCustomers: 47,
          churnRate: 8.3,
          lifetimeValue: 285,
          segmentation: {
            premium: { count: 156, avgSpend: 45 },
            regular: { count: 523, avgSpend: 28 },
            occasional: { count: 568, avgSpend: 12 }
          },
          loyaltyProgram: {
            enrolled: 412,
            pointsIssued: 12450,
            pointsRedeemed: 8730,
            redemptionRate: 70.1
          }
        },
        operationalMetrics: {
          machineUtilization: 87.3,
          energyEfficiency: 92.1,
          waterUsage: 85.6,
          maintenanceCosts: 2450,
          downtimeHours: 3.2,
          cycleTime: 32,
          throughputRate: 18.5
        },
        predictiveInsights: {
          demandForecast: {
            nextWeek: 9240,
            nextMonth: 36780,
            confidence: 94
          },
          maintenanceAlerts: [
            {
              equipment: "Washer W-003",
              prediction: "Belt tensioner showing wear patterns",
              probability: 89,
              timeframe: "2-3 weeks",
              cost: 285
            },
            {
              equipment: "Dryer D-001",
              prediction: "Heating element resistance increasing",
              probability: 76,
              timeframe: "4-6 weeks",
              cost: 420
            }
          ],
          opportunityAnalysis: [
            {
              opportunity: "Peak hour pricing optimization",
              potentialRevenue: 4200,
              implementation: "Implement dynamic pricing during 2-4 PM",
              roi: 340
            },
            {
              opportunity: "Loyalty program expansion",
              potentialRevenue: 2800,
              implementation: "Add tier benefits and referral rewards",
              roi: 180
            },
            {
              opportunity: "Wash & fold premium service",
              potentialRevenue: 6400,
              implementation: "Launch premium wash & fold with 48hr turnaround",
              roi: 425
            }
          ]
        }
      };

      res.json(businessIntelligence);
    } catch (error) {
      console.error("Business intelligence error:", error);
      res.status(500).json({ error: "Failed to load business intelligence" });
    }
  });

  // Equipment Analytics Dashboard
  app.get("/api/equipment-analytics", async (req, res) => {
    try {
      const equipmentAnalytics: EquipmentAnalytics = {
        fleetOverview: {
          totalMachines: 18,
          operational: 16,
          maintenance: 1,
          offline: 1,
          avgAge: 4.2,
          totalCycles: 245678,
          avgEfficiency: 91.3
        },
        performanceMetrics: {
          washers: [
            {
              id: "W-001",
              efficiency: 94,
              cycles: 12450,
              energyUsage: 3.2,
              waterUsage: 42,
              maintenanceScore: 87,
              predictedFailure: null
            },
            {
              id: "W-002", 
              efficiency: 91,
              cycles: 11820,
              energyUsage: 3.4,
              waterUsage: 45,
              maintenanceScore: 83,
              predictedFailure: null
            },
            {
              id: "W-003",
              efficiency: 89,
              cycles: 13200,
              energyUsage: 3.6,
              waterUsage: 47,
              maintenanceScore: 72,
              predictedFailure: {
                component: "Belt tensioner",
                probability: 89,
                timeframe: "2-3 weeks"
              }
            },
            {
              id: "W-004",
              efficiency: 93,
              cycles: 10950,
              energyUsage: 3.1,
              waterUsage: 41,
              maintenanceScore: 91,
              predictedFailure: null
            }
          ],
          dryers: [
            {
              id: "D-001",
              efficiency: 88,
              cycles: 11230,
              energyUsage: 4.8,
              temperatureControl: 92,
              maintenanceScore: 78,
              predictedFailure: {
                component: "Heating element",
                probability: 76,
                timeframe: "4-6 weeks"
              }
            },
            {
              id: "D-002",
              efficiency: 92,
              cycles: 10870,
              energyUsage: 4.5,
              temperatureControl: 95,
              maintenanceScore: 89,
              predictedFailure: null
            },
            {
              id: "D-003",
              efficiency: 90,
              cycles: 12340,
              energyUsage: 4.7,
              temperatureControl: 93,
              maintenanceScore: 85,
              predictedFailure: null
            }
          ]
        },
        costAnalysis: {
          totalEnergyCost: 2340,
          totalWaterCost: 890,
          maintenanceCosts: 1250,
          partsCosts: 580,
          laborCosts: 670,
          totalOperatingCost: 5730,
          costPerCycle: 2.31,
          benchmarkComparison: {
            industryAverage: 2.85,
            savings: 18.9
          }
        },
        recommendations: [
          {
            priority: "critical",
            equipment: "W-003",
            issue: "Belt tensioner showing 89% failure probability",
            action: "Schedule preventive belt tensioner replacement",
            cost: 285,
            savings: 1200,
            urgency: "2-3 weeks"
          },
          {
            priority: "high",
            equipment: "D-001",
            issue: "Heating element resistance increasing",
            action: "Monitor heating element and schedule replacement",
            cost: 420,
            savings: 850,
            urgency: "4-6 weeks"
          },
          {
            priority: "medium",
            equipment: "All washers",
            issue: "Water usage slightly above optimal",
            action: "Calibrate water level sensors and optimize fill cycles",
            cost: 150,
            savings: 480,
            urgency: "1-2 months"
          },
          {
            priority: "low",
            equipment: "Fleet-wide",
            issue: "Energy efficiency optimization opportunity",
            action: "Implement load balancing across peak hours",
            cost: 0,
            savings: 280,
            urgency: "3-4 months"
          }
        ]
      };

      res.json(equipmentAnalytics);
    } catch (error) {
      console.error("Equipment analytics error:", error);
      res.status(500).json({ error: "Failed to load equipment analytics" });
    }
  });

}