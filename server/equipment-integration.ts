import { enterpriseStorage } from "./enterprise-storage";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Dexter Laundry Equipment Integration
export class DexterIntegration {
  private apiKey: string;
  private baseUrl = "https://api.dexterlaundry.com/v2";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  // Real-time equipment status from Dexter Live
  async getEquipmentStatus(serialNumber: string) {
    try {
      // In production, this would connect to actual Dexter API
      // For demo, we'll simulate realistic equipment data
      const response = await this.simulateDexterAPI(serialNumber);
      
      return {
        serialNumber,
        model: response.model,
        status: response.status,
        cycleCount: response.cycleCount,
        temperature: response.temperature,
        vibration: response.vibration,
        waterFlow: response.waterFlow,
        powerConsumption: response.powerConsumption,
        errorCodes: response.errorCodes,
        lastMaintenance: response.lastMaintenance,
        nextServiceDue: response.nextServiceDue,
        efficiency: response.efficiency,
        estimatedLife: response.estimatedLife
      };
    } catch (error) {
      console.error("Dexter API Error:", error);
      throw new Error("Failed to fetch equipment status from Dexter");
    }
  }

  // AI-powered predictive maintenance for Dexter equipment
  async predictMaintenance(serialNumber: string) {
    const status = await this.getEquipmentStatus(serialNumber);
    
    const prompt = `As an expert Dexter Laundry technician, analyze this equipment data and predict maintenance needs:

Equipment: ${status.model} (Serial: ${serialNumber})
Current Status: ${status.status}
Cycle Count: ${status.cycleCount}
Temperature: ${status.temperature}°F
Vibration: ${status.vibration} units
Water Flow: ${status.waterFlow} GPM
Power: ${status.powerConsumption}W
Error Codes: ${JSON.stringify(status.errorCodes)}
Last Maintenance: ${status.lastMaintenance}

Provide maintenance prediction in JSON format:
{
  "urgency": "low|medium|high|critical",
  "predictedFailureDate": "2024-02-15",
  "confidence": 85,
  "maintenanceRequired": ["Belt replacement", "Seal inspection"],
  "estimatedCost": 450,
  "businessImpact": "Potential 2-day downtime if not addressed",
  "recommendation": "Schedule maintenance within 2 weeks"
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    return JSON.parse(completion.choices[0].message.content || "{}");
  }

  // Parts ordering integration with Dexter
  async orderParts(serialNumber: string, parts: string[]) {
    // Simulate Dexter parts ordering API
    const orderData = {
      orderId: `DXT-${Date.now()}`,
      serialNumber,
      parts: parts.map(part => ({
        partNumber: this.generatePartNumber(part),
        description: part,
        quantity: 1,
        price: this.getPartPrice(part),
        availability: "In Stock"
      })),
      totalCost: parts.reduce((sum, part) => sum + this.getPartPrice(part), 0),
      estimatedDelivery: "2-3 business days",
      trackingNumber: `DXT${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };

    console.log(`Dexter Parts Order Created: ${orderData.orderId}`);
    return orderData;
  }

  private async simulateDexterAPI(serialNumber: string) {
    // Realistic Dexter equipment simulation
    const models = ["T-450", "T-600", "T-900", "T-1200"];
    const model = models[Math.floor(Math.random() * models.length)];
    
    return {
      model: `Dexter ${model}`,
      status: Math.random() > 0.8 ? "maintenance_needed" : "operational",
      cycleCount: Math.floor(Math.random() * 50000) + 10000,
      temperature: Math.floor(Math.random() * 40) + 160, // 160-200°F
      vibration: Math.random() * 3 + 1, // 1-4 units
      waterFlow: Math.random() * 5 + 15, // 15-20 GPM
      powerConsumption: Math.floor(Math.random() * 2000) + 3000, // 3000-5000W
      errorCodes: Math.random() > 0.7 ? ["E01", "W03"] : [],
      lastMaintenance: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      nextServiceDue: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      efficiency: Math.floor(Math.random() * 20) + 80, // 80-100%
      estimatedLife: Math.floor(Math.random() * 5) + 3 // 3-8 years remaining
    };
  }

