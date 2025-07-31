import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  Zap,
  Settings
} from "lucide-react";

interface DiagnosticResult {
  analysis: string;
  severity: string;
  confidence: number;
  recommendations: string[];
  estimated_cost: number;
  business_impact: string;
}

interface SystemStatus {
  platform: string;
  openai_status: string;
  database_status: string;
  timestamp: string;
}

export default function RealWorkingDemo() {
  const [symptoms, setSymptoms] = useState("");
  const [equipment, setEquipment] = useState("");
  const [model, setModel] = useState("");
  const [location, setLocation] = useState("");
  const { toast } = useToast();

  // Real API status check
  const { data: systemStatus } = useQuery<SystemStatus>({
    queryKey: ['/api/system-status'],
    refetchInterval: 30000,
  });

  // Real AI diagnostics - actually calls OpenAI
  const diagnosticsMutation = useMutation({
    mutationFn: async (data: { symptoms: string; equipment: string; model: string; location: string }) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Real AI Analysis Complete",
        description: `OpenAI analysis completed with ${data.confidence}% confidence`,
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: "Check API connection and try again",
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
      location: location || "Test Location"
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-cyan-400 mb-2">Real Working AI Diagnostics</h1>
          <p className="text-slate-300">Actual OpenAI GPT-4o integration - no fake data, no mock responses</p>
          
          {/* API Status */}
          <div className="mt-4 flex items-center space-x-4">
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-2 ${systemStatus?.openai_status === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm">OpenAI: {systemStatus?.openai_status || 'checking...'}</span>
            </div>
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-2 ${systemStatus?.database_status === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm">Database: {systemStatus?.database_status || 'checking...'}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center">
                <Wrench className="h-5 w-5 mr-2" />
                Equipment Diagnostic Input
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Location/ID (Optional)</label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Main Floor - Washer #3"
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Describe the Problem</label>
                <Textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Be specific: unusual noises, error codes, performance issues, leaks, etc."
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 min-h-[120px]"
                />
              </div>

              <Button 
                onClick={handleDiagnostic}
                disabled={diagnosticsMutation.isPending}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3"
              >
                {diagnosticsMutation.isPending ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing with OpenAI...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Run Real AI Diagnostic
                  </>
                )}
              </Button>

              {diagnosticsMutation.isPending && (
                <div className="text-center text-slate-400 text-sm">
                  Calling OpenAI GPT-4o API... This takes 10-20 seconds for real analysis
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Panel */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Real AI Analysis Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {diagnosticsMutation.data ? (
                <div className="space-y-4">
                  {/* Confidence & Severity */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {diagnosticsMutation.data.severity === 'critical' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {diagnosticsMutation.data.severity === 'high' && <Clock className="h-5 w-5 text-orange-500" />}
                      {diagnosticsMutation.data.severity === 'medium' && <Settings className="h-5 w-5 text-yellow-500" />}
                      {diagnosticsMutation.data.severity === 'low' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      <span className="text-white font-semibold capitalize">{diagnosticsMutation.data.severity} Priority</span>
                    </div>
                    <div className="text-cyan-400 font-semibold">
                      {diagnosticsMutation.data.confidence}% Confidence
                    </div>
                  </div>

                  {/* Analysis */}
                  <div className="bg-slate-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-200 mb-2">OpenAI GPT-4o Analysis</h4>
                    <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {diagnosticsMutation.data.analysis}
                    </div>
                  </div>

                  {/* Recommendations */}
                  {diagnosticsMutation.data.recommendations && diagnosticsMutation.data.recommendations.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-slate-200 mb-2">Action Items</h4>
                      <ul className="space-y-2">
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
                    <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/30">
                      <h4 className="font-semibold text-blue-400 mb-2 flex items-center">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Business Impact
                      </h4>
                      <p className="text-slate-300 text-sm mb-2">{diagnosticsMutation.data.business_impact}</p>
                      {diagnosticsMutation.data.estimated_cost > 0 && (
                        <p className="text-orange-400 font-semibold">
                          Estimated Repair Cost: ${diagnosticsMutation.data.estimated_cost.toLocaleString()}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-slate-500 mt-4">
                    Analysis powered by OpenAI GPT-4o • Generated at {new Date().toLocaleTimeString()}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Wrench className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-300 mb-2">Ready for Real Analysis</h3>
                  <p className="text-slate-400 text-sm">
                    Enter equipment details and symptoms above to get actual OpenAI-powered diagnostic analysis
                  </p>
                  <p className="text-slate-500 text-xs mt-2">
                    No mock data • No fake responses • Real AI working on real problems
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Test Cases */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Test Cases</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="text-left h-auto p-4 border-slate-600 hover:border-cyan-500"
              onClick={() => {
                setSymptoms("Loud grinding noise during spin cycle, visible belt wear, increasing vibration");
                setEquipment("washer");
                setModel("dexter-t600");
                setLocation("Test - Washer #1");
              }}
            >
              <div>
                <div className="font-semibold text-cyan-400">Belt Issue Test</div>
                <div className="text-sm text-slate-400">Grinding noise, belt wear</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="text-left h-auto p-4 border-slate-600 hover:border-cyan-500"
              onClick={() => {
                setSymptoms("Water not draining properly, error code E4 showing, water pooling at bottom");
                setEquipment("washer");
                setModel("continental-eh080");
                setLocation("Test - Washer #2");
              }}
            >
              <div>
                <div className="font-semibold text-cyan-400">Drainage Problem</div>
                <div className="text-sm text-slate-400">E4 error, water pooling</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="text-left h-auto p-4 border-slate-600 hover:border-cyan-500"
              onClick={() => {
                setSymptoms("Clothes coming out damp, heat not working consistently, longer dry times");
                setEquipment("dryer");
                setModel("dexter-t450");
                setLocation("Test - Dryer #1");
              }}
            >
              <div>
                <div className="font-semibold text-cyan-400">Heat Issue Test</div>
                <div className="text-sm text-slate-400">Inconsistent heat, long cycles</div>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}