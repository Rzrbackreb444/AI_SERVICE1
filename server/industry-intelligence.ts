import OpenAI from "openai";
import { db } from "./db";
import { transactions, customers } from "@shared/schema";
import { sql, gte, desc, eq } from "drizzle-orm";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface IndustryInsight {
  category: string;
  insight: string;
  actionable: string;
  impact: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  implementationCost: number;
  expectedReturn: number;
  timeframe: string;
}

export interface CompetitiveIntelligence {
  localCompetitors: Array<{
    name: string;
    distance: string;
    pricing: string;
    strengths: string[];
    weaknesses: string[];
    threatLevel: 'low' | 'medium' | 'high';
  }>;
  marketOpportunities: string[];
  pricingRecommendations: {
    washPricing: string;
    dryPricing: string;
    servicesPricing: string;
    reasoning: string;
  };
  differentiationStrategies: string[];
}

export interface CustomerBehaviorAnalysis {
  peakHours: string[];
  customerSegments: Array<{
    segment: string;
    percentage: number;
    avgSpend: number;
    frequency: string;
    preferences: string[];
    retentionStrategy: string;
  }>;
  churnRisk: Array<{
    customerId: string;
    riskLevel: number;
    reasons: string[];
    retentionActions: string[];
  }>;
  loyaltyOpportunities: string[];
}

export interface OperationalOptimization {
  staffingRecommendations: {
    peakHours: string[];
    optimalStaffing: number;
    crossTrainingNeeds: string[];
    performanceMetrics: string[];
  };
  utilityOptimization: {
    currentUsage: string;
    potentialSavings: number;
    recommendations: string[];
    implementationSteps: string[];
  };
  maintenanceScheduling: {
    preventiveTasks: Array<{
      task: string;
      frequency: string;
      cost: number;
      businessImpact: string;
    }>;
    seasonalPreparation: string[];
  };
}

export class IndustryIntelligence {
  
