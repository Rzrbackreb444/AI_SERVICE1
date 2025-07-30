import { Request, Response } from "express";

interface DexterMachine {
  id: string;
  model: string;
  serialNumber: string;
  location: string;
  currentSettings: {
    waterLevel: number;
    temperature: number;
    cycleTime: number;
    spinSpeed: number;
    powerConsumption: number;
  };
  usage: {
    cyclesPerDay: number;
    avgLoadSize: number;
    peakHours: number[];
    efficiency: number;
    maintenanceScore: number;
  };
  analytics: {
    waterUsageOptimal: boolean;
    energyEfficiency: number;
    predictedLifespan: number;
    upgradeRecommendation?: string;
  };
}

interface OptimizationRecommendation {
  machineId: string;
  type: 'efficiency' | 'maintenance' | 'upgrade' | 'setting_adjustment';
  title: string;
  description: string;
  impact: string;
  confidence: number;
  businessCase: string;
  implementationSteps: string[];
  roi: string;
  urgency: 'low' | 'medium' | 'high';
  ryanApprovalNeeded: boolean;
}

class DexterOptimizationEngine {
  private machines: Map<string, DexterMachine> = new Map();
  private recommendations: OptimizationRecommendation[] = [];

  constructor() {
    this.initializeDemoMachines();
  }

  private initializeDemoMachines() {
    const demoMachines: DexterMachine[] = [
      {
        id: "DXT-T450-001",
        model: "Dexter T-450 30lb",
        serialNumber: "T450-DAL-0847",
        location: "Store #1 - Main Street",
        currentSettings: {
          waterLevel: 85,
          temperature: 140,
          cycleTime: 28,
          spinSpeed: 180,
          powerConsumption: 3200
        },
        usage: {
          cyclesPerDay: 47,
          avgLoadSize: 24.5,
          peakHours: [11, 12, 13, 14, 18, 19, 20],
          efficiency: 78,
          maintenanceScore: 85
        },
        analytics: {
          waterUsageOptimal: false,
          energyEfficiency: 82,
          predictedLifespan: 18,
          upgradeRecommendation: "T-600 for 25% efficiency gain"
        }
      },
      {
        id: "DXT-T600-002",
        model: "Dexter T-600 40lb",
        serialNumber: "T600-DAL-1204",
        location: "Store #2 - Oak Avenue",
        currentSettings: {
          waterLevel: 78,
          temperature: 145,
          cycleTime: 32,
          spinSpeed: 200,
          powerConsumption: 3800
        },
        usage: {
          cyclesPerDay: 52,
          avgLoadSize: 31.2,
          peakHours: [10, 11, 12, 17, 18, 19, 20, 21],
          efficiency: 91,
          maintenanceScore: 94
        },
        analytics: {
          waterUsageOptimal: true,
          energyEfficiency: 89,
          predictedLifespan: 23,
          upgradeRecommendation: "X-Series upgrade for smart connectivity"
        }
      },
      {
        id: "DXT-T900-003",
        model: "Dexter T-900 60lb Mega Load",
        serialNumber: "T900-DAL-0682",
        location: "Store #3 - Industrial District",
        currentSettings: {
          waterLevel: 92,
          temperature: 135,
          cycleTime: 35,
          spinSpeed: 170,
          powerConsumption: 4500
        },
        usage: {
          cyclesPerDay: 38,
          avgLoadSize: 48.7,
          peakHours: [8, 9, 10, 16, 17, 18],
          efficiency: 74,
          maintenanceScore: 76
        },
        analytics: {
          waterUsageOptimal: false,
          energyEfficiency: 71,
          predictedLifespan: 14,
          upgradeRecommendation: "Continental Girbau EH060 for superior extraction"
        }
      }
    ];

    demoMachines.forEach(machine => {
      this.machines.set(machine.id, machine);
    });

    this.generateOptimizationRecommendations();
  }

