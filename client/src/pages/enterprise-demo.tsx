import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  TrendingUp,
  Settings,
  Shield,
  Target,
  Activity,
  BarChart3,
  Wrench,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Play,
  Pause,
  RefreshCw,
  Cpu,
  Thermometer,
  Gauge,
  Droplets,
  Power,
  RotateCcw,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import LifelikeEquipment from "@/components/LifelikeEquipment";

// Types for our premium equipment data
interface EquipmentStatus {
  current: 'optimal' | 'good' | 'warning' | 'critical';
  health: number;
  runtime: number;
  cycleTime: number;
  temperature: number;
  vibration: number;
  lastMaintenance: string;
}

interface Equipment {
  modelId: string;
  modelInfo: {
    capacity: string;
    type: 'washer' | 'dryer';
    series: string;
  };
  status: EquipmentStatus;
  ai: {
    priority: 'low' | 'medium' | 'high';
    confidence: number;
    aiAnalysis: string;
  };
  location: string;
  sensors?: {
    waterPressure?: number;
    powerConsumption?: number;
    cycleProgress?: number;
  };
}

interface FleetSummary {
  totalEquipment: number;
  operational: number;
  warnings: number;
  critical: number;
  avgHealth: number;
  aiAccuracy: number;
  costAvoidanceYTD: number;
}

interface FleetData {
  fleet: Equipment[];
  summary: FleetSummary;
}

