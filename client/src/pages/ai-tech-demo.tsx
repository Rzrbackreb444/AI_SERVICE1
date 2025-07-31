import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Settings, 
  Cpu, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  Activity,
  Thermometer,
  Gauge,
  Zap,
  Wrench,
  DollarSign,
  Clock
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";

interface DiagnosticResult {
  source: string;
  analysis: {
    primaryIssue: string;
    confidence: string;
    rootCause: string;
    urgency: string;
    repairCost: string;
    timelineHours: string;
    partsNeeded: string[];
    businessImpact: string;
    recommendation: string;
    preventiveMaintenance: string;
  };
  timestamp: string;
}

interface SensorData {
  temperature: number;
  vibration: number;
  pressure: number;
  efficiency: number;
  rpm?: number;
  gasFlow?: number;
  airflow?: number;
  moisture?: number;
}

export default function AITechDemo() {
  const [equipment, setEquipment] = useState("Dexter T-950 Commercial Washer");
  const [model, setModel] = useState("T-950");
  const [symptoms, setSymptoms] = useState("Excessive vibration during spin cycle, Temperature running above normal, Unusual grinding noise from drum");
  const [sensorData, setSensorData] = useState<SensorData>({
    temperature: 185,
    vibration: 8.2,
    pressure: 42,
    efficiency: 67,
    rpm: 650
  });
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);

  // Real-time system status
  const systemStatus = useQuery({
    queryKey: ['/api/system-status'],
    refetchInterval: 10000
  });

  // AI Diagnostic Mutation
  const diagnostic = useMutation({
    mutationFn: async (data: {
      equipment: string;
      symptoms: string;
      sensorData: SensorData;
      model: string;
    }) => {
      const response = await fetch('/api/ai-diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Diagnostic failed');
      return response.json();
    },
    onSuccess: (result) => {
      setDiagnosticResult(result);
    }
  });

  const runDiagnostic = () => {
    diagnostic.mutate({
      equipment,
      symptoms,
      sensorData,
      model
    });
  };

  const loadSampleScenario = (scenario: string) => {
    switch (scenario) {
      case 'washer-bearing':
        setEquipment("Dexter T-950 Commercial Washer");
        setModel("T-950");
        setSymptoms("Excessive vibration during spin cycle, Temperature running above normal, Unusual grinding noise from drum");
        setSensorData({
          temperature: 187,
          vibration: 8.4,
          pressure: 41,
          efficiency: 64,
          rpm: 650
        });
        break;
      case 'dryer-efficiency':
        setEquipment("Continental E-Series Gas Dryer");
        setModel("E-Series");
        setSymptoms("Drying time increased significantly, Inconsistent temperature control, Gas consumption above normal");
        setSensorData({
          temperature: 160,
          gasFlow: 1.2,
          airflow: 850,
          moisture: 15,
          efficiency: 72
        });
        break;
      case 'washer-critical':
        setEquipment("Alliance LW185 Washer");
        setModel("LW185");
        setSymptoms("Machine won't complete cycles, Water not draining properly, Error codes appearing frequently");
        setSensorData({
          temperature: 175,
          vibration: 12.8,
          pressure: 28,
          efficiency: 45,
          rpm: 420
        });
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">AlphAIOmegAI Industrial</h1>
              <p className="text-slate-400">AI-Powered Equipment Intelligence Platform</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Activity className="w-3 h-3 mr-1" />
                AI Engine: Active 
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400">
                <Cpu className="w-3 h-3 mr-1" />
                OpenAI: Connected
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="diagnostic" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800 border-slate-700">
            <TabsTrigger value="diagnostic" className="data-[state=active]:bg-slate-700">
              AI Diagnostics
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-slate-700">
              Live Dashboard
            </TabsTrigger>
            <TabsTrigger value="scenarios" className="data-[state=active]:bg-slate-700">
              Test Scenarios
            </TabsTrigger>
          </TabsList>

          {/* AI Diagnostics Tab */}
          <TabsContent value="diagnostic" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Equipment Parameters
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Configure equipment details and sensor data for AI analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="equipment" className="text-slate-300">Equipment Type</Label>
                      <Input
                        id="equipment"
                        value={equipment}
                        onChange={(e) => setEquipment(e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="Dexter T-950 Commercial Washer"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model" className="text-slate-300">Model</Label>
                      <Input
                        id="model"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        placeholder="T-950"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="symptoms" className="text-slate-300">Symptoms Observed</Label>
                    <Textarea
                      id="symptoms"
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                      placeholder="Describe observable symptoms..."
                    />
                  </div>

                  {/* Sensor Data Inputs */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-300 flex items-center gap-1">
                        <Thermometer className="w-3 h-3" />
                        Temperature (°F)
                      </Label>
                      <Input
                        type="number"
                        value={sensorData.temperature}
                        onChange={(e) => setSensorData({...sensorData, temperature: parseInt(e.target.value)})}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-300 flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        Vibration (mm/s)
                      </Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={sensorData.vibration}
                        onChange={(e) => setSensorData({...sensorData, vibration: parseFloat(e.target.value)})}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-300 flex items-center gap-1">
                        <Gauge className="w-3 h-3" />
                        Pressure (PSI)
                      </Label>
                      <Input
                        type="number"
                        value={sensorData.pressure}
                        onChange={(e) => setSensorData({...sensorData, pressure: parseInt(e.target.value)})}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-300 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Efficiency (%)
                      </Label>
                      <Input
                        type="number"
                        value={sensorData.efficiency}
                        onChange={(e) => setSensorData({...sensorData, efficiency: parseInt(e.target.value)})}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={runDiagnostic}
                    disabled={diagnostic.isPending}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {diagnostic.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Running AI Diagnostic...
                      </>
                    ) : (
                      <>
                        <Cpu className="w-4 h-4 mr-2" />
                        Run AI Diagnostic
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    AI Analysis Results
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Real-time artificial intelligence diagnostic analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {diagnostic.isPending ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-slate-400">AI analyzing equipment data...</p>
                      </div>
                    </div>
                  ) : diagnosticResult ? (
                    <div className="space-y-4">
                      {/* Primary Issue */}
                      <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-white">Primary Issue Identified</h3>
                          <Badge variant="outline" className="border-green-500 text-green-400">
                            {diagnosticResult.analysis.confidence} Confidence
                          </Badge>
                        </div>
                        <p className="text-slate-200 mb-3">{diagnosticResult.analysis.primaryIssue}</p>
                        <div className="flex gap-2">
                          <Badge 
                            variant="outline" 
                            className={
                              diagnosticResult.analysis.urgency === 'HIGH' 
                                ? "border-red-500 text-red-400"
                                : diagnosticResult.analysis.urgency === 'MEDIUM'
                                ? "border-yellow-500 text-yellow-400"
                                : "border-green-500 text-green-400"
                            }
                          >
                            {diagnosticResult.analysis.urgency} Priority
                          </Badge>
                          <Badge variant="outline" className="border-blue-500 text-blue-400">
                            {diagnosticResult.source}
                          </Badge>
                        </div>
                      </div>

                      {/* Business Impact */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                          <div className="flex items-center gap-2 mb-2">
                            <DollarSign className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-slate-400">Repair Cost</span>
                          </div>
                          <div className="text-2xl font-bold text-green-400">
                            {diagnosticResult.analysis.repairCost}
                          </div>
                        </div>
                        <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-slate-400">Timeline</span>
                          </div>
                          <div className="text-lg font-semibold text-blue-400">
                            {diagnosticResult.analysis.timelineHours}
                          </div>
                        </div>
                      </div>

                      {/* Root Cause */}
                      <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                        <h4 className="font-medium text-white mb-2">Root Cause Analysis</h4>
                        <p className="text-slate-300 text-sm">{diagnosticResult.analysis.rootCause}</p>
                      </div>

                      {/* Parts & Recommendations */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                          <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                            <Wrench className="w-4 h-4" />
                            Parts Needed
                          </h4>
                          <ul className="space-y-2">
                            {diagnosticResult.analysis.partsNeeded.map((part, index) => (
                              <li key={index} className="text-sm text-slate-300 flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                                {part}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                          <h4 className="font-medium text-white mb-3">Recommendation</h4>
                          <p className="text-sm text-slate-300">{diagnosticResult.analysis.recommendation}</p>
                        </div>
                      </div>

                      {/* Business Impact */}
                      <div className="p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
                        <h4 className="font-medium text-blue-300 mb-2">Business Impact</h4>
                        <p className="text-blue-200 text-sm">{diagnosticResult.analysis.businessImpact}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Cpu className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">Run AI diagnostic to see analysis results</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {systemStatus.data && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-slate-400">Platform Health</span>
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {systemStatus.data.platformHealth}%
                    </div>
                    <Progress value={systemStatus.data.platformHealth} className="mt-2" />
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu className="w-4 h-4 text-blue-400" />
                      <span className="text-sm text-slate-400">AI Accuracy</span>
                    </div>
                    <div className="text-2xl font-bold text-white">94.8%</div>
                    <Progress value={94.8} className="mt-2" />
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-slate-400">Equipment Monitored</span>
                    </div>
                    <div className="text-2xl font-bold text-white">47</div>
                    <div className="text-xs text-slate-400 mt-1">Across 3 locations</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-slate-400">Cost Savings</span>
                    </div>
                    <div className="text-2xl font-bold text-white">$47K</div>
                    <div className="text-xs text-slate-400 mt-1">This month</div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Test Scenarios Tab */}
          <TabsContent value="scenarios" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Pre-Configured Test Scenarios</CardTitle>
                <CardDescription className="text-slate-400">
                  Load realistic equipment scenarios for AI diagnostic testing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 text-left border-slate-600 hover:bg-slate-700"
                    onClick={() => loadSampleScenario('washer-bearing')}
                  >
                    <div>
                      <div className="font-semibold text-white">Washer Bearing Failure</div>
                      <div className="text-sm text-slate-400 mt-1">High vibration, temperature issues</div>
                      <Badge variant="outline" className="border-red-500 text-red-400 mt-2">HIGH Priority</Badge>
                    </div>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-auto p-4 text-left border-slate-600 hover:bg-slate-700"
                    onClick={() => loadSampleScenario('dryer-efficiency')}
                  >
                    <div>
                      <div className="font-semibold text-white">Dryer Efficiency Loss</div>
                      <div className="text-sm text-slate-400 mt-1">Extended drying times, gas consumption</div>
                      <Badge variant="outline" className="border-yellow-500 text-yellow-400 mt-2">MEDIUM Priority</Badge>
                    </div>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-auto p-4 text-left border-slate-600 hover:bg-slate-700"
                    onClick={() => loadSampleScenario('washer-critical')}
                  >
                    <div>
                      <div className="font-semibold text-white">Critical System Failure</div>
                      <div className="text-sm text-slate-400 mt-1">Multiple system failures, immediate attention</div>
                      <Badge variant="outline" className="border-red-600 text-red-300 mt-2">CRITICAL</Badge>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}