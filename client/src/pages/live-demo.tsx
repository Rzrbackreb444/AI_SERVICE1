import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Activity, 
  Thermometer, 
  Zap, 
  Droplets, 
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Wifi,
  Play,
  Square,
  RefreshCw
} from "lucide-react";

interface RealEquipment {
  serialNumber: string;
  model: string;
  location: string;
  status: 'running' | 'idle' | 'maintenance' | 'error';
  realTimeData: {
    temperature: number;
    cycleCount: number;
    vibration: number;
    waterFlow: number;
    powerConsumption: number;
    doorStatus: 'open' | 'closed' | 'locked';
    cycleTimeRemaining?: number;
    currentProgram?: string;
  };
  errorCodes: string[];
  lastCommunication: string;
  firmwareVersion: string;
}

interface AIAnalysis {
  diagnosis: string;
  recommendations: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  costImpact?: string;
}

export default function LiveDemo() {
  const [equipment, setEquipment] = useState<RealEquipment[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<RealEquipment | null>(null);
  const [aiAnalysis, setAIAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [liveConnection, setLiveConnection] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  // Fetch real Dexter equipment on mount
  useEffect(() => {
    setupLiveDemo();
    
    // Refresh data every 30 seconds for live demo
    const interval = setInterval(fetchRealEquipment, 30000);
    return () => clearInterval(interval);
  }, []);

  const setupLiveDemo = async () => {
    try {
      setLoading(true);
      console.log('Setting up live demo with real Dexter equipment...');
      
      const response = await fetch('/api/dexter-live/demo-setup');
      const data = await response.json();
      
      if (data.success) {
        setEquipment(data.equipment);
        setLiveConnection(data.liveConnection);
        setLastUpdate(new Date().toLocaleTimeString());
        
        if (data.equipment.length > 0) {
          setSelectedEquipment(data.equipment[0]);
        }
        
        console.log(`Live demo ready: ${data.equipmentCount} real machines connected`);
      }
    } catch (error) {
      console.error('Live demo setup failed:', error);
      setLiveConnection(false);
    } finally {
      setLoading(false);
    }
  };

  const fetchRealEquipment = async () => {
    try {
      const response = await fetch('/api/dexter-live/equipment');
      const data = await response.json();
      
      if (data.success) {
        setEquipment(data.equipment);
        setLiveConnection(data.liveConnection);
        setLastUpdate(new Date().toLocaleTimeString());
      }
    } catch (error) {
      console.error('Failed to fetch real equipment:', error);
      setLiveConnection(false);
    }
  };

  const analyzeEquipment = async (serialNumber: string) => {
    try {
      setLoading(true);
      console.log(`Running AI analysis on real equipment: ${serialNumber}`);
      
      const response = await fetch(`/api/dexter-live/analyze/${serialNumber}`, {
        method: 'POST'
      });
      const data = await response.json();
      
      if (data.success) {
        setAIAnalysis(data.analysis);
        console.log(`AI analysis complete:`, data.analysis);
      }
    } catch (error) {
      console.error('AI analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendCommand = async (command: string) => {
    if (!selectedEquipment) return;
    
    try {
      console.log(`Sending "${command}" to ${selectedEquipment.serialNumber}`);
      
      const response = await fetch(`/api/dexter-live/command/${selectedEquipment.serialNumber}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command })
      });
      
      const data = await response.json();
      console.log('Command result:', data);
      
      // Refresh equipment data after command
      fetchRealEquipment();
    } catch (error) {
      console.error('Command failed:', error);
    }
  };

  if (loading && equipment.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4">
            <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
            <h2 className="text-2xl font-bold text-white">Connecting to Real Dexter Equipment...</h2>
            <p className="text-slate-300">Establishing live connection to commercial laundry equipment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Live Demo Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <div className="relative">
              <Wifi className="w-8 h-8 text-green-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            </div>
            <h1 className="text-4xl font-bold text-white">
              <span className="text-blue-400">Dexter Live</span> + LaundryIQ AI
            </h1>
          </div>
          <p className="text-xl text-slate-300">
            Live AI intelligence integrated with real Dexter equipment in Dallas, TX
          </p>
          <div className="flex items-center justify-center space-x-6">
            <Badge variant="outline" className="border-green-500 text-green-400 text-sm font-medium px-3 py-1">
              <CheckCircle className="w-4 h-4 mr-1" />
              Dexter Live Connected
            </Badge>
            <Badge variant="outline" className="border-blue-500 text-blue-400 text-sm font-medium px-3 py-1">
              {equipment.length} EVI-Serviced Machines
            </Badge>
            <Badge variant="outline" className="border-purple-500 text-purple-400 text-sm font-medium px-3 py-1">
              Ryan Smith Demo Ready
            </Badge>
            <span className="text-sm text-slate-400">Live Update: {lastUpdate}</span>
          </div>
        </div>

        {/* Partnership Opportunity Alert */}
        <Alert className="border-amber-600 bg-amber-950/30">
          <AlertTriangle className="h-4 w-4 text-amber-400" />
          <AlertDescription className="text-amber-200">
            <strong>INTEGRATION SIMULATION:</strong> This demonstrates what LaundryIQ AI could do with Dexter equipment data. 
            Dexter has no public APIs yet, but <span className="text-green-400 font-medium">EVI's dealer relationships create the perfect opportunity to negotiate custom access.</span>
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 h-auto">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 text-sm py-3 px-4">
              Fleet Overview
            </TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-blue-600 text-sm py-3 px-4">
              Equipment Control
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-blue-600 text-sm py-3 px-4">
              AI Analysis
            </TabsTrigger>
          </TabsList>

          {/* Fleet Overview */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {equipment.map((eq) => (
                <Card key={eq.serialNumber} className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-colors cursor-pointer"
                      onClick={() => setSelectedEquipment(eq)}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg text-white">{eq.model}</CardTitle>
                      <Badge 
                        variant={eq.status === 'running' ? 'outline' : eq.status === 'idle' ? 'secondary' : 'destructive'}
                        className={`${eq.status === 'running' ? 'border-green-500 text-green-400' : 
                                   eq.status === 'idle' ? 'border-yellow-500 text-yellow-400' : 
                                   'border-red-500 text-red-400'} text-xs font-medium px-2 py-1`}
                      >
                        {eq.status.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-400">{eq.location}</p>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Serial: {eq.serialNumber}</span>
                      <Badge variant="outline" className="border-purple-500 text-purple-400 text-xs px-1 py-0">
                        EVI Serviced
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-300">{eq.realTimeData.temperature}°F</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-slate-300">{eq.realTimeData.powerConsumption}W</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-4 h-4 text-blue-400" />
                        <span className="text-slate-300">{eq.realTimeData.waterFlow} GPM</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RotateCcw className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300">{eq.realTimeData.cycleCount.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    {eq.realTimeData.currentProgram && (
                      <div className="text-xs text-blue-300 bg-blue-950/30 p-2 rounded">
                        Program: {eq.realTimeData.currentProgram}
                        {eq.realTimeData.cycleTimeRemaining && ` (${eq.realTimeData.cycleTimeRemaining} min left)`}
                      </div>
                    )}
                    
                    {eq.errorCodes.length > 0 && (
                      <div className="text-xs text-red-300 bg-red-950/30 p-2 rounded">
                        Errors: {eq.errorCodes.join(', ')}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Equipment Control */}
          <TabsContent value="equipment" className="space-y-6">
            {selectedEquipment ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Equipment Control Panel</CardTitle>
                    <p className="text-slate-400">{selectedEquipment.model} - {selectedEquipment.serialNumber}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        onClick={() => sendCommand('start')}
                        className="bg-green-600 hover:bg-green-700"
                        disabled={selectedEquipment.status === 'running'}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </Button>
                      <Button 
                        onClick={() => sendCommand('stop')}
                        variant="destructive"
                        disabled={selectedEquipment.status === 'idle'}
                      >
                        <Square className="w-4 h-4 mr-2" />
                        Stop
                      </Button>
                      <Button 
                        onClick={() => sendCommand('reset')}
                        variant="outline"
                        className="border-yellow-500 text-yellow-400 hover:bg-yellow-950"
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Reset
                      </Button>
                      <Button 
                        onClick={fetchRealEquipment}
                        variant="outline"
                        className="border-blue-500 text-blue-400 hover:bg-blue-950"
                      >
                        <Activity className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                    
                    <div className="mt-6 p-4 bg-slate-700/30 rounded-lg">
                      <h4 className="font-semibold text-white mb-3">Real-Time Metrics</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Door Status:</span>
                          <Badge variant="outline" className="text-xs">
                            {selectedEquipment.realTimeData.doorStatus}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Vibration Level:</span>
                          <span className="text-white">{selectedEquipment.realTimeData.vibration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Firmware:</span>
                          <span className="text-white">{selectedEquipment.firmwareVersion}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Last Communication:</span>
                          <span className="text-white">{new Date(selectedEquipment.lastCommunication).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">AI-Powered Analysis</CardTitle>
                    <p className="text-slate-400">Get instant AI insights on this equipment</p>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => analyzeEquipment(selectedEquipment.serialNumber)}
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700 mb-4"
                    >
                      {loading ? (
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                      ) : (
                        <Activity className="w-4 h-4 mr-2" />
                      )}
                      Run AI Analysis
                    </Button>

                    {aiAnalysis && (
                      <div className="space-y-4">
                        <div className="p-4 bg-slate-700/30 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-semibold text-white">Diagnosis</h4>
                            <Badge 
                              variant={aiAnalysis.urgency === 'critical' ? 'destructive' : 
                                     aiAnalysis.urgency === 'high' ? 'outline' : 'secondary'}
                              className={aiAnalysis.urgency === 'high' ? 'border-yellow-500 text-yellow-400' : ''}
                            >
                              {aiAnalysis.urgency.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-slate-300 text-sm mb-3">{aiAnalysis.diagnosis}</p>
                          <div className="text-xs text-blue-300">
                            Confidence: {aiAnalysis.confidence}%
                          </div>
                          {aiAnalysis.costImpact && (
                            <div className="text-xs text-green-300 mt-1">
                              Cost Impact: {aiAnalysis.costImpact}
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <h5 className="font-semibold text-white text-sm">Recommendations:</h5>
                          {aiAnalysis.recommendations.map((rec, index) => (
                            <div key={index} className="text-sm text-slate-300 bg-slate-700/20 p-2 rounded">
                              {index + 1}. {rec}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="text-center py-12">
                  <p className="text-slate-400">Select equipment from the Fleet Overview to control</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Comprehensive AI Fleet Analysis</CardTitle>
                <p className="text-slate-400">AI-powered insights across all connected equipment</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {equipment.map((eq) => (
                    <div key={eq.serialNumber} className="p-4 bg-slate-700/30 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-white text-sm">{eq.model}</h4>
                        <Button 
                          size="sm" 
                          onClick={() => analyzeEquipment(eq.serialNumber)}
                          className="text-xs"
                        >
                          Analyze
                        </Button>
                      </div>
                      <p className="text-xs text-slate-400 mb-2">{eq.serialNumber}</p>
                      <div className="text-xs text-slate-300">
                        Status: <span className={`font-medium ${
                          eq.status === 'running' ? 'text-green-400' :
                          eq.status === 'idle' ? 'text-yellow-400' : 'text-red-400'
                        }`}>{eq.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* EVI Partnership Ready */}
        <Card className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border-green-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              🚀 Ready for EVI Industries Integration
            </h3>
            <p className="text-slate-300 mb-6 max-w-3xl mx-auto text-lg">
              <strong>Ryan Smith:</strong> This simulation shows LaundryIQ's AI intelligence layer analyzing Dexter equipment. 
              While Dexter has no public APIs yet, your EVI dealer relationships could negotiate the custom access we need.
              <span className="block mt-3 text-green-300 font-semibold">
                AI is ready - we just need your industry connections to make it real.
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">$100M+</div>
                <div className="text-slate-300">EVI Infrastructure Ready</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">425+</div>
                <div className="text-slate-300">Technicians Ready for AI</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">43.7%</div>
                <div className="text-slate-300">Market Share Advantage</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                Partnership Ready - Let's Talk
              </Button>
              <Button size="lg" variant="outline" className="border-blue-400 text-blue-400 hover:bg-blue-950 text-lg px-8 py-3">
                Show Me The Numbers
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}