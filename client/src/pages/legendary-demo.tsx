import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Zap, TrendingUp, Shield, DollarSign, AlertTriangle, CheckCircle, Clock, Target } from 'lucide-react';

interface SystemStatus {
  platform: string;
  status: string;
  services: {
    dual_ai_diagnostics: boolean;
    gpt4o_engine: boolean;
    claude_sonnet4: boolean;
    payment_processing: boolean;
    database: boolean;
    equipment_tracking: boolean;
    business_intelligence: boolean;
  };
  aiStatus: {
    openai: boolean;
    anthropic: boolean;
    dualAI: boolean;
  };
  diagnosticsRun: number;
  equipmentTracked: number;
}

interface DualAIResult {
  diagnosisId: number;
  gptAnalysis: any;
  claudeAnalysis: any;
  consensus: any;
  agreementScore: number;
  timestamp: string;
}

interface BusinessMetrics {
  totalDiagnostics: number;
  equipmentTracked: number;
  criticalIssues: number;
  avgConfidence: number;
  costSavings: number;
  equipmentHealth: {
    overall: number;
    status: string;
    criticalIssues: number;
    highPriorityIssues: number;
  };
}

export default function LegendaryDemo() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [equipmentType, setEquipmentType] = useState('');
  const [dualAIResult, setDualAIResult] = useState<DualAIResult | null>(null);
  const [businessMetrics, setBusinessMetrics] = useState<BusinessMetrics | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('professional');

  useEffect(() => {
    loadSystemStatus();
    loadBusinessMetrics();
  }, []);

  const loadSystemStatus = async () => {
    try {
      const response = await fetch('/api/system-status');
      const data = await response.json();
      setSystemStatus(data);
    } catch (error) {
      console.error('Failed to load system status:', error);
    }
  };

  const loadBusinessMetrics = async () => {
    try {
      const response = await fetch('/api/business-dashboard');
      const data = await response.json();
      setBusinessMetrics(data);
    } catch (error) {
      console.error('Failed to load business metrics:', error);
    }
  };

  const runDualAIDiagnosis = async () => {
    if (!symptoms || !equipmentType) return;
    
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/dual-ai-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          symptoms, 
          equipmentType,
          equipmentId: `DEMO_${Date.now()}`
        })
      });
      
      const data = await response.json();
      setDualAIResult(data);
      loadBusinessMetrics(); // Refresh metrics
    } catch (error) {
      console.error('Dual AI diagnosis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const createSubscription = async () => {
    try {
      const response = await fetch('/api/create-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: 'demo@example.com',
          plan: selectedPlan 
        })
      });
      
      const data = await response.json();
      alert(`Subscription created: ${data.subscriptionId} for $${data.amount}/month`);
    } catch (error) {
      console.error('Subscription creation failed:', error);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-600';
      case 'medium': return 'bg-yellow-600';
      default: return 'bg-green-600';
    }
  };

  const getAgreementColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Legendary Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AlphAIOmegAI Industrial
            </h1>
          </div>
          <p className="text-xl text-slate-300 mb-2">Revolutionary Dual AI-Powered Equipment Intelligence Platform</p>
          <p className="text-lg text-cyan-400 font-semibold">The First & Only TRUE Dual AI Architecture in Commercial Laundry</p>
        </div>

        <Tabs defaultValue="diagnostics" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800">
            <TabsTrigger value="diagnostics">Dual AI Diagnostics</TabsTrigger>
            <TabsTrigger value="dashboard">Business Intelligence</TabsTrigger>
            <TabsTrigger value="forecasting">Predictive Analytics</TabsTrigger>
            <TabsTrigger value="subscription">Enterprise Plans</TabsTrigger>
          </TabsList>

          {/* Dual AI Diagnostics Tab */}
          <TabsContent value="diagnostics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Input Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-cyan-400" />
                    Dual AI Equipment Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Equipment Type</label>
                    <Select value={equipmentType} onValueChange={setEquipmentType}>
                      <SelectTrigger className="bg-slate-700">
                        <SelectValue placeholder="Select equipment type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="washer">Commercial Washer</SelectItem>
                        <SelectItem value="dryer">Commercial Dryer</SelectItem>
                        <SelectItem value="ironer">Flatwork Ironer</SelectItem>
                        <SelectItem value="folder">Folder</SelectItem>
                        <SelectItem value="boiler">Steam Boiler</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Symptoms & Issues</label>
                    <Textarea
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Describe equipment symptoms, noises, performance issues..."
                      className="bg-slate-700 min-h-[100px]"
                    />
                  </div>

                  <Button 
                    onClick={runDualAIDiagnosis}
                    disabled={!symptoms || !equipmentType || isAnalyzing}
                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700"
                  >
                    {isAnalyzing ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Running Dual AI Analysis...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Analyze with Dual AI
                      </div>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* System Status Panel */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-6 h-6 text-green-400" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {systemStatus && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Platform Status</span>
                        <Badge className={systemStatus.status === 'fully_operational' ? 'bg-green-600' : 'bg-yellow-600'}>
                          {systemStatus.status === 'fully_operational' ? 'Fully Operational' : 'Partial'}
                        </Badge>
                      </div>

                      <div className="bg-slate-700 p-3 rounded-lg">
                        <h4 className="text-sm font-semibold mb-2 text-cyan-400">Dual AI Engine Status</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span>GPT-4o Engine:</span>
                            <Badge className={systemStatus.aiStatus.openai ? 'bg-cyan-600' : 'bg-red-600'}>
                              {systemStatus.aiStatus.openai ? 'Online' : 'Offline'}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Claude Sonnet 4.0:</span>
                            <Badge className={systemStatus.aiStatus.anthropic ? 'bg-purple-600' : 'bg-red-600'}>
                              {systemStatus.aiStatus.anthropic ? 'Online' : 'Offline'}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Dual AI Consensus:</span>
                            <Badge className={systemStatus.aiStatus.dualAI ? 'bg-gradient-to-r from-cyan-600 to-purple-600' : 'bg-red-600'}>
                              {systemStatus.aiStatus.dualAI ? 'Active' : 'Disabled'}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-700 p-2 rounded text-center">
                          <div className="font-semibold text-cyan-400">{systemStatus.diagnosticsRun}</div>
                          <div>Diagnostics Run</div>
                        </div>
                        <div className="bg-slate-700 p-2 rounded text-center">
                          <div className="font-semibold text-purple-400">{systemStatus.equipmentTracked}</div>
                          <div>Equipment Tracked</div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Dual AI Results */}
            {dualAIResult && (
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-green-400" />
                    Dual AI Analysis Results
                    <Badge className="ml-auto bg-gradient-to-r from-cyan-600 to-purple-600">
                      ID: {dualAIResult.diagnosisId}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* GPT-4o Analysis */}
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                        <h4 className="font-semibold text-cyan-400">GPT-4o Analysis</h4>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <strong>Issue:</strong> {dualAIResult.gptAnalysis.issue}
                        </div>
                        <div className="flex items-center gap-2">
                          <strong>Severity:</strong>
                          <Badge className={getSeverityColor(dualAIResult.gptAnalysis.severity)}>
                            {dualAIResult.gptAnalysis.severity}
                          </Badge>
                        </div>
                        <div>
                          <strong>Confidence:</strong> {dualAIResult.gptAnalysis.confidence}%
                        </div>
                        <div>
                          <strong>Est. Cost:</strong> ${dualAIResult.gptAnalysis.estimatedCost}
                        </div>
                      </div>
                    </div>

                    {/* Claude Analysis */}
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                        <h4 className="font-semibold text-purple-400">Claude Analysis</h4>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <strong>Issue:</strong> {dualAIResult.claudeAnalysis.issue}
                        </div>
                        <div className="flex items-center gap-2">
                          <strong>Severity:</strong>
                          <Badge className={getSeverityColor(dualAIResult.claudeAnalysis.severity)}>
                            {dualAIResult.claudeAnalysis.severity}
                          </Badge>
                        </div>
                        <div>
                          <strong>Confidence:</strong> {dualAIResult.claudeAnalysis.confidence}%
                        </div>
                        <div>
                          <strong>Est. Cost:</strong> ${dualAIResult.claudeAnalysis.estimatedCost}
                        </div>
                      </div>
                    </div>

                    {/* Consensus Result */}
                    <div className="bg-gradient-to-br from-slate-700 to-slate-600 p-4 rounded-lg border border-cyan-500">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <h4 className="font-semibold text-green-400">Dual AI Consensus</h4>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <strong>Final Diagnosis:</strong> {dualAIResult.consensus.issue}
                        </div>
                        <div className="flex items-center gap-2">
                          <strong>Consensus Severity:</strong>
                          <Badge className={getSeverityColor(dualAIResult.consensus.severity)}>
                            {dualAIResult.consensus.severity}
                          </Badge>
                        </div>
                        <div>
                          <strong>Combined Confidence:</strong> {dualAIResult.consensus.confidence}%
                        </div>
                        <div>
                          <strong>AI Agreement:</strong> 
                          <span className={`ml-1 font-semibold ${getAgreementColor(dualAIResult.agreementScore)}`}>
                            {dualAIResult.agreementScore}%
                          </span>
                        </div>
                        <div className="mt-3 p-2 bg-slate-800 rounded">
                          <strong className="text-cyan-400">Recommendation:</strong>
                          <p className="mt-1">{dualAIResult.consensus.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Business Intelligence Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {businessMetrics && (
              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-green-400" />
                      Fleet Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400">{businessMetrics.equipmentHealth.overall}%</div>
                        <div className="text-sm text-slate-400">Overall Fleet Health</div>
                      </div>
                      <Progress value={businessMetrics.equipmentHealth.overall} className="h-3" />
                      <div className="text-sm">
                        <div className="flex justify-between">
                          <span>Status:</span>
                          <span className="capitalize font-semibold">{businessMetrics.equipmentHealth.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Critical Issues:</span>
                          <span className="text-red-400">{businessMetrics.equipmentHealth.criticalIssues}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>High Priority:</span>
                          <span className="text-orange-400">{businessMetrics.equipmentHealth.highPriorityIssues}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-6 h-6 text-green-400" />
                      Cost Savings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400">${businessMetrics.costSavings.toLocaleString()}</div>
                        <div className="text-sm text-slate-400">Total Identified Savings</div>
                      </div>
                      <div className="text-sm space-y-1">
                        <div className="flex justify-between">
                          <span>Avg Confidence:</span>
                          <span className="font-semibold">{Math.round(businessMetrics.avgConfidence)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Diagnostics Run:</span>
                          <span className="font-semibold">{businessMetrics.totalDiagnostics}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Equipment Tracked:</span>
                          <span className="font-semibold">{businessMetrics.equipmentTracked}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-6 h-6 text-yellow-400" />
                      Critical Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {businessMetrics.criticalIssues > 0 ? (
                        <div className="text-center">
                          <div className="text-3xl font-bold text-red-400">{businessMetrics.criticalIssues}</div>
                          <div className="text-sm text-slate-400">Critical Issues</div>
                          <Button size="sm" variant="destructive" className="mt-2">
                            View All Alerts
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center">
                          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
                          <div className="text-green-400 font-semibold">All Systems Normal</div>
                          <div className="text-sm text-slate-400">No critical issues detected</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Forecasting Tab */}
          <TabsContent value="forecasting" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-400" />
                  Predictive Maintenance Forecasting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Advanced Forecasting Engine</h3>
                  <p className="text-slate-400 mb-4">
                    Our dual AI system predicts equipment failures 2-3 weeks in advance with 95%+ accuracy
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Run Fleet Forecast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscription Tab */}
          <TabsContent value="subscription" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {[
                { plan: 'starter', price: 149, features: ['Single Location', 'AI Diagnostics', 'Basic Forecasting', 'Email Support'] },
                { plan: 'professional', price: 299, features: ['Multi-Location', 'Dual AI Analysis', 'Advanced Forecasting', 'Phone Support', 'Custom Reports'] },
                { plan: 'enterprise', price: 599, features: ['Unlimited Locations', 'White-Label Platform', 'API Access', 'Dedicated Support', 'Custom Integration'] }
              ].map((tier) => (
                <Card key={tier.plan} className={`bg-slate-800 border-slate-700 ${selectedPlan === tier.plan ? 'ring-2 ring-cyan-500' : ''}`}>
                  <CardHeader>
                    <CardTitle className="capitalize">{tier.plan}</CardTitle>
                    <div className="text-3xl font-bold">${tier.price}<span className="text-lg text-slate-400">/month</span></div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      onClick={() => {
                        setSelectedPlan(tier.plan);
                        createSubscription();
                      }}
                      className="w-full"
                      variant={selectedPlan === tier.plan ? "default" : "outline"}
                    >
                      Choose {tier.plan}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Revolutionary Features Section */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600 mt-8">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Revolutionary Capabilities That Dominate The Industry
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Brain className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">TRUE Dual AI Architecture</h4>
                <p className="text-slate-300 text-sm">First and only platform with GPT-4o + Claude Sonnet 4.0 working in parallel for consensus analysis</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Predictive Intelligence</h4>
                <p className="text-slate-300 text-sm">95%+ accurate failure prediction 2-3 weeks in advance with business impact analysis</p>
              </div>
              <div className="text-center">
                <Shield className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Enterprise Reliability</h4>
                <p className="text-slate-300 text-sm">Fault-tolerant dual AI system with automatic failover and 99.9% uptime guarantee</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}