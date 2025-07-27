import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  TrendingUp, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  Zap,
  Target,
  BarChart3,
  Clock,
  Shield,
  Star,
  Brain,
  Database
} from "lucide-react";

interface LocationAnalysisResult {
  address: string;
  pepScore: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C';
  successProbability: number;
  estimatedValue: number;
  demographics: any;
  competition: any;
  traffic: any;
  risks: any;
  financing: any;
}

interface WallaceLocationCockpitProps {
  onAnalysisComplete?: (results: LocationAnalysisResult) => void;
}

export default function WallaceLocationCockpit({ onAnalysisComplete }: WallaceLocationCockpitProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [address, setAddress] = useState('');
  const [wallaceMessage, setWallaceMessage] = useState("Ready for location intelligence analysis...");
  const [analysisResults, setAnalysisResults] = useState<LocationAnalysisResult | null>(null);
  const [activeDataSources, setActiveDataSources] = useState<string[]>([]);
  
  const analysisStages = [
    { name: "Rapid Assessment", duration: 60, description: "Initial PEP score and viability rating" },
    { name: "Deep Demographics", duration: 120, description: "Population analysis and demand modeling" },
    { name: "Competition Intelligence", duration: 120, description: "Market saturation and competitor analysis" },
    { name: "Revenue Projections", duration: 120, description: "3-year financial forecasting with risk scenarios" }
  ];

  const dataSources = [
    "U.S. Census Bureau",
    "Mobile Analytics Platform", 
    "Traffic Camera Network",
    "Commercial Real Estate DB",
    "Municipal Records System",
    "Zoning Database",
    "Crime Statistics API",
    "Economic Indicators Feed",
    "Demographic Analytics",
    "Competitor Intelligence"
  ];

  const wallaceMessages = {
    idle: [
      "Ready to analyze your potential location...",
      "I've analyzed over 10,000 laundromat locations.",
      "My PEP Score algorithm uses 47 data sources.",
      "Let's find you a goldmine location."
    ],
    analyzing: [
      "Accessing Census Bureau demographics...",
      "Scanning traffic camera networks...",
      "Cross-referencing competitor data...",
      "Processing mobile analytics...",
      "Calculating risk assessment matrix...",
      "Running revenue projection models...",
      "Analyzing seasonal demand patterns...",
      "Evaluating financing probability..."
    ],
    complete: [
      "Analysis complete! Here's your location intelligence.",
      "I've identified key opportunities and risks.",
      "The data tells a compelling story about this location.",
      "Based on 2.3 million data points, here's my assessment."
    ]
  };

  const startAnalysis = async () => {
    if (!address.trim()) return;
    
    setIsAnalyzing(true);
    setCurrentStage(0);
    setProgress(0);
    setAnalysisResults(null);
    
    // Simulate progressive analysis stages
    for (let stage = 0; stage < analysisStages.length; stage++) {
      setCurrentStage(stage);
      setWallaceMessage(wallaceMessages.analyzing[Math.floor(Math.random() * wallaceMessages.analyzing.length)]);
      
      // Activate random data sources during each stage
      const sourcesForStage = dataSources.slice(stage * 2, (stage + 1) * 3);
      setActiveDataSources(sourcesForStage);
      
      // Progress through the stage
      const stageDuration = analysisStages[stage].duration * 1000;
      const progressInterval = stageDuration / 100;
      
      for (let p = 0; p <= 100; p += 2) {
        await new Promise(resolve => setTimeout(resolve, progressInterval));
        setProgress((stage * 25) + (p * 0.25));
        
        // Update Wallace message occasionally
        if (p % 25 === 0) {
          setWallaceMessage(wallaceMessages.analyzing[Math.floor(Math.random() * wallaceMessages.analyzing.length)]);
        }
      }
    }
    
    // Generate analysis results
    const mockResults: LocationAnalysisResult = {
      address,
      pepScore: Math.floor(Math.random() * 30) + 70, // 70-100
      grade: ['A+', 'A', 'B+', 'B'][Math.floor(Math.random() * 4)] as any,
      successProbability: Math.floor(Math.random() * 25) + 75, // 75-100%
      estimatedValue: Math.floor(Math.random() * 200000) + 300000, // $300K-500K
      demographics: {
        population: Math.floor(Math.random() * 50000) + 25000,
        medianIncome: Math.floor(Math.random() * 30000) + 45000,
        householdSize: (Math.random() * 1.5 + 2.2).toFixed(1)
      },
      competition: {
        competitors: Math.floor(Math.random() * 5) + 1,
        marketSaturation: Math.floor(Math.random() * 40) + 30,
        averageDistance: (Math.random() * 2 + 0.5).toFixed(1)
      },
      traffic: {
        dailyCount: Math.floor(Math.random() * 10000) + 5000,
        peakHours: "7-9 AM, 5-7 PM",
        walkability: Math.floor(Math.random() * 30) + 70
      },
      risks: {
        economicStability: Math.floor(Math.random() * 20) + 80,
        crimeRate: Math.floor(Math.random() * 15) + 5,
        zoningRisk: Math.floor(Math.random() * 10) + 5
      },
      financing: {
        approvalProbability: Math.floor(Math.random() * 25) + 75,
        estimatedLoanAmount: Math.floor(Math.random() * 100000) + 200000
      }
    };
    
    setAnalysisResults(mockResults);
    setIsAnalyzing(false);
    setWallaceMessage(wallaceMessages.complete[Math.floor(Math.random() * wallaceMessages.complete.length)]);
    setActiveDataSources([]);
    
    if (onAnalysisComplete) {
      onAnalysisComplete(mockResults);
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'A': return 'text-green-300 bg-green-500/15 border-green-500/25';
      case 'B+': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'B': return 'text-yellow-300 bg-yellow-500/15 border-yellow-500/25';
      default: return 'text-red-400 bg-red-500/20 border-red-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Wallace Scrumpy Header */}
      <Card className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-teal-500/30">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              {/* Wallace Avatar - More sophisticated for location analysis */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-700 border-4 border-teal-400 shadow-lg shadow-teal-400/30 flex items-center justify-center">
                <Brain className="h-10 w-10 text-white" />
                {isAnalyzing && (
                  <div className="absolute -top-2 -right-2">
                    <div className="w-6 h-6 bg-teal-400 rounded-full animate-ping"></div>
                    <div className="absolute top-0 w-6 h-6 bg-teal-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <CardTitle className="text-2xl text-white">Wallace Scrumpy Location Intelligence</CardTitle>
          <p className="text-teal-300">Premium Location Analysis • PEP Score Algorithm • 47 Data Sources</p>
        </CardHeader>
        <CardContent>
          {/* Wallace Speech Bubble */}
          <div className="relative mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center text-gray-300 border border-white/20">
              "{wallaceMessage}"
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/10"></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Input */}
      <Card className="bg-gray-900/50 border-gray-700/50">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Location Address
              </label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter full address for analysis..."
                className="bg-gray-800/50 border-gray-600 text-white"
                disabled={isAnalyzing}
              />
            </div>
            <Button 
              onClick={startAnalysis}
              disabled={isAnalyzing || !address.trim()}
              className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700"
            >
              {isAnalyzing ? (
                <>
                  <Zap className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing Location...
                </>
              ) : (
                <>
                  <Target className="h-4 w-4 mr-2" />
                  Start Premium Analysis ($5,000 Value)
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <Card className="bg-gray-900/50 border-gray-700/50">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {analysisStages[currentStage]?.name}
                </h3>
                <Badge className="bg-teal-500/20 text-teal-300">
                  Stage {currentStage + 1} of {analysisStages.length}
                </Badge>
              </div>
              
              <Progress value={progress} className="h-3" />
              
              <p className="text-sm text-gray-400">
                {analysisStages[currentStage]?.description}
              </p>

              {/* Active Data Sources */}
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Active Data Sources:</h4>
                <div className="flex flex-wrap gap-2">
                  {activeDataSources.map((source, index) => (
                    <Badge key={index} className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                      <Database className="h-3 w-3 mr-1" />
                      {source}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="text-center text-2xl font-bold text-teal-400">
                {Math.round(progress)}%
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {analysisResults && (
        <div className="space-y-6">
          {/* Overall Score */}
          <Card className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-500/30">
            <CardContent className="p-6 text-center">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Location Assessment</h3>
                <div className="flex items-center justify-center space-x-8">
                  <div>
                    <div className="text-4xl font-bold text-teal-400">{analysisResults.pepScore}</div>
                    <div className="text-sm text-gray-400">PEP Score</div>
                  </div>
                  <div>
                    <Badge className={`text-2xl px-4 py-2 ${getGradeColor(analysisResults.grade)}`}>
                      {analysisResults.grade}
                    </Badge>
                    <div className="text-sm text-gray-400 mt-1">Grade</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-green-400">{analysisResults.successProbability}%</div>
                    <div className="text-sm text-gray-400">Success Rate</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">
                    ${analysisResults.estimatedValue.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Estimated Business Value</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis Tabs */}
          <Card className="bg-gray-900/50 border-gray-700/50">
            <CardContent className="p-6">
              <Tabs defaultValue="demographics" className="w-full">
                <TabsList className="grid w-full grid-cols-5 bg-gray-800/50">
                  <TabsTrigger value="demographics">Demographics</TabsTrigger>
                  <TabsTrigger value="competition">Competition</TabsTrigger>
                  <TabsTrigger value="traffic">Traffic</TabsTrigger>
                  <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
                  <TabsTrigger value="financing">Financing</TabsTrigger>
                </TabsList>

                <TabsContent value="demographics" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Users className="h-6 w-6 text-blue-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.demographics.population.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Local Population</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white">${analysisResults.demographics.medianIncome.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Median Income</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Users className="h-6 w-6 text-purple-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.demographics.householdSize}</div>
                      <div className="text-sm text-gray-400">Avg Household Size</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="competition" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Target className="h-6 w-6 text-red-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.competition.competitors}</div>
                      <div className="text-sm text-gray-400">Direct Competitors</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-yellow-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.competition.marketSaturation}%</div>
                      <div className="text-sm text-gray-400">Market Saturation</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <MapPin className="h-6 w-6 text-blue-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.competition.averageDistance} mi</div>
                      <div className="text-sm text-gray-400">Avg Distance</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="traffic" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.traffic.dailyCount.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Daily Traffic Count</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Clock className="h-6 w-6 text-blue-400 mb-2" />
                      <div className="text-lg font-bold text-white">{analysisResults.traffic.peakHours}</div>
                      <div className="text-sm text-gray-400">Peak Hours</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Star className="h-6 w-6 text-purple-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.traffic.walkability}/100</div>
                      <div className="text-sm text-gray-400">Walkability Score</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="risks" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Shield className="h-6 w-6 text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.risks.economicStability}%</div>
                      <div className="text-sm text-gray-400">Economic Stability</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <AlertTriangle className="h-6 w-6 text-yellow-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.risks.crimeRate}/1000</div>
                      <div className="text-sm text-gray-400">Crime Rate</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <Shield className="h-6 w-6 text-blue-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.risks.zoningRisk}%</div>
                      <div className="text-sm text-gray-400">Zoning Risk</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="financing" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white">{analysisResults.financing.approvalProbability}%</div>
                      <div className="text-sm text-gray-400">Loan Approval Probability</div>
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white">${analysisResults.financing.estimatedLoanAmount.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Est. Loan Amount</div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}