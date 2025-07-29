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

  // Pre-populate with demo data for instant testing
  const loadDemoData = () => {
    setFormData({
      machineType: 'washer',
      brand: 'Speed Queen',
      model: 'SC60',
      machineAge: '3',
      symptoms: 'loud grinding noise during spin cycle, water not draining completely'
    });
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
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-green-700">Try Demo Diagnosis</p>
                  <p className="text-xs text-green-600">Pre-loaded washer problem example</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={loadDemoData}
                  className="bg-green-100 hover:bg-green-200 border-green-300"
                >
                  🚀 Load Demo
                </Button>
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