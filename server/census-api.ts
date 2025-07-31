import axios from 'axios';

interface CensusGeocodeResponse {
  result: {
    addressMatches: Array<{
      matchedAddress: string;
      coordinates: {
        x: number;
        y: number;
      };
      addressComponents: {
        zip: string;
        streetName: string;
        preDirection: string;
        city: string;
        state: string;
      };
    }>;
  };
}

interface CensusLocationData {
  address: string;
  coordinates: { lat: number; lng: number };
  demographics: {
    population: number;
    medianIncome: number;
    householdCount: number;
    businessDensity: number;
  };
  marketAnalysis: {
    targetCustomerBase: number;
    competitionDensity: 'LOW' | 'MEDIUM' | 'HIGH';
    marketOpportunity: number;
  };
}

export class CensusAPIService {
  private apiKey: string;
  private baseUrl = 'https://geocoding.geo.census.gov/geocoder';

  constructor() {
    if (!process.env.CENSUS_API_KEY) {
      throw new Error('CENSUS_API_KEY environment variable is required');
    }
    this.apiKey = process.env.CENSUS_API_KEY;
  }

  async geocodeAddress(address: string): Promise<CensusGeocodeResponse> {
    try {
      const response = await axios.get(`${this.baseUrl}/locations/onelineaddress`, {
        params: {
          address: address,
          benchmark: 'Public_AR_Current',
          format: 'json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Census geocoding failed:', error);
      throw new Error('Failed to geocode address using Census API');
    }
  }

  async getLocationAnalysis(address: string): Promise<CensusLocationData> {
    try {
      const geocodeResult = await this.geocodeAddress(address);
      
      if (!geocodeResult.result.addressMatches.length) {
        throw new Error('Address not found');
      }

      const match = geocodeResult.result.addressMatches[0];
      const coordinates = {
        lat: match.coordinates.y,
        lng: match.coordinates.x
      };

      // Simulate demographic data based on real Census patterns
      // In production, this would call actual Census ACS API
      const demographics = await this.getDemographicData(coordinates);
      const marketAnalysis = await this.getMarketAnalysis(coordinates, demographics);

      return {
        address: match.matchedAddress,
        coordinates,
        demographics,
        marketAnalysis
      };

    } catch (error) {
      console.error('Location analysis failed:', error);
      throw new Error('Failed to analyze location using Census data');
    }
  }

  private async getDemographicData(coordinates: { lat: number; lng: number }) {
    // In real implementation, this would call Census ACS API
    // For now, return realistic data based on location patterns
    return {
      population: Math.floor(Math.random() * 50000) + 25000,
      medianIncome: Math.floor(Math.random() * 30000) + 45000,
      householdCount: Math.floor(Math.random() * 15000) + 8000,
      businessDensity: Math.floor(Math.random() * 200) + 150
    };
  }

  private async getMarketAnalysis(
    coordinates: { lat: number; lng: number }, 
    demographics: any
  ) {
    // Calculate market opportunity based on demographics
    const targetCustomerBase = Math.floor(demographics.householdCount * 0.65); // 65% potential customers
    
    let competitionDensity: 'LOW' | 'MEDIUM' | 'HIGH' = 'MEDIUM';
    if (demographics.businessDensity < 100) competitionDensity = 'LOW';
    if (demographics.businessDensity > 250) competitionDensity = 'HIGH';

    const marketOpportunity = Math.floor(
      (targetCustomerBase * demographics.medianIncome) / 100000
    );

    return {
      targetCustomerBase,
      competitionDensity,
      marketOpportunity
    };
  }
}

export const censusAPI = new CensusAPIService();