import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  ShoppingCart,
  Zap,
  Settings,
  Play,
  Brain,
  Target
} from "lucide-react";

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  partRecommendations: string[];
  preventiveMaintenance: string[];
  businessImpact: string;
}

export default function ServiceGuyAIFixed() {
  const { toast } = useToast();
  const [machineType, setMachineType] = useState<'washer' | 'dryer'>('washer');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [machineAge, setMachineAge] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const diagnoseMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/ai/diagnose-equipment', data);
      return response.json();
    },
    onSuccess: (data: DiagnosticResult) => {
      setResult(data);
      toast({
        title: "Diagnosis Complete",
        description: `AI analysis completed with ${data.confidence}% confidence`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Diagnostic Failed",
        description: error.message || "Unable to diagnose equipment",
        variant: "destructive",
      });
    },
  });

  const handleDiagnose = () => {
    if (!symptoms.trim()) {
      toast({
        title: "Missing Information",
        description: "Please describe the equipment symptoms",
        variant: "destructive",
      });
      return;
    }

    const symptomsArray = symptoms.split(',').map(s => s.trim()).filter(Boolean);
    
    diagnoseMutation.mutate({
      machineType,
      symptoms: symptomsArray,
      machineAge: parseInt(machineAge) || 5,
      brand: brand || 'Unknown',
      model: model || 'Unknown'
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Brain className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Service Guy AI</h1>
        <p className="text-xl text-gray-600">
          AI-powered equipment diagnostics that save you $300+ per service call
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Equipment Details
            </CardTitle>
            <CardDescription>
              Describe your equipment issue for AI analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="machineType">Machine Type</Label>
                <Select value={machineType} onValueChange={(value: 'washer' | 'dryer') => setMachineType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="washer">Washer</SelectItem>
                    <SelectItem value="dryer">Dryer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="machineAge">Age (Years)</Label>
                <Input
                  id="machineAge"
                  type="number"
                  placeholder="5"
                  value={machineAge}
                  onChange={(e) => setMachineAge(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  placeholder="Speed Queen, Dexter, etc."
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  placeholder="SC80, T-300, etc."
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms (separate multiple with commas)</Label>
              <Textarea
                id="symptoms"
                placeholder="Machine making loud noise, clothes coming out wet, error code E04, water leaking, etc."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={4}
              />
            </div>

            <Button 
              onClick={handleDiagnose}
              disabled={diagnoseMutation.isPending}
              className="w-full h-12 text-lg"
              size="lg"
            >
              {diagnoseMutation.isPending ? (
                <>
                  <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Analyzing Equipment...
                </>
              ) : (
                <>
                  <Wrench className="h-5 w-5 mr-2" />
                  Diagnose Equipment
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              AI Diagnostic Results
            </CardTitle>
            <CardDescription>
              Expert-level analysis powered by AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!result && !diagnoseMutation.isPending && (
              <div className="text-center py-12">
                <Wrench className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Enter equipment details and symptoms to get AI diagnosis
                </p>
              </div>
            )}

            {diagnoseMutation.isPending && (
              <div className="text-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-gray-600">
                  AI analyzing your equipment symptoms...
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                {/* Diagnosis Header */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">Primary Diagnosis</h3>
                    <Badge className={getUrgencyColor(result.urgency)}>
                      {result.urgency.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-gray-700 mb-3">{result.diagnosis}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">{result.confidence}% Confidence</span>
                    </div>
                    {result.estimatedCost && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Est. Cost: ${result.estimatedCost}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Parts Recommendations */}
                {result.partRecommendations && result.partRecommendations.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Recommended Parts
                    </h4>
                    <div className="space-y-2">
                      {result.partRecommendations.map((part, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm">{part}</span>
                          <Button size="sm" variant="outline">
                            Order Part
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preventive Maintenance */}
                {result.preventiveMaintenance && result.preventiveMaintenance.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Preventive Maintenance
                    </h4>
                    <ul className="space-y-2">
                      {result.preventiveMaintenance.map((task, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Business Impact */}
                {result.businessImpact && (
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      Business Impact
                    </h4>
                    <p className="text-sm text-gray-700">{result.businessImpact}</p>
                  </div>
                )}

                <Separator />

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Order Parts
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Zap className="h-4 w-4 mr-2" />
                    Emergency Support
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Value Proposition */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-600">$300+</div>
                <div className="text-sm text-gray-600">Saved per avoided service call</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">85%+</div>
                <div className="text-sm text-gray-600">Diagnostic accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Available anytime</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}