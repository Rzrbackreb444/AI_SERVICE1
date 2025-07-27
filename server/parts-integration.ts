import axios from 'axios';

// Major Parts Warehouse APIs for Commercial Laundry Equipment

interface PartDetails {
  partNumber: string;
  name: string;
  price: number;
  inStock: boolean;
  quantity: number;
  description: string;
  brand: string;
  compatibility: string[];
  imageUrl?: string;
  warrantyMonths: number;
  supplierInfo: {
    name: string;
    rating: number;
    location: string;
    shippingTime: string;
  };
}

interface OrderRequest {
  partNumber: string;
  quantity: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  urgency: 'standard' | 'expedited' | 'emergency';
}

// 1. Dextronics Parts (Official Dexter Parts Distributor)
export class DextronicsAPI {
  private apiKey: string;
  private baseURL = 'https://api.dextronics.com/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchParts(equipmentModel: string, symptom: string): Promise<PartDetails[]> {
    try {
      const response = await axios.post(`${this.baseURL}/parts/search`, {
        equipmentModel,
        symptom,
        includeCompatible: true
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      
      return response.data.parts.map((part: any) => ({
        partNumber: part.part_number,
        name: part.name,
        price: part.price,
        inStock: part.stock_quantity > 0,
        quantity: part.stock_quantity,
        description: part.description,
        brand: 'Dexter',
        compatibility: part.compatible_models,
        imageUrl: part.image_url,
        warrantyMonths: part.warranty_months,
        supplierInfo: {
          name: 'Dextronics',
          rating: 4.8,
          location: 'USA',
          shippingTime: part.in_stock ? 'Next Day' : '3-5 Days'
        }
      }));
    } catch (error) {
      console.error('Dextronics API error:', error);
      return [];
    }
  }

  async orderPart(orderRequest: OrderRequest): Promise<{ orderId: string; trackingNumber?: string }> {
    const response = await axios.post(`${this.baseURL}/orders`, orderRequest, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    
    return {
      orderId: response.data.order_id,
      trackingNumber: response.data.tracking_number
    };
  }
}

// 2. Continental Girbau Parts Direct
export class ContinentalPartsAPI {
  private apiKey: string;
  private baseURL = 'https://parts.continentalgirbau.com/api/v2';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchParts(partQuery: string): Promise<PartDetails[]> {
    try {
      const response = await axios.get(`${this.baseURL}/parts/search`, {
        params: {
          q: partQuery,
          include_alternates: true
        },
        headers: {
          'X-API-Key': this.apiKey
        }
      });

      return response.data.results.map((part: any) => ({
        partNumber: part.sku,
        name: part.title,
        price: part.price,
        inStock: part.availability === 'in_stock',
        quantity: part.stock_level,
        description: part.description,
        brand: 'Continental Girbau',
        compatibility: part.machine_models,
        imageUrl: part.primary_image,
        warrantyMonths: part.warranty_period,
        supplierInfo: {
          name: 'Continental Girbau Direct',
          rating: 4.7,
          location: 'USA',
          shippingTime: part.availability === 'in_stock' ? '1-2 Days' : '5-7 Days'
        }
      }));
    } catch (error) {
      console.error('Continental Parts API error:', error);
      return [];
    }
  }
}

// 3. Alliance Laundry Parts (Speed Queen, Huebsch, IPSO)
export class AlliancePartsAPI {
  private apiKey: string;
  private baseURL = 'https://api.alliancelaundry.com/parts/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchParts(brand: string, modelNumber: string, partType: string): Promise<PartDetails[]> {
    try {
      const response = await axios.get(`${this.baseURL}/search`, {
        params: {
          brand,
          model: modelNumber,
          category: partType
        },
        headers: {
          'Authorization': `ApiKey ${this.apiKey}`
        }
      });

      return response.data.parts.map((part: any) => ({
        partNumber: part.part_number,
        name: part.name,
        price: part.list_price,
        inStock: part.stock_status === 'available',
        quantity: part.quantity_available,
        description: part.description,
        brand: part.brand,
        compatibility: part.compatible_models,
        imageUrl: part.image_urls?.[0],
        warrantyMonths: part.warranty_months,
        supplierInfo: {
          name: 'Alliance Laundry Systems',
          rating: 4.9,
          location: 'USA',
          shippingTime: part.stock_status === 'available' ? 'Same Day' : '2-4 Days'
        }
      }));
    } catch (error) {
      console.error('Alliance Parts API error:', error);
      return [];
    }
  }
}

// 4. PartsIPS - Universal Parts Database
export class PartsIPSAPI {
  private apiKey: string;
  private baseURL = 'https://api.partsips.com/v3';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchCompatibleParts(equipmentInfo: {
    brand: string;
    model: string;
    serialNumber?: string;
    symptom: string;
  }): Promise<PartDetails[]> {
    try {
      const response = await axios.post(`${this.baseURL}/diagnose-parts`, equipmentInfo, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.recommended_parts.map((part: any) => ({
        partNumber: part.sku,
        name: part.name,
        price: part.price,
        inStock: part.in_stock,
        quantity: part.stock_quantity,
        description: part.description,
        brand: part.manufacturer,
        compatibility: part.fits_models,
        imageUrl: part.image_url,
        warrantyMonths: part.warranty_months,
        supplierInfo: {
          name: part.supplier.name,
          rating: part.supplier.rating,
          location: part.supplier.location,
          shippingTime: part.shipping_time
        }
      }));
    } catch (error) {
      console.error('PartsIPS API error:', error);
      return [];
    }
  }
}

// 5. PartsTown - Multi-Brand Parts Distributor
export class PartsTownAPI {
  private apiKey: string;
  private baseURL = 'https://api.partstown.com/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchByModel(modelNumber: string): Promise<PartDetails[]> {
    try {
      const response = await axios.get(`${this.baseURL}/models/${modelNumber}/parts`, {
        headers: {
          'Authorization': `Token ${this.apiKey}`
        }
      });

      return response.data.parts.map((part: any) => ({
        partNumber: part.part_number,
        name: part.title,
        price: part.price,
        inStock: part.available,
        quantity: part.stock_count,
        description: part.description,
        brand: part.brand,
        compatibility: [modelNumber],
        imageUrl: part.image_url,
        warrantyMonths: part.warranty_period,
        supplierInfo: {
          name: 'PartsTown',
          rating: 4.6,
          location: 'Multiple Warehouses',
          shippingTime: part.available ? 'Next Day' : '3-5 Days'
        }
      }));
    } catch (error) {
      console.error('PartsTown API error:', error);
      return [];
    }
  }
}

// Unified Parts Integration Service
export class UnifiedPartsService {
  private dextronics?: DextronicsAPI;
  private continental?: ContinentalPartsAPI;
  private alliance?: AlliancePartsAPI;
  private partsIPS?: PartsIPSAPI;
  private partsTown?: PartsTownAPI;

