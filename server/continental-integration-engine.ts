import { Request, Response } from "express";

interface ContinentalMachine {
  id: string;
  model: string;
  serialNumber: string;
  location: string;
  specifications: {
    capacity: number;
    extractionSpeed: number; // G-force
    programmableCycles: number;
    energyStar: boolean;
  };
  currentMetrics: {
    cycleCount: number;
    extractionEfficiency: number;
    waterUsagePerCycle: number;
    energyConsumption: number;
    unbalanceLevel: number;
    temperature: number;
  };
  performance: {
    avgCycleTime: number;
    efficiency: number;
    maintenanceScore: number;
    customerSatisfaction: number;
  };
  aiInsights: {
    strengths: string[];
    weaknesses: string[];
    optimizationOpportunities: string[];
    upgradeRecommendation?: string;
  };
}

interface EquipmentComparison {
  machineId: string;
  currentMachine: ContinentalMachine;
  competitorAlternatives: {
    dexter: {
      model: string;
      advantages: string[];
      disadvantages: string[];
      costDifference: string;
      migrationComplexity: string;
    };
    other: {
      model: string;
      advantages: string[];
      disadvantages: string[];
      costDifference: string;
    };
  };
  businessCase: {
    stayWithContinental: string;
    switchToDexter: string;
    hybridApproach: string;
  };
  ryanRecommendation: string;
}

class ContinentalIntegrationEngine {
  private machines: Map<string, ContinentalMachine> = new Map();

  constructor() {
    this.initializeContinentalFleet();
  }

  private initializeContinentalFleet() {
    const continentalMachines: ContinentalMachine[] = [
      {
        id: "CG-EH040-001",
        model: "Continental Girbau EH040",
        serialNumber: "EH040-CG-2847",
        location: "Store #4 - Downtown",
        specifications: {
          capacity: 40,
          extractionSpeed: 300,
          programmableCycles: 79,
          energyStar: true
        },
        currentMetrics: {
          cycleCount: 15847,
          extractionEfficiency: 94,
          waterUsagePerCycle: 28.5,
          energyConsumption: 3100,
          unbalanceLevel: 0.08,
          temperature: 142
        },
        performance: {
          avgCycleTime: 31,
          efficiency: 89,
          maintenanceScore: 91,
          customerSatisfaction: 87
        },
        aiInsights: {
          strengths: [
            "Superior 300 G-force extraction - best in class",
            "79 programmable cycles provide maximum flexibility",
            "Excellent unbalance control at 0.08 level",
            "Energy Star certification reduces operating costs"
          ],
          weaknesses: [
            "Slightly higher water usage than newer models",
            "Requires concrete foundation (hard-mount limitation)",
            "Programming interface could be more intuitive"
          ],
          optimizationOpportunities: [
            "Reduce water usage by 8% through cycle optimization",
            "Improve customer satisfaction with faster cycles",
            "Enhance programmability with mobile app integration"
          ],
          upgradeRecommendation: "Consider E-Series soft-mount for easier installation"
        }
      },
      {
        id: "CG-EH060-002",
        model: "Continental Girbau EH060",
        serialNumber: "EH060-CG-1923",
        location: "Store #5 - Suburban Plaza",
        specifications: {
          capacity: 60,
          extractionSpeed: 280,
          programmableCycles: 79,
          energyStar: true
        },
        currentMetrics: {
          cycleCount: 12304,
          extractionEfficiency: 91,
          waterUsagePerCycle: 35.2,
          energyConsumption: 4200,
          unbalanceLevel: 0.12,
          temperature: 145
        },
        performance: {
          avgCycleTime: 34,
          efficiency: 86,
          maintenanceScore: 88,
          customerSatisfaction: 84
        },
        aiInsights: {
          strengths: [
            "Large 60lb capacity handles bulk loads efficiently",
            "Solid 280 G-force extraction performance",
            "Proven reliability with 12K+ cycles",
            "Advanced Inteli Control system"
          ],
          weaknesses: [
            "Slightly higher unbalance level affecting efficiency",
            "Cycle time 10% longer than optimal",
            "Energy consumption above industry average"
          ],
          optimizationOpportunities: [
            "Balance optimization could improve efficiency by 6%",
            "Cycle time reduction through smart programming",
            "Energy optimization during off-peak hours"
          ],
          upgradeRecommendation: "Dexter X-Series would provide better connectivity"
        }
      },
      {
        id: "CG-EH080-003",
        model: "Continental Girbau EH080",
        serialNumber: "EH080-CG-0756",
        location: "Store #6 - Industrial Park",
        specifications: {
          capacity: 80,
          extractionSpeed: 260,
          programmableCycles: 79,
          energyStar: false
        },
        currentMetrics: {
          cycleCount: 18692,
          extractionEfficiency: 87,
          waterUsagePerCycle: 42.8,
          energyConsumption: 5100,
          unbalanceLevel: 0.15,
          temperature: 138
        },
        performance: {
          avgCycleTime: 38,
          efficiency: 81,
          maintenanceScore: 79,
          customerSatisfaction: 78
        },
        aiInsights: {
          strengths: [
            "Massive 80lb capacity for industrial applications",
            "High-volume capability with 18K+ cycles completed",
            "Robust construction for heavy-duty use"
          ],
          weaknesses: [
            "Non-Energy Star model increases operating costs",
            "Higher unbalance level (0.15) affects performance",
            "Below-average customer satisfaction scores",
            "Extraction speed only 260 G-force vs newer models"
          ],
          optimizationOpportunities: [
            "Major efficiency gain possible with newer technology",
            "Energy consumption could be reduced by 20%+",
            "Customer experience improvement through faster cycles"
          ],
          upgradeRecommendation: "Strong candidate for Dexter T-900 replacement"
        }
      }
    ];

    continentalMachines.forEach(machine => {
      this.machines.set(machine.id, machine);
    });
  }

