import fetch from 'node-fetch';

interface CensusData {
  population: number;
  medianIncome: number;
  householdSize: number;
  medianAge: number;
  educationLevel: string;
  employmentRate: number;
  povertyRate: number;
  housingUnits: number;
  ownerOccupiedRate: number;
}

interface GeocodeResult {
  lat: number;
  lng: number;
  state: string;
  county: string;
  tract: string;
}

export class CensusAPI {
  private apiKey: string;
  private baseUrl = 'https://api.census.gov/data';

  constructor() {
    this.apiKey = process.env.CENSUS_API_KEY || '';
    if (!this.apiKey) {
      throw new Error('CENSUS_API_KEY environment variable is required');
    }
  }

  // Geocode address to get Census tract information
  async geocodeAddress(address: string): Promise<GeocodeResult | null> {
    try {
      // Using Census Geocoder API
      const geocodeUrl = `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(address)}&benchmark=2020&format=json`;
      
      const response = await fetch(geocodeUrl);
      const data = await response.json() as any;
      
      if (data.result?.addressMatches?.[0]) {
        const match = data.result.addressMatches[0];
        const coords = match.coordinates;
        const geo = match.geographies['Census Tracts'][0];
        
        return {
          lat: coords.y,
          lng: coords.x,
          state: geo.STATE,
          county: geo.COUNTY,
          tract: geo.TRACT
        };
      }
      
      return null;
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  }

  // Get American Community Survey (ACS) data for demographics
  async getACSData(state: string, county: string, tract: string): Promise<CensusData | null> {
    try {
      // ACS 5-Year Data (most recent comprehensive dataset)
      const acsUrl = `${this.baseUrl}/2022/acs/acs5`;
      
      // Key demographic variables
      const variables = [
        'B01003_001E', // Total population
        'B19013_001E', // Median household income
        'B25010_001E', // Average household size
        'B01002_001E', // Median age
        'B15003_022E', // Bachelor's degree
        'B15003_001E', // Total education universe
        'B23025_002E', // Labor force
        'B23025_005E', // Unemployed
        'B17001_002E', // Income below poverty level
        'B25001_001E', // Total housing units
        'B25003_002E'  // Owner occupied
      ].join(',');

      const params = new URLSearchParams({
        get: variables,
        for: `tract:${tract}`,
        in: `state:${state} county:${county}`,
        key: this.apiKey
      });

      const response = await fetch(`${acsUrl}?${params}`);
      const data = await response.json() as any;

      if (data && data.length > 1) {
        const values = data[1]; // First row after headers
        
        const population = parseInt(values[0]) || 0;
        const medianIncome = parseInt(values[1]) || 0;
        const householdSize = parseFloat(values[2]) || 0;
        const medianAge = parseFloat(values[3]) || 0;
        const bachelorsDegree = parseInt(values[4]) || 0;
        const totalEducation = parseInt(values[5]) || 1;
        const laborForce = parseInt(values[6]) || 0;
        const unemployed = parseInt(values[7]) || 0;
        const belowPoverty = parseInt(values[8]) || 0;
        const housingUnits = parseInt(values[9]) || 0;
        const ownerOccupied = parseInt(values[10]) || 0;

        return {
          population,
          medianIncome,
          householdSize: Math.round(householdSize * 10) / 10,
          medianAge: Math.round(medianAge * 10) / 10,
          educationLevel: bachelorsDegree / totalEducation > 0.25 ? 'College+' : 
                         bachelorsDegree / totalEducation > 0.15 ? 'Some College' : 'High School',
          employmentRate: laborForce > 0 ? Math.round(((laborForce - unemployed) / laborForce) * 100) : 0,
          povertyRate: population > 0 ? Math.round((belowPoverty / population) * 100) : 0,
          housingUnits,
          ownerOccupiedRate: housingUnits > 0 ? Math.round((ownerOccupied / housingUnits) * 100) : 0
        };
      }

      return null;
    } catch (error) {
      console.error('ACS data fetch error:', error);
      return null;
    }
  }

  // Get economic census data for business patterns
  async getBusinessPatterns(state: string, county: string): Promise<any> {
    try {
      // County Business Patterns - Laundry services (NAICS 8123)
      const cbpUrl = `${this.baseUrl}/2021/cbp`;
      
      const params = new URLSearchParams({
        get: 'EMP,ESTAB,PAYANN',
        for: `county:${county}`,
        in: `state:${state}`,
        NAICS2017: '8123', // Laundry and dry cleaning services
        key: this.apiKey
      });

      const response = await fetch(`${cbpUrl}?${params}`);
      const data = await response.json() as any;

      if (data && data.length > 1) {
        const values = data[1];
        return {
          employees: parseInt(values[0]) || 0,
          establishments: parseInt(values[1]) || 0,
          payroll: parseInt(values[2]) || 0
        };
      }

      return null;
    } catch (error) {
      console.error('Business patterns fetch error:', error);
      return null;
    }
  }

  // Comprehensive location analysis combining multiple data sources
  async analyzeLocation(address: string): Promise<any> {
    try {
      // Step 1: Geocode the address
      const geocode = await this.geocodeAddress(address);
      if (!geocode) {
        throw new Error('Unable to geocode address');
      }

      // Step 2: Get demographic data
      const demographics = await this.getACSData(geocode.state, geocode.county, geocode.tract);
      if (!demographics) {
        throw new Error('Unable to fetch demographic data');
      }

      // Step 3: Get business patterns
      const businessData = await this.getBusinessPatterns(geocode.state, geocode.county);

      // Step 4: Calculate PEP Score based on real data
      const pepScore = this.calculatePEPScore(demographics, businessData, geocode);

      // Step 5: Generate comprehensive analysis
      return {
        address,
        coordinates: { lat: geocode.lat, lng: geocode.lng },
        demographics,
        businessData,
        pepScore,
        grade: this.assignGrade(pepScore),
        analysisTimestamp: new Date().toISOString(),
        dataSource: 'US Census Bureau API'
      };

    } catch (error) {
      console.error('Location analysis error:', error);
      throw error;
    }
  }

  // Calculate PEP Score using real Census data
  private calculatePEPScore(demographics: CensusData, businessData: any, location: GeocodeResult): number {
    let score = 50; // Base score

    // Population factor (30% weight)
    const populationScore = Math.min((demographics.population / 25000) * 30, 30);
    score += populationScore;

    // Income factor (25% weight)
    const incomeScore = demographics.medianIncome > 60000 ? 25 : 
                       demographics.medianIncome > 45000 ? 20 : 
                       demographics.medianIncome > 35000 ? 15 : 10;
    score += incomeScore;

    // Housing density factor (20% weight)
    const housingScore = demographics.ownerOccupiedRate < 60 ? 20 : // More renters = more customers
                        demographics.ownerOccupiedRate < 75 ? 15 : 10;
    score += housingScore;

    // Employment stability (15% weight)
    const employmentScore = demographics.employmentRate > 90 ? 15 :
                           demographics.employmentRate > 85 ? 12 :
                           demographics.employmentRate > 80 ? 8 : 5;
    score += employmentScore;

    // Competition factor (10% weight) - fewer laundromats = higher score
    const competitionScore = businessData?.establishments ? 
                            Math.max(10 - (businessData.establishments * 2), 0) : 10;
    score += competitionScore;

    return Math.min(Math.round(score), 100);
  }

  private assignGrade(score: number): 'A+' | 'A' | 'B+' | 'B' | 'C' {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    return 'C';
  }
}