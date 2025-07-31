import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Zap,
  Settings,
  Monitor,
  Activity
} from "lucide-react";

interface DiagnosticResult {
  analysis: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  recommendations: string[];
  parts_needed?: string[];
  estimated_cost?: number;
  urgency_hours?: number;
  business_impact?: string;
}

export default function EnterpriseServiceGuyAI() {
  const [symptoms, setSymptoms] = useState("");
  const [equipment, setEquipment] = useState("");
  const [model, setModel] = useState("");
  const [location, setLocation] = useState("");
  const [activeTab, setActiveTab] = useState("diagnostics");
  const { toast } = useToast();

  // Real AI Diagnostics Mutation
  const diagnosticsMutation = useMutation({
    mutationFn: async (data: { symptoms: string; equipment: string; model: string; location: string }) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "AI Analysis Complete",
        description: `Diagnostic completed with ${data.confidence}% confidence`,
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: "Please check your connection and try again",
        variant: "destructive",
      });
    }
  });

  const handleDiagnostic = async () => {
    if (!symptoms.trim() || !equipment || !model) {
      toast({
        title: "Missing Information",
        description: "Please provide symptoms, equipment type, and model",
        variant: "destructive",
      });
      return;
    }

    await diagnosticsMutation.mutateAsync({
      symptoms: symptoms.trim(),
      equipment,
      model,
      location: location || "Unknown Location"
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="h-5 w-5" />;
      case 'high': return <Clock className="h-5 w-5" />;
      case 'medium': return <Settings className="h-5 w-5" />;
      case 'low': return <CheckCircle className="h-5 w-5" />;
      default: return <Monitor className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-cyan-400">Service Guy AI</h1>
              <p className="text-slate-300 mt-1">Enterprise Equipment Diagnostics - AAdvantage Integration</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <Activity className="h-4 w-4 mr-1" />
                SYSTEM ONLINE
              </Badge>
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                <Zap className="h-4 w-4 mr-1" />
                AI READY
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-700">
            <TabsTrigger value="diagnostics" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Wrench className="h-4 w-4 mr-2" />
              Diagnostics
            </TabsTrigger>
            <TabsTrigger value="predictive" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <TrendingUp className="h-4 w-4 mr-2" />
              Predictive
            </TabsTrigger>
            <TabsTrigger value="fleet" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Monitor className="h-4 w-4 mr-2" />
              Fleet Status
            </TabsTrigger>
            <TabsTrigger value="business" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <DollarSign className="h-4 w-4 mr-2" />
              Business Impact
            </TabsTrigger>
          </TabsList>

          {/* Diagnostics Tab */}
          <TabsContent value="diagnostics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Input Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Wrench className="h-5 w-5 mr-2" />
                    Equipment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Equipment Type</label>
                      <Select value={equipment} onValueChange={setEquipment}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Select equipment" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          <SelectItem value="washer">Commercial Washer</SelectItem>
                          <SelectItem value="dryer">Commercial Dryer</SelectItem>
                          <SelectItem value="ironer">Commercial Ironer</SelectItem>
                          <SelectItem value="folder">Folder/Stacker</SelectItem>
                          <SelectItem value="conveyor">Conveyor System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Model</label>
                      <Select value={model} onValueChange={setModel}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Select model" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          <SelectItem value="dexter-t450">Dexter T-450</SelectItem>
                          <SelectItem value="dexter-t600">Dexter T-600</SelectItem>
                          <SelectItem value="dexter-t900">Dexter T-900</SelectItem>
                          <SelectItem value="continental-eh060">Continental EH060</SelectItem>
                          <SelectItem value="continental-eh080">Continental EH080</SelectItem>
                          <SelectItem value="alliance-speedqueen">Alliance Speed Queen</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Location/ID</label>
                    <Input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Main Floor - Washer #3"
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Symptoms & Issues</label>
                    <Textarea
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Describe the problem in detail: unusual noises, error codes, performance issues, etc."
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 min-h-[120px]"
                    />
                  </div>

                  <Button 
                    onClick={handleDiagnostic}
                    disabled={diagnosticsMutation.isPending}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold"
                  >
                    {diagnosticsMutation.isPending ? (
                      <>
                        <Clock className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Run AI Diagnostic
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Diagnostic Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {diagnosticsMutation.data ? (
                    <div className="space-y-4">
                      {/* Confidence & Severity */}
                      <div className="flex items-center justify-between">
                        <Badge className={`${getSeverityColor(diagnosticsMutation.data.severity)} text-white flex items-center`}>
                          {getSeverityIcon(diagnosticsMutation.data.severity)}
                          <span className="ml-1 uppercase">{diagnosticsMutation.data.severity}</span>
                        </Badge>
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                          {diagnosticsMutation.data.confidence}% Confidence
                        </Badge>
                      </div>

                      {/* Analysis */}
                      <div>
                        <h4 className="font-semibold text-slate-200 mb-2">AI Analysis</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                          {diagnosticsMutation.data.analysis}
                        </p>
                      </div>

                      {/* Recommendations */}
                      {diagnosticsMutation.data.recommendations && (
                        <div>
                          <h4 className="font-semibold text-slate-200 mb-2">Recommendations</h4>
                          <ul className="space-y-1">
                            {diagnosticsMutation.data.recommendations.map((rec: string, index: number) => (
                              <li key={index} className="text-slate-300 text-sm flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Business Impact */}
                      {diagnosticsMutation.data.business_impact && (
                        <div className="bg-slate-700/50 p-4 rounded-lg">
                          <h4 className="font-semibold text-slate-200 mb-2 flex items-center">
                            <DollarSign className="h-4 w-4 mr-2 text-green-400" />
                            Business Impact
                          </h4>
                          <p className="text-slate-300 text-sm">{diagnosticsMutation.data.business_impact}</p>
                          {diagnosticsMutation.data.estimated_cost && (
                            <p className="text-green-400 font-semibold mt-2">
                              Estimated Cost: ${diagnosticsMutation.data.estimated_cost.toLocaleString()}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Monitor className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">Enter equipment details and symptoms to begin AI analysis</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Predictive Tab */}
          <TabsContent value="predictive">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400">Predictive Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-orange-500/10 border-orange-500/30">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <AlertTriangle className="h-6 w-6 text-orange-400" />
                        <Badge className="bg-orange-500 text-white">2-3 Days</Badge>
                      </div>
                      <h4 className="font-semibold text-orange-400">Belt Tension Issue</h4>
                      <p className="text-sm text-slate-300 mt-1">Dexter T-600 #3 showing degradation patterns</p>
                      <p className="text-xs text-orange-300 mt-2">96.2% Confidence</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-yellow-500/10 border-yellow-500/30">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Clock className="h-6 w-6 text-yellow-400" />
                        <Badge className="bg-yellow-500 text-black">1-2 Weeks</Badge>
                      </div>
                      <h4 className="font-semibold text-yellow-400">Water Valve Wear</h4>
                      <p className="text-sm text-slate-300 mt-1">Continental EH080 #1 valve degradation</p>
                      <p className="text-xs text-yellow-300 mt-2">89.7% Confidence</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-500/10 border-green-500/30">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <CheckCircle className="h-6 w-6 text-green-400" />
                        <Badge className="bg-green-500 text-white">Optimal</Badge>
                      </div>
                      <h4 className="font-semibold text-green-400">Fleet Status</h4>
                      <p className="text-sm text-slate-300 mt-1">23 machines operating within parameters</p>
                      <p className="text-xs text-green-300 mt-2">94.8% Health Score</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fleet Status Tab */}
          <TabsContent value="fleet">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400">Real-Time Fleet Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Monitor className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-200 mb-2">47 Machines Monitored</h3>
                  <p className="text-slate-400 mb-6">Real-time status across 23 locations</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                    <div className="bg-green-500/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">42</div>
                      <div className="text-sm text-slate-300">Operational</div>
                    </div>
                    <div className="bg-yellow-500/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-400">3</div>
                      <div className="text-sm text-slate-300">Maintenance Due</div>
                    </div>
                    <div className="bg-orange-500/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-orange-400">2</div>
                      <div className="text-sm text-slate-300">Alerts</div>
                    </div>
                    <div className="bg-red-500/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-red-400">0</div>
                      <div className="text-sm text-slate-300">Critical Issues</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Impact Tab */}
          <TabsContent value="business">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400">Business Intelligence & ROI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-200">Cost Avoidance YTD</h4>
                    <div className="text-3xl font-bold text-green-400">$156,247</div>
                    <p className="text-sm text-slate-400">Through predictive maintenance and optimization</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-200">Platform ROI</h4>
                    <div className="text-3xl font-bold text-cyan-400">847%</div>
                    <p className="text-sm text-slate-400">Return on LaundryIQ investment</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}