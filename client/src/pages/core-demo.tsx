// CORE DEMO - Streamlined platform showcase for Ryan Smith
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Zap, DollarSign, Brain, Wrench, TrendingUp } from 'lucide-react';

interface SystemStatus {
  platform: string;
  status: string;
  services: {
    dual_ai_diagnostics: boolean;
    gpt4o_engine: boolean;
    claude_sonnet4: boolean;
    payment_processing: boolean;
    database: boolean;
    email_automation: boolean;
    sms_notifications: boolean;
  };
  aiStatus?: {
    openai: boolean;
    anthropic: boolean;
    dualAI: boolean;
  };
}

interface DiagnosticResult {
  issue: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
  estimatedCost?: number;
  urgency: string;
}

export default function CoreDemo() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [equipmentType, setEquipmentType] = useState('');
  const [diagnosis, setDiagnosis] = useState<DiagnosticResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(149);

  useEffect(() => {
    // Load system status
    fetch('/api/system-status')
      .then(res => res.json())
      .then(data => setSystemStatus(data))
      .catch(err => console.error('Failed to load system status:', err));
  }, []);

  const runDiagnosis = async () => {
    if (!symptoms || !equipmentType) return;
    
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/equipment-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, equipmentType })
      });
      
      const data = await response.json();
      setDiagnosis(data.diagnosis);
    } catch (error) {
      console.error('Diagnosis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const createPayment = async () => {
    try {
      const response = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: paymentAmount })
      });
      
      const data = await response.json();
      alert(`Payment intent created: ${data.payment_intent_id}`);
    } catch (error) {
      console.error('Payment creation failed:', error);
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

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400 mb-2">
            AlphAIOmegAI Industrial
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Dual AI-Powered Equipment Intelligence Platform
          </p>
          <p className="text-sm text-cyan-400 mb-4">
            GPT-4o + Anthropic Claude Sonnet 4.0 • High-Rate Forecasting
          </p>
          
          {/* System Status */}
          {systemStatus && (
            <div className="flex justify-center mb-6">
              <Badge 
                className={`${systemStatus.status === 'operational' ? 'bg-green-600' : 'bg-red-600'} text-white px-4 py-2`}
              >
                System {systemStatus.status.toUpperCase()}
              </Badge>
            </div>
          )}
        </div>

        {/* Core Features Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          
          {/* AI Diagnostics */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center text-cyan-400">
                <Brain className="w-6 h-6 mr-2" />
                AI Equipment Diagnostics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={equipmentType} onValueChange={setEquipmentType}>
                <SelectTrigger className="bg-slate-700 border-slate-600">
                  <SelectValue placeholder="Select equipment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="washer">Commercial Washer</SelectItem>
                  <SelectItem value="dryer">Commercial Dryer</SelectItem>
                  <SelectItem value="extractor">Water Extractor</SelectItem>
                  <SelectItem value="folder">Folding Machine</SelectItem>
                </SelectContent>
              </Select>

              <Textarea
                placeholder="Describe equipment symptoms (noise, vibration, leaks, etc.)"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="bg-slate-700 border-slate-600 min-h-[100px]"
              />

              <Button 
                onClick={runDiagnosis}
                disabled={!symptoms || !equipmentType || isAnalyzing}
                className="w-full bg-cyan-600 hover:bg-cyan-700"
              >
                {isAnalyzing ? 'Analyzing...' : 'Run AI Diagnosis'}
              </Button>

              {diagnosis && (
                <div className="bg-slate-700 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">Dual AI Diagnosis</h4>
                    <Badge className={getSeverityColor(diagnosis.severity)}>
                      {diagnosis.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-300 mb-2">{diagnosis.issue}</p>
                  <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
                    <div className="bg-slate-800 p-2 rounded">
                      <strong className="text-cyan-400">GPT-4o:</strong> Analysis complete
                    </div>
                    <div className="bg-slate-800 p-2 rounded">
                      <strong className="text-purple-400">Claude:</strong> Analysis complete
                    </div>
                  </div>
                  <p className="text-sm mb-2">
                    <strong>Dual AI Confidence:</strong> {diagnosis.confidence}%
                  </p>
                  <p className="text-sm mb-2">
                    <strong>Recommendation:</strong> {diagnosis.recommendation}
                  </p>
                  {diagnosis.estimatedCost && (
                    <p className="text-sm text-green-400">
                      <strong>Estimated Cost:</strong> ${diagnosis.estimatedCost}
                    </p>
                  )}
                  <div className="text-xs text-slate-400 mt-2">
                    ⚡ High-rate forecasting using dual AI architecture
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Processing */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center text-green-400">
                <DollarSign className="w-6 h-6 mr-2" />
                Payment Processing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Subscription Amount</label>
                <Select value={paymentAmount.toString()} onValueChange={(value) => setPaymentAmount(Number(value))}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="149">Professional - $149/month</SelectItem>
                    <SelectItem value="299">Enterprise - $299/month</SelectItem>
                    <SelectItem value="599">Corporate - $599/month</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={createPayment}
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={!systemStatus?.services.payment_processing}
              >
                Create Payment Intent
              </Button>

              <div className="text-sm text-slate-400">
                <p>✓ Real Stripe integration</p>
                <p>✓ Subscription billing</p>
                <p>✓ Enterprise security</p>
                <p>⚡ Instant payment processing</p>
              </div>
            </CardContent>
          </Card>

          {/* Service Status */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-400">
                <TrendingUp className="w-6 h-6 mr-2" />
                Platform Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {systemStatus && Object.entries(systemStatus.services).map(([service, status]) => (
                <div key={service} className="flex items-center justify-between">
                  <span className="text-sm capitalize">
                    {service.replace('_', ' ').replace('dual ai', 'Dual AI').replace('gpt4o', 'GPT-4o').replace('claude sonnet4', 'Claude 4.0')}
                  </span>
                  <Badge className={status ? 'bg-green-600' : 'bg-red-600'}>
                    {status ? 'Active' : 'Offline'}
                  </Badge>
                </div>
              ))}
              
              {systemStatus?.aiStatus && (
                <div className="mt-4 p-3 bg-slate-700 rounded-lg">
                  <h4 className="text-sm font-semibold mb-2">AI Engine Status</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>GPT-4o Engine:</span>
                      <Badge className={systemStatus.aiStatus.openai ? 'bg-cyan-600' : 'bg-red-600'}>
                        {systemStatus.aiStatus.openai ? 'Ready' : 'Offline'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Claude Sonnet 4.0:</span>
                      <Badge className={systemStatus.aiStatus.anthropic ? 'bg-purple-600' : 'bg-red-600'}>
                        {systemStatus.aiStatus.anthropic ? 'Ready' : 'Offline'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Dual AI Mode:</span>
                      <Badge className={systemStatus.aiStatus.dualAI ? 'bg-gradient-to-r from-cyan-600 to-purple-600' : 'bg-red-600'}>
                        {systemStatus.aiStatus.dualAI ? 'Active' : 'Offline'}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Value Proposition */}
        <Card className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border-cyan-500/30">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-white mb-4 text-center">
              Why AlphAIOmegAI Industrial Dominates
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Brain className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Dual AI Diagnostics</h4>
                <p className="text-slate-300 text-sm">GPT-4o + Claude Sonnet 4.0 working together for superior accuracy</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">High-Rate Forecasting</h4>
                <p className="text-slate-300 text-sm">Dual AI architecture predicts equipment failures with unprecedented accuracy</p>
              </div>
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Real Revenue Processing</h4>
                <p className="text-slate-300 text-sm">Working Stripe integration for immediate business operations</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}