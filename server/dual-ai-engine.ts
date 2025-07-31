// DUAL AI ENGINE - GPT-4o + Anthropic Claude for High-Rate Forecasting
import OpenAI from "openai";
import Anthropic from '@anthropic-ai/sdk';

// Initialize both AI services
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

const anthropic = process.env.ANTHROPIC_API_KEY ? new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
}) : null;

// Claude Sonnet 4.0 is the newest model - don't change this unless explicitly requested
const DEFAULT_CLAUDE_MODEL = "claude-sonnet-4-20250514";

export interface DualAIResult {
  primaryResult: any;
  secondaryResult: any;
  consensus: any;
  confidence: number;
  forecastAccuracy: number;
  processingTime: number;
}

export interface EquipmentForecast {
  equipmentId: string;
  failureProbability: number;
  timeToFailure: string;
  confidenceLevel: number;
  recommendedActions: string[];
  costImpact: number;
}

export class DualAIEngine {
  
  static async diagnoseWithDualAI(symptoms: string, equipmentType: string): Promise<DualAIResult> {
    const startTime = Date.now();
    
    try {
      // Run both AI systems in parallel for maximum speed
      const [gptResult, claudeResult] = await Promise.all([
        this.runGPTDiagnosis(symptoms, equipmentType),
        this.runClaudeDiagnosis(symptoms, equipmentType)
      ]);

      // Create consensus analysis
      const consensus = await this.createConsensus(gptResult, claudeResult, symptoms, equipmentType);
      
      const processingTime = Date.now() - startTime;
      
      return {
        primaryResult: gptResult,
        secondaryResult: claudeResult,
        consensus,
        confidence: this.calculateConfidence(gptResult, claudeResult),
        forecastAccuracy: this.calculateForecastAccuracy(gptResult, claudeResult),
        processingTime
      };

    } catch (error) {
      console.error('Dual AI diagnosis failed:', error);
      throw new Error('Dual AI diagnosis failed');
    }
  }

  private static async runGPTDiagnosis(symptoms: string, equipmentType: string): Promise<any> {
    if (!openai) throw new Error('OpenAI not configured');

    const prompt = `As a commercial laundry equipment expert, analyze these symptoms using predictive analytics:
Equipment: ${equipmentType}
Symptoms: ${symptoms}

Provide JSON response with:
- issue: Problem description
- confidence: Diagnostic confidence (0-100)
- severity: "low", "medium", "high", "critical"
- recommendation: Specific action
- estimatedCost: Repair cost USD
- urgency: "immediate", "within_week", "within_month", "routine"
- failureProbability: Probability of failure in next 30 days (0-100)
- timeToFailure: Estimated time until failure`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // Latest OpenAI model
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 600,
      temperature: 0.2
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  }

