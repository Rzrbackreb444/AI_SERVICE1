import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import { 
  Brain, 
  BarChart3, 
  Settings, 
  Play, 
  MessageCircle,
  TrendingUp,
  Wrench,
  Heart,
  Palette,
  Mic,
  Lightbulb,
  ChevronRight,
  DollarSign,
  Users,
  Activity
} from "lucide-react";

interface WhitelabelConfig {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  tagline: string;
  features: string[];
  customization: string;
}

interface MachineStatus {
  id: string;
  model: string;
  status: string;
  health: number;
  predictiveAlert: string;
  urgency: string;
  costAvoidance: number;
  emotionalContext: string;
  upgradeInsight?: any;
}

interface OwnerDashboard {
  profitMetrics: {
    revenue: number;
    trend: string;
    emotionalInsight: string;
  };
  customerSentiment: {
    score: number;
    trending: string;
    emotionalInsight: string;
  };
  maintenanceForecasts: Array<{
    prediction: string;
    confidence: number;
    emotionalContext: string;
  }>;
  suggestedNextMoves: string[];
  encouragement: string;
}

export default function LiveDemoShowstopper() {
  const [currentBrand, setCurrentBrand] = useState<WhitelabelConfig | null>(null);
  const [whitelabelConfigs, setWhitelabelConfigs] = useState<WhitelabelConfig[]>([]);
  const [machines, setMachines] = useState<MachineStatus[]>([]);
  const [ownerDashboard, setOwnerDashboard] = useState<OwnerDashboard | null>(null);
  const [voiceInteraction, setVoiceInteraction] = useState<any>(null);
  const [workflowSuggestions, setWorkflowSuggestions] = useState<any[]>([]);
  const [aiAssistant, setAiAssistant] = useState<any>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [currentDemoStep, setCurrentDemoStep] = useState(0);
  const [emotionalTone, setEmotionalTone] = useState('professional');
  const [userStress, setUserStress] = useState(3);

  // Demo steps for guided walkthrough
  const demoSteps = [
    { title: "AI Companion Engine", description: "Watch how LaundryIQ adapts to your emotional state and business context" },
    { title: "Predictive Analytics", description: "See real-time machine diagnostics with cost-impact analysis" },
    { title: "Owner Intelligence", description: "Business insights that feel personal and actionable" },
    { title: "Whitelabel Power", description: "Instantly transform for any brand or franchise" },
    { title: "Voice Integration", description: "EVI-style personal AI that knows your business" }
  ];

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [configsRes, machinesRes, dashboardRes, workflowRes] = await Promise.all([
        fetch('/api/whitelabel-configs'),
        fetch('/api/machine-simulation'),
        fetch('/api/owner-dashboard'),
        fetch('/api/workflow-suggestions')
      ]);

      const configs = await configsRes.json();
      const machineData = await machinesRes.json();
      const dashboard = await dashboardRes.json();
      const workflow = await workflowRes.json();

      setWhitelabelConfigs(configs);
      setCurrentBrand(configs[0]); // Default to EVI Industries
      setMachines(machineData);
      setOwnerDashboard(dashboard);
      setWorkflowSuggestions(workflow);
    } catch (error) {
      console.error('Failed to load demo data:', error);
    }
  };

  const switchBrand = (brand: WhitelabelConfig) => {
    setCurrentBrand(brand);
    // Animate brand switch with visual feedback
    document.documentElement.style.setProperty('--brand-primary', brand.primaryColor);
    document.documentElement.style.setProperty('--brand-secondary', brand.secondaryColor);
  };

  const triggerAIAssistant = async () => {
    const tone = emotionalTone;
    const stress = userStress;
    
    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userInput: "Help me understand my equipment status",
          tone: tone,
          stressLevel: stress,
          sessionContext: { businessType: 'laundromat', experience: 'intermediate' }
        })
      });

      const result = await response.json();
      setAiAssistant(result);
    } catch (error) {
      console.error('AI Assistant failed:', error);
    }
  };

  const triggerVoiceResponse = async () => {
    try {
      const response = await fetch('/api/voice-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerName: "Ryan",
          weeklyContext: {
            revenue: "$28,450",
            alertsResolved: 3,
            customerSatisfaction: 4.2,
            equipmentHealth: "94.7%"
          }
        })
      });

      const result = await response.json();
      setVoiceInteraction(result);
    } catch (error) {
      console.error('Voice interaction failed:', error);
    }
  };

  const startGuidedDemo = () => {
    setDemoMode(true);
    setCurrentDemoStep(0);
    
    // Auto-progress through demo steps
    const interval = setInterval(() => {
      setCurrentDemoStep(prev => {
        if (prev >= demoSteps.length - 1) {
          clearInterval(interval);
          setDemoMode(false);
          return 0;
        }
        return prev + 1;
      });
    }, 8000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-400 bg-green-900/20';
      case 'warning': return 'text-yellow-400 bg-yellow-900/20';
      case 'critical': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  return (
    <div 
      className="min-h-screen p-6 transition-all duration-1000"
      style={{
        background: `linear-gradient(135deg, ${currentBrand?.primaryColor || '#1e40af'}20, ${currentBrand?.secondaryColor || '#3b82f6'}20, #0f172a)`
      }}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Demo Mode Overlay */}
        {demoMode && (
          <Card className="border-2 border-blue-500 bg-blue-950/50 animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Play className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-200 font-medium">
                    Demo Step {currentDemoStep + 1}: {demoSteps[currentDemoStep]?.title}
                  </span>
                </div>
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  {demoSteps[currentDemoStep]?.description}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Header with Brand Context */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <Brain className="w-12 h-12" style={{ color: currentBrand?.primaryColor || '#3b82f7' }} />
            <h1 className="text-4xl font-bold text-white">
              {currentBrand?.name || 'LaundryIQ'} Intelligence Platform
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto">
            {currentBrand?.tagline || 'The strategic AI layer behind every successful laundromat operation'}
          </p>
          
          {/* Demo Controls */}
          <div className="flex items-center justify-center space-x-4">
            <Button 
              onClick={startGuidedDemo}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Guided Demo
            </Button>
            <Button 
              onClick={triggerVoiceResponse}
              variant="outline"
              className="border-green-500 text-green-400 hover:bg-green-900/20"
            >
              <Mic className="w-4 h-4 mr-2" />
              AI Voice Greeting
            </Button>
            <Button 
              onClick={triggerAIAssistant}
              variant="outline"
              className="border-purple-500 text-purple-400 hover:bg-purple-900/20"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              AI Assistant
            </Button>
          </div>
        </div>

        {/* Voice Interaction Display */}
        {voiceInteraction && (
          <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-600">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center">
                <Mic className="w-5 h-5 mr-2" />
                LaundryIQ AI Voice Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg text-white italic">"{voiceInteraction.greeting}"</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {voiceInteraction.weeklyHighlights?.map((highlight: string, index: number) => (
                  <div key={index} className="bg-slate-800/50 p-3 rounded-lg">
                    <p className="text-green-200 text-sm">{highlight}</p>
                  </div>
                ))}
              </div>
              <div className="bg-green-900/20 p-4 rounded-lg">
                <p className="text-green-300 font-medium">Personal Advice:</p>
                <p className="text-green-100">{voiceInteraction.personalizedAdvice}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Assistant Response */}
        {aiAssistant && (
          <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-600">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                Emotionally Intelligent AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-sm text-slate-400">
                  Emotional Tone: <Badge variant="outline" className="ml-1">{aiAssistant.tone}</Badge>
                </div>
                <div className="text-sm text-slate-400">
                  Stress Level: <Badge variant="outline" className="ml-1">{userStress}/10</Badge>
                </div>
              </div>
              
              <p className="text-lg text-white">{aiAssistant.message}</p>
              
              {aiAssistant.emotionalSupport && (
                <Alert className="border-pink-600 bg-pink-950/30">
                  <Heart className="h-4 w-4 text-pink-400" />
                  <AlertDescription className="text-pink-200">
                    {aiAssistant.emotionalSupport}
                  </AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiAssistant.suggestedActions?.map((action: string, index: number) => (
                  <Button key={index} variant="outline" size="sm" className="text-purple-200 border-purple-600">
                    <ChevronRight className="w-3 h-3 mr-1" />
                    {action}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800/50">
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="machines" className="data-[state=active]:bg-green-600">
              <Wrench className="w-4 h-4 mr-2" />
              Equipment
            </TabsTrigger>
            <TabsTrigger value="owner" className="data-[state=active]:bg-purple-600">
              <Users className="w-4 h-4 mr-2" />
              Owner Intel
            </TabsTrigger>
            <TabsTrigger value="whitelabel" className="data-[state=active]:bg-red-600">
              <Palette className="w-4 h-4 mr-2" />
              Brand Switch
            </TabsTrigger>
            <TabsTrigger value="workflow" className="data-[state=active]:bg-yellow-600">
              <Activity className="w-4 h-4 mr-2" />
              Live Workflow
            </TabsTrigger>
          </TabsList>

          {/* Analytics Tab - Basic but Powerful */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Revenue Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">${ownerDashboard?.profitMetrics.revenue.toLocaleString()}</div>
                  <p className="text-green-400 text-sm">{ownerDashboard?.profitMetrics.trend}</p>
                  <p className="text-slate-300 text-sm mt-2">{ownerDashboard?.profitMetrics.emotionalInsight}</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Customer Satisfaction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">{ownerDashboard?.customerSentiment.score}/5</div>
                  <p className="text-blue-400 text-sm">{ownerDashboard?.customerSentiment.trending}</p>
                  <p className="text-slate-300 text-sm mt-2">{ownerDashboard?.customerSentiment.emotionalInsight}</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Predictive Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {ownerDashboard?.maintenanceForecasts?.[0] && (
                    <>
                      <div className="text-lg font-bold text-white">{ownerDashboard.maintenanceForecasts[0].confidence}% Confidence</div>
                      <p className="text-yellow-400 text-sm">{ownerDashboard.maintenanceForecasts[0].prediction}</p>
                      <p className="text-slate-300 text-sm mt-2">{ownerDashboard.maintenanceForecasts[0].emotionalContext}</p>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Customizable Analytics Depth */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span>Analytics Depth Control</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-400">Basic</span>
                    <Switch />
                    <span className="text-sm text-slate-400">Enterprise</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">
                  Ryan - this is the balance you need. Basic analytics for day-to-day operations, 
                  enterprise depth when you need to dig deeper. The AI scales with your requirements.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-900/20 p-3 rounded-lg border border-green-600">
                    <h4 className="text-green-400 font-medium">Basic Mode</h4>
                    <p className="text-green-200 text-sm">Clean, actionable insights. No overwhelm.</p>
                  </div>
                  <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-600">
                    <h4 className="text-blue-400 font-medium">Enterprise Mode</h4>
                    <p className="text-blue-200 text-sm">Deep analytics when you need strategic decisions.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Equipment Tab */}
          <TabsContent value="machines" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {machines.map((machine) => (
                <Card key={machine.id} className={`border-2 ${getStatusColor(machine.status)}`}>
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span>{machine.model}</span>
                      <Badge className={getStatusColor(machine.status)}>
                        {machine.status}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Health:</span>
                      <span className="text-white font-bold">{machine.health}%</span>
                    </div>
                    
                    <Alert className="border-orange-600 bg-orange-950/30">
                      <Lightbulb className="h-4 w-4 text-orange-400" />
                      <AlertDescription className="text-orange-200">
                        {machine.predictiveAlert}
                      </AlertDescription>
                    </Alert>

                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-slate-300 text-sm">{machine.emotionalContext}</p>
                      <p className="text-green-400 font-medium mt-1">
                        Cost Avoidance: ${machine.costAvoidance.toLocaleString()}
                      </p>
                    </div>

                    {machine.upgradeInsight && (
                      <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-600">
                        <h5 className="text-blue-400 font-medium">Upgrade Opportunity</h5>
                        <p className="text-blue-200 text-sm">{machine.upgradeInsight.newEquipment}</p>
                        <p className="text-blue-300 text-xs">ROI: {machine.upgradeInsight.roi}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Owner Intelligence Tab */}
          <TabsContent value="owner" className="space-y-6">
            {ownerDashboard && (
              <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="text-purple-400">Business Intelligence That Cares</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Alert className="border-green-600 bg-green-950/30">
                    <Heart className="h-4 w-4 text-green-400" />
                    <AlertDescription className="text-green-200">
                      {ownerDashboard.encouragement}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Suggested Next Moves:</h4>
                      {ownerDashboard.suggestedNextMoves.map((move, index) => (
                        <Button key={index} variant="outline" size="sm" className="w-full text-left justify-start">
                          <ChevronRight className="w-3 h-3 mr-2" />
                          {move}
                        </Button>
                      ))}
                    </div>

                    <div className="bg-slate-800/50 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-3">Emotional AI Insights</h4>
                      <p className="text-slate-300 text-sm">
                        The system adapts its communication style based on your stress level, 
                        business performance, and interaction patterns. It's not just analytics - 
                        it's a supportive business partner.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Whitelabel Tab */}
          <TabsContent value="whitelabel" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Live Brand Switching Demo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">
                  Watch the entire platform transform instantly for different brands. 
                  This is how LaundryIQ scales across EVI's portfolio.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {whitelabelConfigs.map((config) => (
                    <Card 
                      key={config.id} 
                      className={`cursor-pointer transition-all duration-300 ${
                        currentBrand?.id === config.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => switchBrand(config)}
                      style={{ borderColor: config.primaryColor }}
                    >
                      <CardHeader>
                        <CardTitle style={{ color: config.primaryColor }}>
                          {config.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-300 text-sm mb-2">{config.tagline}</p>
                        <p className="text-slate-400 text-xs">{config.customization}</p>
                        <div className="mt-2 space-y-1">
                          {config.features.slice(0, 2).map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs mr-1">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Live Workflow Tab */}
          <TabsContent value="workflow" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflowSuggestions.map((suggestion, index) => (
                <Card key={suggestion.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span>{suggestion.title}</span>
                      <Badge variant={suggestion.urgency === 'high' ? 'destructive' : 'outline'}>
                        {suggestion.urgency}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-slate-300">{suggestion.description}</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">{suggestion.impact}</span>
                      <span className="text-blue-400">{suggestion.timeToComplete}</span>
                    </div>
                    <p className="text-slate-400 text-sm italic">{suggestion.emotionalContext}</p>
                    <Button size="sm" className="w-full">
                      Take Action
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom CTA for Ryan */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ryan - This Is Your Competitive Edge
            </h3>
            <p className="text-slate-300 mb-6 max-w-4xl mx-auto text-lg">
              Basic analytics for daily operations. Enterprise depth when you need strategic decisions. 
              Emotional intelligence that supports your technicians and customers. 
              <span className="block mt-2 text-blue-300 font-semibold">
                The machines enhance human decisions - they don't make them.
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">Human-First</div>
                <div className="text-slate-300 text-sm">AI enhances, never replaces</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">Scalable</div>
                <div className="text-slate-300 text-sm">Basic to enterprise depth</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">Emotional</div>
                <div className="text-slate-300 text-sm">Understands user context</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-red-400 font-bold text-xl">Modular</div>
                <div className="text-slate-300 text-sm">Whitelabel ready</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}