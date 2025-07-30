import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const DEFAULT_MODEL = "gpt-4o";

export async function analyzeEquipmentSymptoms(symptoms: string, equipment: string): Promise<{
  diagnosis: string;
  solution: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  confidence: number;
  preventionSteps: string[];
}> {
  try {
    const prompt = `You are an expert commercial laundry equipment technician with 30+ years experience. 

Equipment: ${equipment}
Symptoms: ${symptoms}

Provide a precise diagnosis and solution. Format as JSON:
{
  "diagnosis": "specific technical issue",
  "solution": "step-by-step repair instructions",
  "urgency": "low|medium|high|critical",
  "estimatedCost": number,
  "confidence": number (0-100),
  "preventionSteps": ["step1", "step2", "step3"]
}`;

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.3
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI equipment analysis error:', error);
    throw new Error('Equipment analysis temporarily unavailable');
  }
}

export async function optimizeBusinessOperations(data: {
  revenue: number;
  customers: number;
  utilization: number;
  costs: number;
  location: string;
}): Promise<{
  strategies: Array<{
    title: string;
    description: string;
    implementation: string[];
    projectedIncrease: number;
    timeframe: string;
    difficulty: string;
  }>;
  quickWins: string[];
  longTermGoals: string[];
}> {
  try {
    const prompt = `You are a business optimization expert specializing in commercial laundromats.

Current Business Data:
- Monthly Revenue: $${data.revenue}
- Customer Count: ${data.customers}
- Machine Utilization: ${data.utilization}%
- Operating Costs: $${data.costs}
- Location: ${data.location}

Provide actionable optimization strategies. Format as JSON:
{
  "strategies": [
    {
      "title": "strategy name",
      "description": "what it does",
      "implementation": ["step1", "step2", "step3"],
      "projectedIncrease": number (monthly dollar amount),
      "timeframe": "weeks to implement",
      "difficulty": "easy|medium|hard"
    }
  ],
  "quickWins": ["immediate actions"],
  "longTermGoals": ["6-12 month objectives"]
}`;

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.4
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI business optimization error:', error);
    throw new Error('Business optimization temporarily unavailable');
  }
}

export async function analyzeCustomerBehavior(customerData: {
  transactions: Array<{
    amount: number;
    date: string;
    services: string[];
  }>;
  demographics: {
    age: string;
    income: string;
    frequency: number;
  };
}): Promise<{
  insights: string[];
  recommendations: Array<{
    action: string;
    expectedImpact: string;
    implementation: string;
  }>;
  retentionStrategies: string[];
  upsellOpportunities: string[];
}> {
  try {
    const prompt = `You are a customer analytics expert for laundromat businesses.

Customer Data: ${JSON.stringify(customerData)}

Analyze customer behavior patterns and provide actionable insights. Format as JSON:
{
  "insights": ["key behavioral insights"],
  "recommendations": [
    {
      "action": "specific action to take",
      "expectedImpact": "what will happen",
      "implementation": "how to do it"
    }
  ],
  "retentionStrategies": ["ways to keep customers"],
  "upsellOpportunities": ["ways to increase spend"]
}`;

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.4
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI customer analysis error:', error);
    throw new Error('Customer analysis temporarily unavailable');
  }
}

export async function predictMaintenanceNeeds(equipmentData: {
  machines: Array<{
    id: string;
    type: string;
    age: number;
    cycles: number;
    efficiency: number;
    lastMaintenance: string;
  }>;
}): Promise<{
  predictions: Array<{
    machineId: string;
    predictedFailure: string;
    probability: number;
    timeframe: string;
    preventiveCost: number;
    failureCost: number;
    recommendation: string;
  }>;
  maintenanceSchedule: Array<{
    machineId: string;
    task: string;
    scheduledDate: string;
    priority: string;
  }>;
}> {
  try {
    const prompt = `You are a predictive maintenance expert for commercial laundry equipment.

Equipment Data: ${JSON.stringify(equipmentData)}

Predict maintenance needs and create actionable schedule. Format as JSON:
{
  "predictions": [
    {
      "machineId": "machine id",
      "predictedFailure": "what will fail",
      "probability": number (0-100),
      "timeframe": "when it will happen",
      "preventiveCost": number,
      "failureCost": number,
      "recommendation": "what to do"
    }
  ],
  "maintenanceSchedule": [
    {
      "machineId": "machine id",
      "task": "maintenance task",
      "scheduledDate": "YYYY-MM-DD",
      "priority": "low|medium|high|critical"
    }
  ]
}`;

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.3
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI maintenance prediction error:', error);
    throw new Error('Maintenance prediction temporarily unavailable');
  }
}

export async function optimizeOperationalEfficiency(operationalData: {
  utilization: { [hour: string]: number };
  energyCosts: number;
  waterUsage: number;
  staffHours: number;
  customerFlow: { [hour: string]: number };
}): Promise<{
  efficiencyScore: number;
  recommendations: Array<{
    category: string;
    issue: string;
    solution: string;
    savings: number;
    implementation: string;
  }>;
  scheduleOptimization: {
    peakHours: string[];
    staffingRecommendations: Array<{
      timeSlot: string;
      recommendedStaff: number;
      reasoning: string;
    }>;
  };
  energyOptimization: {
    currentUsage: string;
    optimizedUsage: string;
    monthlySavings: number;
    actions: string[];
  };
}> {
  try {
    const prompt = `You are an operational efficiency expert for laundromat businesses.

Operational Data: ${JSON.stringify(operationalData)}

Analyze efficiency and provide optimization plan. Format as JSON:
{
  "efficiencyScore": number (0-100),
  "recommendations": [
    {
      "category": "energy|staffing|scheduling|equipment",
      "issue": "what's wrong",
      "solution": "how to fix it",
      "savings": number (monthly dollars),
      "implementation": "step-by-step process"
    }
  ],
  "scheduleOptimization": {
    "peakHours": ["hour ranges"],
    "staffingRecommendations": [
      {
        "timeSlot": "time range",
        "recommendedStaff": number,
        "reasoning": "why this staffing level"
      }
    ]
  },
  "energyOptimization": {
    "currentUsage": "description",
    "optimizedUsage": "improved description", 
    "monthlySavings": number,
    "actions": ["specific actions"]
  }
}`;

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.4
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI efficiency optimization error:', error);
    throw new Error('Efficiency optimization temporarily unavailable');
  }
}