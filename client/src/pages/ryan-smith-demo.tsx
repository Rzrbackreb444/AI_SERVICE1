import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Brain, 
  BarChart3, 
  Settings, 
  Mic, 
  Palette,
  TrendingUp,
  Heart,
  Zap,
  Shield,
  Play,
  Pause,
  Volume2,
  Eye
} from "lucide-react";

interface DashboardData {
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

export default function RyanSmithDemo() {
  const [currentBrand, setCurrentBrand] = useState("evi-industries");
  const [whitelabelConfigs, setWhitelabelConfigs] = useState<WhitelabelConfig[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [machineData, setMachineData] = useState<any[]>([]);
  const [aiDepth, setAIDepth] = useState([3]); // 1-5 complexity scale
  const [emotionalMode, setEmotionalMode] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const demoSteps = [
    {
      title: "AI Companion Engine",
      description: "Emotionally intelligent business companion that adapts to owner stress levels and communication style",
      component: "ai-assistant"
    },
    {
      title: "Predictive Diagnostics",
      description: "Machine learning predicts equipment failures 2-4 weeks in advance with business impact analysis",
      component: "machine-diagnostics"
    },
    {
      title: "Owner Intelligence Dashboard",
      description: "Real business analytics with emotional intelligence - explains what numbers mean in human terms",
      component: "dashboard"
    },
    {
      title: "Whitelabel Skin Switcher",
      description: "Instantly rebrand for any partner - EVI Industries, franchises, or independent operators",
      component: "whitelabel"
    }
  ];

  useEffect(() => {
    loadWhitelabelConfigs();
    loadDashboardData();
    loadMachineData();
  }, []);

  useEffect(() => {
    if (demoMode) {
      const timer = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % demoSteps.length);
      }, 8000);
      return () => clearInterval(timer);
    }
  }, [demoMode]);

  const loadWhitelabelConfigs = async () => {
    try {
      const response = await fetch('/api/whitelabel-configs');
      const configs = await response.json();
      setWhitelabelConfigs(configs);
    } catch (error) {
      console.error('Failed to load whitelabel configs:', error);
    }
  };

  const loadDashboardData = async () => {
    try {
      const response = await fetch('/api/owner-dashboard');
      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    }
  };

  const loadMachineData = async () => {
    try {
      const response = await fetch('/api/machine-simulation');
      const data = await response.json();
      setMachineData(data);
    } catch (error) {
      console.error('Failed to load machine data:', error);
    }
  };

  const getCurrentBrandConfig = () => {
    return whitelabelConfigs.find(config => config.id === currentBrand) || whitelabelConfigs[0];
  };

  const handleVoiceInteraction = async () => {
    if (!voiceEnabled) return;
    
    try {
      const response = await fetch('/api/voice-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerName: "Ryan",
          weeklyContext: {
            equipmentStatus: machineData.slice(0, 2),
            businessMetrics: dashboardData?.profitMetrics
          }
        })
      });
      
      const voiceData = await response.json();
      
      // Simulate voice output (in real implementation, use Web Speech API)
      console.log("AI Voice:", voiceData.greeting);
      alert(`AI Assistant: ${voiceData.greeting}\n\nWeekly Highlights:\n${voiceData.weeklyHighlights?.join('\n')}`);
    } catch (error) {
      console.error('Voice interaction failed:', error);
    }
  };

  const getComplexityDescription = (level: number) => {
    switch (level) {
      case 1: return "Basic Analytics - Simple metrics only";
      case 2: return "Standard Insights - Key performance indicators";
      case 3: return "Smart Analytics - Predictive insights included";
      case 4: return "Advanced Intelligence - Multi-factor analysis";
      case 5: return "Enterprise AI - Full strategic intelligence";
      default: return "Smart Analytics";
    }
  };

  const currentBrandConfig = getCurrentBrandConfig();

  return (
    <div 
      className="min-h-screen p-6 transition-all duration-500"
      style={{
        background: `linear-gradient(135deg, ${currentBrandConfig?.primaryColor || '#1e40af'}20, ${currentBrandConfig?.secondaryColor || '#3b82f6'}20)`,
      }}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Demo Header with Controls */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <Brain 
              className="w-12 h-12 transition-colors duration-500" 
              style={{ color: currentBrandConfig?.primaryColor || '#3b82f6' }}
            />
            <h1 className="text-4xl font-bold text-white">
              {currentBrandConfig?.name || 'LaundryIQ'} Demo
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto">
            {currentBrandConfig?.tagline || 'AI-Powered Business Intelligence'}
          </p>
          
          {/* Demo Controls */}
          <div className="flex items-center justify-center space-x-8 bg-slate-800/50 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Switch 
                checked={demoMode}
                onCheckedChange={setDemoMode}
              />
              <span className="text-sm text-slate-300">Auto Demo Mode</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch 
                checked={emotionalMode}
                onCheckedChange={setEmotionalMode}
              />
              <Heart className="w-4 h-4 text-pink-400" />
              <span className="text-sm text-slate-300">Emotional Intelligence</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch 
                checked={voiceEnabled}
                onCheckedChange={setVoiceEnabled}
              />
              <Volume2 className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-slate-300">Voice AI</span>
              {voiceEnabled && (
                <Button 
                  size="sm" 
                  onClick={handleVoiceInteraction}
                  className="ml-2"
                >
                  <Mic className="w-3 h-3 mr-1" />
                  Speak
                </Button>
              )}
            </div>
          </div>

          {/* AI Depth Control */}
          <div className="bg-slate-800/50 p-4 rounded-lg max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-300">AI Complexity Level</span>
              <Badge variant="outline">{aiDepth[0]}/5</Badge>
            </div>
            <Slider
              value={aiDepth}
              onValueChange={setAIDepth}
              max={5}
              min={1}
              step={1}
              className="mb-2"
            />
            <p className="text-xs text-slate-400">{getComplexityDescription(aiDepth[0])}</p>
          </div>
        </div>

        {/* Ryan Smith Value Proposition */}
        <Alert className="border-green-600 bg-green-950/30">
          <Zap className="h-4 w-4 text-green-400" />
          <AlertDescription className="text-green-200">
            <strong>Ryan - This is YOUR competitive advantage:</strong> While competitors offer basic POS systems, 
            LaundryIQ provides emotionally intelligent business analytics that adapt to each owner's needs. 
            <span className="text-green-400 font-medium">
              EVI's customers get enterprise AI that feels personal and grows with their business.
            </span>
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="ai-assistant" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>AI Companion</span>
            </TabsTrigger>
            <TabsTrigger value="machine-diagnostics" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Diagnostics</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="whitelabel" className="flex items-center space-x-2">
              <Palette className="w-4 h-4" />
              <span>Whitelabel</span>
            </TabsTrigger>
          </TabsList>

          {/* AI Companion Engine */}
          <TabsContent value="ai-assistant">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-blue-400" />
                  AI Companion Engine
                  {emotionalMode && <Heart className="w-4 h-4 ml-2 text-pink-400" />}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-white">Behavioral Modeling</h4>
                    <div className="bg-slate-700/50 p-3 rounded text-sm text-slate-300">
                      <p><strong>User Pattern:</strong> Visits dashboard 3x daily, stress indicators low</p>
                      <p><strong>Communication Style:</strong> Direct, data-focused</p>
                      <p><strong>Emotional State:</strong> Confident, seeking growth opportunities</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-white">Adaptive Responses</h4>
                    <div className="bg-slate-700/50 p-3 rounded text-sm text-slate-300">
                      {emotionalMode ? (
                        <>
                          <p className="text-green-400">✓ "Your proactive maintenance approach is excellent - keep it up!"</p>
                          <p className="text-blue-400">✓ "Based on your pattern, here are 3 optimization opportunities..."</p>
                        </>
                      ) : (
                        <>
                          <p>• Maintenance schedule optimal</p>
                          <p>• 3 optimization opportunities identified</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {aiDepth[0] >= 4 && (
                  <div className="mt-4 p-4 bg-blue-950/30 border border-blue-600 rounded">
                    <h5 className="text-blue-400 font-semibold mb-2">Advanced Intelligence Active</h5>
                    <p className="text-blue-200 text-sm">
                      Multi-factor behavioral analysis, predictive stress detection, and personalized success coaching enabled.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Machine Diagnostics */}
          <TabsContent value="machine-diagnostics">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {machineData.map((machine) => (
                <Card key={machine.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-white text-sm">{machine.model}</CardTitle>
                      <Badge 
                        variant={machine.status === 'operational' ? 'default' : 
                                machine.status === 'warning' ? 'secondary' : 'destructive'}
                      >
                        {machine.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Health Score:</span>
                      <span className={`font-bold ${machine.health > 80 ? 'text-green-400' : 
                                                   machine.health > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {machine.health}%
                      </span>
                    </div>
                    
                    <div className="text-xs text-slate-300">
                      <p><strong>Predictive Alert:</strong> {machine.predictiveAlert}</p>
                      <p><strong>Cost Avoidance:</strong> ${machine.costAvoidance.toLocaleString()}</p>
                    </div>

                    {emotionalMode && machine.emotionalContext && (
                      <div className="p-2 bg-blue-950/30 border border-blue-600 rounded text-xs">
                        <p className="text-blue-200">{machine.emotionalContext}</p>
                      </div>
                    )}

                    {machine.upgradeInsight && aiDepth[0] >= 3 && (
                      <div className="p-2 bg-green-950/30 border border-green-600 rounded text-xs">
                        <p className="text-green-200">
                          <strong>Upgrade Opportunity:</strong> {machine.upgradeInsight.newEquipment}
                        </p>
                        <p className="text-green-300">ROI: {machine.upgradeInsight.roi}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Owner Dashboard */}
          <TabsContent value="dashboard">
            {dashboardData && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                      Revenue Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-400">
                      ${dashboardData.profitMetrics.revenue.toLocaleString()}
                    </div>
                    <p className="text-sm text-slate-400">{dashboardData.profitMetrics.trend}</p>
                    {emotionalMode && (
                      <p className="text-xs text-green-300 mt-2">
                        {dashboardData.profitMetrics.emotionalInsight}
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Heart className="w-5 h-5 mr-2 text-pink-400" />
                      Customer Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-pink-400">
                      {dashboardData.customerSentiment.score}/5
                    </div>
                    <p className="text-sm text-slate-400">{dashboardData.customerSentiment.trending}</p>
                    {emotionalMode && (
                      <p className="text-xs text-pink-300 mt-2">
                        {dashboardData.customerSentiment.emotionalInsight}
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-blue-400" />
                      Predictive Maintenance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {dashboardData.maintenanceForecasts.map((forecast, index) => (
                      <div key={index} className="mb-2">
                        <p className="text-sm text-slate-300">{forecast.prediction}</p>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Confidence:</span>
                          <span className="text-blue-400">{forecast.confidence}%</span>
                        </div>
                        {emotionalMode && (
                          <p className="text-xs text-blue-300 mt-1">
                            {forecast.emotionalContext}
                          </p>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {aiDepth[0] >= 3 && (
                  <Card className="bg-slate-800/50 border-slate-700 md:col-span-2 lg:col-span-3">
                    <CardHeader>
                      <CardTitle className="text-white">Suggested Next Moves</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {dashboardData.suggestedNextMoves.map((move, index) => (
                          <div key={index} className="p-3 bg-slate-700/50 rounded text-sm text-slate-300">
                            {move}
                          </div>
                        ))}
                      </div>
                      {emotionalMode && dashboardData.encouragement && (
                        <div className="mt-4 p-3 bg-green-950/30 border border-green-600 rounded">
                          <p className="text-green-200 text-sm">{dashboardData.encouragement}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>

          {/* Whitelabel Switcher */}
          <TabsContent value="whitelabel">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-purple-400" />
                  Instant Brand Switching
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {whitelabelConfigs.map((config) => (
                    <Card 
                      key={config.id}
                      className={`cursor-pointer transition-all duration-300 ${
                        currentBrand === config.id 
                          ? 'border-2 bg-slate-700/50' 
                          : 'border border-slate-600 hover:bg-slate-700/30'
                      }`}
                      onClick={() => setCurrentBrand(config.id)}
                      style={{
                        borderColor: currentBrand === config.id ? config.primaryColor : undefined
                      }}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle 
                          className="text-sm"
                          style={{ color: config.primaryColor }}
                        >
                          {config.name}
                        </CardTitle>
                        <p className="text-xs text-slate-400">{config.tagline}</p>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2">
                          <div className="flex space-x-2">
                            <div 
                              className="w-4 h-4 rounded"
                              style={{ backgroundColor: config.primaryColor }}
                            ></div>
                            <div 
                              className="w-4 h-4 rounded"
                              style={{ backgroundColor: config.secondaryColor }}
                            ></div>
                          </div>
                          <p className="text-xs text-slate-400">{config.customization}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Alert className="border-purple-600 bg-purple-950/30">
                  <Eye className="h-4 w-4 text-purple-400" />
                  <AlertDescription className="text-purple-200">
                    <strong>Demo Power:</strong> This is live brand switching in action. 
                    EVI Industries can instantly deploy customized versions for different customer segments - 
                    enterprise fleet management, franchise operations, or independent owners.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Demo Mode Status */}
        {demoMode && (
          <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600">
            <CardContent className="text-center py-4">
              <div className="flex items-center justify-center space-x-4">
                <Play className="w-5 h-5 text-blue-400" />
                <span className="text-white">
                  Auto Demo Active - Step {currentStep + 1} of {demoSteps.length}: {demoSteps[currentStep].title}
                </span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setDemoMode(false)}
                >
                  <Pause className="w-3 h-3 mr-1" />
                  Pause
                </Button>
              </div>
              <p className="text-slate-300 text-sm mt-2">
                {demoSteps[currentStep].description}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}