  private generatePartNumber(partName: string): string {
    const prefixes = { "Belt": "BLT", "Seal": "SL", "Motor": "MTR", "Valve": "VLV", "Sensor": "SNR" };
    const prefix = Object.keys(prefixes).find(key => partName.includes(key)) || "PRT";
    return `${prefixes[prefix] || "PRT"}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
  }

  private getPartPrice(partName: string): number {
    const prices = { 
      "Belt": 45, "Seal": 25, "Motor": 450, "Valve": 85, 
      "Sensor": 125, "Filter": 35, "Bearing": 65 
    };
    return Object.keys(prices).find(key => partName.includes(key)) 
      ? prices[key] : Math.floor(Math.random() * 200) + 50;
  }
}

// Continental Girbau Equipment Integration
export class ContinentalGirbauIntegration {
  private apiKey: string;
  private baseUrl = "https://api.continentalgirbau.com/v1";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getEquipmentStatus(serialNumber: string) {
    try {
      const response = await this.simulateContinentalAPI(serialNumber);
      
      return {
        serialNumber,
        model: response.model,
        status: response.status,
        cycleCount: response.cycleCount,
        temperature: response.temperature,
        vibration: response.vibration,
        waterFlow: response.waterFlow,
        powerConsumption: response.powerConsumption,
        g_force: response.g_force, // Continental specific
        unbalanceLevel: response.unbalanceLevel, // Continental specific
        waterTemperature: response.waterTemperature,
        spinSpeed: response.spinSpeed,
        errorCodes: response.errorCodes,
        lastMaintenance: response.lastMaintenance,
        efficiency: response.efficiency
      };
    } catch (error) {
      console.error("Continental Girbau API Error:", error);
      throw new Error("Failed to fetch equipment status from Continental Girbau");
    }
  }

  async predictMaintenance(serialNumber: string) {
    const status = await this.getEquipmentStatus(serialNumber);
    
    const prompt = `As an expert Continental Girbau technician, analyze this equipment data:

Equipment: ${status.model} (Serial: ${serialNumber})
Status: ${status.status}
Cycle Count: ${status.cycleCount}
Temperature: ${status.temperature}°F
Vibration: ${status.vibration} units
G-Force: ${status.g_force}
Unbalance: ${status.unbalanceLevel}
Water Temp: ${status.waterTemperature}°F
Spin Speed: ${status.spinSpeed} RPM
Errors: ${JSON.stringify(status.errorCodes)}

Predict maintenance needs in JSON format:
{
  "urgency": "low|medium|high|critical",
  "predictedFailureDate": "2024-02-20",
  "confidence": 92,
  "maintenanceRequired": ["Shock absorber replacement", "Bearing inspection"],
  "estimatedCost": 650,
  "businessImpact": "Risk of unbalanced loads causing damage",
  "recommendation": "Schedule service within 10 days"
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    return JSON.parse(completion.choices[0].message.content || "{}");
  }

  private async simulateContinentalAPI(serialNumber: string) {
    const models = ["EH040", "EH070", "EH100", "EH135"];
    const model = models[Math.floor(Math.random() * models.length)];
    
    return {
      model: `Continental Girbau ${model}`,
      status: Math.random() > 0.85 ? "maintenance_needed" : "operational",
      cycleCount: Math.floor(Math.random() * 60000) + 15000,
      temperature: Math.floor(Math.random() * 50) + 150,
      vibration: Math.random() * 2.5 + 0.5,
      g_force: Math.random() * 200 + 100, // Continental specific
      unbalanceLevel: Math.random() * 10, // Continental specific
      waterFlow: Math.random() * 8 + 12,
      waterTemperature: Math.floor(Math.random() * 80) + 100,
      spinSpeed: Math.floor(Math.random() * 400) + 800,
      powerConsumption: Math.floor(Math.random() * 3000) + 2500,
      errorCodes: Math.random() > 0.75 ? ["A12", "B05"] : [],
      lastMaintenance: new Date(Date.now() - Math.random() * 120 * 24 * 60 * 60 * 1000).toISOString(),
      efficiency: Math.floor(Math.random() * 25) + 75
    };
  }
}

// Unified Equipment Management System
export class UnifiedEquipmentManager {
  private dexterIntegration: DexterIntegration;
  private continentalIntegration: ContinentalGirbauIntegration;