  public async generateComprehensiveComparison(): Promise<EquipmentComparison[]> {
    const comparisons: EquipmentComparison[] = [];

    for (const [id, machine] of Array.from(this.machines.entries())) {
      const comparison: EquipmentComparison = {
        machineId: id,
        currentMachine: machine,
        competitorAlternatives: {
          dexter: {
            model: this.getDexterAlternative(machine),
            advantages: this.getDexterAdvantages(machine),
            disadvantages: this.getDexterDisadvantages(machine),
            costDifference: this.calculateCostDifference(machine, 'dexter'),
            migrationComplexity: this.getMigrationComplexity(machine, 'dexter')
          },
          other: {
            model: "Speed Queen Front Load",
            advantages: [
              "Lower upfront cost",
              "Simpler operation",
              "Widely available service"
            ],
            disadvantages: [
              "Lower extraction speeds",
              "Less programmability",
              "Basic connectivity options"
            ],
            costDifference: "-$8,000 to -$12,000"
          }
        },
        businessCase: {
          stayWithContinental: this.getContinentalBusinessCase(machine),
          switchToDexter: this.getDexterBusinessCase(machine),
          hybridApproach: this.getHybridBusinessCase(machine)
        },
        ryanRecommendation: this.generateRyanRecommendation(machine)
      };

      comparisons.push(comparison);
    }

    return comparisons;
  }

  private getDexterAlternative(machine: ContinentalMachine): string {
    if (machine.specifications.capacity <= 40) return "Dexter T-450 X-Series";
    if (machine.specifications.capacity <= 60) return "Dexter T-600 X-Series";
    return "Dexter T-900 Mega Load";
  }

  private getDexterAdvantages(machine: ContinentalMachine): string[] {
    const baseAdvantages = [
      "DexterLive connectivity for remote monitoring",
      "Advanced moisture detection saves 13% dry time",
      "Intuitive touchscreen interface",
      "Better integration with LaundryIQ platform"
    ];

    if (machine.performance.efficiency < 85) {
      baseAdvantages.push("Higher efficiency ratings", "Better energy consumption");
    }

    if (machine.currentMetrics.unbalanceLevel > 0.1) {
      baseAdvantages.push("Superior balance control", "Smoother operation");
    }

    return baseAdvantages;
  }

  private getDexterDisadvantages(machine: ContinentalMachine): string[] {
    return [
      "Higher upfront investment than Continental",
      "Different programming interface (learning curve)",
      "May require different service technician training"
    ];
  }

  private calculateCostDifference(machine: ContinentalMachine, competitor: string): string {
    // Simulate cost calculations based on machine capacity
    const capacity = machine.specifications.capacity;
    if (competitor === 'dexter') {
      if (capacity <= 40) return "+$3,000 to +$5,000";
      if (capacity <= 60) return "+$4,000 to +$7,000";
      return "+$6,000 to +$9,000";
    }
    return "Cost calculation unavailable";
  }

  private getMigrationComplexity(machine: ContinentalMachine, competitor: string): string {
    if (competitor === 'dexter') {
      return "Medium - Different control systems but similar operational concepts";
    }
    return "Low to Medium";
  }

  private getContinentalBusinessCase(machine: ContinentalMachine): string {
    let baseCase = `Keep existing ${machine.model} - `;
    
    if (machine.performance.efficiency > 85) {
      baseCase += "High-performing machine with good ROI remaining. ";
    } else {
      baseCase += "Machine showing age but still functional. ";
    }

    baseCase += `Optimize current settings for ${Math.round((95 - machine.performance.efficiency) * 0.8)}% efficiency improvement. `;
    baseCase += `Estimated additional lifespan: ${machine.performance.maintenanceScore > 85 ? "3-5 years" : "1-3 years"}.`;

    return baseCase;
  }

