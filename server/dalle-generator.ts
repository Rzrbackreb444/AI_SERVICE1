import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ImageGenerationRequest {
  prompt: string;
  style?: 'industrial' | 'technical' | 'professional' | 'diagnostic';
  size?: '1024x1024' | '1792x1024' | '1024x1792';
  quality?: 'standard' | 'hd';
}

export class DALLEGenerator {
  private static getIndustrialPrompt(basePrompt: string, style: string): string {
    const stylePrompts = {
      industrial: "industrial style, metallic surfaces, blue and cyan lighting, professional equipment design, commercial grade machinery",
      technical: "technical blueprint style, precise line work, engineering diagrams, industrial schematics, professional technical illustration",
      professional: "professional business graphics, clean modern design, corporate style, premium quality, sophisticated appearance",
      diagnostic: "diagnostic interface design, HUD elements, terminal graphics, digital readouts, high-tech monitoring displays"
    };

    return `${basePrompt}, ${stylePrompts[style as keyof typeof stylePrompts] || stylePrompts.professional}, high quality, detailed, photorealistic`;
  }

  static async generateEquipmentDiagram(equipmentType: 'washer' | 'dryer'): Promise<string> {
    const prompts = {
      washer: "Commercial washing machine cutaway diagram showing internal components: drum, motor, belt system, water valves, control panel",
      dryer: "Commercial dryer cutaway diagram showing internal components: heating elements, drum, exhaust system, lint filter, control electronics"
    };

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompts[equipmentType], 'technical'),
        size: "1792x1024",
        quality: "hd",
        n: 1,
      });

      return response.data?.[0]?.url || '';
    } catch (error) {
      console.error('DALL-E equipment diagram generation failed:', error);
      return '';
    }
  }

  static async generateIndustrialCockpit(): Promise<string> {
    const prompt = "Futuristic industrial control room cockpit with multiple screens showing equipment diagnostics, blue and cyan holographic displays, metallic surfaces, professional command center";

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompt, 'industrial'),
        size: "1792x1024",
        quality: "hd",
        n: 1,
      });

      return response.data?.[0]?.url || '';
    } catch (error) {
      console.error('DALL-E cockpit generation failed:', error);
      return '';
    }
  }

  static async generateBusinessDashboard(): Promise<string> {
    const prompt = "Professional business analytics dashboard with revenue charts, equipment status displays, modern interface design, clean corporate aesthetics";

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompt, 'professional'),
        size: "1792x1024",
        quality: "hd",
        n: 1,
      });

      return response.data[0].url || '';
    } catch (error) {
      console.error('DALL-E dashboard generation failed:', error);
      return '';
    }
  }

  static async generateDiagnosticVisualization(symptoms: string[], machineType: string = 'washer'): Promise<string> {
    const symptomsText = symptoms.join(", ");
    const equipmentMap = {
      washer: "commercial washing machine",
      dryer: "commercial dryer", 
      extractor: "commercial water extractor"
    };
    const equipment = equipmentMap[machineType as keyof typeof equipmentMap] || "commercial laundry equipment";
    
    const prompt = `Professional ${equipment} diagnostic cutaway diagram showing internal components with highlighted problem areas indicating: ${symptomsText}. Technical industrial style with red warning indicators, blue mechanical components, detailed cross-section view, professional service manual illustration`;

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompt, 'diagnostic'),
        size: "1792x1024",
        quality: "hd",
        n: 1,
      });

      return response.data?.[0]?.url || '';
    } catch (error) {
      console.error('DALL-E diagnostic visualization failed:', error);
      return '';
    }
  }

  static async generateCustomGraphic(request: ImageGenerationRequest): Promise<string> {
    try {
      const enhancedPrompt = this.getIndustrialPrompt(request.prompt, request.style || 'professional');
      
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: enhancedPrompt,
        size: request.size || "1024x1024",
        quality: request.quality || "hd",
        n: 1,
      });

      return response.data[0].url || '';
    } catch (error) {
      console.error('DALL-E custom graphic generation failed:', error);
      return '';
    }
  }

  static async generateHeroBackground(): Promise<string> {
    const prompt = "Modern commercial laundromat interior with advanced washing machines and dryers, professional lighting, clean industrial design, sophisticated business environment";

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompt, 'professional'),
        size: "1792x1024",
        quality: "hd",
        n: 1,
      });

      return response.data[0].url || '';
    } catch (error) {
      console.error('DALL-E hero background generation failed:', error);
      return '';
    }
  }

  static async generateEquipmentStatusIcon(status: 'optimal' | 'maintenance' | 'critical'): Promise<string> {
    const prompts = {
      optimal: "Green checkmark icon with industrial design, metallic finish, professional equipment status indicator",
      maintenance: "Yellow warning triangle with industrial design, maintenance alert icon, professional equipment indicator", 
      critical: "Red alert icon with industrial design, critical status indicator, urgent maintenance required symbol"
    };

    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: this.getIndustrialPrompt(prompts[status], 'industrial'),
        size: "1024x1024",
        quality: "hd",
        n: 1,
      });

      return response.data[0].url || '';
    } catch (error) {
      console.error('DALL-E status icon generation failed:', error);
      return '';
    }
  }
}