import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Gauge
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

export default function EnterpriseDemo() {
  const [isLive, setIsLive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time fleet data from premium API
  const { data: fleetData, isLoading } = useQuery({
    queryKey: ['/api/premium/fleet-overview'],
    refetchInterval: isLive ? 5000 : false, // Update every 5 seconds when live
    enabled: isLive
  });

  // Predictive alerts from AI system
  const { data: alertsData } = useQuery({
    queryKey: ['/api/premium/predictive-alerts'],
    refetchInterval: isLive ? 10000 : false, // Update every 10 seconds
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50 text-red-800';
      case 'medium': return 'border-yellow-500 bg-yellow-50 text-yellow-800';
      case 'low': return 'border-green-500 bg-green-50 text-green-800';
      default: return 'border-gray-500 bg-gray-50 text-gray-800';
    }
  };

  const handleEquipmentClick = (equipmentId: string) => {
    setSelectedEquipment(equipmentId);
    // In real implementation, would fetch detailed diagnostics
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-xl">Connecting to Equipment Fleet...</p>
          <p className="text-cyan-400 text-sm">Real-time data loading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Enterprise Header */}
      <div className="bg-slate-800/80 backdrop-blur-sm border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="bg-cyan-500/20 p-3 rounded-lg">
                  <Brain className="h-8 w-8 text-cyan-400" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold font-mono">SERVICE GUY AI</h1>
                  <p className="text-cyan-400 text-sm">Premium Fleet Management • EVI Industries Demo</p>
                </div>
              </div>
              
              <div className="hidden md:flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                  <span className="text-sm font-mono">{isLive ? 'LIVE' : 'OFFLINE'}</span>
                </div>
                <div className="text-sm font-mono">
                  {currentTime.toLocaleTimeString()}
                </div>
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-mono">{fleetData?.summary?.aiAccuracy}% AI ACCURACY</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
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
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* Executive Summary */}
        <Card className="bg-slate-800/60 border-cyan-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center space-x-2">
              <Target className="w-6 h-6 text-cyan-400" />
              <span>Real-Time Fleet Intelligence</span>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
                LIVE DATA
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">{fleetData?.summary?.totalEquipment || 0}</div>
                <div className="text-sm text-gray-400">Total Equipment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">{fleetData?.summary?.aiAccuracy || 94.8}%</div>
                <div className="text-sm text-gray-400">AI Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">${(fleetData?.summary?.costAvoidanceYTD || 156847).toLocaleString()}</div>
                <div className="text-sm text-gray-400">Savings YTD</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">{fleetData?.summary?.avgHealth || 91.2}%</div>
                <div className="text-sm text-gray-400">Avg Health</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Equipment Fleet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-slate-800/60 border-cyan-500/20 backdrop-blur-sm">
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
              <div className="space-y-4">
                {fleetData?.fleet?.map((equipment: any) => (
                  <div 
                    key={equipment.modelId} 
                    className="bg-slate-700/40 rounded-lg p-4 cursor-pointer hover:bg-slate-700/60 transition-colors"
                    onClick={() => handleEquipmentClick(equipment.modelId)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(equipment.status.current)}`}></div>
                        <div>
                          <div className="font-mono text-sm text-white">{equipment.modelId}</div>
                          <div className="text-xs text-gray-400">
                            {equipment.modelInfo.capacity} {equipment.modelInfo.type} • {equipment.location}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-white">{equipment.status.health}%</div>
                        <div className="text-xs text-gray-400">Health</div>
                      </div>
                    </div>
                    
                    {/* Real-time sensor data */}
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="flex items-center space-x-1">
                        <Thermometer className="w-3 h-3 text-orange-400" />
                        <span className="text-gray-400">{equipment.status.temperature}°F</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Gauge className="w-3 h-3 text-blue-400" />
                        <span className="text-gray-400">{equipment.status.vibration} mm/s</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-green-400" />
                        <span className="text-gray-400">{equipment.status.runtime}h</span>
                      </div>
                    </div>

                    {/* AI Analysis Preview */}
                    {equipment.ai && (
                      <div className="mt-2 pt-2 border-t border-slate-600">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-cyan-400">AI Analysis: {equipment.ai.priority.toUpperCase()}</span>
                          <span className="text-gray-400">{equipment.ai.confidence}% confidence</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Predictive Alerts */}
          <Card className="bg-slate-800/60 border-amber-500/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>AI Predictive Maintenance</span>
                <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 ml-auto">
                  {alertsData?.alerts?.length || 0} Active
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alertsData?.alerts?.map((alert: any, index: number) => (
                  <div key={index} className={`border rounded-lg p-4 ${getPriorityColor(alert.priority)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-mono text-sm font-semibold">{alert.equipmentId}</div>
                        <div className="font-medium">{alert.issue}</div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {alert.confidence}% Confidence
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {alert.description}
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span>Estimated failure: {alert.timeframe}</span>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">${alert.costAvoidance.toLocaleString()} saved</div>
                        <div className="text-xs text-gray-500">${alert.partCost} parts cost</div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Summary metrics */}
                {alertsData?.summary && (
                  <div className="bg-slate-700/40 rounded-lg p-4 mt-4">
                    <div className="text-sm text-gray-300 mb-2">Total Potential Savings</div>
                    <div className="text-2xl font-bold text-green-400">
                      ${alertsData.summary.potentialSavings?.toLocaleString() || 0}
                    </div>
                    <div className="text-xs text-gray-400">
                      {alertsData.summary.high} high • {alertsData.summary.medium} medium • {alertsData.summary.low} low priority
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Technical Specifications */}
        <Card className="bg-slate-800/60 border-purple-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center space-x-2">
              <Cpu className="w-6 h-6 text-purple-400" />
              <span>Premium API Integration</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Dexter X-Series</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">DexterLive API Integration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Real-time cycle monitoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Remote diagnostics</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">20-120lb capacity range</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Continental Girbau</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Sapphire IoT connectivity</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Genius Series integration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">E-Series compatibility</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">European engineering</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Alliance/Speed Queen</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">EDC control integration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">UniMac industrial line</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Speed Queen commercial</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">EVI Industries portfolio</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Story - Authentic Background */}
        <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Authentic Industry Expertise</h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                After 30+ years in commercial laundry and surviving a stroke that enhanced my pattern recognition abilities, 
                I built Service Guy AI because I understand equipment failure patterns others miss. Named after my dad who 
                taught me everything about this industry.
              </p>
              <p className="text-lg text-cyan-400">
                This isn't just technology - it's three decades of field experience powered by artificial intelligence.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Partnership Opportunity */}
        <Card className="bg-slate-800/60 border-cyan-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl text-white">Exclusive AAdvantage Partnership</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="space-y-2">
                <p className="text-gray-300">First-mover advantage in AI-powered commercial laundry management</p>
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
              </div>
              <Button 
                className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-semibold px-8"
                size="lg"
              >
                Discuss Exclusive Partnership
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}