import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  partRecommendations: string[];
  preventiveMaintenance: string[];
  businessImpact: string;
}

export class LaundryAIDiagnostics {
  
  static async diagnoseEquipment(
    machineType: 'washer' | 'dryer',
    symptoms: string[],
    machineAge: number,
    brand: string,
    model: string
  ): Promise<DiagnosticResult> {
    
    const prompt = `You are an expert commercial laundry technician with 30 years of experience. 
    
Machine Details:
- Type: ${machineType}
- Brand: ${brand}
- Model: ${model}
- Age: ${machineAge} years
- Symptoms: ${symptoms.join(', ')}

Provide a comprehensive diagnostic analysis including:
1. Most likely diagnosis with confidence percentage (0-100)
2. Urgency level (low/medium/high/critical)
3. Estimated repair cost range
4. Specific parts that likely need replacement
5. Preventive maintenance recommendations
6. Business impact if not addressed

Format as JSON with these exact fields: diagnosis, confidence, urgency, estimatedCost, partRecommendations, preventiveMaintenance, businessImpact`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // Latest model as per guidelines
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3, // Lower temperature for more consistent diagnostics
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      // Validate and structure the response
      return {
        diagnosis: result.diagnosis || "Unable to determine diagnosis",
        confidence: Math.min(100, Math.max(0, result.confidence || 0)),
        urgency: ['low', 'medium', 'high', 'critical'].includes(result.urgency) 
          ? result.urgency 
          : 'medium',
        estimatedCost: Math.max(0, result.estimatedCost || 0),
        partRecommendations: Array.isArray(result.partRecommendations) 
          ? result.partRecommendations 
          : [],
        preventiveMaintenance: Array.isArray(result.preventiveMaintenance)
          ? result.preventiveMaintenance
          : [],
        businessImpact: result.businessImpact || "Potential revenue loss if not addressed"
      };
      
    } catch (error) {
      console.error('AI Diagnostics Error:', error);
      throw new Error('Diagnostic analysis failed');
    }
  }

  static async predictMaintenanceSchedule(
    machines: Array<{
      id: string;
      type: 'washer' | 'dryer';
      brand: string;
      model: string;
      age: number;
      lastService: string;
      usageHours: number;
    }>
  ) {
    
    const prompt = `As a commercial laundry maintenance expert, analyze this equipment fleet and predict optimal maintenance schedules:

Equipment Fleet:
${machines.map(m => `- ${m.id}: ${m.brand} ${m.model} ${m.type}, ${m.age} years old, ${m.usageHours} hours, last service: ${m.lastService}`).join('\n')}

Provide a maintenance prediction schedule for the next 12 months including:
1. Priority ranking of machines needing attention
2. Recommended service dates
3. Expected maintenance costs
4. Parts to order in advance
5. Revenue impact of downtime

Format as JSON with array of machine predictions.`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.2,
      });

      return JSON.parse(response.choices[0].message.content || '{"predictions": []}');
      
    } catch (error) {
      console.error('Maintenance Prediction Error:', error);
      throw new Error('Maintenance prediction failed');
    }
  }

  static async optimizeRevenue(businessData: {
    dailyRevenue: number[];
    customerPatterns: any[];
    machineUtilization: number[];
    localCompetition: string[];
    demographics: any;
  }) {
    
    const prompt = `As a commercial laundry business consultant, analyze this data and provide revenue optimization recommendations:

Business Data:
- Daily Revenue (last 30 days): ${businessData.dailyRevenue.slice(-7).join(', ')} (showing last 7 days)
- Machine Utilization: ${businessData.machineUtilization.join(', ')}%
- Local Competition: ${businessData.localCompetition.join(', ')}
- Customer Demographics: ${JSON.stringify(businessData.demographics)}

Provide specific recommendations for:
1. Pricing optimization strategies
2. Peak hour management
3. Customer retention tactics
4. New service opportunities
5. Equipment ROI improvements
6. Projected revenue increase

Format as JSON with actionable recommendations and expected ROI.`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.4,
      });

      return JSON.parse(response.choices[0].message.content || '{"recommendations": []}');
      
    } catch (error) {
      console.error('Revenue Optimization Error:', error);
      throw new Error('Revenue optimization analysis failed');
    }
  }
}