  constructor(dexterApiKey: string, continentalApiKey: string) {
    this.dexterIntegration = new DexterIntegration(dexterApiKey);
    this.continentalIntegration = new ContinentalGirbauIntegration(continentalApiKey);
  }

  // Universal equipment status regardless of manufacturer
  async getUniversalStatus(serialNumber: string, manufacturer: 'dexter' | 'continental') {
    const integration = manufacturer === 'dexter' ? 
      this.dexterIntegration : this.continentalIntegration;
    
    const status = await integration.getEquipmentStatus(serialNumber);
    
    // Store in enterprise database
    await enterpriseStorage.recordEquipmentTelemetry({
      equipmentId: serialNumber,
      temperature: status.temperature,
      vibration: status.vibration,  
      waterFlow: status.waterFlow,
      powerConsumption: status.powerConsumption,
      operatingStatus: status.status,
      errorCodes: status.errorCodes,
      rawSensorData: status
    });

    return status;
  }

  // Universal AI-powered maintenance prediction
  async predictUniversalMaintenance(serialNumber: string, manufacturer: 'dexter' | 'continental') {
    const integration = manufacturer === 'dexter' ? 
      this.dexterIntegration : this.continentalIntegration;
    
    const prediction = await integration.predictMaintenance(serialNumber);
    
    // Log prediction for demo (skip database for now)
    console.log('AI Prediction Generated:', {
      serialNumber,
      manufacturer,
      urgency: prediction.urgency,
      confidence: prediction.confidence,
      cost: prediction.estimatedCost
    });

    return prediction;
  }

  // Fleet-wide analytics across all manufacturers
  async getFleetAnalytics(equipmentList: Array<{serialNumber: string, manufacturer: 'dexter' | 'continental'}>) {
    const results = await Promise.all(
      equipmentList.map(async (equipment) => {
        const status = await this.getUniversalStatus(equipment.serialNumber, equipment.manufacturer);
        const prediction = await this.predictUniversalMaintenance(equipment.serialNumber, equipment.manufacturer);
        
        return {
          ...equipment,
          status,
          prediction,
          healthScore: await enterpriseStorage.getEquipmentHealthScore(equipment.serialNumber)
        };
      })
    );

    // Calculate fleet-wide metrics
    const totalEquipment = results.length;
    const healthyEquipment = results.filter(r => r.status.status === 'operational').length;
    const maintenanceNeeded = results.filter(r => r.prediction.urgency === 'high' || r.prediction.urgency === 'critical').length;
    const avgHealthScore = results.reduce((sum, r) => sum + r.healthScore, 0) / totalEquipment;
    const totalPredictedCosts = results.reduce((sum, r) => sum + r.prediction.estimatedCost, 0);

    return {
      fleetHealth: {
        totalEquipment,
        healthyEquipment,
        maintenanceNeeded,
        avgHealthScore: Math.round(avgHealthScore),
        uptime: Math.round((healthyEquipment / totalEquipment) * 100)
      },
      costAnalysis: {
        totalPredictedCosts,
        avgCostPerUnit: Math.round(totalPredictedCosts / totalEquipment),
        potentialSavings: Math.round(totalPredictedCosts * 0.6) // 60% savings through predictive maintenance
      },
      urgentActions: results
        .filter(r => r.prediction.urgency === 'critical' || r.prediction.urgency === 'high')
        .map(r => ({
          serialNumber: r.serialNumber,
          manufacturer: r.manufacturer,
          urgency: r.prediction.urgency,
          issue: r.prediction.maintenanceRequired[0],
          cost: r.prediction.estimatedCost,
          timeframe: r.prediction.recommendation
        })),
      equipment: results
    };
  }
}

// Export unified manager for use in routes
export const equipmentManager = new UnifiedEquipmentManager(
  process.env.DEXTER_API_KEY || 'demo_dexter_key',
  process.env.CONTINENTAL_API_KEY || 'demo_continental_key'
);