  private getDexterBusinessCase(machine: ContinentalMachine): string {
    const efficiencyGain = Math.min(15, (95 - machine.performance.efficiency) * 1.2);
    const monthlySavings = Math.round(efficiencyGain * 45);
    
    return `Replace with Dexter alternative - ${Math.round(efficiencyGain)}% efficiency improvement, ` +
           `$${monthlySavings}/month operational savings, advanced connectivity features, ` +
           `better integration with LaundryIQ platform. ROI in ${Math.round(24 - (efficiencyGain * 0.8))} months.`;
  }

  private getHybridBusinessCase(machine: ContinentalMachine): string {
    return `Hybrid approach - Optimize existing Continental for immediate gains, ` +
           `plan Dexter upgrade in ${machine.performance.efficiency > 85 ? "2-3 years" : "12-18 months"}. ` +
           `Maximize current investment while building toward superior technology.`;
  }

  private generateRyanRecommendation(machine: ContinentalMachine): string {
    if (machine.performance.efficiency < 82) {
      return `REPLACE: This ${machine.model} is showing clear signs of decline. ` +
             `The business case for Dexter upgrade is compelling - ` +
             `position this as proactive equipment management preventing costly downtime.`;
    } else if (machine.performance.efficiency < 87) {
      return `OPTIMIZE THEN PLAN: Current machine has life left but upgrade path is clear. ` +
             `Implement AI optimizations now, plan Dexter migration for maximum trade-in value.`;
    } else {
      return `OPTIMIZE AND MONITOR: This is a well-performing Continental. ` +
             `Focus on optimization and use as benchmark for other locations. ` +
             `Consider X-Series connectivity upgrade for enhanced monitoring.`;
    }
  }

  public async generateUnifiedSalesStrategy(): Promise<any> {
    const fleetComparison = await this.generateComprehensiveComparison();
    
    const replaceNow = fleetComparison.filter(c => c.ryanRecommendation.startsWith('REPLACE')).length;
    const optimizeThenPlan = fleetComparison.filter(c => c.ryanRecommendation.startsWith('OPTIMIZE THEN')).length;
    const optimizeAndMonitor = fleetComparison.filter(c => c.ryanRecommendation.startsWith('OPTIMIZE AND')).length;

    return {
      fleetStatus: {
        totalContinentalMachines: fleetComparison.length,
        replaceImmediately: replaceNow,
        optimizeThenUpgrade: optimizeThenPlan,
        optimizeAndMonitor: optimizeAndMonitor
      },
      salesOpportunity: {
        immediateReplacements: `$${(replaceNow * 52000).toLocaleString()}`,
        plannedUpgrades: `$${(optimizeThenPlan * 48000).toLocaleString()}`,
        connectivityUpgrades: `$${(optimizeAndMonitor * 8500).toLocaleString()}`,
        totalOpportunity: `$${((replaceNow * 52000) + (optimizeThenPlan * 48000) + (optimizeAndMonitor * 8500)).toLocaleString()}`
      },
      strategicPositioning: {
        dexterAdvantages: [
          "Superior connectivity and remote monitoring",
          "Better integration with LaundryIQ AI platform",
          "Advanced moisture detection technology",
          "Intuitive user interface reduces training costs"
        ],
        continentalRetention: [
          "Proven reliability in existing installations",
          "Staff familiarity reduces operational risk",
          "Optimization can extend useful life 2-3 years",
          "Good performance machines don't require immediate replacement"
        ],
        hybridStrategy: [
          "Replace underperforming Continental machines with Dexter",
          "Optimize high-performing Continental machines",
          "Use mixed fleet approach to minimize disruption",
          "Plan systematic migration over 18-24 months"
        ]
      },
      ryanSalesAngles: [
        "Position as strategic fleet optimization, not equipment replacement",
        "Use AI data to justify every recommendation with ROI calculations",
        "Emphasize prevention of downtime vs reaction to failures",
        "Show how mixed fleet provides operational flexibility",
        "Demonstrate LaundryIQ value through predictive maintenance"
      ]
    };
  }
}

export const continentalEngine = new ContinentalIntegrationEngine();

export function registerContinentalRoutes(app: any) {
  app.get('/api/continental-fleet-comparison', async (req: Request, res: Response) => {
    try {
      const comparison = await continentalEngine.generateComprehensiveComparison();
      res.json(comparison);
    } catch (error) {
      res.status(500).json({ error: 'Continental comparison failed' });
    }
  });

  app.get('/api/unified-sales-strategy', async (req: Request, res: Response) => {
    try {
      const strategy = await continentalEngine.generateUnifiedSalesStrategy();
      res.json(strategy);
    } catch (error) {
      res.status(500).json({ error: 'Sales strategy generation failed' });
    }
  });
}