  constructor(apiKeys: {
    dextronics?: string;
    continental?: string;
    alliance?: string;
    partsIPS?: string;
    partsTown?: string;
  }) {
    if (apiKeys.dextronics) this.dextronics = new DextronicsAPI(apiKeys.dextronics);
    if (apiKeys.continental) this.continental = new ContinentalPartsAPI(apiKeys.continental);
    if (apiKeys.alliance) this.alliance = new AlliancePartsAPI(apiKeys.alliance);
    if (apiKeys.partsIPS) this.partsIPS = new PartsIPSAPI(apiKeys.partsIPS);
    if (apiKeys.partsTown) this.partsTown = new PartsTownAPI(apiKeys.partsTown);
  }

  async findParts(equipmentInfo: {
    brand: string;
    model: string;
    symptom: string;
    serialNumber?: string;
  }): Promise<PartDetails[]> {
    const allParts: PartDetails[] = [];
    const promises: Promise<PartDetails[]>[] = [];

    // Search across all available APIs
    if (this.dextronics && equipmentInfo.brand.toLowerCase().includes('dexter')) {
      promises.push(this.dextronics.searchParts(equipmentInfo.model, equipmentInfo.symptom));
    }

    if (this.continental && equipmentInfo.brand.toLowerCase().includes('continental')) {
      promises.push(this.continental.searchParts(`${equipmentInfo.model} ${equipmentInfo.symptom}`));
    }

    if (this.alliance && ['speed queen', 'huebsch', 'ipso'].some(brand => 
      equipmentInfo.brand.toLowerCase().includes(brand))) {
      promises.push(this.alliance.searchParts(equipmentInfo.brand, equipmentInfo.model, equipmentInfo.symptom));
    }

    if (this.partsIPS) {
      promises.push(this.partsIPS.searchCompatibleParts(equipmentInfo));
    }

    if (this.partsTown) {
      promises.push(this.partsTown.searchByModel(equipmentInfo.model));
    }

    try {
      const results = await Promise.allSettled(promises);
      results.forEach(result => {
        if (result.status === 'fulfilled') {
          allParts.push(...result.value);
        }
      });

      // Remove duplicates and sort by relevance
      const uniqueParts = this.deduplicateParts(allParts);
      return this.sortPartsByRelevance(uniqueParts, equipmentInfo.symptom);
    } catch (error) {
      console.error('Error searching parts:', error);
      return [];
    }
  }

  private deduplicateParts(parts: PartDetails[]): PartDetails[] {
    const seen = new Set<string>();
    return parts.filter(part => {
      const key = `${part.brand}-${part.partNumber}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  private sortPartsByRelevance(parts: PartDetails[], symptom: string): PartDetails[] {
    return parts.sort((a, b) => {
      // Prioritize in-stock parts
      if (a.inStock && !b.inStock) return -1;
      if (!a.inStock && b.inStock) return 1;

      // Prioritize parts with better supplier ratings
      const ratingDiff = b.supplierInfo.rating - a.supplierInfo.rating;
      if (Math.abs(ratingDiff) > 0.1) return ratingDiff;

      // Prioritize parts with symptom relevance in description
      const aRelevant = a.description.toLowerCase().includes(symptom.toLowerCase());
      const bRelevant = b.description.toLowerCase().includes(symptom.toLowerCase());
      if (aRelevant && !bRelevant) return -1;
      if (!aRelevant && bRelevant) return 1;

      // Finally sort by price (lower first)
      return a.price - b.price;
    });
  }
}

// Example usage:
/*
const partsService = new UnifiedPartsService({
  dextronics: process.env.DEXTRONICS_API_KEY,
  continental: process.env.CONTINENTAL_API_KEY,
  alliance: process.env.ALLIANCE_API_KEY,
  partsIPS: process.env.PARTSIPS_API_KEY,
  partsTown: process.env.PARTSTOWN_API_KEY
});

const parts = await partsService.findParts({
  brand: 'Dexter',
  model: 'T-400',
  symptom: 'belt slipping',
  serialNumber: 'DXT400-12345'
});
*/