import OpenAI from "openai";
import { db } from "./db";
import { transactions } from "@shared/schema";
import { sql, gte } from "drizzle-orm";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface MaintenanceAlert {
  machineId: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  predictedFailureDate: string;
  confidence: number;
  estimatedDowntime: number; // hours
  revenueloss: number;
  recommendedAction: string;
  partsNeeded: string[];
  costToFix: number;
  costOfFailure: number;
}

export interface RevenueOptimization {
  currentMonthlyRevenue: number;
  potentialIncrease: number;
  recommendations: {
    category: string;
    action: string;
    impact: string;
    implementationCost: number;
    monthlyGain: number;
  }[];
}

export class PredictiveMaintenance {
  
  static async analyzeEquipmentHealth(): Promise<MaintenanceAlert[]> {
    const equipmentData = [
      {
        id: 'W-001',
        type: 'washer',
        brand: 'Speed Queen',
        model: 'SC60',
        age: 5,
        usageHours: 8500,
        lastService: '2024-01-15',
        recentIssues: ['slight vibration increase', 'longer fill times'],
        dailyUsage: 18,
        efficiency: 77
      },
      {
        id: 'W-002', 
        type: 'washer',
        brand: 'Huebsch',
        model: 'HX40',
        age: 3,
        usageHours: 5200,
        lastService: '2024-03-01',
        recentIssues: [],
        dailyUsage: 22,
        efficiency: 84
      },
      {
        id: 'D-001',
        type: 'dryer',
        brand: 'Speed Queen', 
        model: 'ST50',
        age: 6,
        usageHours: 9200,
        lastService: '2024-02-10',
        recentIssues: ['temperature fluctuations', 'longer dry times'],
        dailyUsage: 16,
        efficiency: 74
      },
      {
        id: 'D-002',
        type: 'dryer',
        brand: 'Huebsch',
        model: 'JT0300', 
        age: 4,
        usageHours: 6800,
        lastService: '2024-01-20',
        recentIssues: ['minor belt noise'],
        dailyUsage: 20,
        efficiency: 80
      }
    ];

    const prompt = `As a commercial laundry equipment expert, analyze this fleet data and predict maintenance needs with business impact focus:

Equipment Fleet Analysis:
${equipmentData.map(m => `
${m.id} (${m.brand} ${m.model} ${m.type}):
- Age: ${m.age} years, Usage: ${m.usageHours} hours
- Daily cycles: ${m.dailyUsage}, Efficiency: ${m.efficiency}%
- Last service: ${m.lastService}
- Recent issues: ${m.recentIssues.join(', ') || 'None'}
`).join('')}

For each machine, predict:
1. Failure probability and timeline (next 90 days)
2. Business impact (daily revenue loss if down)
3. Preventive vs reactive maintenance costs
4. Specific parts likely to fail
5. Optimal maintenance timing

Revenue context: Each machine generates ~$45-85/day when operational.

Format as JSON array with fields: machineId, priority, predictedFailureDate, confidence, estimatedDowntime, revenueloss, recommendedAction, partsNeeded, costToFix, costOfFailure`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // Latest model as per guidelines
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.2,
      });

      const result = JSON.parse(response.choices[0].message.content || '{"alerts": []}');
      return result.alerts || [];
      
    } catch (error) {
      console.error('Predictive maintenance analysis failed:', error);
      return [];
    }
  }

  static async optimizeRevenue(): Promise<RevenueOptimization> {
    try {
      // Get real revenue data from last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const revenueData = await db
        .select({
          total: sql<number>`SUM(CAST(${transactions.total} AS DECIMAL))`
        })
        .from(transactions)
        .where(gte(transactions.createdAt, thirtyDaysAgo));

      const currentRevenue = (revenueData[0]?.total || 0) / 100; // Convert from cents
      const monthlyRevenue = currentRevenue * (30 / 30); // Extrapolate to monthly

      const prompt = `As a commercial laundry business consultant, analyze this laundromat's performance and identify revenue optimization opportunities:

Current Business Metrics:
- Monthly Revenue: $${monthlyRevenue.toFixed(2)}
- Equipment: 2 washers, 2 dryers (mixed age fleet)
- Location: Urban commercial area
- Operating Hours: 6 AM - 10 PM daily
- Current efficiency issues noted in equipment

Analyze and recommend:
1. Pricing optimization strategies
2. Operational efficiency improvements  
3. Customer retention/acquisition tactics
4. New revenue streams
5. Equipment utilization optimization
6. Cost reduction opportunities

For each recommendation, provide:
- Implementation cost
- Expected monthly revenue increase
- Timeline to see results
- Risk assessment

Format as JSON with: currentMonthlyRevenue, potentialIncrease, recommendations array with category, action, impact, implementationCost, monthlyGain`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      return {
        currentMonthlyRevenue: monthlyRevenue,
        potentialIncrease: result.potentialIncrease || 0,
        recommendations: result.recommendations || []
      };
      
    } catch (error) {
      console.error('Revenue optimization failed:', error);
      return {
        currentMonthlyRevenue: 0,
        potentialIncrease: 0,
        recommendations: []
      };
    }
  }

  static async generateBusinessInsights() {
    try {
      const [maintenanceAlerts, revenueOptimization] = await Promise.all([
        this.analyzeEquipmentHealth(),
        this.optimizeRevenue()
      ]);

      // Calculate total potential savings
      const maintenanceSavings = maintenanceAlerts.reduce((sum, alert) => {
        return sum + (alert.costOfFailure - alert.costToFix);
      }, 0);

      const revenueGains = revenueOptimization.recommendations.reduce((sum, rec) => {
        return sum + rec.monthlyGain;
      }, 0);

      return {
        maintenanceAlerts,
        revenueOptimization,
        totalMonthlySavings: maintenanceSavings + revenueGains,
        roiProjection: {
          softwareCost: 149, // Monthly LaundryIQ cost
          totalBenefit: maintenanceSavings + revenueGains,
          roi: ((maintenanceSavings + revenueGains - 149) / 149) * 100
        }
      };
      
    } catch (error) {
      console.error('Business insights generation failed:', error);
      return null;
    }
  }
}