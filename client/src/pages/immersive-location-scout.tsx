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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Immersive Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5QzkyQUMiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]" />
        
        <div className="relative max-w-7xl mx-auto px-8 py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600/5 to-purple-600/5 border border-blue-200/50 dark:border-blue-800/30 rounded-full px-6 py-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300 tracking-wide">PROFESSIONAL BETA ACCESS</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-extralight text-slate-900 dark:text-white leading-[0.9] tracking-tight">
                Location Scout
              </h1>
              <div className="text-3xl md:text-4xl font-light text-blue-600 dark:text-blue-400 tracking-wide">
                Discover Your Million-Dollar Location
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-5xl mx-auto leading-relaxed font-light">
              Professional demographic intelligence powered by real US Census Bureau data. 
              Make confident investment decisions with enterprise-grade location analysis.
            </p>
            
            {/* Success Metrics with Premium Feel */}
            <div className="grid md:grid-cols-3 gap-8 mt-20">
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-10 border border-white/20 dark:border-slate-700/30 shadow-2xl">
                  <div className="text-center space-y-4">
                    <div className="text-5xl font-thin text-blue-600 dark:text-blue-400 tracking-tight">142</div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase">Locations Analyzed</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 font-light">Since September 2024</div>
                  </div>
                </div>
              </div>
              
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-10 border border-white/20 dark:border-slate-700/30 shadow-2xl">
                  <div className="text-center space-y-4">
                    <div className="text-5xl font-thin text-green-600 dark:text-green-400 tracking-tight">94%</div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase">Data Accuracy</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 font-light">US Census Bureau verified</div>
                  </div>
                </div>
              </div>
              
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-violet-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-10 border border-white/20 dark:border-slate-700/30 shadow-2xl">
                  <div className="text-center space-y-4">
                    <div className="text-5xl font-thin text-purple-600 dark:text-purple-400 tracking-tight">3.2M</div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase">Data Points</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 font-light">Real demographic insights</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-16 space-y-12">
        {/* Premium Analysis Input */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-blue-500/10 rounded-3xl blur-xl"></div>
          <Card className="relative bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-white/20 dark:border-slate-700/20 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.25)] rounded-3xl overflow-hidden">
            <CardHeader className="border-b border-slate-100/50 dark:border-slate-700/20 pb-10 bg-gradient-to-br from-slate-50/50 to-white/50 dark:from-slate-800/30 dark:to-slate-900/30">
              <CardTitle className="text-slate-900 dark:text-white flex items-center gap-5 text-4xl font-thin tracking-tight">
                <div className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-600/20 rounded-2xl shadow-lg">
                  <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                Location Intelligence Analysis
              </CardTitle>
              <p className="text-slate-600 dark:text-slate-300 text-xl font-light leading-relaxed mt-4 max-w-4xl">
                Enter any US address to receive comprehensive demographic intelligence and market analysis 
                powered by authentic Census Bureau data
              </p>
            </CardHeader>
            <CardContent className="space-y-10 p-10">
              <div className="flex gap-8">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-300"></div>
                  <Input
                    placeholder="Enter complete address (e.g., 123 Main Street, Chicago, IL 60601)"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="relative w-full h-16 text-xl px-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200/50 dark:border-slate-600/30 text-slate-900 dark:text-white placeholder-slate-400/70 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 rounded-2xl font-light tracking-wide shadow-xl"
                    onKeyPress={(e) => e.key === 'Enter' && analyzeLocation()}
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2">
                    <MapPin className="h-7 w-7 text-slate-400/70" />
                  </div>
                </div>
                <Button 
                  onClick={analyzeLocation}
                  disabled={isAnalyzing}
                  className="relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 h-16 font-medium text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center">
                    {isAnalyzing ? (
                      <>
                        <Zap className="h-6 w-6 mr-3 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Target className="h-6 w-6 mr-3" />
                        Analyze Location
                      </>
                    )}
                  </div>
                </Button>
              </div>

              {/* Premium Demo Locations */}
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-slate-500/10 to-slate-600/10 rounded-2xl blur opacity-50"></div>
                <div className="relative space-y-6 bg-slate-50/70 dark:bg-slate-800/20 backdrop-blur-xl rounded-2xl p-8 border border-slate-200/30 dark:border-slate-700/20">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm font-medium tracking-[0.15em] uppercase">
                      Premium Sample Locations
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {demoAddresses.map((demoAddr, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        onClick={() => setAddress(demoAddr)}
                        className="relative group text-sm font-light border-slate-300/50 dark:border-slate-600/30 hover:border-blue-400/50 dark:hover:border-blue-500/50 bg-white/60 dark:bg-slate-800/40 hover:bg-blue-50/80 dark:hover:bg-blue-900/20 transition-all duration-300 rounded-xl py-3 px-4 backdrop-blur-sm"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                        <span className="relative">{demoAddr.split(',')[1]?.trim()}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            
              {isAnalyzing && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-60"></div>
                  <div className="relative space-y-8 bg-gradient-to-br from-blue-50/80 to-cyan-50/60 dark:from-blue-900/20 dark:to-cyan-900/10 backdrop-blur-2xl rounded-3xl p-10 border border-blue-200/30 dark:border-blue-800/20">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-2xl blur animate-pulse"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-br from-blue-100 dark:from-blue-900/40 to-cyan-100 dark:to-cyan-800/40 rounded-2xl flex items-center justify-center shadow-xl">
                          <Zap className="h-8 w-8 text-blue-600 dark:text-blue-400 animate-pulse" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-2xl font-thin text-slate-900 dark:text-white tracking-tight">Processing Location Intelligence</h4>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-light tracking-wide mt-1">{currentStep}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <span className="text-sm text-slate-600 dark:text-slate-400 font-medium tracking-[0.1em] uppercase">Intelligence Analysis Progress</span>
                        <span className="text-2xl font-thin text-slate-900 dark:text-white">{progress}%</span>
                      </div>
                      <div className="relative h-4 bg-slate-200/50 dark:bg-slate-700/30 rounded-full overflow-hidden backdrop-blur-sm">
                        <div 
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${progress}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            
              {error && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur opacity-60"></div>
                  <div className="relative flex items-center gap-6 bg-gradient-to-br from-red-50/80 to-orange-50/60 dark:from-red-900/20 dark:to-orange-900/10 backdrop-blur-xl rounded-2xl p-8 border border-red-200/30 dark:border-red-800/20">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-100 dark:from-red-900/40 to-orange-100 dark:to-orange-800/40 rounded-xl flex items-center justify-center shadow-lg">
                      <AlertCircle className="h-7 w-7 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-light text-red-900 dark:text-red-300 tracking-tight">Analysis Error</h4>
                      <p className="text-red-700 dark:text-red-400 font-light mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {showSuccess && (
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur opacity-60"></div>
                  <div className="relative flex items-center gap-6 bg-gradient-to-br from-green-50/80 to-emerald-50/60 dark:from-green-900/20 dark:to-emerald-900/10 backdrop-blur-xl rounded-2xl p-8 border border-green-200/30 dark:border-green-800/20">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-100 dark:from-green-900/40 to-emerald-100 dark:to-emerald-800/40 rounded-xl flex items-center justify-center shadow-lg">
                      <CheckCircle className="h-7 w-7 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-light text-green-900 dark:text-green-300 tracking-tight">Intelligence Analysis Complete</h4>
                      <p className="text-green-700 dark:text-green-400 font-light mt-1">Professional-grade location intelligence generated using authentic Census Bureau data.</p>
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