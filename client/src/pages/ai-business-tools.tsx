import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wrench, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  CheckCircle,
  Target,
  Bot,
  Brain,
  Zap,
  Settings
} from "lucide-react";
import { IndustrialPanel, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function AIBusinessTools() {
  const [diagnosticInput, setDiagnosticInput] = useState("");
  const [businessData, setBusinessData] = useState({
    revenue: 78435,
    customers: 1247,
    utilization: 87,
    costs: 32400,
    location: "Downtown Business District"
  });
  const { toast } = useToast();

  // Real OpenAI Equipment Diagnostics
  const diagnosticsMutation = useMutation({
    mutationFn: async (data: { symptoms: string; equipment: string }) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "AI Diagnosis Complete",
        description: "Equipment analysis completed successfully",
      });
    },
    onError: () => {
      toast({
        title: "Analysis Failed", 
        description: "Please check your symptoms description and try again",
        variant: "destructive",
      });
    }
  });

  // Real OpenAI Business Optimization
  const optimizationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/business-optimization", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Optimization Analysis Complete",
        description: "Business strategies generated successfully",
      });
    }
  });

  // Real OpenAI Maintenance Prediction
  const maintenanceMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/maintenance-prediction", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Maintenance Predictions Generated",
        description: "Predictive analysis completed successfully",
      });
    }
  });

  const handleDiagnostic = () => {
    if (!diagnosticInput.trim()) {
      toast({
        title: "Input Required",
        description: "Please describe the equipment symptoms",
        variant: "destructive",
      });
      return;
    }
    
    diagnosticsMutation.mutate({
      symptoms: diagnosticInput,
      equipment: "Commercial Laundry Equipment"
    });
  };

  const handleBusinessOptimization = () => {
    optimizationMutation.mutate(businessData);
  };

  const handleMaintenancePrediction = () => {
    const equipmentData = {
      machines: [
        { id: "WASHER-001", type: "commercial_washer", age: 3, cycles: 12456, efficiency: 94, lastMaintenance: "2024-01-15" },
        { id: "WASHER-002", type: "commercial_washer", age: 4, cycles: 11234, efficiency: 91, lastMaintenance: "2024-01-20" },
        { id: "WASHER-003", type: "commercial_washer", age: 5, cycles: 13567, efficiency: 76, lastMaintenance: "2023-12-10" },
        { id: "DRYER-001", type: "commercial_dryer", age: 3, cycles: 9876, efficiency: 89, lastMaintenance: "2024-01-18" },
        { id: "DRYER-002", type: "commercial_dryer", age: 4, cycles: 8765, efficiency: 92, lastMaintenance: "2024-01-25" }
      ]
    };
    
    maintenanceMutation.mutate(equipmentData);
  };

  return (
    <IndustrialGrid>
      <IndustrialHeader 
        title="AI BUSINESS SOLUTIONS"
        subtitle="REAL OPENAI-POWERED TOOLS FOR LAUNDROMAT OWNERS"
        controls={
          <Badge className="bg-green-500 text-white font-mono">
            <Brain className="h-4 w-4 mr-1" />
            OPENAI GPT-4O ACTIVE
          </Badge>
        }
      />

      <Tabs defaultValue="diagnostics" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-steel-200 font-mono">
          <TabsTrigger value="diagnostics">EQUIPMENT DOCTOR</TabsTrigger>
          <TabsTrigger value="optimization">BUSINESS OPTIMIZER</TabsTrigger>
          <TabsTrigger value="maintenance">MAINTENANCE PREDICTOR</TabsTrigger>
          <TabsTrigger value="efficiency">EFFICIENCY ANALYZER</TabsTrigger>
        </TabsList>

        {/* Equipment Diagnostics - Real OpenAI Analysis */}
        <TabsContent value="diagnostics" className="space-y-6 mt-6">
          <IndustrialPanel title="AI EQUIPMENT DIAGNOSTICS" status="operational">
            <div className="space-y-4">
              <div>
                <label className="font-mono text-sm text-steel-700 mb-2 block">
                  DESCRIBE EQUIPMENT PROBLEMS
                </label>
                <Textarea
                  placeholder="Example: Washer #3 making grinding noise during spin cycle, water not draining completely, error code E4 showing on display..."
                  value={diagnosticInput}
                  onChange={(e) => setDiagnosticInput(e.target.value)}
                  className="font-mono"
                  rows={4}
                />
              </div>

              <Button
                onClick={handleDiagnostic}
                disabled={diagnosticsMutation.isPending}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-mono"
              >
                {diagnosticsMutation.isPending ? (
                  <>
                    <Bot className="h-4 w-4 mr-2 animate-spin" />
                    AI ANALYZING SYMPTOMS...
                  </>
                ) : (
                  <>
                    <Wrench className="h-4 w-4 mr-2" />
                    DIAGNOSE WITH AI
                  </>
                )}
              </Button>

              {diagnosticsMutation.data && (
                <Card className="border-red-300 bg-red-50">
                  <CardHeader>
                    <CardTitle className="font-mono text-red-900 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      AI DIAGNOSTIC RESULTS
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="font-mono font-bold text-red-900 mb-2">DIAGNOSIS</div>
                        <div className="text-sm text-red-800 mb-3">{diagnosticsMutation.data.diagnosis}</div>
                        
                        <div className="font-mono font-bold text-red-900 mb-2">URGENCY LEVEL</div>
                        <Badge className={`font-mono ${
                          diagnosticsMutation.data.urgency === 'critical' ? 'bg-red-600' :
                          diagnosticsMutation.data.urgency === 'high' ? 'bg-orange-600' :
                          diagnosticsMutation.data.urgency === 'medium' ? 'bg-yellow-600' : 'bg-green-600'
                        } text-white`}>
                          {diagnosticsMutation.data.urgency.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div>
                        <div className="font-mono font-bold text-red-900 mb-2">SOLUTION</div>
                        <div className="text-sm text-red-800 mb-3">{diagnosticsMutation.data.solution}</div>
                        
                        <div className="font-mono font-bold text-red-900 mb-2">ESTIMATED COST</div>
                        <div className="text-lg font-mono font-bold text-red-900">${diagnosticsMutation.data.estimatedCost}</div>
                      </div>
                    </div>

                    <div>
                      <div className="font-mono font-bold text-red-900 mb-2">PREVENTION STEPS</div>
                      <ul className="space-y-1">
                        {diagnosticsMutation.data.preventionSteps?.map((step: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-red-800">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-right">
                      <Badge className="bg-green-600 text-white font-mono">
                        {diagnosticsMutation.data.confidence}% AI CONFIDENCE
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Diagnostic Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Button
                  variant="outline"
                  onClick={() => setDiagnosticInput("Washer not spinning properly, making loud grinding noise during spin cycle, water remains in drum after cycle")}
                  className="font-mono text-sm"
                >
                  WASHER SPIN ISSUES
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setDiagnosticInput("Dryer not heating up, clothes coming out damp even after extended cycles, no warm air coming from vents")}
                  className="font-mono text-sm"
                >
                  DRYER HEATING PROBLEMS
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setDiagnosticInput("Multiple machines showing decreased efficiency, higher than normal utility bills, longer cycle times")}
                  className="font-mono text-sm"
                >
                  EFFICIENCY DECLINE
                </Button>
              </div>
            </div>
          </IndustrialPanel>
        </TabsContent>

        {/* Business Optimization - Real Strategies */}
        <TabsContent value="optimization" className="space-y-6 mt-6">
          <IndustrialPanel title="AI BUSINESS OPTIMIZATION" status="operational">
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div>
                  <label className="font-mono text-xs text-steel-600">MONTHLY REVENUE</label>
                  <Input
                    type="number"
                    value={businessData.revenue}
                    onChange={(e) => setBusinessData({...businessData, revenue: Number(e.target.value)})}
                    className="font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel-600">CUSTOMERS</label>
                  <Input
                    type="number"
                    value={businessData.customers}
                    onChange={(e) => setBusinessData({...businessData, customers: Number(e.target.value)})}
                    className="font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel-600">UTILIZATION %</label>
                  <Input
                    type="number"
                    value={businessData.utilization}
                    onChange={(e) => setBusinessData({...businessData, utilization: Number(e.target.value)})}
                    className="font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel-600">MONTHLY COSTS</label>
                  <Input
                    type="number"
                    value={businessData.costs}
                    onChange={(e) => setBusinessData({...businessData, costs: Number(e.target.value)})}
                    className="font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-steel-600">LOCATION</label>
                  <Input
                    value={businessData.location}
                    onChange={(e) => setBusinessData({...businessData, location: e.target.value})}
                    className="font-mono"
                  />
                </div>
              </div>

              <Button
                onClick={handleBusinessOptimization}
                disabled={optimizationMutation.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-mono"
              >
                {optimizationMutation.isPending ? (
                  <>
                    <Bot className="h-4 w-4 mr-2 animate-spin" />
                    AI OPTIMIZING BUSINESS...
                  </>
                ) : (
                  <>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    GENERATE OPTIMIZATION STRATEGIES
                  </>
                )}
              </Button>

              {optimizationMutation.data && (
                <div className="space-y-4">
                  <Card className="border-blue-300 bg-blue-50">
                    <CardHeader>
                      <CardTitle className="font-mono text-blue-900 flex items-center">
                        <Target className="h-5 w-5 mr-2" />
                        AI OPTIMIZATION STRATEGIES
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {optimizationMutation.data.strategies?.map((strategy: any, index: number) => (
                          <Card key={index} className="border-green-200 bg-green-50">
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-2">
                                <div className="font-mono font-bold text-green-900">{strategy.title}</div>
                                <Badge className="bg-green-600 text-white font-mono">
                                  +${strategy.projectedIncrease}/mo
                                </Badge>
                              </div>
                              <div className="text-sm text-green-800 mb-3">{strategy.description}</div>
                              <div className="text-xs text-green-700 mb-2">
                                <strong>Implementation:</strong> {strategy.timeframe} | {strategy.difficulty} difficulty
                              </div>
                              <div className="space-y-1">
                                {strategy.implementation?.map((step: string, stepIndex: number) => (
                                  <div key={stepIndex} className="flex items-start gap-2 text-xs text-green-700">
                                    <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                    {step}
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-orange-300 bg-orange-50">
                      <CardHeader>
                        <CardTitle className="font-mono text-orange-900 text-sm">QUICK WINS</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {optimizationMutation.data.quickWins?.map((win: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-orange-800">
                              <Zap className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                              {win}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-purple-300 bg-purple-50">
                      <CardHeader>
                        <CardTitle className="font-mono text-purple-900 text-sm">LONG-TERM GOALS</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {optimizationMutation.data.longTermGoals?.map((goal: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-purple-800">
                              <Target className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              {goal}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </IndustrialPanel>
        </TabsContent>

        {/* Maintenance Prediction */}
        <TabsContent value="maintenance" className="space-y-6 mt-6">
          <IndustrialPanel title="AI MAINTENANCE PREDICTOR" status="operational">
            <div className="space-y-4">
              <div className="text-sm text-steel-700 font-mono mb-4">
                Analyze your equipment fleet to predict maintenance needs and prevent costly breakdowns
              </div>

              <Button
                onClick={handleMaintenancePrediction}
                disabled={maintenanceMutation.isPending}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-mono"
              >
                {maintenanceMutation.isPending ? (
                  <>
                    <Bot className="h-4 w-4 mr-2 animate-spin" />
                    AI ANALYZING EQUIPMENT...
                  </>
                ) : (
                  <>
                    <Clock className="h-4 w-4 mr-2" />
                    PREDICT MAINTENANCE NEEDS
                  </>
                )}
              </Button>

              {maintenanceMutation.data && (
                <div className="space-y-4">
                  <Card className="border-red-300 bg-red-50">
                    <CardHeader>
                      <CardTitle className="font-mono text-red-900 flex items-center">
                        <AlertTriangle className="h-5 w-5 mr-2" />
                        PREDICTED FAILURES
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {maintenanceMutation.data.predictions?.map((prediction: any, index: number) => (
                          <Card key={index} className="border-orange-200 bg-orange-50">
                            <CardContent className="p-3">
                              <div className="flex justify-between items-start mb-2">
                                <div className="font-mono font-bold text-orange-900">{prediction.machineId}</div>
                                <Badge className="bg-red-600 text-white font-mono">
                                  {prediction.probability}% RISK
                                </Badge>
                              </div>
                              <div className="text-sm text-orange-800 mb-2">{prediction.predictedFailure}</div>
                              <div className="text-xs text-orange-700 mb-2">Timeline: {prediction.timeframe}</div>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>Preventive: ${prediction.preventiveCost}</div>
                                <div>If Fails: ${prediction.failureCost}</div>
                              </div>
                              <div className="text-xs text-orange-700 mt-2 font-bold">{prediction.recommendation}</div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-green-300 bg-green-50">
                    <CardHeader>
                      <CardTitle className="font-mono text-green-900 flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        MAINTENANCE SCHEDULE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {maintenanceMutation.data.maintenanceSchedule?.map((task: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-200 rounded">
                            <div>
                              <div className="font-mono font-bold text-green-900 text-sm">{task.machineId}</div>
                              <div className="text-xs text-green-700">{task.task}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-green-700">{task.scheduledDate}</div>
                              <Badge className={`font-mono text-xs ${
                                task.priority === 'critical' ? 'bg-red-600' :
                                task.priority === 'high' ? 'bg-orange-600' :
                                task.priority === 'medium' ? 'bg-yellow-600' : 'bg-green-600'
                              } text-white`}>
                                {task.priority.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </IndustrialPanel>
        </TabsContent>

        {/* Efficiency Analyzer */}
        <TabsContent value="efficiency" className="space-y-6 mt-6">
          <IndustrialPanel title="AI EFFICIENCY ANALYZER" status="operational">
            <div className="text-center py-8">
              <Settings className="h-16 w-16 mx-auto mb-4 text-steel-400" />
              <div className="font-mono text-steel-600 mb-2">COMING SOON</div>
              <div className="text-sm text-steel-500">Advanced operational efficiency analysis with AI-powered recommendations</div>
            </div>
          </IndustrialPanel>
        </TabsContent>

      </Tabs>
    </IndustrialGrid>
  );
}