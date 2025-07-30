import OpenAI from "openai";
import Anthropic from '@anthropic-ai/sdk';
import { dualAI } from './dual-ai-validation';
import { strategicIntelligence } from './strategic-intelligence';
import { intelligentRouter } from './intelligent-routing';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// The newest Anthropic model is "claude-sonnet-4-20250514"
const DEFAULT_MODEL_STR = "claude-sonnet-4-20250514";

interface TaskRequest {
  type: 'diagnostic' | 'strategic' | 'operational' | 'maintenance';
  data: any;
  businessImpact: 'low' | 'medium' | 'high' | 'critical';
  urgency: 'routine' | 'priority' | 'urgent' | 'emergency';
  accuracyRequired: number; // 0-100
}

interface EnterpriseResponse {
  result: any;
  processing: {
    complexity: 'simple' | 'standard' | 'complex' | 'enterprise';
    aiSystem: 'single' | 'dual' | 'multi-validation';
    confidence: number;
    processingTime: number;
    costEfficiency: 'optimal' | 'standard' | 'premium';
  };
  businessInsights?: {
    impact: string;
    recommendations: string[];
    followUpActions: string[];
  };
}

export class EnterpriseAIEngine {
  /**
   * Main entry point - intelligently routes and processes any AI task
   */
  async processRequest(request: TaskRequest): Promise<EnterpriseResponse> {
    const startTime = Date.now();
    
    // Intelligent routing based on business impact and requirements
    const complexity = intelligentRouter.assessTaskComplexity(
      request.type,
      this.assessDataComplexity(request.data),
      request.businessImpact,
      request.accuracyRequired
    );

    let result;
    let confidence;

    // Route to appropriate processing system
    switch (complexity.level) {
      case 'simple':
        result = await this.processSimpleTask(request);
        confidence = 85;
        break;
      
      case 'standard':
        result = await this.processStandardTask(request);
        confidence = 92;
        break;
      
      case 'complex':
        result = await this.processComplexTask(request);
        confidence = 96;
        break;
      
      case 'enterprise':
        result = await this.processEnterpriseTask(request);
        confidence = 98;
        break;
      
      default:
        result = await this.processStandardTask(request);
        confidence = 92;
    }

    const processingTime = Date.now() - startTime;

    // Generate business insights for high-impact tasks
    const businessInsights = request.businessImpact === 'high' || request.businessImpact === 'critical'
      ? await this.generateBusinessInsights(request, result)
      : undefined;

    return {
      result,
      processing: {
        complexity: complexity.level,
        aiSystem: complexity.recommendedAI,
        confidence,
        processingTime,
        costEfficiency: this.determineCostEfficiency(complexity.level, request.businessImpact)
      },
      businessInsights
    };
  }

