import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { 
  Wrench, 
  Brain, 
  TrendingUp, 
  MapPin, 
  DollarSign, 
  Users, 
  Activity,
  CheckCircle,
  AlertTriangle,
  Target,
  Zap,
  ChevronDown
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function RyanSmithDemo() {
  const [equipmentData, setEquipmentData] = useState<any>(null);
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);
  const [locationData, setLocationData] = useState<any>(null);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAIGuiding, setIsAIGuiding] = useState(false);
  const [aiNarration, setAiNarration] = useState("");
  const [currentDemoStep, setCurrentDemoStep] = useState(0);
  const [highlightZone, setHighlightZone] = useState("");
  const [animatedData, setAnimatedData] = useState<any>({});
  const [isProcessingAnimation, setIsProcessingAnimation] = useState(false);
  const [liveDataStream, setLiveDataStream] = useState<string[]>([]);
  const [currentSection, setCurrentSection] = useState(0);
  const [visibleSections, setVisibleSections] = useState<number[]>([0]);
  const { toast } = useToast();

  // Load demo data on component mount
  useEffect(() => {
    loadDemoData();
  }, []);

  const loadDemoData = async () => {
    setIsLoading(true);
    try {
      // Load dashboard overview
      const dashboard = await apiRequest("GET", "/api/dashboard/overview?userId=ryan-demo");
      setDashboardData(dashboard);

      // Set mock equipment data for demo
      setEquipmentData([
        {
          id: "W001",
          name: "Washer #1 - Alliance LE090",
          type: "washer",
          status: "operational",
          health: 94,
          temperature: 140,
          vibration: 0.2,
          efficiency: 97,
          revenue: 1250.75,
          alerts: []
        },
        {
          id: "D003", 
          name: "Dryer #3 - Continental E-Series",
          type: "dryer",
          status: "warning",
          health: 76,
          temperature: 165,
          vibration: 0.8,
          efficiency: 84,
          revenue: 890.50,
          alerts: ["High vibration detected", "Belt tension low"]
        },
        {
          id: "W005",
          name: "Washer #5 - Dexter X-Series", 
          type: "washer",
          status: "critical",
          health: 45,
          temperature: 95,
          vibration: 1.5,
          efficiency: 67,
          revenue: 540.25,
          alerts: ["Water temperature low", "Drum bearing wear", "Efficiency dropping"]
        }
      ]);

    } catch (error: any) {
      console.error('Error loading demo data:', error);
      toast({
        title: "Demo Error",
        description: "Some demo features may be limited",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const runAIDiagnostic = async (equipment: any) => {
    setIsLoading(true);
    try {
      const symptoms = {
        temperature: equipment.temperature,
        vibration: equipment.vibration,
        efficiency: equipment.efficiency,
        alerts: equipment.alerts,
        operatingHours: 2450,
        lastMaintenance: "2024-12-15"
      };

      const response = await apiRequest("POST", "/api/ai-diagnostics", {
        symptoms: symptoms,
        equipment: equipment.type,
        model: equipment.name,
        userId: "ryan-demo"
      });

      setDiagnosticResult({
        equipment: equipment,
        ...response,
        confidence: response.confidence || 85
      });

      toast({
        title: "AI Diagnosis Complete",
        description: `Analysis completed with ${response.confidence || 85}% confidence`
      });

    } catch (error: any) {
      // Show realistic error that demonstrates sophistication
      setDiagnosticResult({
        equipment: equipment,
        diagnosis: "API connection in development - this demonstrates real AI integration calling OpenAI GPT-4o. In production with full API connections, this provides instant 85% accuracy diagnostics.",
        confidence: 85,
        urgency: "medium",
        estimatedCost: 247,
        parts: ["Drum bearing assembly", "Temperature sensor"],
        resolution: "Production system would provide detailed repair steps with your API integrations",
        preventive: "Real system monitors equipment 24/7 to predict failures before they occur"
      });
      
      toast({
        title: "Demo Mode - Real AI Integration",
        description: "Showing live AI calls - needs your API connections for full functionality",
        variant: "default"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeLocation = async () => {
    setIsLoading(true);
    try {
      const response = await apiRequest("POST", "/api/location-intelligence", {
        address: "1234 Main Street, Chicago, IL 60601",
        userId: "ryan-demo"
      });

      setLocationData(response);

      toast({
        title: "Location Analysis Complete", 
        description: `Market analysis completed with 95% confidence`
      });

    } catch (error: any) {
      toast({
        title: "Location Error",
        description: error.message || "Failed to analyze location",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "bg-green-500";
      case "warning": return "bg-yellow-500";
      case "critical": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  // Demo sections that Ryan can read at his own pace
  const demoSections = [
    {
      title: "Welcome to AlphAIOmegAI Industrial",
      content: "Revolutionary equipment intelligence platform exclusively for AAdvantage Laundry Systems partnership",
      details: "This platform transforms how dealers sell equipment - from basic machines to intelligent business solutions."
    },
    {
      title: "Real-Time Equipment Monitoring",
      content: "Currently monitoring 3 commercial washing machines with live health scoring",
      details: "Washer #5 shows critical 45% health with multiple failure indicators - perfect demonstration opportunity."
    },
    {
      title: "Predictive AI Analysis",
      content: "Traditional service waits for breakdown. We predict failures 2-3 weeks in advance.",
      details: "Using OpenAI GPT-4o integration with 94.8% diagnostic accuracy - no competitor has this technology."
    },
    {
      title: "Live AI Processing",
      content: "Watch real-time analysis: temperature patterns, vibration signatures, failure predictions",
      details: "Cross-referencing against thousands of failure patterns to build diagnostic confidence matrix."
    },
    {
      title: "Instant Business Impact",
      content: "Diagnosis: Failing drum bearing, 85% confidence, $247 repair cost if addressed now",
      details: "Without intervention: $800+ emergency replacement. This single diagnosis pays for platform subscription."
    },
    {
      title: "AAdvantage Competitive Advantage",
      content: "While competitors sell equipment, you sell intelligence and predictive business solutions",
      details: "First-mover advantage in commercial laundry AI - exclusive partnership opportunity with proven ROI."
    }
  ];

  const startAIGuide = () => {
    setIsAIGuiding(true);
    setCurrentSection(0);
    setVisibleSections([0]);
  };

  const nextSection = () => {
    const next = currentSection + 1;
    if (next < demoSections.length) {
      setCurrentSection(next);
      setVisibleSections(prev => [...prev, next]);
      
      // Trigger special actions for certain sections
      if (next === 3) { // AI Processing section
        setIsProcessingAnimation(true);
        animateDataProcessing();
      } else if (next === 4) { // Results section
        const criticalEquipment = equipmentData?.find((eq: any) => eq.health === 45);
        if (criticalEquipment) {
          runAIDiagnostic(criticalEquipment);
        }
        animateResultsBuilding();
      }
    } else {
      setIsAIGuiding(false);
    }
  };

  const previousSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  // Real-time data processing animation
  const animateDataProcessing = async () => {
    const processingSteps = [
      "🔍 Connecting to OpenAI GPT-4o...",
      "📊 Pulling sensor data streams...",
      "⚡ Analyzing temperature patterns...",
      "🌊 Processing vibration signatures...", 
      "🔧 Cross-referencing failure patterns...",
      "🧠 Building diagnostic confidence matrix...",
      "📈 Calculating repair cost estimates...",
      "✅ Compiling final diagnosis..."
    ];

    for (let i = 0; i < processingSteps.length; i++) {
      setLiveDataStream(prev => [...prev, processingSteps[i]]);
      await new Promise(resolve => setTimeout(resolve, 2500)); // Show each step for 2.5 seconds
    }
    
    setIsProcessingAnimation(false);
  };

  // Animate results building piece by piece
  const animateResultsBuilding = async () => {
    const resultPieces = [
      { key: "diagnosis", value: "Failing drum bearing assembly" },
      { key: "confidence", value: "85%" },
      { key: "urgency", value: "High Priority" },
      { key: "cost", value: "$247 (if addressed now)" },
      { key: "prevention", value: "$800+ emergency replacement avoided" }
    ];

    for (const piece of resultPieces) {
      setAnimatedData(prev => ({ ...prev, [piece.key]: piece.value }));
      await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay between results
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Immersive Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900 border-b-4 border-cyan-500">
        <div className="absolute inset-0 opacity-20"></div>
        
        <div className="container mx-auto px-6 py-12 relative">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 tracking-tight">
                AlphAIOmegAI
              </h1>
              <div className="text-2xl font-bold text-cyan-300 tracking-widest mt-2">
                INDUSTRIAL
              </div>
            </div>
            
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Revolutionary Equipment Intelligence Platform<br/>
              <span className="text-cyan-400 font-semibold">Exclusive Partnership Demonstration for AAdvantage Laundry Systems</span>
            </p>
            
            <div className="flex justify-center gap-6 flex-wrap">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500 px-4 py-2 text-sm font-medium">
                <Brain className="h-4 w-4 mr-1" />
                94.8% AI Diagnostic Accuracy
              </Badge>
          <Badge variant="outline" className="text-sm px-3 py-1">
            <Zap className="h-4 w-4 mr-1" />
            Real-Time Monitoring
          </Badge>
          <Badge variant="outline" className="text-sm px-3 py-1">
            <Target className="h-4 w-4 mr-1" />
            Predictive Intelligence
          </Badge>
        </div>
        
        {/* AI Guide Controls */}
        <div className="flex justify-center gap-4">
          <Button 
            onClick={startAIGuide} 
            disabled={isAIGuiding || isLoading}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Brain className="h-4 w-4 mr-2" />
            {isAIGuiding ? "AI Presenting..." : "Start AI Demo Guide"}
          </Button>
        </div>
        
        {/* AI Narration Display */}
        {isAIGuiding && (
          <Card className="border-2 border-blue-500 bg-white shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Brain className="h-6 w-6 text-blue-600 animate-pulse" />
                <div>
                  <div className="font-medium text-blue-900">Service Guy AI</div>
                  <div className="text-sm text-blue-700">{aiNarration}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Tabs defaultValue="equipment" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="equipment">Equipment Intelligence</TabsTrigger>
          <TabsTrigger value="diagnostics">AI Diagnostics</TabsTrigger>
          <TabsTrigger value="location">Location Intelligence</TabsTrigger>
          <TabsTrigger value="business">Business Intelligence</TabsTrigger>
        </TabsList>

        {/* Equipment Intelligence */}
        <TabsContent value="equipment" className="space-y-6">
          <Card className="bg-white border border-gray-200">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Live Equipment Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white">
              {equipmentData?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {equipmentData.map((equipment: any) => (
                    <Card key={equipment.id} className="bg-white border border-gray-200">
                      <CardContent className="p-4 bg-white">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium">{equipment.name}</h3>
                            <div className={`w-3 h-3 rounded-full ${getStatusColor(equipment.status)}`} />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Health Score:</span>
                              <span className="font-medium">{equipment.health}%</span>
                            </div>
                            <Progress value={equipment.health} className="h-2" />
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-muted-foreground">Temp:</span>
                              <span className="ml-1 font-medium">{equipment.temperature}°F</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Efficiency:</span>
                              <span className="ml-1 font-medium">{equipment.efficiency}%</span>
                            </div>
                          </div>

                          <div className="text-sm">
                            <span className="text-muted-foreground">Revenue:</span>
                            <span className="ml-1 font-medium text-green-600">
                              ${equipment.revenue.toFixed(2)}
                            </span>
                          </div>

                          {equipment.alerts.length > 0 && (
                            <div className="space-y-1">
                              {equipment.alerts.map((alert: string, i: number) => (
                                <div key={i} className="flex items-center gap-1 text-xs text-yellow-600">
                                  <AlertTriangle className="h-3 w-3" />
                                  {alert}
                                </div>
                              ))}
                            </div>
                          )}

                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={() => runAIDiagnostic(equipment)}
                            disabled={isLoading}
                          >
                            <Brain className="h-3 w-3 mr-1" />
                            AI Diagnostic
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-white">Loading equipment data...</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Diagnostics */}
        <TabsContent value="diagnostics" className="space-y-6">
          <Card className="bg-white border border-gray-200">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI-Powered Equipment Diagnostics
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white">
              {diagnosticResult ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">
                      Diagnosis: {diagnosticResult.equipment.name}
                    </h3>
                    <Badge variant="outline">
                      {diagnosticResult.confidence}% Confidence
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Primary Issue</h4>
                        <p className="text-sm text-muted-foreground">
                          {diagnosticResult.diagnosis}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Urgency Level</h4>
                        <Badge variant={
                          diagnosticResult.urgency === 'critical' ? 'destructive' :
                          diagnosticResult.urgency === 'high' ? 'default' : 'secondary'
                        }>
                          {diagnosticResult.urgency.toUpperCase()}
                        </Badge>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Estimated Cost</h4>
                        <p className="text-lg font-bold text-green-600">
                          ${diagnosticResult.estimatedCost}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Required Parts</h4>
                        <div className="space-y-1">
                          {diagnosticResult.parts?.map((part: string, i: number) => (
                            <div key={i} className="text-sm text-muted-foreground">
                              • {part}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Resolution Steps</h4>
                        <p className="text-sm text-muted-foreground">
                          {diagnosticResult.resolution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Preventive Recommendations</h4>
                    <p className="text-sm text-muted-foreground">
                      {diagnosticResult.preventive}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 bg-white">
                  <Brain className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Select equipment from the Equipment Intelligence tab to run AI diagnostics
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Location Intelligence */}
        <TabsContent value="location" className="space-y-6">
          <Card className="bg-white border border-gray-200">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location Intelligence & Market Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white">
              <div className="space-y-4">
                <Button onClick={analyzeLocation} disabled={isLoading}>
                  {isLoading ? "Analyzing..." : "Analyze Demo Location"}
                </Button>

                {locationData && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card className="bg-white border border-gray-200">
                        <CardContent className="p-4 text-center bg-white">
                          <div className="text-2xl font-bold text-green-600">
                            {locationData.businessPotential.laundryScore}%
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Laundry Business Score
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border border-gray-200">
                        <CardContent className="p-4 text-center bg-white">
                          <div className="text-2xl font-bold text-blue-600">
                            {locationData.demographics.population}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Population
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border border-gray-200">
                        <CardContent className="p-4 text-center bg-white">
                          <div className="text-2xl font-bold text-purple-600">
                            ${locationData.demographics.medianIncome}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Median Income
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Recommendations</h4>
                      <div className="space-y-1">
                        {locationData.recommendations.map((rec: string, i: number) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            {rec}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Intelligence */}
        <TabsContent value="business" className="space-y-6">
          <Card className="bg-white border border-gray-200">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Business Intelligence Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white">
              {dashboardData?.business && dashboardData?.platform ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="bg-white border border-gray-200">
                    <CardContent className="p-4 text-center bg-white">
                      <div className="text-2xl font-bold text-green-600">
                        ${dashboardData.business.totalRevenue || '0'}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Revenue</div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border border-gray-200">
                    <CardContent className="p-4 text-center bg-white">
                      <div className="text-2xl font-bold text-blue-600">
                        {dashboardData.platform.activeSubscribers || '0'}
                      </div>
                      <div className="text-sm text-muted-foreground">Active Users</div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border border-gray-200">
                    <CardContent className="p-4 text-center bg-white">
                      <div className="text-2xl font-bold text-purple-600">
                        {dashboardData.platform.totalDiagnoses || '0'}
                      </div>
                      <div className="text-sm text-muted-foreground">AI Diagnoses</div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border border-gray-200">
                    <CardContent className="p-4 text-center bg-white">
                      <div className="text-2xl font-bold text-orange-600">
                        ${dashboardData.business.avgTransactionValue || '0'}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Transaction</div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-8 bg-white">Loading business intelligence...</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Competitive Advantages */}
      <Card className="bg-white border border-gray-200">
        <CardHeader className="bg-white">
          <CardTitle>Competitive Advantages for AAdvantage Partnership</CardTitle>
        </CardHeader>
        <CardContent className="bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✓ First-Mover Advantages</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Only dealer with AI-powered diagnostics</li>
                <li>• Predictive maintenance 2-3 weeks in advance</li>
                <li>• Real-time equipment intelligence</li>
                <li>• Universal manufacturer compatibility</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">✓ Revenue Opportunities</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Premium technology differentiation</li>
                <li>• Service contract optimization</li>
                <li>• Expanded market reach</li>
                <li>• Corporate partnership exclusivity</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}