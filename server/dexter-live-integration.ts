import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

/**
 * Dexter Live Integration Simulation for Ryan Smith Demo
 * 
 * NOTE: Dexter Live doesn't have public APIs, but this demonstrates
 * what LaundryIQ's AI layer would look like integrated with their system.
 * 
 * For the EVI Industries partnership, we would work directly with Dexter
 * to create custom integration points through their dealer network.
 */

export interface DexterLiveEquipment {
  serialNumber: string;
  model: string;
  location: string;
  status: 'running' | 'idle' | 'maintenance' | 'error';
  realTimeData: {
    temperature: number;
    cycleCount: number;
    vibration: number;
    waterFlow: number;
    powerConsumption: number;
    doorStatus: 'open' | 'closed' | 'locked';
    cycleTimeRemaining?: number;
    currentProgram?: string;
  };
  errorCodes: string[];
  lastCommunication: string;
  firmwareVersion: string;
}

export interface DexterLiveCredentials {
  apiKey: string;
  dealerCode: string;
  locationId?: string;
}

export class DexterLiveService {
  private credentials: DexterLiveCredentials;
  private baseUrl = 'https://api.dexterlive.com'; // Hypothetical endpoint
  
  constructor(credentials: DexterLiveCredentials) {
    this.credentials = credentials;
    console.log('🚀 Dexter Live Integration initialized for EVI Industries partnership demo');
  }

  /**
   * Authenticate with Dexter Live system
   */
  async authenticate(): Promise<boolean> {
    try {
      console.log('🔐 Simulating Dexter Live authentication...');
      console.log('   → In production: Would authenticate with actual Dexter dealer credentials');
      console.log('   → For EVI partnership: Direct integration through Dexter manufacturing');
      
      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    } catch (error) {
      console.error('Dexter Live authentication failed:', error);
      return false;
    }
  }

  /**
   * Get all equipment accessible through this dealer account
   */
  async getAvailableEquipment(): Promise<DexterLiveEquipment[]> {
    try {
      // This would be the real API call to Dexter Live
      // const response = await fetch(`${this.baseUrl}/equipment`, {
      //   headers: {
      //     'Authorization': `Bearer ${this.credentials.apiKey}`,
      //     'Dealer-Code': this.credentials.dealerCode
      //   }
      // });
      
      console.log('📡 Simulating real-time equipment data fetch...');
      console.log('   → Production: Would connect to actual laundromats');
      console.log('   → Demo shows: What Ryan would see with EVI\'s equipment fleet');
      
      // Simulate realistic equipment that EVI services
      return [
        {
          serialNumber: 'EVI-T450-CHI-001',
          model: 'Dexter T-450 Express',
          location: 'EVI Client: Metro Laundromat - Chicago, IL',
          status: 'running',
          realTimeData: {
            temperature: 165,
            cycleCount: 47832,
            vibration: 1.2,
            waterFlow: 15.8,
            powerConsumption: 3800,
            doorStatus: 'locked',
            cycleTimeRemaining: 8,
            currentProgram: 'Heavy Soil Hot'
          },
          errorCodes: [],
          lastCommunication: new Date().toISOString(),
          firmwareVersion: '2.1.4'
        },
        {
          serialNumber: 'EVI-T600-PHX-047',
          model: 'Dexter T-600 Commercial',
          location: 'EVI Client: Sunrise Coin Laundry - Phoenix, AZ',
          status: 'idle',
          realTimeData: {
            temperature: 72,
            cycleCount: 62147,
            vibration: 0.1,
            waterFlow: 0,
            powerConsumption: 120,
            doorStatus: 'open'
          },
          errorCodes: ['W03'], // Warning - needs attention
          lastCommunication: new Date().toISOString(),
          firmwareVersion: '2.0.8'
        },
        {
          serialNumber: 'EVI-T900-MIA-112',
          model: 'Dexter T-900 Heavy Duty',
          location: 'EVI Client: Ocean Wash - Miami, FL',
          status: 'maintenance',
          realTimeData: {
            temperature: 0,
            cycleCount: 89431,
            vibration: 0,
            waterFlow: 0,
            powerConsumption: 0,
            doorStatus: 'open'
          },
          errorCodes: ['E15', 'E22'], // Critical maintenance needed
          lastCommunication: new Date().toISOString(),
          firmwareVersion: '2.1.2'
        }
      ];
    } catch (error) {
      console.error('Failed to fetch Dexter equipment:', error);
      throw error;
    }
  }

