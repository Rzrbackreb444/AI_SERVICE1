import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { 
  Settings, 
  User, 
  BarChart3, 
  Brain, 
  Wrench,
  TrendingUp,
  Shield,
  Play,
  Pause,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Users,
  Calendar,
  Target,
  Zap,
  Eye,
  Volume2,
  Palette
} from "lucide-react";

interface UserProfile {
  name: string;
  role: string;
  experience: 'beginner' | 'intermediate' | 'expert';
  preferredStyle: 'minimalist' | 'detailed' | 'strategic';
  stressLevel: number;
  communicationTone: 'friendly' | 'professional' | 'technical' | 'supportive';
  analyticsDepth: 'basic' | 'standard' | 'advanced' | 'expert';
  autoSuggestions: boolean;
  voiceEnabled: boolean;
  customBrand?: string;
}

interface DashboardModule {
  id: string;
  title: string;
  enabled: boolean;
  position: number;
  customSettings: any;
}

interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
  status: 'pending' | 'approved' | 'declined' | 'implemented';
  userControl: 'approve' | 'override' | 'autopilot';
}

export default function CommandConsole() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Ryan Smith',
    role: 'EVI Industries Executive',
    experience: 'expert',
    preferredStyle: 'strategic',
    stressLevel: 2,
    communicationTone: 'professional',
    analyticsDepth: 'advanced',
    autoSuggestions: true,
    voiceEnabled: false
  });

  const [dashboardModules, setDashboardModules] = useState<DashboardModule[]>([]);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [liveData, setLiveData] = useState<any>(null);
  const [ryanMode, setRyanMode] = useState(false);
  const [customizationMode, setCustomizationMode] = useState(false);

  useEffect(() => {
    loadUserProfile();
    loadDashboardModules();
    loadRecommendations();
    loadLiveData();
  }, []);

  const loadUserProfile = async () => {
    // In production, this would load from user preferences
    const profile = {
      ...userProfile,
      name: ryanMode ? 'Ryan Smith' : 'Business Owner',
      role: ryanMode ? 'EVI Industries Executive' : 'Laundromat Operator'
    };
    setUserProfile(profile);
  };

  const loadDashboardModules = async () => {
    const modules = [
      { id: 'next7days', title: 'Next 7 Days', enabled: true, position: 1, customSettings: {} },
      { id: 'alerts', title: 'Alerts & Opportunities', enabled: true, position: 2, customSettings: {} },
      { id: 'crew', title: 'Crew Sentiment', enabled: true, position: 3, customSettings: {} },
      { id: 'profit', title: 'Profit Trend', enabled: true, position: 4, customSettings: {} },
      { id: 'uptime', title: 'Equipment Uptime', enabled: true, position: 5, customSettings: {} },
      { id: 'loyalty', title: 'Customer Loyalty', enabled: userProfile.analyticsDepth !== 'basic', position: 6, customSettings: {} }
    ];
    setDashboardModules(modules);
  };

  const loadRecommendations = async () => {
    try {
      const response = await fetch('/api/ai-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile,
          contextData: { businessType: 'laundromat', currentTime: new Date() }
        })
      });
      
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    }
  };

  const loadLiveData = async () => {
    try {
      const response = await fetch('/api/live-dashboard-data');
      const data = await response.json();
      setLiveData(data);
    } catch (error) {
      console.error('Failed to load live data:', error);
    }
  };

  const handleRecommendationAction = async (recId: string, action: 'approve' | 'override' | 'decline') => {
    try {
      const response = await fetch('/api/recommendation-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recommendationId: recId,
          action,
          userId: userProfile.name
        })
      });

      const result = await response.json();
      
      // Update recommendations with response
      setRecommendations(prev => prev.map(rec => 
        rec.id === recId 
          ? { ...rec, status: action === 'approve' ? 'approved' : action === 'override' ? 'declined' : 'declined' }
          : rec
      ));

      // Show confirmation
      alert(`Action confirmed. ${result.message} Forecasts will adjust to reflect your decision.`);
    } catch (error) {
      console.error('Recommendation action failed:', error);
    }
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    const newProfile = { ...userProfile, ...updates };
    setUserProfile(newProfile);
    
    // Reload modules and recommendations based on new profile
    loadDashboardModules();
    loadRecommendations();
  };

  const toggleModule = (moduleId: string) => {
    setDashboardModules(prev => prev.map(module =>
      module.id === moduleId ? { ...module, enabled: !module.enabled } : module
    ));
  };

  const activateRyanMode = () => {
    setRyanMode(true);
    updateUserProfile({
      name: 'Ryan Smith',
      role: 'EVI Industries Executive',
      experience: 'expert',
      preferredStyle: 'strategic',
      analyticsDepth: 'expert',
      communicationTone: 'professional'
    });
  };

  const getWelcomeMessage = () => {
    if (ryanMode) {
      return `Welcome back, Ryan. Strategic mode engaged — here are this week's edge cases.`;
    }
    
    switch (userProfile.preferredStyle) {
      case 'minimalist':
        return 'Clean dashboard ready. Key metrics only.';
      case 'detailed':
        return 'Comprehensive analytics loaded. Full insights available.';
      case 'strategic':
        return 'Strategic intelligence active. Deep analysis ready.';
      default:
        return 'Dashboard ready for your review.';
    }
  };

  const getRecommendationsByUrgency = (urgency: string) => {
    return recommendations.filter(rec => rec.urgency === urgency && rec.status === 'pending');
  };

  const getDashboardStyle = () => {
    switch (userProfile.preferredStyle) {
      case 'minimalist':
        return 'grid-cols-2 gap-4';
      case 'detailed':
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
      case 'strategic':
        return 'grid-cols-1 gap-8';
      default:
        return 'grid-cols-1 md:grid-cols-2 gap-6';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Command Header */}
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white">Command Console</h1>
            <p className="text-slate-300">{getWelcomeMessage()}</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              onClick={activateRyanMode}
              className={`${ryanMode ? 'bg-green-600' : 'bg-blue-600'} hover:opacity-80`}
            >
              <User className="w-4 h-4 mr-2" />
              {ryanMode ? 'Ryan Mode Active' : 'Activate Ryan Mode'}
            </Button>
            
            <Button
              onClick={() => setCustomizationMode(!customizationMode)}
              variant="outline"
              className="border-purple-500 text-purple-400"
            >
              <Settings className="w-4 h-4 mr-2" />
              Customize
            </Button>
          </div>
        </div>

        {/* Customization Panel */}
        {customizationMode && (
          <Card className="bg-slate-800/50 border-slate-600">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                User Customization Panel
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Experience Level</h4>
                  <Select value={userProfile.experience} onValueChange={(value: any) => updateUserProfile({ experience: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      <SelectItem value="beginner" className="text-white">Beginner</SelectItem>
                      <SelectItem value="intermediate" className="text-white">Intermediate</SelectItem>
                      <SelectItem value="expert" className="text-white">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-medium">Dashboard Style</h4>
                  <Select value={userProfile.preferredStyle} onValueChange={(value: any) => updateUserProfile({ preferredStyle: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      <SelectItem value="minimalist" className="text-white">Minimalist</SelectItem>
                      <SelectItem value="detailed" className="text-white">Detailed</SelectItem>
                      <SelectItem value="strategic" className="text-white">Strategic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-medium">Analytics Depth</h4>
                  <Select value={userProfile.analyticsDepth} onValueChange={(value: any) => updateUserProfile({ analyticsDepth: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      <SelectItem value="basic" className="text-white">Basic</SelectItem>
                      <SelectItem value="standard" className="text-white">Standard</SelectItem>
                      <SelectItem value="advanced" className="text-white">Advanced</SelectItem>
                      <SelectItem value="expert" className="text-white">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Communication Tone</h4>
                  <Select value={userProfile.communicationTone} onValueChange={(value: any) => updateUserProfile({ communicationTone: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      <SelectItem value="friendly" className="text-white">Friendly</SelectItem>
                      <SelectItem value="professional" className="text-white">Professional</SelectItem>
                      <SelectItem value="technical" className="text-white">Technical</SelectItem>
                      <SelectItem value="supportive" className="text-white">Supportive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-medium">Stress Level: {userProfile.stressLevel}/10</h4>
                  <Slider
                    value={[userProfile.stressLevel]}
                    onValueChange={(value) => updateUserProfile({ stressLevel: value[0] })}
                    max={10}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch 
                      checked={userProfile.autoSuggestions}
                      onCheckedChange={(checked) => updateUserProfile({ autoSuggestions: checked })}
                    />
                    <span className="text-white text-sm">Auto Suggestions</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch 
                      checked={userProfile.voiceEnabled}
                      onCheckedChange={(checked) => updateUserProfile({ voiceEnabled: checked })}
                    />
                    <Volume2 className="w-4 h-4 text-blue-400" />
                    <span className="text-white text-sm">Voice Mode</span>
                  </div>
                </div>

                <Button onClick={() => setCustomizationMode(false)} className="bg-green-600 hover:bg-green-700">
                  Apply Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Recommendations with User Control */}
        <Card className="bg-slate-800/50 border-slate-600">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span className="flex items-center">
                <Brain className="w-5 h-5 mr-2 text-blue-400" />
                AI Recommendations - Your Decision Required
              </span>
              <Badge variant="outline" className="text-blue-400">
                {getRecommendationsByUrgency('high').length + getRecommendationsByUrgency('medium').length} Pending
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* High Priority Recommendations */}
            {getRecommendationsByUrgency('high').length > 0 && (
              <div className="space-y-3">
                <h4 className="text-red-400 font-medium flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  High Priority Actions
                </h4>
                {getRecommendationsByUrgency('high').map((rec) => (
                  <Card key={rec.id} className="border-red-600 bg-red-950/20">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h5 className="text-white font-medium">{rec.title}</h5>
                          <p className="text-slate-300 text-sm">{rec.description}</p>
                          <p className="text-green-400 text-sm font-medium">{rec.impact}</p>
                        </div>
                        <Badge variant="outline" className="text-red-400">
                          {rec.confidence}% confidence
                        </Badge>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleRecommendationAction(rec.id, 'approve')}
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Approve Action
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleRecommendationAction(rec.id, 'override')}
                        >
                          Override Recommendation
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-blue-500 text-blue-400"
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Show Me the Lift
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Medium Priority Recommendations */}
            {getRecommendationsByUrgency('medium').length > 0 && (
              <div className="space-y-3">
                <h4 className="text-yellow-400 font-medium">Medium Priority Opportunities</h4>
                {getRecommendationsByUrgency('medium').map((rec) => (
                  <Card key={rec.id} className="border-yellow-600 bg-yellow-950/20">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h5 className="text-white font-medium">{rec.title}</h5>
                          <p className="text-slate-300 text-sm">{rec.description}</p>
                          <p className="text-green-400 text-sm font-medium">{rec.impact}</p>
                        </div>
                        <Badge variant="outline" className="text-yellow-400">
                          {rec.confidence}% confidence
                        </Badge>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleRecommendationAction(rec.id, 'approve')}
                        >
                          Approve Action
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleRecommendationAction(rec.id, 'override')}
                        >
                          Override Recommendation
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Modular Dashboard */}
        <div className={`grid ${getDashboardStyle()}`}>
          {dashboardModules.filter(module => module.enabled).map((module) => (
            <Card key={module.id} className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span>{module.title}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleModule(module.id)}
                    className="text-slate-400 hover:text-white"
                  >
                    <Settings className="w-3 h-3" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {module.id === 'next7days' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-green-400">3 Actions</div>
                    <p className="text-slate-300 text-sm">Equipment maintenance, pricing review, staff training</p>
                  </div>
                )}
                
                {module.id === 'alerts' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-yellow-400">2 Opportunities</div>
                    <p className="text-slate-300 text-sm">Revenue optimization, efficiency improvements</p>
                  </div>
                )}
                
                {module.id === 'crew' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-blue-400">4.2/5</div>
                    <p className="text-slate-300 text-sm">Team satisfaction trending up</p>
                  </div>
                )}
                
                {module.id === 'profit' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-green-400">+12%</div>
                    <p className="text-slate-300 text-sm">Month-over-month growth</p>
                  </div>
                )}
                
                {module.id === 'uptime' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-green-400">97.8%</div>
                    <p className="text-slate-300 text-sm">Above industry average</p>
                  </div>
                )}
                
                {module.id === 'loyalty' && userProfile.analyticsDepth !== 'basic' && (
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-purple-400">78%</div>
                    <p className="text-slate-300 text-sm">Customer retention rate</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Control Validation */}
        <Alert className="border-green-600 bg-green-950/30">
          <Shield className="h-4 w-4 text-green-400" />
          <AlertDescription className="text-green-200">
            <strong>Command Authority Confirmed:</strong> All AI recommendations require your approval. 
            Your decisions sync across all dashboards. Forecasts adjust to reflect your choices.
            {ryanMode && (
              <span className="block mt-2 text-green-300">
                Ryan Mode Active: Strategic depth engaged with executive-level controls.
              </span>
            )}
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}