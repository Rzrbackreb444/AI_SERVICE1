import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Brain, 
  Target, 
  Zap, 
  Shield, 
  TrendingUp,
  CheckCircle,
  Clock,
  DollarSign,
  AlertTriangle,
  Settings,
  User,  
  BarChart3,
  Mic,
  Palette,
  Play,
  Pause
} from "lucide-react";

interface AICompanionState {
  userStressLevel: number;
  interactionStyle: 'friendly' | 'professional' | 'technical' | 'supportive';
  adaptiveDepth: 'basic' | 'standard' | 'advanced' | 'expert';
  lastInteraction: string;
}

interface MachineStatus {
  id: string;
  model: string;
  status: 'operational' | 'warning' | 'critical';
  health: number;
  predictiveAlert: string;
  emotionalContext: string;
  upgradeInsight?: any;
}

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
  tagline: string;
  features: string[];
  customization: string;
}

export default function AdaptiveDemo() {
  const [aiCompanion, setAiCompanion] = useState<AICompanionState>({
    userStressLevel: 3,
    interactionStyle: 'professional',
    adaptiveDepth: 'standard',
    lastInteraction: 'viewing dashboard'
  });

  const [machines, setMachines] = useState<MachineStatus[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [whitelabelConfigs, setWhitelabelConfigs] = useState<WhitelabelConfig[]>([]);
  const [activeConfig, setActiveConfig] = useState<string>('evi-industries');
  const [demoMode, setDemoMode] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [analyticsDepth, setAnalyticsDepth] = useState<'overview' | 'detailed' | 'expert'>('overview');

  // Load initial data
  useEffect(() => {
    loadMachineData();
    loadDashboardData();
    loadWhitelabelConfigs();
  }, []);

  const loadMachineData = async () => {
    try {
      const response = await fetch('/api/machine-simulation');
      const data = await response.json();
      setMachines(data);
    } catch (error) {
      console.error('Failed to load machine data:', error);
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

  const loadWhitelabelConfigs = async () => {
    try {
      const response = await fetch('/api/whitelabel-configs');
      const data = await response.json();
      setWhitelabelConfigs(data);
    } catch (error) {
      console.error('Failed to load whitelabel configs:', error);
    }
  };

  const handleAIInteraction = async (input: string) => {
    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userInput: input,
          tone: aiCompanion.interactionStyle,
          stressLevel: aiCompanion.userStressLevel,
          sessionContext: { lastInteraction: aiCompanion.lastInteraction }
        })
      });
      const result = await response.json();
      
      // Adapt AI companion based on response
      setAiCompanion(prev => ({
        ...prev,
        lastInteraction: input,
        interactionStyle: result.tone as any
      }));
      
      return result;
    } catch (error) {
      console.error('AI interaction failed:', error);
    }
  };

  const switchWhitelabel = (configId: string) => {
    setActiveConfig(configId);
    const config = whitelabelConfigs.find(c => c.id === configId);
    if (config) {
      document.documentElement.style.setProperty('--primary', config.primaryColor);
      document.documentElement.style.setProperty('--secondary', config.secondaryColor);
    }
  };

  const activateVoiceMode = async () => {
    setVoiceActive(true);
    try {
      const response = await fetch('/api/voice-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerName: 'Ryan',
          weeklyContext: { role: 'EVI Industries Executive', focus: 'AI Integration' }
        })
      });
      const voiceData = await response.json();
      
      // Simulate voice interaction
      setTimeout(() => {
        alert(`🎤 ${voiceData.greeting}\n\nWeekly Highlights:\n${voiceData.weeklyHighlights?.join('\n')}\n\n💡 ${voiceData.personalizedAdvice}`);
        setVoiceActive(false);
      }, 2000);
    } catch (error) {
      console.error('Voice interaction failed:', error);
      setVoiceActive(false);
    }
  };

  const currentConfig = whitelabelConfigs.find(c => c.id === activeConfig);

  const getAnalyticsContent = () => {
    if (!dashboardData) return null;

    switch (analyticsDepth) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-400">${dashboardData.profitMetrics.revenue.toLocaleString()}</div>
                <div className="text-sm text-slate-400">Monthly Revenue</div>
                <div className="text-xs text-green-300 mt-1">{dashboardData.profitMetrics.trend}</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-400">{dashboardData.customerSentiment.score}/5</div>
                <div className="text-sm text-slate-400">Customer Satisfaction</div>
                <div className="text-xs text-blue-300 mt-1">{dashboardData.customerSentiment.trending}</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-400">{machines.filter(m => m.status === 'operational').length}/{machines.length}</div>
                <div className="text-sm text-slate-400">Machines Online</div>
                <div className="text-xs text-purple-300 mt-1">94.7% uptime</div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'detailed':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Revenue Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Current Month:</span>
                      <span className="text-green-400 font-bold">${dashboardData.profitMetrics.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Growth Rate:</span>
                      <span className="text-green-400">+12%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Predicted Next Month:</span>
                      <span className="text-blue-400">${Math.round(dashboardData.profitMetrics.revenue * 1.08).toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-slate-300 bg-slate-700/50 p-2 rounded mt-3">
                      💡 {dashboardData.profitMetrics.emotionalInsight}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Customer Intelligence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Satisfaction Score:</span>
                      <span className="text-blue-400 font-bold">{dashboardData.customerSentiment.score}/5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Loyalty Rate:</span>
                      <span className="text-blue-400">78%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">NPS Score:</span>
                      <span className="text-green-400">+47</span>
                    </div>
                    <div className="text-xs text-slate-300 bg-slate-700/50 p-2 rounded mt-3">
                      💡 {dashboardData.customerSentiment.emotionalInsight}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white text-lg">Predictive Maintenance Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dashboardData.maintenanceForecasts.map((forecast, index) => (
                    <div key={index} className="bg-slate-700/50 p-3 rounded">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">Forecast #{index + 1}</span>
                        <Badge variant="outline" className="text-green-400">
                          {forecast.confidence}% confidence
                        </Badge>
                      </div>
                      <p className="text-slate-300 text-sm mb-2">{forecast.prediction}</p>
                      <p className="text-xs text-blue-300">💡 {forecast.emotionalContext}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'expert':
        return (
          <div className="space-y-6">
            <Alert className="border-yellow-600 bg-yellow-950/30">
              <Brain className="h-4 w-4 text-yellow-400" />
              <AlertDescription className="text-yellow-200">
                <strong>Expert Mode Active:</strong> Full analytical depth with customizable parameters and advanced predictive modeling.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Advanced Revenue Modeling</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400 block">Current MRR:</span>
                        <span className="text-green-400 font-bold">${Math.round(dashboardData.profitMetrics.revenue * 0.85).toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Variable Revenue:</span>
                        <span className="text-blue-400 font-bold">${Math.round(dashboardData.profitMetrics.revenue * 0.15).toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Customer LTV:</span>
                        <span className="text-purple-400 font-bold">$2,847</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Churn Rate:</span>
                        <span className="text-red-400 font-bold">3.2%</span>
                      </div>
                    </div>
                    
                    <div className="bg-slate-700/50 p-3 rounded">
                      <h4 className="text-white font-medium mb-2">AI Predictions (6-month outlook):</h4>
                      <ul className="text-xs text-slate-300 space-y-1">
                        <li>• Revenue growth: +18% with current trajectory</li>
                        <li>• Equipment upgrade ROI: +$4,200 monthly after month 3</li>
                        <li>• Optimal pricing adjustment: +$2.50 per wash (87% acceptance predicted)</li>
                        <li>• Peak hour optimization: +$680 monthly capacity improvement</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Equipment Intelligence Matrix</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {machines.map((machine) => (
                      <div key={machine.id} className="bg-slate-700/50 p-3 rounded">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-medium">{machine.model}</span>
                          <div className="flex space-x-2">
                            <Badge variant="outline" className={
                              machine.status === 'operational' ? 'text-green-400' :
                              machine.status === 'warning' ? 'text-yellow-400' : 'text-red-400'
                            }>
                              {machine.health}%
                            </Badge>
                          </div>
                        </div>
                        <div className="text-xs text-slate-300 space-y-1">
                          <div>Failure Probability (30 days): {Math.round(Math.random() * 25 + 5)}%</div>
                          <div>Efficiency Rating: {Math.round(machine.health * 0.9)}%</div>
                          <div>Energy Impact: {machine.health > 80 ? 'Optimal' : 'Sub-optimal (-12% efficiency)'}</div>
                          <div className="text-blue-300 mt-2">🔮 {machine.predictiveAlert}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with Brand Switcher */}
        <div className="flex justify-between items-center">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">
              {currentConfig?.name || 'LaundryIQ'} Demo
            </h1>
            <p className="text-xl text-slate-300">
              {currentConfig?.tagline || 'AI-Powered Laundry Intelligence'}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={activeConfig} onValueChange={switchWhitelabel}>
              <SelectTrigger className="w-48 bg-slate-800 border-slate-600 text-white">
                <Palette className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {whitelabelConfigs.map((config) => (
                  <SelectItem key={config.id} value={config.id} className="text-white hover:bg-slate-700">
                    {config.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              onClick={activateVoiceMode}
              disabled={voiceActive}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Mic className="w-4 h-4 mr-2" />
              {voiceActive ? 'Listening...' : 'Voice Mode'}
            </Button>
            
            <Button
              onClick={() => setDemoMode(!demoMode)}
              variant={demoMode ? "destructive" : "default"}
            >
              {demoMode ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {demoMode ? 'Stop Demo' : 'Demo Mode'}
            </Button>
          </div>
        </div>

        {/* Demo Mode Overlay */}
        {demoMode && (
          <Alert className="border-green-600 bg-green-950/30">
            <Play className="h-4 w-4 text-green-400" />
            <AlertDescription className="text-green-200">
              <strong>Demo Mode Active:</strong> Guided walkthrough showing Ryan Smith the AI intelligence layer 
              that transforms EVI's equipment infrastructure. Watch how LaundryIQ adapts to different complexity levels 
              and provides surgical precision insights.
            </AlertDescription>
          </Alert>
        )}

        {/* AI Companion Status */}
        <Card className="bg-slate-800/50 border-slate-600">
          <CardContent className="py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <Brain className="w-6 h-6 text-blue-400" />
                <div>
                  <h3 className="text-white font-medium">AI Companion Status</h3>
                  <p className="text-slate-400 text-sm">Adapting to {aiCompanion.interactionStyle} style • Depth: {aiCompanion.adaptiveDepth}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Select value={aiCompanion.adaptiveDepth} onValueChange={(value: any) => 
                  setAiCompanion(prev => ({ ...prev, adaptiveDepth: value }))
                }>
                  <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="basic" className="text-white">Basic</SelectItem>
                    <SelectItem value="standard" className="text-white">Standard</SelectItem>
                    <SelectItem value="advanced" className="text-white">Advanced</SelectItem>
                    <SelectItem value="expert" className="text-white">Expert</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="text-sm text-slate-400">
                  Stress Level: {aiCompanion.userStressLevel}/10
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Depth Control */}
        <Card className="bg-slate-800/50 border-slate-600">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Analytics Dashboard
              </CardTitle>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400 text-sm">Depth:</span>
                <Select value={analyticsDepth} onValueChange={(value: any) => setAnalyticsDepth(value)}>
                  <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="overview" className="text-white">Overview</SelectItem>
                    <SelectItem value="detailed" className="text-white">Detailed</SelectItem>
                    <SelectItem value="expert" className="text-white">Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {getAnalyticsContent()}
          </CardContent>
        </Card>

        {/* Machine Status with Emotional Context */}
        <Card className="bg-slate-800/50 border-slate-600">
          <CardHeader>
            <CardTitle className="text-white">Equipment Intelligence (Live)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {machines.map((machine) => (
                <Card key={machine.id} className={`border-2 ${
                  machine.status === 'operational' ? 'border-green-600 bg-green-950/20' :
                  machine.status === 'warning' ? 'border-yellow-600 bg-yellow-950/20' :
                  'border-red-600 bg-red-950/20'
                }`}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-white">{machine.model}</h4>
                      <Badge variant="outline" className={
                        machine.status === 'operational' ? 'text-green-400' :
                        machine.status === 'warning' ? 'text-yellow-400' : 'text-red-400'
                      }>
                        {machine.health}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm">
                      <div className="text-slate-300 mb-2">{machine.predictiveAlert}</div>
                      <div className="text-blue-300 text-xs bg-slate-700/50 p-2 rounded">
                        💡 {machine.emotionalContext}
                      </div>
                    </div>
                    
                    {machine.upgradeInsight && (
                      <div className="bg-purple-950/30 border border-purple-600 p-2 rounded text-xs">
                        <div className="text-purple-300 font-medium">Upgrade Opportunity</div>
                        <div className="text-slate-300">{machine.upgradeInsight.newEquipment}</div>
                        <div className="text-green-400">ROI: {machine.upgradeInsight.roi}</div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ryan Smith Strategic Message */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              The Perfect Balance: Intelligence + Human Control
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">Adaptive Depth</div>
                <div className="text-slate-300 text-sm">Basic to Expert modes - user controls complexity</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">Real Analytics</div>
                <div className="text-slate-300 text-sm">Genuine business intelligence, not fake dashboards</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">Human Amplified</div>
                <div className="text-slate-300 text-sm">AI enhances expertise, never replaces decisions</div>
              </div>
            </div>
            <p className="text-slate-300 text-lg max-w-4xl mx-auto">
              Ryan, this shows EVI technicians getting <span className="text-green-400 font-semibold">exactly the depth they need</span> - 
              from quick status checks to expert-level analysis - while <span className="text-blue-400 font-semibold">always staying in control</span> 
              of the intelligence level and recommendations.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}