  static async generateIndustryInsights(): Promise<IndustryInsight[]> {
    try {
      // Get real business data for context
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const [revenueData, customerData] = await Promise.all([
        db.select({
          total: sql<number>`SUM(CAST(${transactions.total} AS DECIMAL))`,
          count: sql<number>`COUNT(*)`
        })
        .from(transactions)
        .where(gte(transactions.createdAt, thirtyDaysAgo)),
        
        db.select({
          totalCustomers: sql<number>`COUNT(DISTINCT ${customers.id})`,
          avgSpend: sql<number>`AVG(CAST(${customers.totalSpent} AS DECIMAL))`
        })
        .from(customers)
      ]);

      const monthlyRevenue = (revenueData[0]?.total || 0) / 100;
      const transactionCount = revenueData[0]?.count || 0;
      const customerCount = customerData[0]?.totalCustomers || 0;
      const avgCustomerSpend = (customerData[0]?.avgSpend || 0) / 100;

      const prompt = `As a commercial laundry industry expert with 30+ years of experience, analyze this laundromat's performance and provide strategic insights that can transform their business:

CURRENT BUSINESS METRICS:
- Monthly Revenue: $${monthlyRevenue.toFixed(2)}
- Transaction Count: ${transactionCount}
- Customer Base: ${customerCount} active customers
- Average Customer Spend: $${avgCustomerSpend.toFixed(2)}

INDUSTRY CONTEXT:
- National average laundromat revenue: $15,000-$300,000 annually
- Industry growth rate: 3-5% annually
- Technology adoption: Still very low across industry
- Customer expectations: Convenience, cleanliness, efficiency
- Major pain points: Equipment breakdowns, utility costs, labor issues

Provide 8-10 strategic insights covering:
1. Revenue optimization opportunities
2. Operational efficiency improvements
3. Customer experience enhancements
4. Technology integration benefits
5. Market positioning strategies
6. Cost reduction opportunities
7. Service expansion possibilities
8. Competitive advantages to develop

For each insight, provide:
- Specific actionable recommendation
- Expected business impact
- Implementation timeline
- Investment required
- Priority level (low/medium/high/critical)

Format as JSON array with: category, insight, actionable, impact, urgency, implementationCost, expectedReturn, timeframe`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // Latest model per guidelines
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0].message.content || '{"insights": []}');
      return result.insights || [];
      
    } catch (error) {
      console.error('Industry insights generation failed:', error);
      return [];
    }
  }

  static async analyzeCompetitiveLandscape(location?: string): Promise<CompetitiveIntelligence> {
    try {
      const prompt = `As a commercial laundry market analyst, provide competitive intelligence for a laundromat business${location ? ` located in ${location}` : ''}:

ANALYSIS REQUIRED:
1. Local competitive landscape assessment
2. Market opportunities identification
3. Pricing strategy recommendations
4. Differentiation strategies

Consider these factors:
- Typical laundromat density in urban/suburban areas
- Common pricing structures ($2-6 wash, $0.25-0.50/min dry)
- Service differentiation opportunities
- Technology adoption gaps in the industry
- Customer pain points competitors aren't addressing

Provide comprehensive competitive analysis including:
- Local competitor profiles with strengths/weaknesses
- Market gap opportunities
- Optimal pricing strategies
- Unique value propositions to develop
- Service expansion opportunities

Format as JSON with: localCompetitors array, marketOpportunities array, pricingRecommendations object, differentiationStrategies array`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        localCompetitors: result.localCompetitors || [],
        marketOpportunities: result.marketOpportunities || [],
        pricingRecommendations: result.pricingRecommendations || {},
        differentiationStrategies: result.differentiationStrategies || []
      };
      
    } catch (error) {
      console.error('Competitive analysis failed:', error);
      return {
        localCompetitors: [],
        marketOpportunities: [],
        pricingRecommendations: {
          washPricing: "Data unavailable",
          dryPricing: "Data unavailable", 
          servicesPricing: "Data unavailable",
          reasoning: "Analysis failed"
        },
        differentiationStrategies: []
      };
    }
  }

  static async analyzeCustomerBehavior(): Promise<CustomerBehaviorAnalysis> {
    try {
      // Get real customer data
      const [customerSegments, recentTransactions] = await Promise.all([
        db.select({
          id: customers.id,
          totalSpent: customers.totalSpent,
          loyaltyPoints: customers.loyaltyPoints,
          lastVisit: customers.lastVisit
        })
        .from(customers)
        .orderBy(desc(customers.totalSpent))
        .limit(50),
        
        db.select()
        .from(transactions)
        .orderBy(desc(transactions.createdAt))
        .limit(100)
      ]);

      const customerData = customerSegments.map(c => ({
        spend: (Number(c.totalSpent) || 0) / 100,
        points: Number(c.loyaltyPoints) || 0,
        lastVisit: c.lastVisit || new Date()
      }));

      const transactionData = recentTransactions.map(t => ({
        amount: t.total / 100,
        timestamp: t.createdAt,
        customerId: t.customerId
      }));

      const prompt = `As a customer behavior analyst specializing in laundromat businesses, analyze this customer data and provide actionable insights:

CUSTOMER DATA SAMPLE:
Customer Spending Patterns:
${customerData.slice(0, 10).map(c => `- Customer: $${c.spend} total, ${c.points} points, last visit: ${c.lastVisit}`).join('\n')}

Recent Transaction Patterns:
${transactionData.slice(0, 15).map(t => `- $${t.amount} at ${new Date(t.timestamp).toLocaleString()}`).join('\n')}

ANALYSIS REQUIREMENTS:
1. Customer segmentation (high-value, regular, occasional, at-risk)
2. Peak hour identification from transaction patterns
3. Churn risk assessment
4. Loyalty program optimization opportunities
5. Revenue per customer optimization
6. Frequency and retention patterns

Provide insights on:
- Customer behavior patterns and motivations
- Optimal peak hour staffing and operations
- Churn prevention strategies
- Customer lifetime value optimization
- Service personalization opportunities
- Loyalty program enhancements

Format as JSON with: peakHours array, customerSegments array with (segment, percentage, avgSpend, frequency, preferences, retentionStrategy), churnRisk array, loyaltyOpportunities array`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        peakHours: result.peakHours || [],
        customerSegments: result.customerSegments || [],
        churnRisk: result.churnRisk || [],
        loyaltyOpportunities: result.loyaltyOpportunities || []
      };
      
    } catch (error) {
      console.error('Customer behavior analysis failed:', error);
      return {
        peakHours: [],
        customerSegments: [],
        churnRisk: [],
        loyaltyOpportunities: []
      };
    }
  }

  static async optimizeOperations(): Promise<OperationalOptimization> {
    try {
      const prompt = `As an operational efficiency expert for commercial laundromats, provide comprehensive optimization recommendations:

OPERATIONAL AREAS TO ANALYZE:
1. Staffing optimization and scheduling
2. Utility cost reduction strategies
3. Preventive maintenance scheduling
4. Equipment utilization optimization
5. Customer flow management
6. Inventory and supply management

INDUSTRY BENCHMARKS:
- Labor costs: 25-35% of revenue
- Utility costs: 20-30% of revenue
- Equipment utilization: Target 70-80% during peak hours
- Preventive maintenance: 2-5% of revenue annually
- Customer service standards: <2 minute wait times

Provide specific recommendations for:
- Optimal staffing levels by hour/day
- Cross-training programs for efficiency
- Utility conservation strategies with measurable savings
- Maintenance scheduling to prevent breakdowns
- Performance metrics to track and improve
- Seasonal preparation and adjustments

Format as JSON with: staffingRecommendations object, utilityOptimization object, maintenanceScheduling object`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        staffingRecommendations: result.staffingRecommendations || {},
        utilityOptimization: result.utilityOptimization || {},
        maintenanceScheduling: result.maintenanceScheduling || {}
      };
      
    } catch (error) {
      console.error('Operations optimization failed:', error);
      return {
        staffingRecommendations: {
          peakHours: [],
          optimalStaffing: 0,
          crossTrainingNeeds: [],
          performanceMetrics: []
        },
        utilityOptimization: {
          currentUsage: "Data unavailable",
          potentialSavings: 0,
          recommendations: [],
          implementationSteps: []
        },
        maintenanceScheduling: {
          preventiveTasks: [],
          seasonalPreparation: []
        }
      };
    }
  }

  static async generateComprehensiveIntelligence() {
    try {
      console.log('🧠 Generating comprehensive industry intelligence...');
      
      const [insights, competitive, customerBehavior, operations] = await Promise.all([
        this.generateIndustryInsights(),
        this.analyzeCompetitiveLandscape(),
        this.analyzeCustomerBehavior(),
        this.optimizeOperations()
      ]);

      const totalPotentialIncrease = insights.reduce((sum, insight) => {
        return sum + (Number(insight.expectedReturn) || 0);
      }, 0);

      return {
        industryInsights: insights,
        competitiveIntelligence: competitive,
        customerBehavior: customerBehavior,
        operationalOptimization: operations,
        summary: {
          totalRecommendations: insights.length,
          totalPotentialIncrease,
          criticalActions: insights.filter(i => i.urgency === 'critical').length,
          implementationTimeframe: '90 days for full deployment'
        }
      };
      
    } catch (error) {
      console.error('Comprehensive intelligence generation failed:', error);
      return null;
    }
  }
}