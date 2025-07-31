import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Wrench, Clock, AlertTriangle, CheckCircle, DollarSign } from "lucide-react";

export default function HonestDemo() {
  const [symptoms, setSymptoms] = useState("");
  const [equipment, setEquipment] = useState("");
  const [model, setModel] = useState("");
  const { toast } = useToast();

  const diagnosticsMutation = useMutation({
    mutationFn: async (data: { symptoms: string; equipment: string; model: string }) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", {
        ...data,
        location: "Demo"
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "AI Analysis Complete",
        description: "Real OpenAI GPT-4o analysis completed",
      });
    },
    onError: () => {
      toast({
        title: "Analysis Failed",
        description: "Check connection and try again",
        variant: "destructive",
      });
    }
  });

  const handleAnalysis = () => {
    if (!symptoms || !equipment || !model) {
      toast({
        title: "Complete All Fields",
        description: "Enter symptoms, equipment type, and model",
        variant: "destructive",
      });
      return;
    }
    diagnosticsMutation.mutate({ symptoms, equipment, model });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Service Guy AI</h1>
          <p className="text-slate-300">Real equipment diagnostics powered by OpenAI GPT-4o</p>
          <div className="mt-4 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
            <p className="text-orange-300 text-sm font-medium">
              HONEST DEMO: This shows our working AI diagnostic engine. 
              We're seeking partnerships to integrate with real equipment APIs and dealer systems.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400">Equipment Problem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select value={equipment} onValueChange={setEquipment}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Equipment type" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="washer">Washer</SelectItem>
                    <SelectItem value="dryer">Dryer</SelectItem>
                    <SelectItem value="ironer">Ironer</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Model" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="dexter-t450">Dexter T-450</SelectItem>
                    <SelectItem value="dexter-t600">Dexter T-600</SelectItem>
                    <SelectItem value="continental-eh060">Continental EH060</SelectItem>
                    <SelectItem value="continental-eh080">Continental EH080</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe the problem: noises, error codes, performance issues..."
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
              />

              <Button 
                onClick={handleAnalysis}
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
                    <Wrench className="h-4 w-4 mr-2" />
                    Run AI Diagnostic
                  </>
                )}
              </Button>

              {diagnosticsMutation.isPending && (
                <p className="text-center text-slate-400 text-sm">
                  Calling OpenAI GPT-4o... takes 10-15 seconds
                </p>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400">AI Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              {diagnosticsMutation.data ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {diagnosticsMutation.data.severity === 'critical' && 
                        <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {diagnosticsMutation.data.severity === 'high' && 
                        <Clock className="h-5 w-5 text-orange-500" />}
                      {diagnosticsMutation.data.severity === 'medium' && 
                        <CheckCircle className="h-5 w-5 text-yellow-500" />}
                      {diagnosticsMutation.data.severity === 'low' && 
                        <CheckCircle className="h-5 w-5 text-green-500" />}
                      <span className="capitalize font-semibold">
                        {diagnosticsMutation.data.severity} Priority
                      </span>
                    </div>
                    <span className="text-cyan-400 font-semibold">
                      {diagnosticsMutation.data.confidence}% Confident
                    </span>
                  </div>

                  <div className="bg-slate-700/50 p-4 rounded-lg">
                    <div className="text-slate-300 text-sm whitespace-pre-wrap">
                      {diagnosticsMutation.data.analysis}
                    </div>
                  </div>

                  {diagnosticsMutation.data.estimated_cost > 0 && (
                    <div className="flex items-center space-x-2 text-orange-400">
                      <DollarSign className="h-4 w-4" />
                      <span>Estimated Cost: ${diagnosticsMutation.data.estimated_cost.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="text-xs text-slate-500">
                    Powered by OpenAI GPT-4o • {new Date().toLocaleTimeString()}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Wrench className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">Enter equipment details to get AI analysis</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Tests */}
        <div className="mt-8 space-y-4">
          <h3 className="text-xl font-semibold">Quick Test Cases</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="p-4 h-auto text-left border-slate-600"
              onClick={() => {
                setSymptoms("Loud grinding noise during spin cycle, belt appears worn");
                setEquipment("washer");
                setModel("dexter-t600");
              }}
            >
              <div>
                <div className="font-semibold text-cyan-400">Belt Problem</div>
                <div className="text-sm text-slate-400">Grinding noise, worn belt</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="p-4 h-auto text-left border-slate-600"
              onClick={() => {
                setSymptoms("Clothes coming out damp, heat inconsistent, longer dry times");
                setEquipment("dryer");
                setModel("dexter-t450");
              }}
            >
              <div>
                <div className="font-semibold text-cyan-400">Heat Issue</div>
                <div className="text-sm text-slate-400">Poor drying, inconsistent heat</div>
              </div>
            </Button>
          </div>
        </div>

        {/* Partnership Message */}
        <div className="mt-8 p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <h3 className="text-blue-400 font-semibold mb-2">Partnership Opportunity</h3>
          <p className="text-slate-300 text-sm mb-2">
            This AI diagnostic engine is functional and ready. We're seeking partnerships with equipment dealers 
            to integrate with real equipment APIs, parts systems, and customer databases.
          </p>
          <p className="text-slate-400 text-sm">
            Together we can build the complete commercial laundry intelligence platform.
          </p>
        </div>
      </div>
    </div>
  );
}