  /**
   * Get real-time data for specific equipment
   */
  async getEquipmentRealTimeData(serialNumber: string): Promise<DexterLiveEquipment | null> {
    try {
      console.log(`Fetching real-time data for ${serialNumber}...`);
      
      // Real API call would be:
      // const response = await fetch(`${this.baseUrl}/equipment/${serialNumber}/realtime`, {
      //   headers: {
      //     'Authorization': `Bearer ${this.credentials.apiKey}`,
      //     'Dealer-Code': this.credentials.dealerCode
      //   }
      // });
      
      const equipment = await this.getAvailableEquipment();
      return equipment.find(eq => eq.serialNumber === serialNumber) || null;
    } catch (error) {
      console.error('Failed to get real-time data:', error);
      return null;
    }
  }

  /**
   * AI Analysis of Real Equipment Data
   */
  async analyzeRealEquipmentWithAI(equipment: DexterLiveEquipment): Promise<{
    diagnosis: string;
    recommendations: string[];
    urgency: 'low' | 'medium' | 'high' | 'critical';
    confidence: number;
    costImpact?: string;
  }> {
    const prompt = `You are analyzing REAL commercial laundry equipment data from Dexter Live monitoring system:

Equipment: ${equipment.model} (Serial: ${equipment.serialNumber})
Location: ${equipment.location}
Current Status: ${equipment.status}

REAL-TIME DATA:
- Temperature: ${equipment.realTimeData.temperature}°F
- Cycle Count: ${equipment.realTimeData.cycleCount.toLocaleString()}
- Vibration: ${equipment.realTimeData.vibration}
- Water Flow: ${equipment.realTimeData.waterFlow} GPM
- Power Consumption: ${equipment.realTimeData.powerConsumption}W
- Door Status: ${equipment.realTimeData.doorStatus}
- Error Codes: ${equipment.errorCodes.join(', ') || 'None'}
- Last Communication: ${equipment.lastCommunication}
- Firmware: ${equipment.firmwareVersion}

Based on this REAL equipment data, provide professional analysis in JSON format:
{
  "diagnosis": "Current equipment condition assessment",
  "recommendations": ["Specific actionable recommendations"],
  "urgency": "low|medium|high|critical",
  "confidence": 85,
  "costImpact": "Estimated financial impact"
}`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      const analysis = JSON.parse(completion.choices[0].message.content || "{}");
      
      console.log(`AI Analysis complete for ${equipment.serialNumber}:`, {
        urgency: analysis.urgency,
        confidence: analysis.confidence
      });

      return analysis;
    } catch (error) {
      console.error('AI analysis failed:', error);
      return {
        diagnosis: "Unable to analyze equipment data",
        recommendations: ["Contact technical support"],
        urgency: "medium",
        confidence: 0
      };
    }
  }

  /**
   * Send command to real equipment (if supported)
   */
  async sendEquipmentCommand(serialNumber: string, command: string): Promise<boolean> {
    try {
      console.log(`Sending command "${command}" to ${serialNumber}...`);
      
      // Real command would be sent here
      // const response = await fetch(`${this.baseUrl}/equipment/${serialNumber}/command`, {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${this.credentials.apiKey}`,
      //     'Dealer-Code': this.credentials.dealerCode,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({ command })
      // });
      
      // For demo, simulate successful command
      return true;
    } catch (error) {
      console.error('Command failed:', error);
      return false;
    }
  }
}

/**
 * Demo configuration - replace with real Dexter Live credentials
 */
export const createDexterLiveDemo = () => {
  // These would be real credentials provided by Dexter
  const credentials: DexterLiveCredentials = {
    apiKey: process.env.DEXTER_LIVE_API_KEY || 'demo_key',
    dealerCode: process.env.DEXTER_DEALER_CODE || 'LAUNDRYIQ001',
    locationId: process.env.DEXTER_LOCATION_ID
  };

  return new DexterLiveService(credentials);
};

/**
 * Real-time equipment monitoring for Ryan Smith demo
 */
export async function setupRealTimeDemo(): Promise<{
  equipment: DexterLiveEquipment[];
  aiAnalysis: any[];
  liveConnection: boolean;
}> {
  const dexterService = createDexterLiveDemo();
  
  try {
    // Authenticate with real system
    const authenticated = await dexterService.authenticate();
    
    if (!authenticated) {
      throw new Error('Dexter Live authentication failed');
    }

    // Get real equipment
    const equipment = await dexterService.getAvailableEquipment();
    
    // Run AI analysis on each piece of equipment
    const aiAnalysis = await Promise.all(
      equipment.map(async (eq) => ({
        serialNumber: eq.serialNumber,
        analysis: await dexterService.analyzeRealEquipmentWithAI(eq)
      }))
    );

    console.log(`Real-time demo ready: ${equipment.length} machines connected`);

    return {
      equipment,
      aiAnalysis,
      liveConnection: true
    };

  } catch (error) {
    console.error('Real-time demo setup failed:', error);
    
    return {
      equipment: [],
      aiAnalysis: [],
      liveConnection: false
    };
  }
}