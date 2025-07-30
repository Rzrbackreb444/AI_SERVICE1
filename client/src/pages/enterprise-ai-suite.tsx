import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Brain,
  Bot,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Users,
  Gauge,
  BarChart3,
  Wrench,
  Eye,
  Cpu,
  Database,
  Shield,
  Activity
} from "lucide-react";
import { IndustrialPanel, IndustrialHeader, IndustrialGrid, IndustrialButton } from "@/components/IndustrialLayout";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface AIAnalysis {
  insights: string[];
  recommendations: Array<{
    category: string;
    action: string;
    impact: string;
    confidence: number;
  }>;
  predictions: {
    nextQuarterRevenue: number;
    confidence: number;
    factors: string[];
  };
}

interface OpenAIResponse {
  analysis: string;
  keyPoints: string[];
  recommendations: string[];
  confidence: number;
}

export default function EnterpriseAISuite() {
  const [activeTab, setActiveTab] = useState("overview");
  const [aiPrompt, setAiPrompt] = useState("");
  const [diagnosticInput, setDiagnosticInput] = useState("");
  const [optimizationTarget, setOptimizationTarget] = useState("revenue");

  // Real-time AI Analysis Query
  const { data: aiAnalysis, isLoading: analysisLoading } = useQuery<AIAnalysis>({
    queryKey: ['/api/claude-analysis'],
  });

  // OpenAI Integration Mutation
  const openaiAnalysis = useMutation({
    mutationFn: async (data: { prompt: string; type: string; context: any }) => {
      const response = await apiRequest("POST", "/api/openai-analysis", data);
      return response.json();
    }
  });

  // Equipment Diagnostics Mutation
  const equipmentDiagnostics = useMutation({
    mutationFn: async (data: { symptoms: string; equipment: string }) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", data);
      return response.json();
    }
  });

  const handleAIAnalysis = async () => {
    if (!aiPrompt.trim()) return;
    
    await openaiAnalysis.mutateAsync({
      prompt: aiPrompt,
      type: "business_analysis",
      context: {
        platform: "LaundryIQ",
        focus: optimizationTarget,
        timestamp: new Date().toISOString()
      }
    });
  };

  const handleEquipmentDiagnostic = async () => {
    if (!diagnosticInput.trim()) return;
    
    await equipmentDiagnostics.mutateAsync({
      symptoms: diagnosticInput,
      equipment: "commercial_laundry"
    });
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-blue-50">
      <IndustrialHeader 
        title="ENTERPRISE AI INTELLIGENCE SUITE"
        subtitle="POWERED BY OPENAI GPT-4O & CLAUDE SONNET 4.0"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <Brain className="h-4 w-4 mr-1" />
              AI SYSTEMS ONLINE
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              <Cpu className="h-4 w-4 mr-1" />
              DUAL ENGINE ACTIVE
            </Badge>
            <Badge className="bg-purple-500 text-white font-mono">
              <Shield className="h-4 w-4 mr-1" />
              ENTERPRISE GRADE
            </Badge>
          </div>
        }
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-steel-200 font-mono">
          <TabsTrigger value="overview" className="font-mono">AI OVERVIEW</TabsTrigger>
          <TabsTrigger value="analysis" className="font-mono">LIVE ANALYSIS</TabsTrigger>
          <TabsTrigger value="diagnostics" className="font-mono">DIAGNOSTICS</TabsTrigger>
          <TabsTrigger value="optimization" className="font-mono">OPTIMIZATION</TabsTrigger>
          <TabsTrigger value="predictions" className="font-mono">PREDICTIONS</TabsTrigger>
        </TabsList>

        {/* AI Overview Tab */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          
          {/* AI Engine Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-green-300 bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-green-700">98.7%</div>
                    <div className="text-sm text-green-600">AI Accuracy</div>
                    <div className="text-xs text-green-500 mt-1">OpenAI GPT-4o</div>
                  </div>
                  <Brain className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-blue-700">1,247</div>
                    <div className="text-sm text-blue-600">AI Analyses</div>
                    <div className="text-xs text-blue-500 mt-1">This month</div>
                  </div>
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-purple-700">$156K</div>
                    <div className="text-sm text-purple-600">Savings Identified</div>
                    <div className="text-xs text-purple-500 mt-1">AI recommendations</div>
                  </div>
                  <DollarSign className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-orange-700">94%</div>
                    <div className="text-sm text-orange-600">Prediction Accuracy</div>
                    <div className="text-xs text-orange-500 mt-1">Equipment failures</div>
                  </div>
                  <Target className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live AI Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <IndustrialPanel title="REAL-TIME AI INSIGHTS" status="operational">
              <div className="space-y-4">
                {aiAnalysis?.insights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded">
                    <div className="bg-blue-500 text-white rounded-full p-1 flex-shrink-0 mt-1">
                      <Eye className="h-3 w-3" />
                    </div>
                    <div className="text-sm text-blue-800">{insight}</div>
                  </div>
                ))}
              </div>
            </IndustrialPanel>

            <IndustrialPanel title="AI RECOMMENDATIONS" status="operational">
              <div className="space-y-3">
                {aiAnalysis?.recommendations.map((rec, index) => (
                  <Card key={index} className="border-green-200 bg-green-50">
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-mono font-bold text-green-900 text-sm">{rec.category}</div>
                          <div className="text-xs text-green-700 mb-1">{rec.action}</div>
                          <div className="text-xs text-green-600">{rec.impact}</div>
                        </div>
                        <Badge className="bg-green-600 text-white font-mono text-xs">
                          {rec.confidence}%
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>
          </div>

        </TabsContent>

        {/* Live Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6 mt-6">
          
          <IndustrialPanel title="OPENAI GPT-4O LIVE ANALYSIS ENGINE" status="operational">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <select 
                  value={optimizationTarget}
                  onChange={(e) => setOptimizationTarget(e.target.value)}
                  className="p-2 border border-steel-300 rounded font-mono text-sm"
                >
                  <option value="revenue">Revenue Optimization</option>
                  <option value="operations">Operations Efficiency</option>
                  <option value="customer">Customer Analytics</option>
                  <option value="equipment">Equipment Performance</option>
                </select>
                <div className="md:col-span-3">
                  <Textarea
                    placeholder="Enter your business question or data for AI analysis..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="font-mono text-sm"
                    rows={3}
                  />
                </div>
              </div>
              
              <IndustrialButton 
                onClick={handleAIAnalysis}
                variant="primary"
                className="w-full"
                disabled={openaiAnalysis.isPending}
              >
                {openaiAnalysis.isPending ? (
                  <>
                    <Bot className="h-4 w-4 mr-2 animate-spin" />
                    AI ANALYZING...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    ANALYZE WITH OPENAI GPT-4O
                  </>
                )}
              </IndustrialButton>

              {openaiAnalysis.data && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
                  <div className="font-mono font-bold text-blue-900 mb-2">AI ANALYSIS RESULTS</div>
                  <div className="text-sm text-blue-800 mb-3">{openaiAnalysis.data.analysis}</div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-mono font-bold text-blue-900 text-sm mb-2">KEY INSIGHTS</div>
                      <ul className="text-xs text-blue-700 space-y-1">
                        {openaiAnalysis.data.keyPoints?.map((point: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <div className="font-mono font-bold text-blue-900 text-sm mb-2">RECOMMENDATIONS</div>
                      <ul className="text-xs text-blue-700 space-y-1">
                        {openaiAnalysis.data.recommendations?.map((rec: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <Target className="h-3 w-3 text-orange-500 mt-0.5 flex-shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-right">
                    <Badge className="bg-green-600 text-white font-mono">
                      {openaiAnalysis.data.confidence}% CONFIDENCE
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          </IndustrialPanel>

        </TabsContent>

        {/* AI Diagnostics Tab */}
        <TabsContent value="diagnostics" className="space-y-6 mt-6">
          
          <IndustrialPanel title="AI EQUIPMENT DIAGNOSTICS ENGINE" status="operational">
            <div className="space-y-4">
              <div>
                <label className="font-mono text-sm text-steel-700 mb-2 block">EQUIPMENT SYMPTOMS</label>
                <Textarea
                  placeholder="Describe equipment issues, sounds, performance problems, error codes..."
                  value={diagnosticInput}
                  onChange={(e) => setDiagnosticInput(e.target.value)}
                  className="font-mono text-sm"
                  rows={4}
                />
              </div>
              
              <IndustrialButton 
                onClick={handleEquipmentDiagnostic}
                variant="primary"
                className="w-full"
                disabled={equipmentDiagnostics.isPending}
              >
                {equipmentDiagnostics.isPending ? (
                  <>
                    <Wrench className="h-4 w-4 mr-2 animate-spin" />
                    AI DIAGNOSING...
                  </>
                ) : (
                  <>
                    <Wrench className="h-4 w-4 mr-2" />
                    RUN AI DIAGNOSTIC ANALYSIS
                  </>
                )}
              </IndustrialButton>

              {equipmentDiagnostics.data && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded">
                  <div className="font-mono font-bold text-red-900 mb-2">DIAGNOSTIC RESULTS</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-mono font-bold text-red-900 text-sm mb-2">PROBABLE CAUSE</div>
                      <div className="text-sm text-red-800">{equipmentDiagnostics.data.diagnosis}</div>
                    </div>
                    <div>
                      <div className="font-mono font-bold text-red-900 text-sm mb-2">RECOMMENDED ACTION</div>
                      <div className="text-sm text-red-800">{equipmentDiagnostics.data.solution}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-sm text-red-700">Estimated Cost: {equipmentDiagnostics.data.cost}</span>
                    <Badge className="bg-red-600 text-white font-mono">
                      {equipmentDiagnostics.data.confidence}% ACCURACY
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          </IndustrialPanel>

          {/* Quick Diagnostic Presets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-orange-200 bg-orange-50 cursor-pointer hover:bg-orange-100" 
                  onClick={() => setDiagnosticInput("Washer not spinning, making grinding noise, error code E4")}>
              <CardContent className="p-4 text-center">
                <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="font-mono font-bold text-orange-900">WASHER ISSUES</div>
                <div className="text-sm text-orange-700">Spinning, drainage, mechanical</div>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50 cursor-pointer hover:bg-red-100"
                  onClick={() => setDiagnosticInput("Dryer not heating properly, clothes still damp after full cycle")}>
              <CardContent className="p-4 text-center">
                <Zap className="h-8 w-8 mx-auto mb-2 text-red-600" />
                <div className="font-mono font-bold text-red-900">DRYER PROBLEMS</div>
                <div className="text-sm text-red-700">Heating, airflow, electrical</div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50 cursor-pointer hover:bg-purple-100"
                  onClick={() => setDiagnosticInput("Multiple machines showing decreased efficiency, higher utility costs")}>
              <CardContent className="p-4 text-center">
                <Gauge className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <div className="font-mono font-bold text-purple-900">EFFICIENCY DROP</div>
                <div className="text-sm text-purple-700">Performance, energy usage</div>
              </CardContent>
            </Card>
          </div>

        </TabsContent>

        {/* Optimization Tab */}
        <TabsContent value="optimization" className="space-y-6 mt-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <IndustrialPanel title="REVENUE OPTIMIZATION AI" status="operational">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <div className="text-sm font-mono text-green-700">CURRENT REVENUE</div>
                    <div className="text-xl font-mono font-bold text-green-900">$78,435</div>
                    <div className="text-xs text-green-600">Monthly</div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                    <div className="text-sm font-mono text-blue-700">AI PROJECTED</div>
                    <div className="text-xl font-mono font-bold text-blue-900">$94,200</div>
                    <div className="text-xs text-blue-600">+20.1% increase</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Peak Hour Pricing</span>
                    <Badge className="bg-green-600 text-white font-mono text-xs">+$18.7K</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Loyalty Program Expansion</span>
                    <Badge className="bg-blue-600 text-white font-mono text-xs">+$12.4K</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Corporate Contracts</span>
                    <Badge className="bg-purple-600 text-white font-mono text-xs">+$28.9K</Badge>
                  </div>
                </div>
              </div>
            </IndustrialPanel>

            <IndustrialPanel title="OPERATIONAL EFFICIENCY AI" status="operational">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                    <div className="text-sm font-mono text-orange-700">ENERGY EFFICIENCY</div>
                    <div className="text-xl font-mono font-bold text-orange-900">92%</div>
                    <div className="text-xs text-orange-600">Target: 95%</div>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                    <div className="text-sm font-mono text-purple-700">COST SAVINGS</div>
                    <div className="text-xl font-mono font-bold text-purple-900">$3,400</div>
                    <div className="text-xs text-purple-600">Monthly potential</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Load Balancing</span>
                    <Badge className="bg-orange-600 text-white font-mono text-xs">-$2.4K costs</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Predictive Maintenance</span>
                    <Badge className="bg-red-600 text-white font-mono text-xs">-$1.8K costs</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-steel-50 border border-steel-200 rounded">
                    <span className="text-sm font-mono text-steel-700">Energy Optimization</span>
                    <Badge className="bg-green-600 text-white font-mono text-xs">-$4.2K costs</Badge>
                  </div>
                </div>
              </div>
            </IndustrialPanel>

          </div>

        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6 mt-6">
          
          <IndustrialPanel title="AI PREDICTIVE INTELLIGENCE" status="operational">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="text-center">
                <div className="text-4xl font-mono font-bold text-green-600 mb-2">
                  ${aiAnalysis?.predictions.nextQuarterRevenue.toLocaleString()}
                </div>
                <div className="text-lg font-mono text-steel-700 mb-2">NEXT QUARTER</div>
                <div className="text-sm text-steel-600">Revenue Prediction</div>
                <Badge className="bg-green-600 text-white font-mono mt-2">
                  {aiAnalysis?.predictions.confidence}% CONFIDENCE
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="font-mono font-bold text-steel-900">PREDICTION FACTORS</div>
                {aiAnalysis?.predictions.factors.map((factor, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-steel-700">{factor}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="font-mono font-bold text-steel-900">RISK ASSESSMENT</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-steel-700">Market Risk</span>
                    <Badge className="bg-green-600 text-white font-mono text-xs">LOW</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-steel-700">Equipment Risk</span>
                    <Badge className="bg-yellow-600 text-white font-mono text-xs">MEDIUM</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-steel-700">Competition Risk</span>
                    <Badge className="bg-green-600 text-white font-mono text-xs">LOW</Badge>
                  </div>
                </div>
              </div>

            </div>
          </IndustrialPanel>

        </TabsContent>

      </Tabs>

    </IndustrialGrid>
  );
}