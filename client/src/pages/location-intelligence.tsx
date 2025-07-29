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
  Home,
  Target,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Clock,
  Zap
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface LocationAnalysis {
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

export default function LocationIntelligence() {
  const [address, setAddress] = useState("");
  const [analysis, setAnalysis] = useState<LocationAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const analyzeLocation = async () => {
    if (!address.trim()) {
      setError("Please enter an address");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setProgress(0);
    setAnalysis(null);

    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + 15, 90));
    }, 500);

    try {
      const response = await apiRequest("POST", "/api/location/analyze", { address });
      const data = await response.json();
      
      if (data.success) {
        setAnalysis(data.analysis);
        setProgress(100);
      } else {
        setError(data.error || "Analysis failed");
      }
    } catch (err: any) {
      console.error("Location analysis error:", err);
      setError("Failed to analyze location. Please try again.");
    } finally {
      clearInterval(progressInterval);
      setIsAnalyzing(false);
      setTimeout(() => setProgress(0), 2000);
    }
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

        {/* Analysis Input */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="h-6 w-6 text-blue-400" />
              Analyze Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Input
                placeholder="Enter address (e.g., 123 Main St, Chicago, IL)"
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
                  {progress < 30 ? "Geocoding address..." :
                   progress < 60 ? "Fetching Census data..." :
                   progress < 90 ? "Calculating metrics..." :
                   "Generating recommendations..."}
                </p>
              </div>
            )}
            
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="h-4 w-4" />
                {error}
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

            {/* Detailed Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Demographics */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="h-6 w-6 text-blue-400" />
                    Demographics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">Total Households</div>
                      <div className="text-white font-semibold">
                        {analysis.demographics.totalHouseholds.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Renters</div>
                      <div className="text-white font-semibold">
                        {analysis.demographics.renterPercentage}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Median Age</div>
                      <div className="text-white font-semibold">
                        {analysis.demographics.medianAge} years
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Poverty Rate</div>
                      <div className="text-white font-semibold">
                        {analysis.demographics.povertyRate}%
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Laundry Metrics */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-6 w-6 text-green-400" />
                    Laundry Business Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">Monthly Traffic</div>
                      <div className="text-white font-semibold">
                        {analysis.laundryMetrics.monthlyFootTraffic.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Est. Revenue</div>
                      <div className="text-white font-semibold">
                        ${analysis.laundryMetrics.estimatedMonthlyRevenue.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Avg Spend/Visit</div>
                      <div className="text-white font-semibold">
                        ${analysis.laundryMetrics.avgSpendPerVisit}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Est. Competitors</div>
                      <div className="text-white font-semibold">
                        {analysis.laundryMetrics.estimatedCompetitors}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  AI Recommendations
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
                      {analysis.dataSource}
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
                Get Real Market Intelligence
              </h2>
              <p className="text-blue-200 mb-6">
                Enter any address to see real Census Bureau demographic data, 
                AI-powered market analysis, and revenue projections for laundromat locations.
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>Real geocoding</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-green-400" />
                  <span>Census Bureau data</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-400" />
                  <span>AI predictions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}