import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Clock, DollarSign, Wrench, Zap } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  partRecommendations: string[];
  preventiveMaintenance: string[];
  businessImpact: string;
}

export default function AIDiagnostics() {
  const [formData, setFormData] = useState({
    machineType: '',
    brand: '',
    model: '',
    machineAge: '',
    symptoms: ''
  });

  // Enhanced demo modes for insane demonstration
  const [demoMode, setDemoMode] = useState<'standard' | 'critical' | 'complex'>('standard');
  const [isRunningDemo, setIsRunningDemo] = useState(false);

  const demoScenarios = {
    standard: {
      machineType: 'washer',
      brand: 'Speed Queen',
      model: 'SC60',
      machineAge: '3',
      symptoms: 'loud grinding noise during spin cycle, water not draining completely',
      title: '🔧 Standard Demo',
      description: 'Common washer problem'
    },
    critical: {
      machineType: 'dryer',
      brand: 'Huebsch',
      model: 'HT075',
      machineAge: '7',
      symptoms: 'burning smell, overheating, lint accumulation, drum not rotating properly, electrical sparking sounds',
      title: '🚨 CRITICAL Demo',
      description: 'Emergency situation'
    },
    complex: {
      machineType: 'washer',
      brand: 'Continental',
      model: 'L1030',
      machineAge: '12',
      symptoms: 'intermittent electrical failures, water temperature inconsistent, vibration increasing over 6 months, occasional error codes E42 and E18, customer complaints about poor wash quality',
      title: '🧠 COMPLEX Demo',
      description: 'Multi-system analysis'
    }
  };

  const loadDemoData = (scenario: 'standard' | 'critical' | 'complex' = 'standard') => {
    const demo = demoScenarios[scenario];
    setDemoMode(scenario);
    setFormData({
      machineType: demo.machineType,
      brand: demo.brand,
      model: demo.model,
      machineAge: demo.machineAge,
      symptoms: demo.symptoms
    });
  };

  const runInsaneDemo = async () => {
    setIsRunningDemo(true);
    
    // Simulate real-time AI analysis with dramatic effects
    const stages = [
      'Initializing AI diagnostic engine...',
      'Analyzing acoustic patterns...',
      'Cross-referencing manufacturer database...',
      'Calculating failure probability...',
      'Generating parts recommendations...',
      'Estimating business impact...',
      'Finalizing diagnosis...'
    ];

    for (let i = 0; i < stages.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      // Could add visual updates here
    }

    // Auto-submit the form for dramatic effect
    diagnoseMutation.mutate(formData);
    setIsRunningDemo(false);
  };
  
  const { toast } = useToast();

  // Equipment status monitoring
  const { data: equipmentStatus } = useQuery({
    queryKey: ['/api/equipment/status'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // AI diagnostic mutation
  const diagnoseMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/ai/diagnose-equipment', {
        ...data,
        machineAge: parseInt(data.machineAge),
        symptoms: data.symptoms.split(',').map((s: string) => s.trim())
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Diagnostic Complete",
        description: "AI analysis has identified the issue and provided recommendations.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Diagnostic Failed",
        description: error.message || "Unable to complete diagnostic analysis",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.machineType || !formData.symptoms) {
      toast({
        title: "Missing Information",
        description: "Please select machine type and describe symptoms",
        variant: "destructive",
      });
      return;
    }
    diagnoseMutation.mutate(formData);
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium': return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          LaundryIQ™ AI Diagnostics
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Advanced AI-powered equipment diagnostics that can save thousands in repair costs
          and prevent unexpected downtime. Get expert-level analysis in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Real-Time Equipment Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Live Equipment Monitor
            </CardTitle>
            <CardDescription>
              Real-time status of your laundromat equipment
            </CardDescription>
          </CardHeader>
          <CardContent>
            {equipmentStatus && Array.isArray(equipmentStatus) ? (
              <div className="space-y-4">
                {equipmentStatus.map((machine: any) => (
                  <div key={machine.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold">{machine.id}</div>
                        <div className="text-sm text-gray-600 capitalize">
                          {machine.type} • {machine.status}
                        </div>
                      </div>
                      <Badge className={getUrgencyColor(machine.alerts?.[0]?.severity || 'low')}>
                        {machine.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Efficiency:</span>
                        <span className="ml-2 font-medium">{machine.efficiency}%</span>
                      </div>
                      {machine.timeRemaining && (
                        <div>
                          <span className="text-gray-500">Time Left:</span>
                          <span className="ml-2 font-medium">{machine.timeRemaining} min</span>
                        </div>
                      )}
                    </div>

                    {machine.alerts && machine.alerts.length > 0 && (
                      <div className="mt-3 p-2 bg-yellow-50 rounded border-l-4 border-yellow-400">
                        <div className="flex items-center gap-2">
                          {getUrgencyIcon(machine.alerts[0].severity)}
                          <span className="text-sm font-medium text-yellow-800">
                            {machine.alerts[0].message}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Loading equipment status...
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Diagnostic Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              AI Equipment Diagnostic
            </CardTitle>
            <CardDescription>
              Describe the problem and get expert-level analysis instantly
            </CardDescription>
            {/* INSANE DEMO SHOWCASE */}
            <div className="mt-4 space-y-3">
              <div className="text-center">
                <p className="text-sm font-bold text-blue-700 mb-2">🤖 EXPERIENCE THE AI POWER</p>
                <p className="text-xs text-gray-600">Choose a demo scenario and watch AI magic happen</p>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(demoScenarios).map(([key, scenario]) => (
                  <Button
                    key={key}
                    variant={demoMode === key ? "default" : "outline"}
                    size="sm"
                    onClick={() => loadDemoData(key as any)}
                    className={`text-xs p-2 h-auto flex flex-col ${
                      key === 'critical' ? 'border-red-300 hover:bg-red-50' :
                      key === 'complex' ? 'border-purple-300 hover:bg-purple-50' :
                      'border-green-300 hover:bg-green-50'
                    }`}
                  >
                    <span className="font-semibold">{scenario.title}</span>
                    <span className="text-[10px] opacity-75">{scenario.description}</span>
                  </Button>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-blue-700">🚀 INSTANT AI ANALYSIS</p>
                    <p className="text-xs text-blue-600">Watch real-time diagnostic process</p>
                  </div>
                  <Button 
                    onClick={runInsaneDemo}
                    disabled={!formData.symptoms || isRunningDemo}
                    className={`bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold ${
                      isRunningDemo ? 'animate-pulse' : 'animate-bounce'
                    }`}
                  >
                    {isRunningDemo ? '🔄 Analyzing...' : '⚡ RUN DEMO'}
                  </Button>
                </div>
                {isRunningDemo && (
                  <div className="mt-2 bg-white/70 rounded p-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-blue-700 font-medium">AI analyzing equipment data...</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="machineType">Machine Type *</Label>
                <Select value={formData.machineType} onValueChange={(value) => 
                  setFormData(prev => ({ ...prev, machineType: value }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select machine type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="washer">Commercial Washer</SelectItem>
                    <SelectItem value="dryer">Commercial Dryer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                    placeholder="Speed Queen, Huebsch, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                    placeholder="SC60, HX40, etc."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="machineAge">Machine Age (years)</Label>
                <Input
                  id="machineAge"
                  type="number"
                  value={formData.machineAge}
                  onChange={(e) => setFormData(prev => ({ ...prev, machineAge: e.target.value }))}
                  placeholder="5"
                />
              </div>

              <div>
                <Label htmlFor="symptoms">Symptoms/Problems *</Label>
                <Textarea
                  id="symptoms"
                  value={formData.symptoms}
                  onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
                  placeholder="Describe what's wrong: loud noises, not spinning, water not heating, etc."
                  className="min-h-[100px]"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                disabled={diagnoseMutation.isPending}
              >
                {diagnoseMutation.isPending ? 'Analyzing...' : 'Run AI Diagnostic'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Diagnostic Results */}
      {diagnoseMutation.data && typeof diagnoseMutation.data === 'object' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              AI Diagnostic Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Main Diagnosis */}
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900">Diagnosis</h3>
                <p className="text-gray-700 mt-1">{(diagnoseMutation.data as DiagnosticResult).diagnosis}</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className={getUrgencyColor((diagnoseMutation.data as DiagnosticResult).urgency)}>
                    {(diagnoseMutation.data as DiagnosticResult).urgency} priority
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {(diagnoseMutation.data as DiagnosticResult).confidence}% confidence
                  </span>
                </div>
              </div>

              {/* Cost Estimate */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="font-semibold text-green-800">Estimated Repair Cost</span>
                </div>
                <p className="text-2xl font-bold text-green-700">
                  ${(diagnoseMutation.data as DiagnosticResult).estimatedCost.toLocaleString()}
                </p>
              </div>

              {/* Parts Recommendations */}
              {(diagnoseMutation.data as DiagnosticResult).partRecommendations?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Recommended Parts</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {(diagnoseMutation.data as DiagnosticResult).partRecommendations.map((part: string, index: number) => (
                      <li key={index}>{part}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Preventive Maintenance */}
              {(diagnoseMutation.data as DiagnosticResult).preventiveMaintenance?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Preventive Maintenance</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {(diagnoseMutation.data as DiagnosticResult).preventiveMaintenance.map((item: string, index: number) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Business Impact */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h4 className="font-semibold text-orange-800 mb-2">Business Impact</h4>
                <p className="text-orange-700">{(diagnoseMutation.data as DiagnosticResult).businessImpact}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Value Proposition */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Save Thousands with AI-Powered Diagnostics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">92%</div>
                <div className="text-sm text-blue-800">Diagnostic Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">$2,400</div>
                <div className="text-sm text-green-800">Average Savings Per Year</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-sm text-purple-800">AI Monitoring</div>
              </div>
            </div>
            <p className="text-blue-700 mt-4 max-w-2xl mx-auto">
              Stop paying $300+ for service calls when our AI can diagnose problems instantly.
              LaundryIQ™ pays for itself with the first avoided emergency repair.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}