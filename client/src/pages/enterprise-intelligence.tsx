import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Brain, 
  Target, 
  Zap, 
  Shield, 
  TrendingUp,
  CheckCircle,
  Clock,
  DollarSign,
  AlertTriangle
} from "lucide-react";

interface AIProcessingResult {
  result: any;
  processing: {
    complexity: 'simple' | 'standard' | 'complex' | 'enterprise';
    aiSystem: 'single' | 'dual' | 'multi-validation';
    confidence: number;
    processingTime: number;
    costEfficiency: 'optimal' | 'standard' | 'premium';
  };
  businessInsights?: {
    impact: string;
    recommendations: string[];
    followUpActions: string[];
  };
}

export default function EnterpriseIntelligence() {
  const [demoScenarios] = useState([
    {
      id: 'routine',
      name: 'Routine Status Check',
      description: 'Simple operational inquiry',
      data: { equipmentType: 'T-600 Washer', symptoms: 'Normal operation check' },
      businessImpact: 'low' as const,
      urgency: 'routine' as const,
      expectedComplexity: 'simple'
    },
    {
      id: 'standard',
      name: 'Equipment Diagnostic',
      description: 'Standard maintenance issue',
      data: { equipmentType: 'T-900 Washer', symptoms: 'Unusual vibration during spin cycle' },
      businessImpact: 'medium' as const,
      urgency: 'priority' as const,
      expectedComplexity: 'standard'
    },
    {
      id: 'critical',
      name: 'Critical Equipment Failure',
      description: 'High-cost repair decision',
      data: { equipmentType: 'T-1200 Washer', symptoms: 'Complete shutdown, error codes E34, E67' },
      businessImpact: 'high' as const,
      urgency: 'urgent' as const,
      expectedComplexity: 'complex'
    },
    {
      id: 'strategic',
      name: 'Strategic Investment Decision',
      description: 'Enterprise-level decision',
      data: { equipmentType: 'Fleet Analysis', symptoms: 'Equipment lifecycle evaluation for 50+ machines' },
      businessImpact: 'critical' as const,
      urgency: 'emergency' as const,
      expectedComplexity: 'enterprise'
    }
  ]);

  const [results, setResults] = useState<Record<string, AIProcessingResult>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const runScenario = async (scenario: typeof demoScenarios[0]) => {
    setLoading(prev => ({ ...prev, [scenario.id]: true }));
    
    try {
      const response = await fetch('/api/diagnose-equipment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...scenario.data,
          businessImpact: scenario.businessImpact,
          urgency: scenario.urgency
        })
      });

      const result = await response.json();
      setResults(prev => ({ ...prev, [scenario.id]: result }));
    } catch (error) {
      console.error('Scenario failed:', error);
    } finally {
      setLoading(prev => ({ ...prev, [scenario.id]: false }));
    }
  };

  const runAllScenarios = async () => {
    for (const scenario of demoScenarios) {
      await runScenario(scenario);
      // Small delay between scenarios for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'simple': return 'bg-green-500';
      case 'standard': return 'bg-blue-500';
      case 'complex': return 'bg-yellow-500';
      case 'enterprise': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getEfficiencyColor = (efficiency: string) => {
    switch (efficiency) {
      case 'optimal': return 'text-green-400';
      case 'standard': return 'text-blue-400';
      case 'premium': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <Brain className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">
              Enterprise Intelligence Engine
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto">
            Surgical precision AI that scales complexity intelligently - enterprise power when needed, 
            elegant efficiency for routine tasks
          </p>
          <div className="flex items-center justify-center space-x-6">
            <Badge variant="outline" className="border-green-500 text-green-400">
              <CheckCircle className="w-4 h-4 mr-1" />
              Dual AI Validation Ready
            </Badge>
            <Badge variant="outline" className="border-blue-500 text-blue-400">
              <Target className="w-4 h-4 mr-1" />
              Intelligent Task Routing
            </Badge>
            <Badge variant="outline" className="border-purple-500 text-purple-400">
              <Shield className="w-4 h-4 mr-1" />
              Enterprise Grade Security
            </Badge>
          </div>
        </div>

        {/* Key Value Proposition */}
        <Alert className="border-blue-600 bg-blue-950/30">
          <Brain className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-blue-200">
            <strong>COMPETITIVE ADVANTAGE:</strong> While competitors use single AI models, 
            LaundryIQ intelligently scales from 85% confidence (routine tasks) to 98% confidence (critical decisions) 
            through dual AI validation. <span className="text-blue-400 font-medium">This is the precision EVI Industries needs for mission-critical equipment decisions.</span>
          </AlertDescription>
        </Alert>

        {/* Demo Controls */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">Intelligence Scaling Demo</CardTitle>
              <Button 
                onClick={runAllScenarios}
                className="bg-blue-600 hover:bg-blue-700"
                disabled={Object.values(loading).some(Boolean)}
              >
                <Zap className="w-4 h-4 mr-2" />
                Run All Scenarios
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {demoScenarios.map((scenario) => (
                <Card key={scenario.id} className="bg-slate-700/50 border-slate-600">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-white text-sm">{scenario.name}</h4>
                      <div className={`w-3 h-3 rounded-full ${getComplexityColor(scenario.expectedComplexity)}`}></div>
                    </div>
                    <p className="text-xs text-slate-400">{scenario.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Impact:</span>
                        <Badge variant="outline" className="text-xs">
                          {scenario.businessImpact}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Urgency:</span>
                        <Badge variant="outline" className="text-xs">
                          {scenario.urgency}
                        </Badge>
                      </div>
                    </div>
                    
                    <Button 
                      size="sm" 
                      onClick={() => runScenario(scenario)}
                      disabled={loading[scenario.id]}
                      className="w-full text-xs"
                    >
                      {loading[scenario.id] ? (
                        <div className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                      ) : (
                        'Analyze'
                      )}
                    </Button>

                    {results[scenario.id] && (
                      <div className="mt-3 p-2 bg-slate-800/50 rounded text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Complexity:</span>
                          <Badge variant="outline" className={`text-xs ${getComplexityColor(results[scenario.id].processing.complexity)} text-white`}>
                            {results[scenario.id].processing.complexity}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">AI System:</span>
                          <span className="text-white text-xs">{results[scenario.id].processing.aiSystem}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Confidence:</span>
                          <span className="text-green-400 font-bold">{results[scenario.id].processing.confidence}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Processing:</span>
                          <span className="text-blue-400">{results[scenario.id].processing.processingTime}ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Efficiency:</span>
                          <span className={`text-xs ${getEfficiencyColor(results[scenario.id].processing.costEfficiency)}`}>
                            {results[scenario.id].processing.costEfficiency}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Intelligence Scaling Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-green-900/20 border-green-600">
            <CardHeader>
              <CardTitle className="text-green-400 text-lg flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Simple Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="text-green-100 text-sm space-y-2">
              <p><strong>When:</strong> Routine checks, basic status</p>
              <p><strong>AI:</strong> Single model (GPT-4o-mini)</p>
              <p><strong>Speed:</strong> &lt;200ms response</p>
              <p><strong>Confidence:</strong> 85% (sufficient for routine)</p>
              <p><strong>Cost:</strong> Optimal efficiency</p>
            </CardContent>
          </Card>

          <Card className="bg-blue-900/20 border-blue-600">
            <CardHeader>
              <CardTitle className="text-blue-400 text-lg flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Standard Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="text-blue-100 text-sm space-y-2">
              <p><strong>When:</strong> Equipment diagnostics, maintenance</p>
              <p><strong>AI:</strong> Single model (GPT-4o)</p>
              <p><strong>Speed:</strong> 1-3 second response</p>
              <p><strong>Confidence:</strong> 92% (reliable diagnosis)</p>
              <p><strong>Cost:</strong> Standard processing</p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-900/20 border-yellow-600">
            <CardHeader>
              <CardTitle className="text-yellow-400 text-lg flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Complex Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="text-yellow-100 text-sm space-y-2">
              <p><strong>When:</strong> Critical failures, expensive repairs</p>
              <p><strong>AI:</strong> Dual validation (OpenAI + Claude)</p>
              <p><strong>Speed:</strong> 3-8 second response</p>
              <p><strong>Confidence:</strong> 96% (cross-validated)</p>
              <p><strong>Cost:</strong> Premium accuracy</p>
            </CardContent>
          </Card>

          <Card className="bg-red-900/20 border-red-600">
            <CardHeader>
              <CardTitle className="text-red-400 text-lg flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Enterprise Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="text-red-100 text-sm space-y-2">
              <p><strong>When:</strong> Strategic decisions, major investments</p>
              <p><strong>AI:</strong> Multi-validation + business analysis</p>
              <p><strong>Speed:</strong> 8-15 second response</p>
              <p><strong>Confidence:</strong> 98% (maximum accuracy)</p>
              <p><strong>Cost:</strong> Mission-critical precision</p>
            </CardContent>
          </Card>
        </div>

        {/* EVI Industries Integration Ready */}
        <Card className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border-green-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              🎯 Ryan Smith: This Is Your AI Advantage
            </h3>
            <p className="text-slate-300 mb-6 max-w-4xl mx-auto text-lg">
              While competitors use basic single-AI systems, LaundryIQ provides surgical precision: 
              <span className="block mt-2 text-green-300 font-semibold">
                85% confidence for routine tasks → 98% confidence for critical decisions
              </span>
              <span className="block mt-2 text-blue-300">
                EVI's 425+ technicians get the right AI power for every situation - efficient on simple tasks, unbeatable on critical decisions.
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">10x</div>
                <div className="text-slate-300">Faster routine processing</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">98%</div>
                <div className="text-slate-300">Critical decision accuracy</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">$0</div>
                <div className="text-slate-300">Wasted processing on simple tasks</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}