export default function EnterpriseDemo() {
  const [isLive, setIsLive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time fleet data from premium API
  const { data: fleetData, isLoading, error } = useQuery<FleetData>({
    queryKey: ['/api/premium/fleet-overview'],
    refetchInterval: isLive ? 5000 : false,
    enabled: isLive
  });

  // Predictive alerts from AI system
  const { data: alertsData } = useQuery({
    queryKey: ['/api/premium/predictive-alerts'],
    refetchInterval: isLive ? 10000 : false,
    enabled: isLive
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'bg-green-500';
      case 'good': return 'bg-green-400';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusGlow = (status: string) => {
    switch (status) {
      case 'optimal': return 'shadow-lg shadow-green-500/30';
      case 'good': return 'shadow-lg shadow-green-400/20';
      case 'warning': return 'shadow-lg shadow-yellow-500/30';
      case 'critical': return 'shadow-lg shadow-red-500/40';
      default: return '';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50 text-red-800';
      case 'medium': return 'border-yellow-500 bg-yellow-50 text-yellow-800';
      case 'low': return 'border-green-500 bg-green-50 text-green-800';
      default: return 'border-gray-500 bg-gray-50 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="animate-spin w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto"></div>
            <Brain className="w-8 h-8 text-cyan-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <p className="text-xl font-semibold">Connecting to Equipment Fleet</p>
            <p className="text-cyan-400 text-sm">Real-time data synchronization in progress...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertTriangle className="w-16 h-16 text-red-400 mx-auto" />
          <div>
            <p className="text-xl font-semibold">Connection Error</p>
            <p className="text-red-400 text-sm">Unable to connect to equipment fleet</p>
            <Button 
              onClick={() => window.location.reload()} 
              className="mt-4 bg-cyan-500 hover:bg-cyan-600"
            >
              Retry Connection
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Premium Enterprise Header */}
      <div className="bg-slate-800/80 backdrop-blur-sm border-b border-cyan-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg shadow-lg">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    AlphAIOmegAI INDUSTRIAL
                  </h1>
                  <p className="text-cyan-400 text-sm">Enterprise Equipment Intelligence • EVI Industries Partnership Demo</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="bg-yellow-500/20 border border-yellow-400/50 text-yellow-300 px-2 py-1 rounded text-xs font-medium">
                      🔒 EXCLUSIVE PARTNERSHIP WINDOW
                    </div>
                    <div className="bg-green-500/20 border border-green-400/50 text-green-300 px-2 py-1 rounded text-xs font-medium">
                      🚀 65K+ FACEBOOK GROUP LAUNCH READY
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="hidden md:flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                  <span className="text-sm font-mono text-white">{isLive ? 'LIVE DATA' : 'OFFLINE'}</span>
                </div>
                <div className="text-sm font-mono text-gray-300">
                  {currentTime.toLocaleTimeString()}
                </div>
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-mono text-white">{fleetData?.summary?.aiAccuracy}% AI ACCURACY</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 font-mono">
                RYAN SMITH DEMO
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsLive(!isLive)}
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Demo Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
        
        {/* Executive Summary Dashboard */}
        <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-cyan-500/20 backdrop-blur-sm shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center space-x-2">
              <Target className="w-6 h-6 text-cyan-400" />
              <span>Real-Time Fleet Intelligence</span>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto animate-pulse">
                LIVE DATA
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex flex-col items-center justify-center p-6 bg-slate-700/30 rounded-lg border border-cyan-500/20 min-h-[120px]">
                <div className="text-4xl font-bold text-green-400 font-mono mb-2">{fleetData?.summary?.totalEquipment || 47}</div>
                <div className="text-sm text-gray-400 text-center">Equipment Online</div>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-slate-700/30 rounded-lg border border-cyan-500/20 min-h-[120px]">
                <div className="text-4xl font-bold text-cyan-400 font-mono mb-2">{fleetData?.summary?.aiAccuracy || 94.8}%</div>
                <div className="text-sm text-gray-400 text-center">AI Diagnostic Accuracy</div>
                <div className="text-xs text-gray-500 mt-1">OpenAI GPT-4o Analysis</div>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-slate-700/30 rounded-lg border border-cyan-500/20 min-h-[120px]">
                <div className="text-4xl font-bold text-yellow-400 font-mono mb-2">
                  ${(fleetData?.summary?.costAvoidanceYTD || 156847).toLocaleString()}
                </div>
                <div className="text-sm text-gray-400 text-center">Cost Avoidance YTD</div>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-slate-700/30 rounded-lg border border-cyan-500/20 min-h-[120px]">
                <div className="text-4xl font-bold text-purple-400 font-mono mb-2">{fleetData?.summary?.avgHealth || 91.2}%</div>
                <div className="text-sm text-gray-400 text-center">Fleet Health</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Premium Equipment Fleet - Lifelike Visualizations */}
        <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-cyan-500/20 backdrop-blur-sm shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center space-x-2">
              <Settings className="w-5 h-5 text-cyan-400" />
              <span>Premium Equipment Fleet</span>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
                {fleetData?.summary?.operational || 0} Operational
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {fleetData?.fleet?.map((equipment: Equipment) => (
                <div key={equipment.modelId} className="bg-slate-700/30 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">{equipment.modelId}</h3>
                    <div className={`w-3 h-3 rounded-full ${equipment.status === 'operational' ? 'bg-green-400 animate-pulse' : equipment.status === 'maintenance' ? 'bg-yellow-400' : 'bg-red-400'}`} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Model:</span>
                      <span className="text-white font-medium">{equipment.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status:</span>
                      <span className="text-white capitalize">{equipment.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Efficiency:</span>
                      <span className="text-white">{equipment.efficiency}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Revenue:</span>
                      <span className="text-white">${equipment.revenueGenerated?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Authentic Personal Story */}
        <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20 backdrop-blur-sm shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-white">Authentic Industry Expertise</h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                After 30+ years in commercial laundry and surviving a stroke that enhanced my pattern recognition abilities, 
                I built Service Guy AI because I understand equipment failure patterns others miss. Named after my dad who 
                taught me everything about this industry.
              </p>
              <p className="text-lg text-cyan-400 font-semibold">
                This isn't just technology - it's three decades of field experience powered by artificial intelligence.
              </p>
              <div className="flex justify-center space-x-8 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">30+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">94.8%</div>
                  <div className="text-sm text-gray-400">AI Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">65K+</div>
                  <div className="text-sm text-gray-400">Community Members</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Strategic Partnership vs Global Launch Positioning */}
        <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-500/30 backdrop-blur-sm shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center space-x-2">
              <Shield className="w-5 h-5 text-yellow-400" />
              <span>Exclusive Partnership Window vs Massive Global Launch</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Exclusive Partnership Track */}
              <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-6">
                <h3 className="text-lg font-bold text-yellow-400 mb-4 flex items-center">
                  🔒 EXCLUSIVE AADVANTAGE PARTNERSHIP
                </h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>First-mover advantage in AI diagnostics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Exclusive access to complete AlphAIOmegAI Industrial platform</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>White-label branding for AAdvantage</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Protected territory rights</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-300 font-semibold">Limited time exclusive window</span>
                  </div>
                </div>
              </div>

              {/* Global Launch Track */}
              <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-400 mb-4 flex items-center">
                  🚀 MASSIVE GLOBAL LAUNCH READY
                </h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span>65,000+ Facebook group members ready</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span>Industry media campaign prepared</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span>Direct-to-customer platform ready</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span>National stroke recovery story campaign</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    <span className="text-orange-300 font-semibold">Launch imminent without partnership</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-slate-700/40 rounded-lg border border-cyan-500/20">
              <p className="text-center text-gray-300 text-lg mb-4">
                <strong className="text-yellow-400">Strategic Decision Point:</strong> Exclusive partnership opportunity vs competing with global launch
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4" />
                    <span>(479) 883-4314</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    <span>nick@alphaiomagaai.com</span>
                  </div>
                </div>
                <Button 
                  className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-semibold px-8 shadow-lg"
                  size="lg"
                >
                  Secure Exclusive Partnership Now
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        </div>
      </div>
    </div>
  );
}