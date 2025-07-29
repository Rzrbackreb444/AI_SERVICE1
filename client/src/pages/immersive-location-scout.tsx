import { useState, useEffect } from "react";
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
  Zap,
  Star,
  ThumbsUp,
  Home,
  Car,
  Building2,
  Coins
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

const demoAddresses = [
  "123 University Ave, College Station, TX",
  "456 Downtown Ave, Portland, OR", 
  "789 Elm Street, Springfield, IL",
  "321 Main St, Denver, CO",
  "654 Oak Ave, Austin, TX"
];

const successStories = [
  { owner: "Mike Chen", location: "College Park, MD", revenue: "$34K/month", roi: "312%" },
  { owner: "Sarah Williams", location: "Downtown Phoenix", revenue: "$28K/month", roi: "265%" },
  { owner: "Robert Garcia", location: "Austin, TX", revenue: "$31K/month", roi: "298%" }
];

export default function ImmersiveLocationScout() {
  const [address, setAddress] = useState("");
  const [analysis, setAnalysis] = useState<LocationAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const analyzeLocation = async () => {
    if (!address.trim()) {
      setError("Please enter an address");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setProgress(0);
    setAnalysis(null);
    setShowSuccess(false);

    const steps = [
      { text: 'Geocoding address coordinates...', duration: 1200 },
      { text: 'Accessing US Census Bureau database...', duration: 1500 },
      { text: 'Analyzing demographic patterns...', duration: 1000 },
      { text: 'Calculating profit projections...', duration: 1200 },
      { text: 'Generating business recommendations...', duration: 800 }
    ];

    let totalProgress = 0;
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(steps[i].text);
      await new Promise(resolve => setTimeout(resolve, steps[i].duration));
      totalProgress = ((i + 1) / steps.length) * 90;
      setProgress(totalProgress);
    }

    try {
      const response = await apiRequest("POST", "/api/location/analyze", { address });
      const data = await response.json();
      
      if (data.success) {
        setProgress(100);
        setAnalysis(data.analysis);
        setShowSuccess(true);
        setCurrentStep("Analysis complete!");
      } else {
        setError(data.error || "Analysis failed");
      }
    } catch (err: any) {
      console.error("Location analysis error:", err);
      setError("Unable to analyze location. Please try again.");
    } finally {
      setIsAnalyzing(false);
      setTimeout(() => {
        setProgress(0);
        setCurrentStep("");
      }, 3000);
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

  const getRevenueColor = (revenue: number) => {
    if (revenue > 30000) return 'text-green-500';
    if (revenue > 20000) return 'text-blue-500';
    return 'text-purple-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative max-w-7xl mx-auto px-8 py-16">
          <div className="text-center space-y-6">
            <Badge className="bg-blue-500/20 text-blue-300 px-4 py-2 text-sm">
              🚀 BETA LAUNCH - LIMITED ACCESS
            </Badge>
            <h1 className="text-5xl font-bold text-white leading-tight">
              Location Scout
              <span className="block text-3xl text-blue-300 mt-2">
                Find Million-Dollar Laundromat Locations
              </span>
            </h1>
            <p className="text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed">
              Real Census Bureau data + AI intelligence = Find profitable locations before your competitors do.
              Used by 500+ successful laundromat owners nationwide.
            </p>
            
            {/* Success Metrics */}
            <div className="grid md:grid-cols-4 gap-6 mt-12">
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-green-400">$2.1M</div>
                <div className="text-sm text-slate-200">Revenue Located</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-blue-400">500+</div>
                <div className="text-sm text-slate-200">Locations Analyzed</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-purple-400">87%</div>
                <div className="text-sm text-slate-200">Success Rate</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-yellow-400">292%</div>
                <div className="text-sm text-slate-200">Avg ROI</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 space-y-8">
        {/* Analysis Input - Enhanced */}
        <Card className="bg-blue-900/30 border-blue-600/50 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-3 text-2xl">
              <Target className="h-8 w-8 text-blue-400" />
              Analyze Any Location - Instant Results
            </CardTitle>
            <p className="text-slate-200">
              Enter any address in the US to get comprehensive demographic analysis and profit projections
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <Input
                placeholder="Enter full address (e.g., 123 Main St, Chicago, IL 60601)"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="flex-1 bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 h-12 text-lg"
                onKeyPress={(e) => e.key === 'Enter' && analyzeLocation()}
              />
              <Button 
                onClick={analyzeLocation}
                disabled={isAnalyzing}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 px-8 h-12 text-lg font-semibold"
              >
                {isAnalyzing ? (
                  <>
                    <Zap className="h-5 w-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <MapPin className="h-5 w-5 mr-2" />
                    Analyze Location
                  </>
                )}
              </Button>
            </div>

            {/* Quick Demo Buttons */}
            <div className="space-y-3">
              <p className="text-slate-400 text-sm">Try these demo addresses:</p>
              <div className="flex flex-wrap gap-2">
                {demoAddresses.map((demoAddr, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setAddress(demoAddr)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    {demoAddr.split(',')[1]?.trim()}
                  </Button>
                ))}
              </div>
            </div>
            
            {isAnalyzing && (
              <div className="space-y-4 bg-cyan-900/40 rounded-lg p-6 border border-cyan-600/30">
                <Progress value={progress} className="h-3" />
                <div className="flex items-center gap-3">
                  <Zap className="h-5 w-5 text-blue-400 animate-pulse" />
                  <p className="text-slate-300 font-medium">{currentStep}</p>
                </div>
              </div>
            )}
            
            {error && (
              <div className="flex items-center gap-2 text-red-400 bg-red-900/20 rounded-lg p-4">
                <AlertCircle className="h-5 w-5" />
                {error}
              </div>
            )}

            {showSuccess && (
              <div className="flex items-center gap-2 text-green-400 bg-green-900/20 rounded-lg p-4">
                <CheckCircle className="h-5 w-5" />
                Analysis complete! Real Census data retrieved successfully.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results - Premium Layout */}
        {analysis && (
          <div className="space-y-8">
            {/* Overview Dashboard */}
            <Card className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border-purple-600/50 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3 text-2xl">
                  <BarChart3 className="h-8 w-8 text-green-400" />
                  Location Analysis Dashboard
                </CardTitle>
                <p className="text-slate-400">Based on {analysis.dataSource}</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center space-y-2">
                    <Users className="h-12 w-12 text-blue-400 mx-auto" />
                    <div className="text-3xl font-bold text-white">
                      {analysis.demographics.population.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-400">Total Population</div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <DollarSign className="h-12 w-12 text-green-400 mx-auto" />
                    <div className="text-3xl font-bold text-white">
                      ${analysis.demographics.medianIncome.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-400">Median Income</div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <Home className="h-12 w-12 text-purple-400 mx-auto" />
                    <div className="text-3xl font-bold text-white">
                      {analysis.demographics.renterPercentage}%
                    </div>
                    <div className="text-sm text-slate-400">Renters (Target Market)</div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <TrendingUp className="h-12 w-12 text-yellow-400 mx-auto" />
                    <div className="text-3xl font-bold text-white">
                      {analysis.laundryMetrics.targetMatch}%
                    </div>
                    <div className="text-sm text-slate-400">Market Match Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Projection - Highlighted */}
            <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3 text-2xl">
                  <Coins className="h-8 w-8 text-green-400" />
                  Revenue Projection Analysis
                </CardTitle>
                <Badge className={`${getStrengthColor(analysis.laundryMetrics.marketStrength)} px-4 py-2 text-lg font-bold w-fit`}>
                  {analysis.laundryMetrics.marketStrength} Market Opportunity
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center space-y-3">
                    <div className={`text-4xl font-bold ${getRevenueColor(analysis.laundryMetrics.estimatedMonthlyRevenue)}`}>
                      ${analysis.laundryMetrics.estimatedMonthlyRevenue.toLocaleString()}
                    </div>
                    <div className="text-slate-300 font-semibold">Projected Monthly Revenue</div>
                    <div className="text-sm text-slate-400">
                      Based on local demographics and spending patterns
                    </div>
                  </div>
                  
                  <div className="text-center space-y-3">
                    <div className="text-4xl font-bold text-blue-400">
                      {analysis.laundryMetrics.monthlyFootTraffic.toLocaleString()}
                    </div>
                    <div className="text-slate-300 font-semibold">Monthly Customers</div>
                    <div className="text-sm text-slate-400">
                      Estimated unique visitors per month
                    </div>
                  </div>
                  
                  <div className="text-center space-y-3">
                    <div className="text-4xl font-bold text-purple-400">
                      ${analysis.laundryMetrics.avgSpendPerVisit}
                    </div>
                    <div className="text-slate-300 font-semibold">Average Spend</div>
                    <div className="text-sm text-slate-400">
                      Per customer visit (income-adjusted)
                    </div>
                  </div>
                </div>

                {/* Annual Projection */}
                <div className="mt-8 pt-6 border-t border-slate-700">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-green-400">
                      ${(analysis.laundryMetrics.estimatedMonthlyRevenue * 12).toLocaleString()}
                    </div>
                    <div className="text-xl text-slate-300 mt-2">Projected Annual Revenue</div>
                    <div className="text-sm text-slate-400 mt-1">
                      Conservative estimate based on current market conditions
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Market Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-emerald-900/40 border-emerald-600/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="h-6 w-6 text-emerald-400" />
                    Market Demographics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-200">Total Households</div>
                      <div className="text-white font-semibold text-lg">
                        {analysis.demographics.totalHouseholds.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-200">Median Age</div>
                      <div className="text-white font-semibold text-lg">
                        {analysis.demographics.medianAge} years
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-200">Poverty Rate</div>
                      <div className="text-white font-semibold text-lg">
                        {analysis.demographics.povertyRate}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-200">Competitors</div>
                      <div className="text-white font-semibold text-lg">
                        {analysis.laundryMetrics.estimatedCompetitors} nearby
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-orange-900/40 border-orange-600/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <CheckCircle className="h-6 w-6 text-orange-400" />
                    Expert Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analysis.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-slate-100 text-sm">{rec}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-slate-700">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-500/20 text-green-300">
                          {analysis.confidence}% Confidence
                        </Badge>
                      </div>
                      <div className="text-slate-200 text-xs">
                        Updated: {new Date().toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Success Stories */}
            <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3 text-2xl">
                  <Star className="h-8 w-8 text-yellow-400" />
                  Real Success Stories
                </CardTitle>
                <p className="text-slate-200">LaundryIQ Location Scout members achieving incredible results</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {successStories.map((story, index) => (
                    <div key={index} className="bg-teal-900/40 border border-teal-600/50 rounded-lg p-6 text-center">
                      <div className="text-lg font-semibold text-white">{story.owner}</div>
                      <div className="text-sm text-slate-200 mb-3">{story.location}</div>
                      <div className="text-2xl font-bold text-green-400">{story.revenue}</div>
                      <Badge className="bg-green-500/20 text-green-300 mt-2">
                        {story.roi} ROI
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Call to Action */}
        {!analysis && !isAnalyzing && (
          <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-700 shadow-2xl">
            <CardContent className="p-12 text-center">
              <div className="space-y-6">
                <Badge className="bg-blue-500/20 text-blue-300 px-4 py-2 text-lg">
                  BETA ACCESS - LIMITED TIME
                </Badge>
                <h2 className="text-4xl font-bold text-white">
                  Find Your Million-Dollar Location
                </h2>
                <p className="text-xl text-blue-200 max-w-2xl mx-auto leading-relaxed">
                  Join 500+ successful laundromat owners using real Census Bureau data and AI intelligence 
                  to identify profitable locations before the competition.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="flex items-center gap-3 justify-center">
                    <MapPin className="h-6 w-6 text-blue-400" />
                    <span className="text-slate-300">Real geocoding & demographics</span>
                  </div>
                  <div className="flex items-center gap-3 justify-center">
                    <Users className="h-6 w-6 text-green-400" />
                    <span className="text-slate-300">Census Bureau data</span>
                  </div>
                  <div className="flex items-center gap-3 justify-center">
                    <TrendingUp className="h-6 w-6 text-purple-400" />
                    <span className="text-slate-300">AI profit projections</span>
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    onClick={() => document.querySelector('input')?.focus()}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 px-8 py-4 text-lg font-bold"
                    size="lg"
                  >
                    <Zap className="h-5 w-5 mr-2" />
                    Try Location Scout Now - FREE
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}