// CLEAN AI ENGINE - Only real OpenAI integration, no fake data
import OpenAI from "openai";

// Ensure we have a real OpenAI API key
if (!process.env.OPENAI_API_KEY) {
  console.warn('OpenAI API key not found - AI features will be disabled');
}

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export interface DiagnosticResult {
  issue: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
  estimatedCost?: number;
  urgency: 'immediate' | 'within_week' | 'within_month' | 'routine';
}

export class CleanAIEngine {
  
  static async diagnoseEquipment(symptoms: string, equipmentType: string): Promise<DiagnosticResult | null> {
    if (!openai) {
      throw new Error('OpenAI API key not configured');
    }
    
    try {
      const prompt = `As a commercial laundry equipment expert, analyze these symptoms:
Equipment: ${equipmentType}
Symptoms: ${symptoms}

Provide a JSON response with:
- issue: Brief description of the problem
- confidence: Percentage (0-100) of diagnostic confidence
- severity: "low", "medium", "high", or "critical"
- recommendation: Specific action to take
- estimatedCost: Estimated repair cost in USD (if applicable)
- urgency: "immediate", "within_week", "within_month", or "routine"

Be specific and practical. Only suggest what makes technical sense.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 500,
        temperature: 0.3
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      // Validate the response structure
      if (!result.issue || !result.confidence || !result.severity || !result.recommendation) {
        throw new Error('Invalid AI response structure');
      }
      
      return {
        issue: result.issue,
        confidence: Math.min(100, Math.max(0, result.confidence)),
        severity: ['low', 'medium', 'high', 'critical'].includes(result.severity) 
          ? result.severity 
          : 'medium',
        recommendation: result.recommendation,
        estimatedCost: result.estimatedCost || undefined,
        urgency: ['immediate', 'within_week', 'within_month', 'routine'].includes(result.urgency)
          ? result.urgency
          : 'within_week'
      };
      
    } catch (error) {
      console.error('AI diagnosis failed:', error);
      throw new Error('Equipment diagnosis failed');
    }
  }
  
  static async analyzeBusinessData(metrics: any): Promise<string[]> {
    if (!openai) {
      throw new Error('OpenAI API key not configured');
    }
    
    try {
      const prompt = `Analyze this laundromat business data and provide 3-5 specific, actionable recommendations:
${JSON.stringify(metrics)}

Return a JSON array of recommendation strings. Be specific and practical.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 400,
        temperature: 0.4
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return Array.isArray(result.recommendations) ? result.recommendations : [];
      
    } catch (error) {
      console.error('Business analysis failed:', error);
      return ['Unable to analyze business data at this time'];
    }
  }
  
  static async getChatResponse(message: string, context: string = ''): Promise<string> {
    if (!openai) {
      return 'AI chat is not available - OpenAI API key not configured';
    }
    
    try {
      const systemPrompt = `You are a helpful assistant for AlphAIOmegAI Industrial, a laundromat management platform. 
Provide helpful, accurate information about laundromat operations, equipment maintenance, and business management.
${context ? `Context: ${context}` : ''}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        max_tokens: 300,
        temperature: 0.7
      });

      return response.choices[0].message.content || 'I apologize, but I could not generate a response.';
      
    } catch (error) {
      console.error('Chat response failed:', error);
      return 'I apologize, but I cannot respond right now. Please try again later.';
    }
  }
  
  static isAvailable(): boolean {
    return !!openai;
  }
}