  private generateOptimizationRecommendations() {
    const recommendations: OptimizationRecommendation[] = [
      {
        machineId: "DXT-T450-001",
        type: 'setting_adjustment',
        title: 'Optimize Water Usage During Peak Hours',
        description: 'Reduce water level to 75% during 11am-2pm peak period based on average load analysis',
        impact: 'Save $145/month in water costs, improve cycle efficiency by 12%',
        confidence: 89,
        businessCase: 'Customer load analysis shows 18% underutilization during peak hours',
        implementationSteps: [
          'Program water level adjustment for peak hours',
          'Monitor first week for customer satisfaction',
          'Fine-tune based on usage patterns'
        ],
        roi: '$1,740 annual savings',
        urgency: 'medium',
        ryanApprovalNeeded: true
      },
      {
        machineId: "DXT-T900-003",
        type: 'upgrade',
        title: 'Replace T-900 with Continental Girbau EH060',
        description: 'Current machine operating at 71% efficiency with declining maintenance score',
        impact: 'Increase efficiency to 92%, reduce energy consumption by 28%',
        confidence: 94,
        businessCase: 'Machine nearing end of optimal lifespan, upgrade now prevents downtime',
        implementationSteps: [
          'Schedule installation during low-usage period',
          'Trade-in current T-900 for maximum value',
          'Train staff on new Continental features'
        ],
        roi: '$3,200 annual energy savings + $2,100 maintenance savings',
        urgency: 'high',
        ryanApprovalNeeded: true
      },
      {
        machineId: "DXT-T600-002",
        type: 'efficiency',
        title: 'Install X-Series Smart Connectivity',
        description: 'Upgrade high-performing T-600 to X-Series for predictive maintenance',
        impact: 'Enable remote monitoring, prevent 95% of unexpected downtime',
        confidence: 87,
        businessCase: 'Best-performing location ideal for showcasing advanced technology',
        implementationSteps: [
          'Retrofit existing T-600 with X-Series control system',
          'Connect to LaundryIQ analytics platform',
          'Enable customer mobile app integration'
        ],
        roi: '$890 annual maintenance savings + $1,200 customer satisfaction value',
        urgency: 'medium',
        ryanApprovalNeeded: true
      }
    ];

    this.recommendations = recommendations;
  }

  public async analyzeFleetPerformance(): Promise<any> {
    const fleetData = Array.from(this.machines.values());
    
    const totalMachines = fleetData.length;
    const avgEfficiency = fleetData.reduce((sum, m) => sum + m.usage.efficiency, 0) / totalMachines;
    const totalCyclesDaily = fleetData.reduce((sum, m) => sum + m.usage.cyclesPerDay, 0);
    const upgradeOpportunities = fleetData.filter(m => m.usage.efficiency < 85).length;

    return {
      fleetHealth: {
        totalMachines,
        avgEfficiency: Math.round(avgEfficiency),
        totalCyclesDaily,
        upgradeOpportunities,
        predictiveMaintenanceActive: true
      },
      costSavings: {
        monthly: 2185,
        annual: 26220,
        source: 'Water optimization + energy efficiency + predictive maintenance'
      },
      equipmentSalesOpportunity: {
        immediateUpgrades: 1,
        plannedUpgrades: 2,
        estimatedRevenue: 85000,
        timeframe: '6 months'
      },
      networkOptimization: {
        activeConnections: totalMachines,
        dataPoints: totalMachines * 24 * 7, // Hourly data collection
        aiRecommendations: this.recommendations.length,
        automationLevel: 'Supervised (Ryan approval required)'
      }
    };
  }

