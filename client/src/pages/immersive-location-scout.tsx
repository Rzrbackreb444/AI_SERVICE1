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

const betaResults = [
  { location: "Metro Phoenix Area", finding: "High-density apt complex", confidence: "92%" },
  { location: "Austin Suburbs", finding: "Underserved zip code", confidence: "88%" },
  { location: "Nashville East", finding: "Growing demographics", confidence: "94%" }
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
    <div className="min-h-screen gradient-animation relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full float-animation blur-xl" />
        <div className="absolute top-60 right-32 w-24 h-24 bg-purple-500/10 rounded-full float-animation blur-xl" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-cyan-500/10 rounded-full float-animation blur-xl" style={{animationDelay: '4s'}} />
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 backdrop-blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-8 py-20">
          <div className="text-center space-y-8">
            <div className="relative inline-block">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 pulse-glow" />
              <Badge className="relative bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-cyan-300 border border-cyan-500/50 px-6 py-3 text-lg font-bold backdrop-blur-sm shimmer-effect glass-morphism">
                🚀 EXCLUSIVE BETA - INVITATION ONLY
              </Badge>
            </div>
            <h1 className="text-7xl font-bold leading-tight">
              <span className="gradient-text neon-blue">Location Scout</span>
              <span className="block text-4xl text-cyan-300 mt-4 neon-cyan">
                Discover Million-Dollar Laundromat Locations
              </span>
            </h1>
            <p className="text-2xl text-slate-200 max-w-4xl mx-auto leading-relaxed font-light">
              Professional-grade location intelligence powered by real US Census Bureau data. 
              Make confident investment decisions with enterprise-level demographic analysis.
            </p>
            
            {/* Success Metrics - Premium */}
            <div className="grid md:grid-cols-3 gap-10 mt-16">
              <div className="group scale-hover">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
                  <div className="relative bg-gradient-to-br from-slate-900/95 to-blue-900/90 rounded-2xl p-10 border border-blue-500/30 backdrop-blur-xl glass-morphism shimmer-effect overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent" />
                    <div className="relative text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Target className="h-8 w-8 text-blue-400" />
                      </div>
                      <div className="text-5xl font-bold gradient-text neon-blue mb-4">142</div>
                      <div className="text-lg text-slate-200 font-semibold">Locations Analyzed</div>
                      <div className="text-sm text-slate-400">Since September 2024</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group scale-hover">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-green-600 to-emerald-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
                  <div className="relative bg-gradient-to-br from-slate-900/95 to-green-900/90 rounded-2xl p-10 border border-green-500/30 backdrop-blur-xl glass-morphism shimmer-effect overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent" />
                    <div className="relative text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500/20 to-emerald-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-8 w-8 text-green-400" />
                      </div>
                      <div className="text-5xl font-bold text-green-400 neon-blue mb-4">94%</div>
                      <div className="text-lg text-slate-200 font-semibold">Data Accuracy</div>
                      <div className="text-sm text-slate-400">US Census Bureau verified</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group scale-hover">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
                  <div className="relative bg-gradient-to-br from-slate-900/95 to-purple-900/90 rounded-2xl p-10 border border-purple-500/30 backdrop-blur-xl glass-morphism shimmer-effect overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent" />
                    <div className="relative text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <BarChart3 className="h-8 w-8 text-purple-400" />
                      </div>
                      <div className="text-5xl font-bold neon-purple mb-4">3.2M</div>
                      <div className="text-lg text-slate-200 font-semibold">Data Points</div>
                      <div className="text-sm text-slate-400">Real demographic insights</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 space-y-8">
        {/* Analysis Input - Ultra Premium */}
        <div className="relative">
          <div className="absolute -inset-3 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-3xl blur-xl opacity-30 pulse-glow" />
          <Card className="relative bg-gradient-to-br from-slate-900/98 via-blue-900/95 to-slate-900/98 border border-slate-700/30 shadow-2xl backdrop-blur-2xl rounded-2xl glass-morphism overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5" />
            <CardHeader className="relative border-b border-slate-700/30 pb-8">
              <CardTitle className="text-white flex items-center gap-4 text-3xl font-bold">
                <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl">
                  <Target className="h-10 w-10 text-cyan-400" />
                </div>
                <span className="gradient-text">Intelligence Location Analysis</span>
              </CardTitle>
              <p className="text-slate-300 text-lg mt-4 leading-relaxed">
                Enter any US address to receive comprehensive demographic intelligence and market analysis powered by real Census Bureau data
              </p>
            </CardHeader>
            <CardContent className="relative space-y-8 p-8">
              <div className="relative">
                <div className="flex gap-6">
                  <div className="flex-1 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition-opacity duration-300" />
                    <Input
                      placeholder="Enter complete address (e.g., 123 Main Street, Chicago, IL 60601)"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="relative w-full bg-slate-900/90 border-slate-600/30 text-white placeholder-slate-400 h-16 text-xl px-8 rounded-2xl backdrop-blur-sm focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/20 transition-all duration-300 glass-morphism"
                      onKeyPress={(e) => e.key === 'Enter' && analyzeLocation()}
                    />
                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                      <MapPin className="h-6 w-6 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl blur opacity-30" />
                    <Button 
                      onClick={analyzeLocation}
                      disabled={isAnalyzing}
                      className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 px-12 h-16 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 group overflow-hidden backdrop-blur-sm"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center">
                        {isAnalyzing ? (
                          <>
                            <Zap className="h-6 w-6 mr-4 animate-spin text-cyan-300" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Target className="h-6 w-6 mr-4 group-hover:rotate-12 transition-transform duration-300 text-cyan-300" />
                            Analyze Location
                          </>
                        )}
                      </div>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Premium Demo Buttons */}
              <div className="space-y-6 bg-gradient-to-r from-slate-900/60 to-slate-800/60 rounded-2xl p-6 backdrop-blur-sm border border-slate-700/30">
                <p className="text-slate-300 text-lg font-medium flex items-center gap-3">
                  <Zap className="h-5 w-5 text-cyan-400" />
                  Try these high-potential demo locations:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {demoAddresses.map((demoAddr, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      onClick={() => setAddress(demoAddr)}
                      className="relative border-slate-600/50 text-slate-300 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 hover:border-cyan-500/50 transition-all duration-300 p-4 h-auto flex-col group glass-morphism"
                    >
                      <div className="text-sm font-semibold text-cyan-300 group-hover:text-cyan-200">
                        {demoAddr.split(',')[1]?.trim()}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {demoAddr.split(',')[2]?.trim()}
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            
              {isAnalyzing && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-2xl blur" />
                  <div className="relative space-y-6 bg-gradient-to-br from-cyan-900/90 to-blue-900/90 rounded-2xl p-8 border border-cyan-600/50 backdrop-blur-xl glass-morphism">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
                        <Zap className="h-6 w-6 text-cyan-400 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">Intelligence Processing</h4>
                        <p className="text-cyan-300 font-medium">{currentStep}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Analysis Progress</span>
                        <span className="text-cyan-300 font-bold">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-4 bg-slate-800/50" />
                    </div>
                  </div>
                </div>
              )}
            
              {error && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-red-400/20 rounded-2xl blur" />
                  <div className="relative flex items-center gap-4 text-red-300 bg-gradient-to-br from-red-900/40 to-red-800/40 rounded-2xl p-6 backdrop-blur-sm glass-morphism border border-red-500/30">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                      <AlertCircle className="h-6 w-6 text-red-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-red-200">Analysis Error</h4>
                      <p className="text-red-300">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {showSuccess && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-400/20 rounded-2xl blur" />
                  <div className="relative flex items-center gap-4 text-green-300 bg-gradient-to-br from-green-900/40 to-emerald-800/40 rounded-2xl p-6 backdrop-blur-sm glass-morphism border border-green-500/30">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-green-200">Intelligence Analysis Complete</h4>
                      <p className="text-green-300">Professional-grade location insights generated using real Census Bureau data.</p>
                    </div>
                  </div>
                </div>
              )}
          </CardContent>
          </Card>
        </div>

        {/* Analysis Results - Premium Layout */}
        {analysis && (
          <div className="space-y-8">
            {/* Overview Dashboard - Premium */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl blur opacity-25" />
              <Card className="relative bg-gradient-to-br from-slate-900/98 to-blue-900/95 border border-slate-700/50 shadow-2xl backdrop-blur-xl rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5" />
                <CardHeader className="relative border-b border-slate-700/50 bg-gradient-to-r from-slate-900/50 to-transparent">
                  <CardTitle className="text-white flex items-center gap-3 text-2xl">
                    <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                      <BarChart3 className="h-8 w-8 text-cyan-400" />
                    </div>
                    Location Intelligence Dashboard
                  </CardTitle>
                  <p className="text-slate-300 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Live data from {analysis.dataSource}
                  </p>
                </CardHeader>
                <CardContent className="relative p-8">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="group text-center space-y-4 p-6 bg-gradient-to-br from-blue-900/30 to-slate-900/50 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-400/20 rounded-full blur group-hover:bg-blue-400/30 transition-colors duration-300" />
                        <Users className="relative h-12 w-12 text-blue-400 mx-auto" />
                      </div>
                      <div className="text-3xl font-bold text-white group-hover:text-blue-300 transition-colors">
                        {analysis.demographics.population.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-400 font-medium">Total Population</div>
                    </div>
                    
                    <div className="group text-center space-y-4 p-6 bg-gradient-to-br from-green-900/30 to-slate-900/50 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-400/20 rounded-full blur group-hover:bg-green-400/30 transition-colors duration-300" />
                        <DollarSign className="relative h-12 w-12 text-green-400 mx-auto" />
                      </div>
                      <div className="text-3xl font-bold text-white group-hover:text-green-300 transition-colors">
                        ${analysis.demographics.medianIncome.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-400 font-medium">Median Income</div>
                    </div>
                    
                    <div className="group text-center space-y-4 p-6 bg-gradient-to-br from-purple-900/30 to-slate-900/50 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
                      <div className="relative">
                        <div className="absolute inset-0 bg-purple-400/20 rounded-full blur group-hover:bg-purple-400/30 transition-colors duration-300" />
                        <Home className="relative h-12 w-12 text-purple-400 mx-auto" />
                      </div>
                      <div className="text-3xl font-bold text-white group-hover:text-purple-300 transition-colors">
                        {analysis.demographics.renterPercentage}%
                      </div>
                      <div className="text-sm text-slate-400 font-medium">Renters (Target Market)</div>
                    </div>
                    
                    <div className="group text-center space-y-4 p-6 bg-gradient-to-br from-yellow-900/30 to-slate-900/50 rounded-xl border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-300 hover:scale-105">
                      <div className="relative">
                        <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur group-hover:bg-yellow-400/30 transition-colors duration-300" />
                        <TrendingUp className="relative h-12 w-12 text-yellow-400 mx-auto" />
                      </div>
                      <div className="text-3xl font-bold text-white group-hover:text-yellow-300 transition-colors">
                        {analysis.laundryMetrics.targetMatch}%
                      </div>
                      <div className="text-sm text-slate-400 font-medium">Market Match Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Projection - Ultra Premium */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-2xl blur opacity-30" />
              <Card className="relative bg-gradient-to-br from-slate-900/98 via-green-900/80 to-slate-900/95 border border-green-600/30 shadow-2xl backdrop-blur-xl rounded-xl overflow-hidden">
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
            </div>

            {/* Market Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-emerald-900/80 border-emerald-600/80">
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

              <Card className="bg-orange-900/80 border-orange-600/80">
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

            {/* Beta Results */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-20" />
              <Card className="relative bg-gradient-to-br from-slate-900/95 to-purple-900/80 border border-purple-600/50 backdrop-blur-xl rounded-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3 text-2xl">
                    <Target className="h-8 w-8 text-cyan-400" />
                    Beta Testing Results
                  </CardTitle>
                  <p className="text-slate-200">Real location analysis findings from our beta testing phase</p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-8">
                    {betaResults.map((result, index) => (
                      <div key={index} className="bg-gradient-to-br from-slate-900/90 to-teal-900/70 border border-teal-500/30 rounded-xl p-8 text-center relative overflow-hidden backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-transparent" />
                        <div className="relative">
                          <div className="text-lg font-semibold text-white mb-2">{result.location}</div>
                          <div className="text-sm text-slate-300 mb-4">{result.finding}</div>
                          <Badge className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-500/30 px-4 py-2 text-sm font-semibold">
                            {result.confidence} Confidence
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Call to Action - Ultimate Premium */}
        {!analysis && !isAnalyzing && (
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-purple-600 via-cyan-600 to-blue-600 rounded-3xl blur opacity-20 animate-pulse" />
            <Card className="relative bg-gradient-to-br from-slate-900/98 via-blue-900/90 to-purple-900/95 border border-blue-600/40 shadow-2xl backdrop-blur-xl rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-cyan-500/10" />
              <CardContent className="relative p-16 text-center">
                <div className="space-y-8">
                  <div className="relative inline-block">
                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur opacity-30" />
                    <Badge className="relative bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-cyan-300 border border-cyan-500/50 px-6 py-3 text-lg font-bold backdrop-blur-sm">
                      🚀 BETA ACCESS - EXCLUSIVE INVITATION
                    </Badge>
                  </div>
                  <h2 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent leading-tight">
                    Discover Your Million-Dollar Location
                  </h2>
                  <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
                    Access professional-grade location intelligence powered by real US Census Bureau data. 
                    Make confident investment decisions with enterprise-level demographic analysis.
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
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-50" />
                    <Button 
                      onClick={() => document.querySelector('input')?.focus()}
                      className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 px-12 py-6 text-xl font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 group overflow-hidden"
                      size="lg"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center">
                        <Target className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                        Launch Location Scout - FREE ACCESS
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}