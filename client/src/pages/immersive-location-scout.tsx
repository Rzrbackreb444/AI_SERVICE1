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
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">
              Location Analysis Tool
            </h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
              Analyze demographic data for potential laundromat locations using US Census Bureau information.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-2xl font-semibold text-blue-600 dark:text-blue-400">Census Data</div>
                <div className="text-sm text-gray-600 dark:text-slate-400 mt-1">Official US demographic information</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-green-600 dark:text-green-400">Market Analysis</div>
                <div className="text-sm text-gray-600 dark:text-slate-400 mt-1">Population and income insights</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-purple-600 dark:text-purple-400">Location Scoring</div>
                <div className="text-sm text-gray-600 dark:text-slate-400 mt-1">Data-driven recommendations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-gray-900 dark:text-white flex items-center gap-3 text-xl font-semibold">
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Location Analysis
            </CardTitle>
            <p className="text-gray-600 dark:text-slate-300 text-sm">
              Enter a US address to analyze demographic data and market potential for a laundromat location.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Enter address (e.g., 123 Main St, Chicago, IL 60601)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full h-12 px-4 border-gray-300 dark:border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  onKeyPress={(e) => e.key === 'Enter' && analyzeLocation()}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
              </div>
              <Button 
                onClick={analyzeLocation}
                disabled={isAnalyzing}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 h-12"
              >
                {isAnalyzing ? (
                  <>
                    <Zap className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Target className="h-4 w-4 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>

            <div className="bg-gray-50 dark:bg-slate-700/30 rounded-lg p-4">
              <p className="text-gray-700 dark:text-slate-300 text-sm font-medium mb-3">
                Try these sample locations:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {demoAddresses.map((demoAddr, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setAddress(demoAddr)}
                    className="text-xs h-8 border-gray-300 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-left justify-start"
                  >
                    {demoAddr.split(',')[0]}
                  </Button>
                ))}
              </div>
            </div>

            {isAnalyzing && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-300">{currentStep}</span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {showSuccess && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <CheckCircle className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">Location analysis completed successfully!</span>
              </div>
            )}
          </CardContent>
        </Card>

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