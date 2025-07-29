import fetch from 'node-fetch';

interface CensusData {
  population: number;
  medianIncome: number;
  householdsTotal: number;
  renters: number;
  ageMedian: number;
  raceWhite: number;
  raceBlack: number;
  raceHispanic: number;
  educationBachelor: number;
  povertyRate: number;
}

interface GeocodeResult {
  lat: number;
  lng: number;
  county: string;
  state: string;
  tract: string;
}

export class CensusService {
  private static apiKey = process.env.CENSUS_API_KEY;
  private static baseUrl = 'https://api.census.gov/data/2021/acs/acs5';
  
  // Geocode address to get census tract
  static async geocodeAddress(address: string): Promise<GeocodeResult | null> {
    try {
      // Use Census Geocoding API with geographies parameter
      const geocodeUrl = `https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=${encodeURIComponent(address)}&benchmark=Public_AR_Current&vintage=Current_Current&format=json`;
      
      console.log(`Geocoding URL: ${geocodeUrl}`);
      
      const response = await fetch(geocodeUrl);
      const data = await response.json() as any;
      
      console.log('Geocoding response:', JSON.stringify(data, null, 2));
      
      if (data.result?.addressMatches?.length > 0) {
        const match = data.result.addressMatches[0];
        const coords = match.coordinates;
        const geographies = match.geographies;
        
        console.log('Match found:', match);
        console.log('Geographies:', geographies);
        
        // Check if required data exists
        if (!coords) {
          console.error('No coordinates found');
          return null;
        }

        if (!geographies) {
          console.error('No geographies found');
          return null;
        }
        
        // Extract geographic identifiers - check multiple possible keys
        const county = geographies['Counties']?.[0]?.COUNTY || 
                      geographies['2020 Counties']?.[0]?.COUNTY ||
                      geographies['County Subdivisions']?.[0]?.COUNTY;
        
        const state = geographies['States']?.[0]?.STATE || 
                     geographies['2020 States']?.[0]?.STATE;
        
        const tract = geographies['Census Tracts']?.[0]?.TRACT || 
                     geographies['2020 Census Tracts']?.[0]?.TRACT;
        
        if (!county || !state || !tract) {
          console.error('Missing required geography data:', { county, state, tract });
          return null;
        }
        
        return {
          lat: parseFloat(coords.y),
          lng: parseFloat(coords.x),
          county: county,
          state: state,
          tract: tract
        };
      }
      
      console.log('No address matches found');
      return null;
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  }
  
  // Get detailed census data for a specific tract
  static async getCensusData(state: string, county: string, tract: string): Promise<CensusData | null> {
    if (!this.apiKey) {
      console.error('Census API key not configured');
      return null;
    }
    
    try {
      // Define the variables we want to fetch
      const variables = [
        'B01003_001E', // Total Population
        'B19013_001E', // Median household income
        'B25003_001E', // Total households
        'B25003_003E', // Renter-occupied households
        'B01002_001E', // Median age
        'B02001_002E', // White alone
        'B02001_003E', // Black alone
        'B03003_003E', // Hispanic/Latino
        'B15003_022E', // Bachelor's degree
        'B17001_002E', // Income below poverty level
      ];
      
      const variableString = variables.join(',');
      const url = `${this.baseUrl}?get=${variableString}&for=tract:${tract}&in=state:${state}%20county:${county}&key=${this.apiKey}`;
      
      const response = await fetch(url);
      const data = await response.json() as any;
      
      if (data && data.length > 1) {
        const values = data[1]; // First row is headers, second row is data
        
        return {
          population: parseInt(values[0]) || 0,
          medianIncome: parseInt(values[1]) || 0,
          householdsTotal: parseInt(values[2]) || 0,
          renters: parseInt(values[3]) || 0,
          ageMedian: parseFloat(values[4]) || 0,
          raceWhite: parseInt(values[5]) || 0,
          raceBlack: parseInt(values[6]) || 0,
          raceHispanic: parseInt(values[7]) || 0,
          educationBachelor: parseInt(values[8]) || 0,
          povertyRate: parseInt(values[9]) || 0,
        };
      }
      
      return null;
    } catch (error) {
      console.error('Census data fetch error:', error);
      return null;
    }
  }
  
  // Calculate laundromat-specific metrics
  static calculateLaundryMetrics(censusData: CensusData, location: GeocodeResult) {
    const {
      population,
      medianIncome,
      householdsTotal,
      renters,
      ageMedian,
      povertyRate
    } = censusData;
    
    // Calculate target demographic match (renters + lower-middle income + urban density)
    const renterPercentage = (renters / householdsTotal) * 100;
    const incomeRange = medianIncome >= 30000 && medianIncome <= 75000 ? 100 : 50;
    const densityScore = population > 5000 ? 100 : population > 2000 ? 70 : 40;
    const ageScore = ageMedian >= 25 && ageMedian <= 45 ? 100 : 70;
    
    const targetMatch = Math.round((renterPercentage + incomeRange + densityScore + ageScore) / 4);
    
    // Estimate monthly foot traffic based on population and demographics
    const householdsWithLaundryNeed = Math.round(householdsTotal * (renterPercentage / 100) * 0.85);
    const monthlyFootTraffic = householdsWithLaundryNeed * 8; // Average 8 visits per month
    
    // Revenue projections based on local income levels
    const avgSpendPerVisit = medianIncome > 60000 ? 8.50 : medianIncome > 40000 ? 6.75 : 5.25;
    const monthlyRevenue = Math.round(monthlyFootTraffic * avgSpendPerVisit);
    
    // Competition estimation (simplified - in reality would use business directory APIs)
    const competitorEstimate = Math.max(0, Math.floor(population / 8000)); // Rough estimate
    
    return {
      targetMatch,
      monthlyFootTraffic,
      monthlyRevenue,
      competitorEstimate,
      renterPercentage: Math.round(renterPercentage),
      avgSpendPerVisit,
      marketStrength: targetMatch > 80 ? 'Excellent' : targetMatch > 60 ? 'Good' : 'Fair'
    };
  }
  
  // Main analysis function
  static async analyzeLocation(address: string) {
    try {
      // Step 1: Geocode the address
      const geocode = await this.geocodeAddress(address);
      if (!geocode) {
        throw new Error('Address could not be geocoded');
      }
      
      // Step 2: Get census data
      const censusData = await this.getCensusData(geocode.state, geocode.county, geocode.tract);
      if (!censusData) {
        throw new Error('Census data not available for this location');
      }
      
      // Step 3: Calculate laundry-specific metrics
      const metrics = this.calculateLaundryMetrics(censusData, geocode);
      
      return {
        address,
        coordinates: {
          lat: geocode.lat,
          lng: geocode.lng
        },
        demographics: {
          population: censusData.population,
          medianIncome: censusData.medianIncome,
          totalHouseholds: censusData.householdsTotal,
          renterPercentage: metrics.renterPercentage,
          medianAge: censusData.ageMedian,
          povertyRate: Math.round((censusData.povertyRate / censusData.population) * 100)
        },
        laundryMetrics: {
          targetMatch: metrics.targetMatch,
          monthlyFootTraffic: metrics.monthlyFootTraffic,
          estimatedMonthlyRevenue: metrics.monthlyRevenue,
          avgSpendPerVisit: metrics.avgSpendPerVisit,
          marketStrength: metrics.marketStrength,
          estimatedCompetitors: metrics.competitorEstimate
        },
        recommendations: this.generateRecommendations(metrics, censusData),
        confidence: 85, // Based on Census data reliability
        dataSource: 'US Census Bureau ACS 2021 5-Year Estimates'
      };
      
    } catch (error) {
      console.error('Location analysis error:', error);
      throw error;
    }
  }
  
  private static generateRecommendations(metrics: any, censusData: CensusData): string[] {
    const recommendations: string[] = [];
    
    if (metrics.targetMatch > 80) {
      recommendations.push("Excellent location with strong target demographics");
    }
    
    if (metrics.renterPercentage > 60) {
      recommendations.push("High renter population indicates strong laundry demand");
    }
    
    if (censusData.medianIncome > 50000) {
      recommendations.push("Income levels support premium pricing strategy");
    } else if (censusData.medianIncome < 35000) {
      recommendations.push("Focus on competitive pricing and value positioning");
    }
    
    if (metrics.monthlyFootTraffic > 10000) {
      recommendations.push("High traffic potential - consider larger facility");
    }
    
    if (metrics.competitorEstimate === 0) {
      recommendations.push("Limited competition - excellent market opportunity");
    } else if (metrics.competitorEstimate > 2) {
      recommendations.push("Saturated market - differentiation will be key");
    }
    
    return recommendations;
  }
}