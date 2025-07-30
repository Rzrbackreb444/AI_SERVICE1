import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, DollarSign, Clock, Phone } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  estimatedCost: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  actionSteps: string[];
  preventionTips: string[];
  whenToCallTech: string;
}

export default function EquipmentDiagnostic() {
  const [equipmentType, setEquipmentType] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const diagnoseMutation = useMutation({
    mutationFn: async (data: { equipmentType: string; symptoms: string }) => {
      const response = await apiRequest('POST', '/api/diagnose-equipment', data);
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Equipment Diagnostic Tool</h1>
          <p className="text-gray-600 mt-2">Save $200+ per service call with instant AI diagnosis</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-blue-500" />
                Describe Your Problem
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Equipment Type</label>
                <Select value={equipmentType} onValueChange={setEquipmentType}>
                  <SelectTrigger>
                    <SelectValue placeholder="What equipment has the problem?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="front-load-washer">Front Load Washer</SelectItem>
                    <SelectItem value="top-load-washer">Top Load Washer</SelectItem>
                    <SelectItem value="gas-dryer">Gas Dryer</SelectItem>
                    <SelectItem value="electric-dryer">Electric Dryer</SelectItem>
                    <SelectItem value="water-heater">Water Heater</SelectItem>
                    <SelectItem value="hvac-system">HVAC System</SelectItem>
                    <SelectItem value="payment-system">Payment System</SelectItem>
                    <SelectItem value="change-machine">Change Machine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">What's Wrong?</label>
                <Textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe exactly what's happening... 

Examples:
• Makes loud grinding noise during spin, clothes still wet
• Dryer runs but doesn't heat up, takes 3 cycles to dry
• Water heater not maintaining temperature, lukewarm water"
                  rows={6}
                  className="resize-none"
                />
              </div>

              <Button 
                onClick={handleDiagnose}
                disabled={!equipmentType || !symptoms.trim() || diagnoseMutation.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                {diagnoseMutation.isPending ? 'Analyzing...' : 'Get Instant Diagnosis'}
              </Button>

              <div className="text-center text-sm text-gray-500">
                Typically saves $200-400 per avoided service call
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                AI Diagnosis Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {diagnoseMutation.isPending && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Expert AI analyzing your equipment...</p>
                  <p className="text-sm text-gray-500 mt-2">This usually takes 10-15 seconds</p>
                </div>
              )}

              {result && (
                <div className="space-y-6">
                  {/* Urgency and Confidence */}
                  <div className="flex items-center justify-between">
                    <Badge className={`${getUrgencyColor(result.urgency)} text-white px-3 py-1`}>
                      {result.urgency.toUpperCase()} PRIORITY
                    </Badge>
                    <span className="text-sm font-medium text-gray-600">
                      {result.confidence}% Confidence
                    </span>
                  </div>

                  {/* Main Diagnosis */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-900 mb-2">Likely Problem</h3>
                    <p className="text-blue-800">{result.diagnosis}</p>
                  </div>

                  {/* Cost Estimate */}
                  <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                    <DollarSign className="h-6 w-6 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-800">Estimated Repair Cost</p>
                      <p className="text-2xl font-bold text-green-600">${result.estimatedCost}</p>
                    </div>
                  </div>

                  {/* Action Steps */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      What To Do Next
                    </h3>
                    <ol className="space-y-2">
                      {result.actionSteps.map((step, index) => (
                        <li key={index} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <span className="text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* When to Call Tech */}
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-orange-900 mb-2 flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      When to Call a Technician
                    </h3>
                    <p className="text-orange-800">{result.whenToCallTech}</p>
                  </div>

                  {/* Prevention Tips */}
                  <div>
                    <h3 className="font-semibold mb-3">Prevention Tips</h3>
                    <ul className="space-y-2">
                      {result.preventionTips.map((tip, index) => (
                        <li key={index} className="flex gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {!result && !diagnoseMutation.isPending && (
                <div className="text-center py-12 text-gray-500">
                  <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">Ready to diagnose your equipment</p>
                  <p className="text-sm">Fill out the form on the left to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Value Proposition */}
        <Card className="mt-8 bg-gradient-to-r from-blue-50 to-green-50">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-center mb-6">Why This Tool Pays for Itself</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-semibold mb-2">Service Call Cost</h3>
                <p className="text-3xl font-bold text-red-600">$200-400</p>
                <p className="text-sm text-gray-600">Per technician visit</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Our Tool</h3>
                <p className="text-3xl font-bold text-green-600">$29/month</p>
                <p className="text-sm text-gray-600">Unlimited diagnostics</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">You Save</h3>
                <p className="text-3xl font-bold text-blue-600">$171-371</p>
                <p className="text-sm text-gray-600">On first avoided call</p>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start 7-Day Free Trial - $29/month
              </Button>
              <p className="text-sm text-gray-600 mt-2">Cancel anytime • No setup fees</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}