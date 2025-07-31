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
  RefreshCw
} from 'lucide-react';

export default function EnterpriseDemo() {
  const [isLive, setIsLive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [systemHealth, setSystemHealth] = useState(97.3);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const healthTimer = setInterval(() => {
      setSystemHealth(prev => prev + (Math.random() - 0.5) * 0.1);
    }, 3000);
    return () => clearInterval(healthTimer);
  }, []);

  const equipmentFleet = [
    {
      id: "DXT24T450-DAL-0847",
      type: "Washer",
      model: "Dexter T-450",
      status: "optimal",
      health: 98.2,
      runtime: "14 days",
      nextService: "23 days",
      location: "Bay 1"
    },
    {
      id: "DXT24T600-DAL-1204", 
      type: "Washer",
      model: "Dexter T-600",
      status: "warning",
      health: 84.7,
      runtime: "18 days", 
      nextService: "8 days",
      location: "Bay 3"
    },
    {
      id: "DXT23T900-DAL-0682",
      type: "Dryer", 
      model: "Dexter T-900",
      status: "critical",
      health: 72.1,
      runtime: "21 days",
      nextService: "3 days",
      location: "Bay 7"
    },
    {
      id: "DXT24D700-DAL-1156",
      type: "Dryer",
      model: "Dexter D-700", 
      status: "optimal",
      health: 96.8,
      runtime: "11 days",
      nextService: "31 days",
      location: "Bay 9"
    }
  ];

  const predictiveAlerts = [
    {
      equipment: "DXT23T900-DAL-0682",
      issue: "Belt Tension Degradation",
      confidence: 94.2,
      timeframe: "3-5 days",
      cost: "$285",
      priority: "high"
    },
    {
      equipment: "DXT24T600-DAL-1204", 
      issue: "Water Valve Performance Drop",
      confidence: 87.6,
      timeframe: "8-12 days", 
      cost: "$165",
      priority: "medium"
    },
    {
      equipment: "DXT24T450-DAL-0847",
      issue: "Minor Seal Wear",
      confidence: 76.3,
      timeframe: "20-25 days",
      cost: "$95",
      priority: "low"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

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
                  <p className="text-cyan-400 text-sm">Named After Dad • Enterprise Fleet Management</p>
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
                  <span className="text-sm font-mono">{systemHealth.toFixed(1)}% HEALTH</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                EVI INDUSTRIES DEMO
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
              <span>Enterprise Fleet Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">47</div>
                <div className="text-sm text-gray-400">Total Equipment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">94.8%</div>
                <div className="text-sm text-gray-400">AI Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">$156K</div>
                <div className="text-sm text-gray-400">Savings YTD</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">23</div>
                <div className="text-sm text-gray-400">Locations</div>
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
                <span>Live Equipment Fleet</span>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
                  {equipmentFleet.filter(e => e.status === 'optimal').length} Optimal
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {equipmentFleet.map((equipment) => (
                  <div key={equipment.id} className="bg-slate-700/40 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(equipment.status)}`}></div>
                        <div>
                          <div className="font-mono text-sm text-white">{equipment.id}</div>
                          <div className="text-xs text-gray-400">{equipment.model} • {equipment.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-white">{equipment.health}%</div>
                        <div className="text-xs text-gray-400">Health</div>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Runtime: {equipment.runtime}</span>
                      <span>Next Service: {equipment.nextService}</span>
                    </div>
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
                <span>Predictive Maintenance Alerts</span>
                <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 ml-auto">
                  {predictiveAlerts.length} Active
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveAlerts.map((alert, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${getPriorityColor(alert.priority)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-mono text-sm text-slate-800">{alert.equipment}</div>
                        <div className="font-medium text-slate-700">{alert.issue}</div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {alert.confidence}% Confidence
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm text-slate-600">
                      <span>Estimated failure: {alert.timeframe}</span>
                      <span className="font-semibold">{alert.cost} parts cost</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ROI & Business Impact */}
        <Card className="bg-gradient-to-r from-green-900/20 to-cyan-900/20 border-green-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center space-x-2">
              <DollarSign className="w-6 h-6 text-green-400" />
              <span>Business Impact & ROI</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">$156,847</div>
                <div className="text-lg text-white mb-1">Cost Avoidance YTD</div>
                <div className="text-sm text-gray-400">47 prevented failures</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">68%</div>
                <div className="text-lg text-white mb-1">Efficiency Improvement</div>
                <div className="text-sm text-gray-400">Technician productivity</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">847%</div>
                <div className="text-lg text-white mb-1">Platform ROI</div>
                <div className="text-sm text-gray-400">First year return</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Competitive Advantage */}
        <Card className="bg-slate-800/60 border-purple-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center space-x-2">
              <Shield className="w-6 h-6 text-purple-400" />
              <span>AAdvantage Competitive Advantage</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Exclusive Technology</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Only dealer with AI-powered diagnostics</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Automated parts API integration</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Predictive maintenance 2-3 weeks advance</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Real-time fleet monitoring</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Business Benefits</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-300">60% technician efficiency improvement</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-300">Proactive service contract revenue</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-300">Customer retention through prevention</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-300">Permanent competitive separation</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Story */}
        <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Built by Experience. Driven by Purpose.</h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                After 30+ years in commercial laundry and surviving a stroke that nearly ended everything, 
                I built Service Guy AI because I understand equipment failure patterns others miss. 
                Named after my dad who taught me everything about this industry.
              </p>
              <p className="text-lg text-cyan-400">
                This isn't just technology - it's family legacy meeting industry transformation.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact & Next Steps */}
        <Card className="bg-slate-800/60 border-cyan-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl text-white">Ready for Partnership</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="space-y-2">
                <p className="text-gray-300">Exclusive AAdvantage/EVI Industries Partnership Opportunity</p>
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
                Discuss Partnership
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}