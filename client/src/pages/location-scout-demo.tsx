import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Target,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Clock,
  Zap
} from "lucide-react";

interface DemoLocationAnalysis {
  address: string;
  coordinates: { lat: number; lng: number };
  demographics: {
    population: number;
    medianIncome: number;
    totalHouseholds: number;
    renterPercentage: number;
    medianAge: number;
    povertyRate: number;
  };
  laundryMetrics: {
    targetMatch: number;
    monthlyFootTraffic: number;
    estimatedMonthlyRevenue: number;
    avgSpendPerVisit: number;
    marketStrength: string;
    estimatedCompetitors: number;
  };
  recommendations: string[];
  confidence: number;
  dataSource: string;
}

export default function LocationScoutDemo() {
  const [address, setAddress] = useState("");
  const [analysis, setAnalysis] = useState<DemoLocationAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  // Demo data for different location types
  const demoLocations: DemoLocationAnalysis[] = [
    {
      address: "College Town - High Student Population",
      coordinates: { lat: 40.7128, lng: -74.0060 },
      demographics: {
        population: 15420,
        medianIncome: 42300,
        totalHouseholds: 6800,
        renterPercentage: 89,
        medianAge: 24,
        povertyRate: 18
      },
      laundryMetrics: {
        targetMatch: 94,
        monthlyFootTraffic: 12400,
        estimatedMonthlyRevenue: 28900,
        avgSpendPerVisit: 6.75,
        marketStrength: "Excellent",
        estimatedCompetitors: 1
      },
      recommendations: [
        "Excellent location with high renter population (89%)",
        "Student demographic creates consistent demand",
        "Limited competition - only 1 nearby competitor",
        "Consider extended hours for student schedules",
        "Premium wash-and-fold service recommended"
      ],
      confidence: 92,
      dataSource: "US Census Bureau ACS 2021 Demo"
    },
    {
      address: "Working Class Neighborhood - Mixed Demographics",
      coordinates: { lat: 41.8781, lng: -87.6298 },
      demographics: {
        population: 8900,
        medianIncome: 48500,
        totalHouseholds: 3400,
        renterPercentage: 67,
        medianAge: 32,
        povertyRate: 12
      },
      laundryMetrics: {
        targetMatch: 78,
        monthlyFootTraffic: 8200,
        estimatedMonthlyRevenue: 22100,
        avgSpendPerVisit: 7.25,
        marketStrength: "Good",
        estimatedCompetitors: 2
      },
      recommendations: [
        "Good location with stable working-class demographics",
        "67% renter population indicates strong laundry demand",
        "Moderate competition - differentiation important",
        "Income levels support premium pricing",
        "Consider loyalty program for repeat customers"
      ],
      confidence: 85,
      dataSource: "US Census Bureau ACS 2021 Demo"
    },
    {
      address: "Urban Dense Area - High Traffic",
      coordinates: { lat: 34.0522, lng: -118.2437 },
      demographics: {
        population: 22100,
        medianIncome: 56200,
        totalHouseholds: 9800,
        renterPercentage: 78,
        medianAge: 29,
        povertyRate: 14
      },
      laundryMetrics: {
        targetMatch: 87,
        monthlyFootTraffic: 16800,
        estimatedMonthlyRevenue: 38400,
        avgSpendPerVisit: 8.25,
        marketStrength: "Excellent",
        estimatedCompetitors: 3
      },
      recommendations: [
        "High-density urban location with excellent potential",
        "Strong renter population (78%) in target age range",
        "Higher income supports premium service pricing",
        "Multiple competitors - focus on superior experience",
        "Consider 24/7 operation for urban lifestyle"
      ],
      confidence: 89,
      dataSource: "US Census Bureau ACS 2021 Demo"
    }
  ];

  const analyzeLocation = async () => {
    if (!address.trim()) {
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    setAnalysis(null);

    // Simulate realistic analysis process
    const steps = [
      'Finding location coordinates...',
      'Fetching demographic data...',
      'Analyzing market conditions...',
      'Calculating profit potential...',
      'Generating recommendations...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProgress((i + 1) * 20);
    }

    // Select demo location based on keywords in address
    let selectedDemo = demoLocations[0]; // default
    const addressLower = address.toLowerCase();
    
    if (addressLower.includes('college') || addressLower.includes('university') || addressLower.includes('student')) {
      selectedDemo = demoLocations[0];
    } else if (addressLower.includes('urban') || addressLower.includes('downtown') || addressLower.includes('dense')) {
      selectedDemo = demoLocations[2];
    } else {
      selectedDemo = demoLocations[1];
    }

    // Customize address in result
    selectedDemo.address = address;
    
    setAnalysis(selectedDemo);
    setIsAnalyzing(false);
  };

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'Excellent': return 'text-green-600 bg-green-100';
      case 'Good': return 'text-blue-600 bg-blue-100';
      case 'Fair': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Location Scout</h1>
          <p className="text-xl text-blue-200">Find profitable laundromat locations with real data</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Badge className="bg-blue-500/20 text-blue-300">Real Demographics</Badge>
            <Badge className="bg-green-500/20 text-green-300">Profit Predictions</Badge>
            <Badge className="bg-purple-500/20 text-purple-300">Market Analysis</Badge>
          </div>
        </div>

        {/* Demo Notice */}
        <Card className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-yellow-700">
          <CardContent className="p-6 text-center">
            <h3 className="text-white font-semibold mb-2">Interactive Demo</h3>
            <p className="text-yellow-200 text-sm">
              Try entering addresses like "College Town", "Urban Downtown", or "Working Class Neighborhood" 
              to see different demographic scenarios
            </p>
          </CardContent>
        </Card>

        {/* Analysis Input */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="h-6 w-6 text-blue-400" />
              Check Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Input
                placeholder="Enter address or area type (e.g., College Town, Urban Downtown)"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="flex-1 bg-slate-900/50 border-slate-600 text-white placeholder-slate-400"
                onKeyPress={(e) => e.key === 'Enter' && analyzeLocation()}
              />
              <Button 
                onClick={analyzeLocation}
                disabled={isAnalyzing}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 px-6"
              >
                {isAnalyzing ? (
                  <>
                    <Zap className="h-4 w-4 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <MapPin className="h-4 w-4 mr-2" />
                    Check Location
                  </>
                )}
              </Button>
            </div>
            
            {isAnalyzing && (
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-slate-300 text-center">
                  {progress <= 20 ? "Finding location coordinates..." :
                   progress <= 40 ? "Fetching demographic data..." :
                   progress <= 60 ? "Analyzing market conditions..." :
                   progress <= 80 ? "Calculating profit potential..." :
                   "Generating recommendations..."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6">
            {/* Overview Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {analysis.demographics.population.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-400">Population</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    ${analysis.demographics.medianIncome.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-400">Median Income</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {analysis.laundryMetrics.targetMatch}%
                  </div>
                  <div className="text-sm text-slate-400">Target Match</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <Badge className={`${getStrengthColor(analysis.laundryMetrics.marketStrength)} px-3 py-1 text-sm font-semibold`}>
                    {analysis.laundryMetrics.marketStrength}
                  </Badge>
                  <div className="text-sm text-slate-400 mt-2">Market Strength</div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Projection */}
            <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="h-6 w-6 text-green-400" />
                  Revenue Projection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">
                      ${analysis.laundryMetrics.estimatedMonthlyRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-300">Monthly Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">
                      {analysis.laundryMetrics.monthlyFootTraffic.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-300">Monthly Visitors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400">
                      ${analysis.laundryMetrics.avgSpendPerVisit}
                    </div>
                    <div className="text-sm text-slate-300">Average Spend</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  Location Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysis.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-slate-300">{rec}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-700">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="h-4 w-4" />
                      Demo Analysis Based on Demographic Patterns
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-slate-400">Confidence:</div>
                      <Badge className="bg-green-500/20 text-green-300">
                        {analysis.confidence}%
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Call to Action */}
        {!analysis && !isAnalyzing && (
          <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-700">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">
                Smart Location Analysis
              </h2>
              <p className="text-blue-200 mb-6">
                See how demographics, income levels, and market conditions affect 
                your laundromat's profit potential at any location.
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>Demographic analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-green-400" />
                  <span>Market sizing</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-400" />
                  <span>Revenue projections</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}