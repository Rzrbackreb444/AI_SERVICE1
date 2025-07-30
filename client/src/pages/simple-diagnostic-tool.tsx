import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, DollarSign, Clock } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  estimatedCost: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  actionSteps: string[];
  preventionTips: string[];
}

export default function SimpleDiagnosticTool() {
  const [equipmentType, setEquipmentType] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const diagnoseMutation = useMutation({
    mutationFn: async (data: { equipmentType: string; symptoms: string }) => {
      const response = await apiRequest('POST', '/api/ai-diagnose', data);
      return response.json();
    },
    onSuccess: (data) => {
      setResult(data);
    }
  });

  const handleDiagnose = () => {
    if (!equipmentType || !symptoms) return;
    diagnoseMutation.mutate({ equipmentType, symptoms });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Equipment Diagnostic Tool
          </h1>
          <p className="text-gray-600">
            Get instant AI-powered equipment diagnosis - save $200+ per service call
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Describe Your Equipment Issue
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Equipment Type</label>
                <Select value={equipmentType} onValueChange={setEquipmentType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select equipment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="washer-front-load">Front Load Washer</SelectItem>
                    <SelectItem value="washer-top-load">Top Load Washer</SelectItem>
                    <SelectItem value="dryer-gas">Gas Dryer</SelectItem>
                    <SelectItem value="dryer-electric">Electric Dryer</SelectItem>
                    <SelectItem value="water-heater">Water Heater</SelectItem>
                    <SelectItem value="hvac">HVAC System</SelectItem>
                    <SelectItem value="payment-system">Payment System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Symptoms & Issues</label>
                <Textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe what's happening... (e.g., 'Makes loud grinding noise during spin cycle, clothes still wet after wash')"
                  rows={4}
                />
              </div>

              <Button 
                onClick={handleDiagnose}
                disabled={!equipmentType || !symptoms || diagnoseMutation.isPending}
                className="w-full"
              >
                {diagnoseMutation.isPending ? 'Diagnosing...' : 'Get AI Diagnosis'}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Diagnostic Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {diagnoseMutation.isPending && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
                  <p className="text-gray-600">AI analyzing your equipment...</p>
                </div>
              )}

              {result && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className={`${getUrgencyColor(result.urgency)} text-white`}>
                      {result.urgency.toUpperCase()} PRIORITY
                    </Badge>
                    <span className="text-sm text-gray-500">
                      {result.confidence}% confidence
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Diagnosis</h3>
                    <p className="text-gray-700">{result.diagnosis}</p>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-800">Estimated Repair Cost</p>
                      <p className="text-green-600">${result.estimatedCost}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Action Steps</h3>
                    <ol className="list-decimal list-inside space-y-1">
                      {result.actionSteps.map((step, index) => (
                        <li key={index} className="text-sm text-gray-700">{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Prevention Tips</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {result.preventionTips.map((tip, index) => (
                        <li key={index} className="text-sm text-gray-700">{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {!result && !diagnoseMutation.isPending && (
                <div className="text-center py-8 text-gray-500">
                  Enter equipment details above to get your diagnosis
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Value Proposition */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-4">Why This Saves You Money</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-8 w-8 text-green-500" />
                  <div className="text-left">
                    <p className="font-medium">Service Call: $200-400</p>
                    <p className="text-sm text-gray-600">Our Tool: $29/month</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-blue-500" />
                  <div className="text-left">
                    <p className="font-medium">Instant Diagnosis</p>
                    <p className="text-sm text-gray-600">No waiting for technician</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-purple-500" />
                  <div className="text-left">
                    <p className="font-medium">Know Before You Call</p>
                    <p className="text-sm text-gray-600">Avoid unnecessary visits</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}