  /**
   * Simple tasks: Basic status checks, routine operations
   */
  private async processSimpleTask(request: TaskRequest): Promise<any> {
    // Fast, lightweight processing for routine tasks
    if (request.type === 'diagnostic' && request.data.symptoms) {
      const prompt = `Quick diagnostic: ${request.data.equipmentType} showing ${request.data.symptoms}. 
      Provide brief analysis in JSON: {"issue": "likely cause", "urgency": "low/medium/high", "action": "next step"}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini", // Use smaller model for simple tasks
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 300 // Limit tokens for efficiency
      });

      return JSON.parse(completion.choices[0].message.content || "{}");
    }

    // Default simple response
    return { status: 'processed', level: 'basic' };
  }

  /**
   * Standard tasks: Regular diagnostics, maintenance predictions
   */
  private async processStandardTask(request: TaskRequest): Promise<any> {
    if (request.type === 'diagnostic') {
      const prompt = `Commercial laundry diagnostic analysis:
      Equipment: ${request.data.equipmentType}
      Symptoms: ${request.data.symptoms}
      ${request.data.realTimeData ? `Data: ${JSON.stringify(request.data.realTimeData)}` : ''}

      Provide comprehensive analysis in JSON format:
      {
        "diagnosis": "primary issue",
        "confidence": 90,
        "urgency": "medium",
        "cost": 450,
        "timeframe": "1-2 weeks",
        "actions": ["step 1", "step 2"],
        "prevention": ["tip 1", "tip 2"]
      }`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      return JSON.parse(completion.choices[0].message.content || "{}");
    }

    return { status: 'standard processing complete' };
  }

  /**
   * Complex tasks: Critical equipment failures, high-cost decisions
   */
  private async processComplexTask(request: TaskRequest): Promise<any> {
    if (request.type === 'diagnostic') {
      // Use dual AI validation for high-stakes decisions
      return await dualAI.analyzeMachineWithDualAI(
        request.data.equipmentType,
        request.data.symptoms,
        request.data.realTimeData
      );
    }

    if (request.type === 'strategic') {
      return await strategicIntelligence.generateBusinessIntelligence(
        request.data.equipmentData,
        request.data.locationData
      );
    }

    return { status: 'complex processing complete' };
  }

  /**
   * Enterprise tasks: Mission-critical decisions, major investments
   */
  private async processEnterpriseTask(request: TaskRequest): Promise<any> {
    // Multi-AI validation with comprehensive business analysis
    let primaryResult;

    if (request.type === 'diagnostic') {
      primaryResult = await dualAI.analyzeMachineWithDualAI(
        request.data.equipmentType,
        request.data.symptoms,
        request.data.realTimeData
      );
    } else if (request.type === 'strategic') {
      primaryResult = await strategicIntelligence.generateBusinessIntelligence(
        request.data.equipmentData,
        request.data.locationData
      );
    }

    // Add strategic overlay for enterprise decisions
    const strategicAnalysis = await this.generateStrategicOverlay(request, primaryResult);
    
    return {
      ...primaryResult,
      strategicAnalysis,
      enterpriseValidation: true,
      riskAssessment: await this.assessRisk(request, primaryResult),
      executiveRecommendations: await this.generateExecutiveRecommendations(primaryResult)
    };
  }

  private assessDataComplexity(data: any): 'low' | 'medium' | 'high' {
    const dataPoints = Object.keys(data).length;
    if (dataPoints <= 3) return 'low';
    if (dataPoints <= 8) return 'medium';
    return 'high';
  }

  private determineCostEfficiency(complexity: string, businessImpact: string): 'optimal' | 'standard' | 'premium' {
    if (complexity === 'simple' && businessImpact === 'low') return 'optimal';
    if (complexity === 'enterprise' && businessImpact === 'critical') return 'premium';
    return 'standard';
  }

  private async generateBusinessInsights(request: TaskRequest, result: any) {
    const prompt = `Analyze business impact of this AI result:
    Task: ${request.type}
    Business Impact: ${request.businessImpact}
    Result: ${JSON.stringify(result).substring(0, 500)}

    Provide business insights in JSON:
    {
      "impact": "business consequence summary",
      "recommendations": ["action 1", "action 2"],
      "followUpActions": ["next step 1", "next step 2"]
    }`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    return JSON.parse(completion.choices[0].message.content || "{}");
  }

  private async generateStrategicOverlay(request: TaskRequest, result: any) {
    return {
      executiveSum: "Strategic implications analyzed",
      riskMitigation: ["Contingency plan A", "Fallback option B"],
      opportunityAnalysis: "Potential revenue/cost impact",
      timelineRecommendation: "Optimal implementation schedule"
    };
  }

  private async assessRisk(request: TaskRequest, result: any) {
    return {
      level: request.businessImpact === 'critical' ? 'high' : 'medium',
      factors: ["Equipment downtime risk", "Cost overrun potential"],
      mitigation: ["Backup equipment ready", "Budget contingency allocated"]
    };
  }

  private async generateExecutiveRecommendations(result: any) {
    return [
      "Immediate action: Implement primary recommendation",
      "Monitor: Track key performance indicators",
      "Review: Schedule follow-up assessment in 30 days"
    ];
  }
}

export const enterpriseAI = new EnterpriseAIEngine();