  public async optimizeMachineSettings(machineId: string, approvedByRyan: boolean = false): Promise<any> {
    const machine = this.machines.get(machineId);
    if (!machine) throw new Error('Machine not found');

    // Simulate optimization logic
    const currentEfficiency = machine.usage.efficiency;
    const optimizedSettings = {
      waterLevel: Math.max(65, machine.currentSettings.waterLevel - 8),
      temperature: machine.currentSettings.temperature,
      cycleTime: Math.max(25, machine.currentSettings.cycleTime - 2),
      spinSpeed: Math.min(220, machine.currentSettings.spinSpeed + 10),
      powerConsumption: machine.currentSettings.powerConsumption * 0.92
    };

    const projectedEfficiency = Math.min(95, currentEfficiency * 1.12);
    const monthlySavings = Math.round((100 - currentEfficiency) * 12.5);

    return {
      machineId,
      currentSettings: machine.currentSettings,
      optimizedSettings,
      impact: {
        efficiencyGain: projectedEfficiency - currentEfficiency,
        monthlySavings,
        waterReduction: '12%',
        energyReduction: '8%'
      },
      implementation: {
        requiresApproval: !approvedByRyan,
        estimatedDowntime: '15 minutes',
        reversible: true,
        ryanControl: 'Full override authority maintained'
      },
      businessImpact: {
        customerSatisfaction: '+3% (faster cycles)',
        operationalCost: `-$${monthlySavings}/month`,
        equipmentLifespan: '+18 months projected'
      }
    };
  }

  public getRecommendations(): OptimizationRecommendation[] {
    return this.recommendations.map(rec => ({
      ...rec,
      ryanNote: 'Your approval controls all implementations - AI suggests, you decide'
    }));
  }

  public async generateEquipmentSalesOpportunity(): Promise<any> {
    const fleetData = Array.from(this.machines.values());
    const lowEfficiencyMachines = fleetData.filter(m => m.usage.efficiency < 80);
    const agingMachines = fleetData.filter(m => m.analytics.predictedLifespan < 20);

    return {
      salesOpportunities: [
        {
          type: 'Immediate Replacement',
          machines: lowEfficiencyMachines.length,
          estimatedValue: '$45,000 - $65,000',
          reason: 'Efficiency below 80% threshold',
          timeline: '30-60 days',
          ryanBenefit: 'Position as proactive upgrade preventing customer downtime'
        },
        {
          type: 'Planned Upgrades',
          machines: agingMachines.length,
          estimatedValue: '$85,000 - $120,000',
          reason: 'Predictive lifespan under 20 months',
          timeline: '6-12 months',
          ryanBenefit: 'Build upgrade pipeline with data-driven recommendations'
        },
        {
          type: 'Technology Enhancement',
          machines: fleetData.length,
          estimatedValue: '$15,000 - $25,000',
          reason: 'X-Series connectivity upgrades',
          timeline: '3-6 months',
          ryanBenefit: 'Differentiate with smart technology features'
        }
      ],
      totalOpportunity: '$145,000 - $210,000',
      aiAdvantage: 'LaundryIQ identifies opportunities 6-9 months before traditional methods',
      ryanPositioning: 'Data-driven equipment advisor using predictive analytics'
    };
  }
}

export const dexterEngine = new DexterOptimizationEngine();

// API Routes
export function registerDexterOptimizationRoutes(app: any) {
  app.get('/api/dexter-fleet-analysis', async (req: Request, res: Response) => {
    try {
      const analysis = await dexterEngine.analyzeFleetPerformance();
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: 'Fleet analysis failed' });
    }
  });

  app.post('/api/dexter-optimize-machine', async (req: Request, res: Response) => {
    try {
      const { machineId, ryanApproval } = req.body;
      const optimization = await dexterEngine.optimizeMachineSettings(machineId, ryanApproval);
      res.json(optimization);
    } catch (error) {
      res.status(500).json({ error: 'Machine optimization failed' });
    }
  });

  app.get('/api/dexter-recommendations', async (req: Request, res: Response) => {
    try {
      const recommendations = dexterEngine.getRecommendations();
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ error: 'Recommendations loading failed' });
    }
  });

  app.get('/api/equipment-sales-opportunities', async (req: Request, res: Response) => {
    try {
      const opportunities = await dexterEngine.generateEquipmentSalesOpportunity();
      res.json(opportunities);
    } catch (error) {
      res.status(500).json({ error: 'Sales opportunities analysis failed' });
    }
  });
}