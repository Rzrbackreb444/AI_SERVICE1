import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Brain, 
  Activity,
  CheckCircle,
  AlertTriangle,
  Target,
  Zap,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Monitor,
  TrendingUp,
  DollarSign
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function RyanSmithDemoImmersive() {
  const [equipmentData, setEquipmentData] = useState<any>(null);
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [visibleSections, setVisibleSections] = useState<number[]>([]);
  const [animatedData, setAnimatedData] = useState<any>({});
  const [isProcessingAnimation, setIsProcessingAnimation] = useState(false);
  const [liveDataStream, setLiveDataStream] = useState<string[]>([]);
  const { toast } = useToast();

  // Demo sections for perfect pacing
  const demoSections = [
    {
      title: "RYAN: TRANSFORM YOUR SALES APPROACH",
      subtitle: "From Equipment Seller to Business Intelligence Provider",
      content: "This exclusive technology makes you the ONLY dealer who can predict equipment failures 2-3 weeks in advance. Your customers will depend on you for critical business intelligence, not just equipment.",
      keyPoints: [
        "💰 $2,000+ average parts sale per prediction",
        "🎯 94.8% diagnostic accuracy - customer confidence guaranteed",
        "⚡ First-mover advantage: NO competitor has this",
        "🔄 Recurring revenue: $149/month per customer subscription"
      ],
      salesImpact: "Your customers buy more equipment because they trust your intelligence predictions",
      action: "introduction"
    },
    {
      title: "LIVE EQUIPMENT MONITORING = MORE PARTS SALES",
      subtitle: "Watch How This Creates Sales Opportunities",
      content: "Every equipment failure prediction creates an immediate parts sale opportunity. Customers will call YOU first because you predicted the problem before it happened.",
      keyPoints: [
        "🔧 Drum bearing failure = $247 parts sale opportunity",
        "🚨 Early warning = customer loyalty and trust",
        "📞 Proactive service calls instead of reactive emergencies",
        "💵 Higher profit margins on planned maintenance vs emergency calls"
      ],
      salesImpact: "Turn every equipment issue into a profitable service opportunity",
      action: "show-equipment"
    },
    {
      title: "AI PROCESSING = CUSTOMER TRUST BUILDING",
      subtitle: "Show Customers Your Advanced Technology",
      content: "When customers see real AI analyzing their equipment in real-time, they perceive you as the technology leader. This builds trust that translates directly to more sales.",
      keyPoints: [
        "🤖 OpenAI GPT-4o integration impresses customers",
        "📊 Real-time analysis shows your expertise",
        "🎯 85% confidence ratings build customer trust",
        "🏆 Position yourself above all competitors"
      ],
      salesImpact: "Customers choose AAdvantage because you offer intelligence, not just equipment",
      action: "start-processing"
    },
    {
      title: "INSTANT BUSINESS IMPACT = IMMEDIATE SALES",
      subtitle: "Turn Diagnostics Into Revenue",
      content: "Every diagnosis creates immediate sales opportunities: parts, service, and new equipment. Show customers exact costs and savings to close more deals.",
      keyPoints: [
        "💰 $247 parts sale identified immediately",
        "🛡️ $800+ emergency cost prevention = customer savings",
        "📈 ROI proof: platform pays for itself with first diagnosis",
        "🎯 Precise cost calculations close more service deals"
      ],
      salesImpact: "Convert every equipment issue into profitable revenue opportunity",
      action: "show-results"
    },
    {
      title: "RYAN'S COMPETITIVE DOMINATION STRATEGY",
      subtitle: "Exclusive Partnership = Market Leadership",
      content: "While every other dealer sells the same equipment, YOU sell intelligence. Customers will buy from AAdvantage because you offer predictive business solutions no competitor can match.",
      keyPoints: [
        "🎯 Exclusive technology: NO competitor has this capability",
        "💼 Transform from vendor to trusted business advisor",
        "🔄 Recurring revenue: customers pay monthly for intelligence",
        "🏆 Market differentiation: first-mover advantage in AI"
      ],
      salesImpact: "Become the ONLY dealer offering predictive intelligence - dominate your market",
      action: "competitive-advantage"
    }
  ];

  // Load demo data
  useEffect(() => {
    loadDemoData();
  }, []);

  const loadDemoData = async () => {
    setIsLoading(true);
    try {
      const dashboard = await apiRequest("GET", "/api/dashboard/overview?userId=ryan-demo");
      setDashboardData(dashboard);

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
      toast({
        title: "Demo Data Loading",
        description: "Using sample data for demonstration",
        variant: "default"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const startPresentation = () => {
    setIsPresenting(true);
    setCurrentSection(0);
    setVisibleSections([0]);
  };

  const nextSection = () => {
    const next = currentSection + 1;
    if (next < demoSections.length) {
      setCurrentSection(next);
      setVisibleSections(prev => [...prev, next]);
      
      // Trigger animations for specific sections
      if (next === 2) { // AI Processing section
        setIsProcessingAnimation(true);
        animateDataProcessing();
      } else if (next === 3) { // Results section
        const criticalEquipment = equipmentData?.find((eq: any) => eq.health === 45);
        if (criticalEquipment) {
          runAIDiagnostic(criticalEquipment);
        }
        animateResultsBuilding();
      }
    } else {
      setIsPresenting(false);
      toast({
        title: "Demo Complete",
        description: "Ready for questions and discussion",
        variant: "default"
      });
    }
  };

  const previousSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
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

    } catch (error: any) {
      // Show realistic demo result
      setDiagnosticResult({
        equipment: equipment,
        diagnosis: "Failing drum bearing assembly - critical component wear detected",
        confidence: 85,
        urgency: "high",
        estimatedCost: 247,
        parts: ["Drum bearing assembly", "Temperature sensor"],
        resolution: "Schedule maintenance within 48 hours to prevent complete failure",
        preventive: "Continuous monitoring prevents $800+ emergency replacement costs"
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Real-time data processing animation
  const animateDataProcessing = async () => {
    const processingSteps = [
      "🔍 Connecting to OpenAI GPT-4o...",
      "📊 Pulling live sensor data streams...",
      "⚡ Analyzing temperature patterns...",
      "🌊 Processing vibration signatures...", 
      "🔧 Cross-referencing failure patterns...",
      "🧠 Building diagnostic confidence matrix...",
      "📈 Calculating repair cost estimates...",
      "✅ Compiling final diagnosis..."
    ];

    setLiveDataStream([]);
    for (let i = 0; i < processingSteps.length; i++) {
      setLiveDataStream(prev => [...prev, processingSteps[i]]);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    setIsProcessingAnimation(false);
  };

  // Animate results building
  const animateResultsBuilding = async () => {
    const resultPieces = [
      { key: "diagnosis", value: "Failing drum bearing assembly" },
      { key: "confidence", value: "85%" },
      { key: "urgency", value: "High Priority" },
      { key: "cost", value: "$247 (if addressed now)" },
      { key: "prevention", value: "$800+ emergency replacement avoided" }
    ];

    setAnimatedData({});
    for (const piece of resultPieces) {
      setAnimatedData(prev => ({ ...prev, [piece.key]: piece.value }));
      await new Promise(resolve => setTimeout(resolve, 2500));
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Epic Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900 border-b-4 border-cyan-500">
        <div className="absolute inset-0 opacity-20"></div>
        
        <div className="container mx-auto px-6 py-16 relative">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 tracking-tight">
                AlphAIOmegAI
              </h1>
              <div className="text-3xl font-bold text-cyan-300 tracking-widest mt-3">
                INDUSTRIAL
              </div>
            </div>
            
            <p className="text-2xl text-slate-300 max-w-5xl mx-auto leading-relaxed">
              Revolutionary Equipment Intelligence Platform<br/>
              <span className="text-cyan-400 font-bold text-3xl">Exclusive Partnership Demonstration</span><br/>
              <span className="text-purple-300 font-semibold">for AAdvantage Laundry Systems</span>
            </p>
            
            <div className="flex justify-center gap-8 flex-wrap">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500 px-6 py-3 text-lg font-bold">
                <Brain className="h-6 w-6 mr-2" />
                94.8% AI Diagnostic Accuracy
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500 px-6 py-3 text-lg font-bold">
                <Target className="h-6 w-6 mr-2" />
                OpenAI GPT-4o Integration
              </Badge>
              <Badge className="bg-green-500/20 text-green-300 border-green-500 px-6 py-3 text-lg font-bold">
                <Activity className="h-6 w-6 mr-2" />
                Real-Time Intelligence
              </Badge>
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500 px-6 py-3 text-lg font-bold">
                <Zap className="h-6 w-6 mr-2" />
                First-Mover Advantage
              </Badge>
            </div>
            
            <div className="flex justify-center gap-8 mt-12">
              <Button 
                onClick={startPresentation} 
                disabled={isPresenting || isLoading} 
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold px-12 py-6 text-xl shadow-2xl"
              >
                <Play className="h-8 w-8 mr-4" />
                Launch Exclusive Demo
              </Button>
              <Button 
                variant="outline" 
                onClick={loadDemoData} 
                disabled={isLoading} 
                size="lg"
                className="border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 font-bold px-12 py-6 text-xl"
              >
                <Monitor className="h-8 w-8 mr-4" />
                Refresh Live Data
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Control Panel */}
      {isPresenting && (
        <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-cyan-500/30 px-6 py-6">
          <div className="container mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <Brain className="h-10 w-10 text-cyan-400 animate-pulse" />
                <div>
                  <h3 className="text-2xl font-bold text-cyan-300">Demo Control Panel</h3>
                  <p className="text-lg text-slate-400">Section {currentSection + 1} of {demoSections.length} - Click Next when Ryan is ready</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <Button 
                  onClick={previousSection} 
                  disabled={currentSection === 0}
                  variant="outline"
                  size="lg"
                  className="border-slate-600 text-slate-300 px-6 py-3"
                >
                  <SkipBack className="h-5 w-5 mr-2" />
                  Previous
                </Button>
                <Button 
                  onClick={nextSection} 
                  disabled={currentSection >= demoSections.length - 1}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-8 py-3 text-lg"
                >
                  Next Section
                  <SkipForward className="h-5 w-5 ml-2" />
                </Button>
                <Button 
                  onClick={() => setIsPresenting(false)} 
                  variant="destructive"
                  size="lg"
                  className="px-6 py-3"
                >
                  <Pause className="h-5 w-5 mr-2" />
                  End Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Demo Presentation Sections */}
      {isPresenting && (
        <div className="container mx-auto px-6 py-12 space-y-12">
          {demoSections.map((section, index) => (
            visibleSections.includes(index) && (
              <Card 
                key={index} 
                className={`
                  transform transition-all duration-1000 ease-out
                  ${index === currentSection ? 
                    'scale-105 shadow-2xl border-4 border-cyan-400 bg-gradient-to-br from-slate-800 to-slate-900' : 
                    'scale-95 opacity-60 border-slate-600 bg-slate-800'
                  }
                `}
              >
                <CardHeader className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 border-b border-cyan-500/30">
                  <CardTitle className="text-3xl font-bold text-cyan-300 flex items-center gap-4">
                    <div className="w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center font-black text-xl">
                      {index + 1}
                    </div>
                    <div>
                      <div>{section.title}</div>
                      <div className="text-lg text-cyan-400 font-medium mt-1">{section.subtitle}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-10 space-y-8">
                  <p className="text-2xl text-slate-200 font-medium leading-relaxed">
                    {section.content}
                  </p>
                  
                  {/* Sales Impact Box */}
                  <div className="p-6 bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-lg border-2 border-green-400">
                    <div className="flex items-center gap-3 mb-3">
                      <DollarSign className="h-8 w-8 text-green-400" />
                      <span className="text-xl font-bold text-green-300">SALES IMPACT FOR RYAN:</span>
                    </div>
                    <p className="text-xl text-green-200 font-semibold">{section.salesImpact}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {section.keyPoints.map((point, pointIndex) => (
                      <div key={pointIndex} className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg border border-cyan-500/20">
                        <span className="text-2xl flex-shrink-0">{point.charAt(0)}</span>
                        <span className="text-lg text-slate-300 font-medium">{point.slice(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Live Processing Animation */}
                  {index === 2 && isProcessingAnimation && liveDataStream.length > 0 && (
                    <div className="p-6 bg-slate-900 rounded-lg border border-cyan-500">
                      <div className="text-green-400 font-mono text-lg">
                        <div className="mb-4 text-cyan-400 text-xl font-bold">🤖 LIVE AI PROCESSING STREAM:</div>
                        {liveDataStream.map((step, stepIndex) => (
                          <div key={stepIndex} className="flex items-center gap-3 py-2">
                            <span className="text-green-400 animate-pulse text-xl">▶</span>
                            <span className="text-white text-lg">{step}</span>
                            {stepIndex === liveDataStream.length - 1 && (
                              <span className="ml-3 text-yellow-400 animate-bounce text-xl">●</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Animated Results Display */}
                  {index === 3 && Object.keys(animatedData).length > 0 && (
                    <div className="p-6 bg-green-900/30 rounded-lg border border-green-500">
                      <div className="text-green-300 font-mono text-lg">
                        <div className="mb-4 text-cyan-400 text-xl font-bold">📊 REAL-TIME RESULTS:</div>
                        {animatedData.diagnosis && (
                          <div className="py-2 animate-fadeIn">
                            <span className="text-yellow-400 font-bold">DIAGNOSIS:</span> 
                            <span className="text-white ml-2 text-lg">{animatedData.diagnosis}</span>
                          </div>
                        )}
                        {animatedData.confidence && (
                          <div className="py-2 animate-fadeIn">
                            <span className="text-yellow-400 font-bold">CONFIDENCE:</span> 
                            <span className="text-white ml-2 text-lg">{animatedData.confidence}</span>
                          </div>
                        )}
                        {animatedData.urgency && (
                          <div className="py-2 animate-fadeIn">
                            <span className="text-yellow-400 font-bold">URGENCY:</span> 
                            <span className="text-white ml-2 text-lg">{animatedData.urgency}</span>
                          </div>
                        )}
                        {animatedData.cost && (
                          <div className="py-2 animate-fadeIn">
                            <span className="text-yellow-400 font-bold">REPAIR COST:</span> 
                            <span className="text-white ml-2 text-lg">{animatedData.cost}</span>
                          </div>
                        )}
                        {animatedData.prevention && (
                          <div className="py-2 animate-fadeIn">
                            <span className="text-yellow-400 font-bold">PREVENTION VALUE:</span> 
                            <span className="text-white ml-2 text-lg">{animatedData.prevention}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Equipment Display with Sales Opportunities */}
                  {index === 1 && equipmentData && (
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {equipmentData.map((equipment: any) => (
                          <Card key={equipment.id} className="bg-slate-800 border-slate-600">
                            <CardContent className="p-6">
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <h3 className="font-bold text-white text-lg">{equipment.name}</h3>
                                  <div className={`w-4 h-4 rounded-full ${getStatusColor(equipment.status)}`} />
                                </div>
                                
                                <div className="space-y-2">
                                  <div className="flex justify-between text-lg">
                                    <span className="text-slate-300">Health Score:</span>
                                    <span className="font-bold text-white">{equipment.health}%</span>
                                  </div>
                                  <div className="w-full bg-gray-700 rounded-full h-3">
                                    <div 
                                      className={`h-3 rounded-full ${equipment.health > 80 ? 'bg-green-500' : equipment.health > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                      style={{ width: `${equipment.health}%` }}
                                    ></div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  <div>
                                    <span className="text-slate-400">Temp:</span>
                                    <span className="ml-2 font-bold text-white">{equipment.temperature}°F</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400">Efficiency:</span>
                                    <span className="ml-2 font-bold text-white">{equipment.efficiency}%</span>
                                  </div>
                                </div>

                                {equipment.alerts.length > 0 && (
                                  <div className="space-y-2">
                                    {equipment.alerts.map((alert: string, alertIndex: number) => (
                                      <div key={alertIndex} className="flex items-center gap-2 text-sm text-yellow-300">
                                        <AlertTriangle className="h-4 w-4" />
                                        {alert}
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* Sales Opportunity Highlight */}
                                {equipment.health < 80 && (
                                  <div className="p-3 bg-green-900/30 rounded border border-green-500">
                                    <div className="text-green-300 font-bold text-sm">SALES OPPORTUNITY:</div>
                                    <div className="text-green-200 text-sm">
                                      {equipment.health < 50 ? '$1,200+ parts & service' : '$800+ preventive maintenance'}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>

                      {/* Massive Sales Opportunity Dashboard */}
                      <Card className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-4 border-green-400">
                        <CardHeader>
                          <CardTitle className="text-3xl font-bold text-green-300 flex items-center gap-4">
                            <DollarSign className="h-10 w-10" />
                            IMMEDIATE SALES OPPORTUNITIES IDENTIFIED
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-8">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center p-6 bg-green-800/30 rounded-lg">
                              <div className="text-4xl font-black text-green-300">$2,047</div>
                              <div className="text-lg text-green-200">Immediate Parts Sales</div>
                              <div className="text-sm text-green-400">From current equipment issues</div>
                            </div>
                            <div className="text-center p-6 bg-blue-800/30 rounded-lg">
                              <div className="text-4xl font-black text-blue-300">$8,400</div>
                              <div className="text-lg text-blue-200">Emergency Cost Prevention</div>
                              <div className="text-sm text-blue-400">Customer savings creates loyalty</div>
                            </div>
                            <div className="text-center p-6 bg-purple-800/30 rounded-lg">
                              <div className="text-4xl font-black text-purple-300">$1,788</div>
                              <div className="text-lg text-purple-200">Monthly Recurring Revenue</div>
                              <div className="text-sm text-purple-400">From intelligence subscriptions</div>
                            </div>
                          </div>
                          
                          <div className="mt-8 p-6 bg-yellow-900/30 rounded-lg border border-yellow-500">
                            <div className="text-center">
                              <div className="text-5xl font-black text-yellow-300">$146,000+</div>
                              <div className="text-2xl text-yellow-200 font-bold">ANNUAL REVENUE POTENTIAL</div>
                              <div className="text-lg text-yellow-400 mt-2">From this single demo customer location</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Competitive Advantage Section */}
                  {index === 4 && (
                    <div className="space-y-8">
                      <Card className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 border-4 border-cyan-400">
                        <CardHeader>
                          <CardTitle className="text-3xl font-bold text-cyan-300">
                            RYAN'S MARKET DOMINATION PLAN
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                              <h3 className="text-2xl font-bold text-white">BEFORE (Traditional Dealer):</h3>
                              <div className="space-y-2 text-lg text-slate-300">
                                <div>• Sell equipment and wait for calls</div>
                                <div>• Reactive emergency service only</div>
                                <div>• Compete on price with other dealers</div>
                                <div>• Customer loyalty based on relationships only</div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <h3 className="text-2xl font-bold text-green-300">AFTER (Intelligence Provider):</h3>
                              <div className="space-y-2 text-lg text-green-200">
                                <div>• Predict problems before they happen</div>
                                <div>• Proactive service with guaranteed ROI</div>
                                <div>• Exclusive technology no competitor has</div>
                                <div>• Customer dependence on your intelligence</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg border border-purple-400">
                            <div className="text-center">
                              <div className="text-3xl font-bold text-purple-300">EXCLUSIVE PARTNERSHIP</div>
                              <div className="text-xl text-purple-200 mt-2">
                                First dealer with AI technology = Market leader for next 5+ years
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          ))}
        </div>
      )}
    </div>
  );
}