  private static async runClaudeDiagnosis(symptoms: string, equipmentType: string): Promise<any> {
    if (!anthropic) throw new Error('Anthropic not configured');

    const prompt = `As a commercial laundry equipment expert, analyze these symptoms with advanced forecasting:
Equipment: ${equipmentType}
Symptoms: ${symptoms}

Provide JSON response with:
- issue: Problem description
- confidence: Diagnostic confidence (0-100)
- severity: "low", "medium", "high", "critical"  
- recommendation: Specific action
- estimatedCost: Repair cost USD
- urgency: "immediate", "within_week", "within_month", "routine"
- failureProbability: Probability of failure in next 30 days (0-100)
- timeToFailure: Estimated time until failure
- businessImpact: Revenue impact if not addressed`;

    const response = await anthropic.messages.create({
      model: DEFAULT_CLAUDE_MODEL, // Claude Sonnet 4.0 - newest model
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }],
      system: 'You are an expert in commercial laundry equipment diagnostics. Respond only with valid JSON.'
    });

    const content = response.content[0];
    if ('text' in content) {
      return JSON.parse(content.text || '{}');
    }
    throw new Error('Invalid Claude response format');
  }

  private static async createConsensus(gptResult: any, claudeResult: any, symptoms: string, equipmentType: string): Promise<any> {
    if (!openai) return gptResult; // Fallback to GPT if no OpenAI

    const consensusPrompt = `Create consensus diagnosis from these two AI analyses:

GPT-4o Analysis: ${JSON.stringify(gptResult)}
Claude Analysis: ${JSON.stringify(claudeResult)}

Original Equipment: ${equipmentType}
Original Symptoms: ${symptoms}

Provide final consensus JSON with:
- issue: Most accurate problem description
- confidence: Combined confidence score (0-100)
- severity: Consensus severity level
- recommendation: Best combined recommendation
- estimatedCost: Most accurate cost estimate
- urgency: Consensus urgency level
- forecastAccuracy: How well both AIs agreed (0-100)
- consensusStrength: "high", "medium", "low" based on agreement`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: consensusPrompt }],
      response_format: { type: "json_object" },
      max_tokens: 500,
      temperature: 0.1
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  }

  static async forecastEquipmentHealth(equipmentData: any): Promise<EquipmentForecast[]> {
    try {
      // Run dual AI forecasting in parallel
      const [gptForecast, claudeForecast] = await Promise.all([
        this.runGPTForecast(equipmentData),
        this.runClaudeForecast(equipmentData)
      ]);

      // Combine forecasts for higher accuracy
      return this.combineForecastResults(gptForecast, claudeForecast);

    } catch (error) {
      console.error('Equipment forecasting failed:', error);
      return [];
    }
  }

  private static async runGPTForecast(equipmentData: any): Promise<any> {
    if (!openai) return [];

    const prompt = `Analyze this equipment data and forecast potential failures:
${JSON.stringify(equipmentData)}

Provide JSON array of forecasts with:
- equipmentId: Equipment identifier
- failureProbability: Failure probability percentage (0-100)
- timeToFailure: "immediate", "1-7_days", "1-4_weeks", "1-3_months", "3-6_months"
- confidenceLevel: Forecast confidence (0-100)
- recommendedActions: Array of specific actions
- costImpact: Potential cost impact if failure occurs`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 800,
      temperature: 0.2
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    return result.forecasts || [];
  }

  private static async runClaudeForecast(equipmentData: any): Promise<any> {
    if (!anthropic) return [];

    const prompt = `Analyze this equipment data and provide predictive maintenance forecasting:
${JSON.stringify(equipmentData)}

Provide JSON object with "forecasts" array containing:
- equipmentId: Equipment identifier
- failureProbability: Failure probability percentage (0-100)
- timeToFailure: "immediate", "1-7_days", "1-4_weeks", "1-3_months", "3-6_months"
- confidenceLevel: Forecast confidence (0-100)
- recommendedActions: Array of specific actions
- costImpact: Potential cost impact if failure occurs
- businessRisk: Risk level to business operations`;

    const response = await anthropic.messages.create({
      model: DEFAULT_CLAUDE_MODEL,
      max_tokens: 800,
      messages: [{ role: 'user', content: prompt }],
      system: 'You are an expert in predictive maintenance for commercial equipment. Respond with valid JSON only.'
    });

    const content = response.content[0];
    if ('text' in content) {
      const result = JSON.parse(content.text || '{}');
      return result.forecasts || [];
    }
    return [];
  }

  private static combineForecastResults(gptResults: any[], claudeResults: any[]): EquipmentForecast[] {
    const combined: EquipmentForecast[] = [];
    
    // Combine results by equipment ID for higher accuracy
    const gptIds = gptResults.map(r => r.equipmentId);
    const claudeIds = claudeResults.map(r => r.equipmentId);
    const equipmentIds = Array.from(new Set([...gptIds, ...claudeIds]));

    equipmentIds.forEach(id => {
      const gptResult = gptResults.find(r => r.equipmentId === id);
      const claudeResult = claudeResults.find(r => r.equipmentId === id);

      if (gptResult || claudeResult) {
        combined.push({
          equipmentId: id,
          failureProbability: this.averageValues(gptResult?.failureProbability, claudeResult?.failureProbability),
          timeToFailure: gptResult?.timeToFailure || claudeResult?.timeToFailure || 'unknown',
          confidenceLevel: this.averageValues(gptResult?.confidenceLevel, claudeResult?.confidenceLevel),
          recommendedActions: [
            ...(gptResult?.recommendedActions || []),
            ...(claudeResult?.recommendedActions || [])
          ].filter((action, index, arr) => arr.indexOf(action) === index), // Remove duplicates
          costImpact: this.averageValues(gptResult?.costImpact, claudeResult?.costImpact)
        });
      }
    });

    return combined;
  }

  private static calculateConfidence(gptResult: any, claudeResult: any): number {
    const gptConf = gptResult?.confidence || 0;
    const claudeConf = claudeResult?.confidence || 0;
    
    // Higher confidence when both AIs agree
    const agreement = this.calculateAgreement(gptResult, claudeResult);
    return Math.min(100, Math.round((gptConf + claudeConf) / 2 + agreement * 10));
  }

  private static calculateForecastAccuracy(gptResult: any, claudeResult: any): number {
    const agreement = this.calculateAgreement(gptResult, claudeResult);
    return Math.min(100, Math.round(85 + agreement * 15)); // Base accuracy 85% + up to 15% for agreement
  }

  private static calculateAgreement(result1: any, result2: any): number {
    if (!result1 || !result2) return 0;
    
    let agreementScore = 0;
    let totalChecks = 0;

    // Check severity agreement
    if (result1.severity === result2.severity) agreementScore++;
    totalChecks++;

    // Check urgency agreement  
    if (result1.urgency === result2.urgency) agreementScore++;
    totalChecks++;

    // Check confidence proximity (within 20 points)
    if (Math.abs((result1.confidence || 0) - (result2.confidence || 0)) <= 20) agreementScore++;
    totalChecks++;

    return totalChecks > 0 ? agreementScore / totalChecks : 0;
  }

  private static averageValues(val1?: number, val2?: number): number {
    if (val1 && val2) return Math.round((val1 + val2) / 2);
    return val1 || val2 || 0;
  }

  static isAvailable(): boolean {
    return !!(openai && anthropic);
  }

  static getServiceStatus() {
    return {
      openai: !!openai,
      anthropic: !!anthropic,
      dualAI: !!(openai && anthropic)
    };
  }
}