import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
  Brain,
  Target,
  Thermometer,
  Droplets,
  RotateCcw,
  Power,
  Activity
} from "lucide-react";

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  partRecommendations: string[];
  preventiveMaintenance: string[];
  businessImpact: string;
  diagnosticImage?: string;
  machineData?: {
    type: string;
    brand: string;
    model: string;
    age: number;
  };
}

export default function IndustrialCockpit() {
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
        title: "DIAGNOSTIC COMPLETE",
        description: `AI analysis completed with ${data.confidence}% confidence`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "DIAGNOSTIC FAILED",
        description: error.message || "Unable to diagnose equipment",
        variant: "destructive",
      });
    },
  });

  const handleDiagnose = () => {
    if (!symptoms.trim()) {
      toast({
        title: "MISSING DATA",
        description: "Please describe equipment symptoms",
        variant: "destructive",
      });
      return;
    }

    const symptomsArray = symptoms.split('\n').map(s => s.trim()).filter(Boolean);
    
    diagnoseMutation.mutate({
      machineType,
      symptoms: symptomsArray,
      machineAge: parseInt(machineAge) || 5,
      brand: brand || 'Unknown',
      model: model || 'Unknown'
    });
  };

  const getUrgencyIndicator = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return { color: 'bg-red-500', text: 'CRITICAL', blink: 'animate-pulse' };
      case 'high':
        return { color: 'bg-orange-500', text: 'HIGH', blink: '' };
      case 'medium':
        return { color: 'bg-yellow-500', text: 'MEDIUM', blink: '' };
      case 'low':
        return { color: 'bg-green-500', text: 'LOW', blink: '' };
      default:
        return { color: 'bg-gray-500', text: 'UNKNOWN', blink: '' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pb-20">
      {/* Industrial Header */}
      <div className="bg-slate-800 border-b-4 border-blue-500 shadow-2xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-cyan-400 tracking-wide">AlphAIOmegAI INDUSTRIAL</h1>
                <p className="text-slate-300 font-mono text-sm">INDUSTRIAL DIAGNOSTIC TERMINAL v3.2.1</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono text-sm">SYSTEM ONLINE</span>
              </div>
              <div className="text-slate-400 font-mono text-sm">
                {new Date().toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8 min-h-[600px]">
          
          {/* Left Control Panel */}
          <div className="col-span-5 space-y-6">
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="h-6 w-6 text-cyan-400" />
                <h2 className="text-xl font-bold text-cyan-400 tracking-wide">EQUIPMENT PARAMETERS</h2>
              </div>
              
              <div className="space-y-6">
                {/* Machine Type & Age Row */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-slate-300 font-mono text-sm tracking-wide">MACHINE TYPE</Label>
                    <Select value={machineType} onValueChange={(value: 'washer' | 'dryer') => setMachineType(value)}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white h-12 text-lg">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        <SelectItem value="washer" className="text-white hover:bg-slate-600">COMMERCIAL WASHER</SelectItem>
                        <SelectItem value="dryer" className="text-white hover:bg-slate-600">COMMERCIAL DRYER</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-slate-300 font-mono text-sm tracking-wide">AGE (YEARS)</Label>
                    <Input
                      type="number"
                      placeholder="5"
                      value={machineAge}
                      onChange={(e) => setMachineAge(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white h-12 text-lg font-mono"
                    />
                  </div>
                </div>

                {/* Brand & Model Row */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-slate-300 font-mono text-sm tracking-wide">MANUFACTURER</Label>
                    <Input
                      placeholder="SPEED QUEEN, DEXTER, HUEBSCH"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white h-12 text-lg font-mono uppercase"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-slate-300 font-mono text-sm tracking-wide">MODEL NUMBER</Label>
                    <Input
                      placeholder="SC80, T-300, HC40"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white h-12 text-lg font-mono uppercase"
                    />
                  </div>
                </div>

                {/* Symptoms Input */}
                <div className="space-y-3">
                  <Label className="text-slate-300 font-mono text-sm tracking-wide">FAULT SYMPTOMS</Label>
                  <Textarea
                    placeholder="DESCRIBE ALL OBSERVED MALFUNCTIONS:&#10;- UNUSUAL NOISES OR VIBRATIONS&#10;- ERROR CODES OR WARNING LIGHTS&#10;- PERFORMANCE ISSUES&#10;- LEAK LOCATIONS"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    rows={6}
                    className="bg-slate-700 border-slate-600 text-white text-lg font-mono resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Diagnostic Control */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-2xl">
              <Button 
                onClick={handleDiagnose}
                disabled={diagnoseMutation.isPending}
                className="w-full h-16 text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 shadow-lg transform transition-all duration-200 hover:scale-105"
              >
                {diagnoseMutation.isPending ? (
                  <>
                    <Activity className="h-6 w-6 mr-3 animate-spin" />
                    ANALYZING EQUIPMENT...
                  </>
                ) : (
                  <>
                    <Zap className="h-6 w-6 mr-3" />
                    INITIATE AI DIAGNOSTIC
                  </>
                )}
              </Button>
              
              {diagnoseMutation.isPending && (
                <div className="mt-4 text-center">
                  <div className="text-cyan-400 font-mono text-sm animate-pulse">
                    AI PROCESSING FAULT DATA...
                  </div>
                  <div className="flex justify-center mt-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Results Display */}
          <div className="col-span-7">
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-2xl h-full">
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="h-6 w-6 text-cyan-400" />
                    <h2 className="text-xl font-bold text-cyan-400 tracking-wide">DIAGNOSTIC ANALYSIS</h2>
                  </div>
                  {result && (
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${getUrgencyIndicator(result.urgency).color} ${getUrgencyIndicator(result.urgency).blink}`}></div>
                      <span className="text-white font-mono font-bold">{getUrgencyIndicator(result.urgency).text} PRIORITY</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 h-[calc(100%-88px)] overflow-y-auto">
                {!result && !diagnoseMutation.isPending && (
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="mb-6">
                      <div className="w-24 h-24 mx-auto mb-4 bg-slate-700 rounded-full flex items-center justify-center">
                        <Wrench className="h-12 w-12 text-slate-500" />
                      </div>
                      <p className="text-slate-400 font-mono text-lg">
                        DIAGNOSTIC TERMINAL READY
                      </p>
                      <p className="text-slate-500 font-mono text-sm mt-2">
                        Enter equipment parameters and initiate scan
                      </p>
                    </div>
                  </div>
                )}

                {result && (
                  <div className="space-y-6">
                    {/* Diagnostic Visualization */}
                    {result.diagnosticImage && (
                      <div className="bg-slate-900 rounded-lg p-6 border border-cyan-500">
                        <h3 className="text-lg font-bold text-cyan-400 font-mono mb-4 flex items-center gap-2">
                          <Brain className="h-5 w-5" />
                          AI DIAGNOSTIC VISUALIZATION
                        </h3>
                        <div className="relative">
                          <img 
                            src={result.diagnosticImage} 
                            alt="AI Generated Equipment Diagnostic"
                            className="w-full h-64 object-cover rounded-lg border border-slate-600"
                          />
                          <div className="absolute top-2 right-2 bg-cyan-500 text-black px-2 py-1 rounded text-xs font-mono font-bold">
                            AI GENERATED
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Primary Diagnosis */}
                    <div className="bg-slate-900 rounded-lg p-6 border border-slate-600">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-bold text-cyan-400 font-mono">PRIMARY FAULT ANALYSIS</h3>
                        <div className="text-right">
                          <div className="text-green-400 font-mono font-bold text-lg">{result.confidence}% CONFIDENCE</div>
                          <div className="text-slate-400 font-mono text-sm">AI ACCURACY RATING</div>
                        </div>
                      </div>
                      <p className="text-white text-lg leading-relaxed mb-4">{result.diagnosis}</p>
                      {result.estimatedCost && (
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-mono">ESTIMATED REPAIR COST:</span>
                            <span className="text-yellow-400 font-bold">${result.estimatedCost}</span>
                          </div>
                        </div>
                      )}
                      
                      {/* Machine Data */}
                      {result.machineData && (
                        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-mono">EQUIPMENT:</span>
                            <span className="text-white font-mono">{result.machineData.type.toUpperCase()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-mono">BRAND:</span>
                            <span className="text-white font-mono">{result.machineData.brand.toUpperCase()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-mono">MODEL:</span>
                            <span className="text-white font-mono">{result.machineData.model.toUpperCase()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-mono">AGE:</span>
                            <span className="text-white font-mono">{result.machineData.age} YEARS</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Parts Grid */}
                    {result.partRecommendations && result.partRecommendations.length > 0 && (
                      <div className="bg-slate-900 rounded-lg p-6 border border-slate-600">
                        <h3 className="text-lg font-bold text-cyan-400 font-mono mb-4 flex items-center gap-2">
                          <ShoppingCart className="h-5 w-5" />
                          REQUIRED COMPONENTS
                        </h3>
                        <div className="grid grid-cols-1 gap-3">
                          {result.partRecommendations.map((part, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-slate-800 rounded border border-slate-600">
                              <span className="font-mono text-white">{part.toUpperCase()}</span>
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 font-mono">
                                ORDER
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Maintenance Protocol */}
                    {result.preventiveMaintenance && result.preventiveMaintenance.length > 0 && (
                      <div className="bg-slate-900 rounded-lg p-6 border border-slate-600">
                        <h3 className="text-lg font-bold text-cyan-400 font-mono mb-4 flex items-center gap-2">
                          <Clock className="h-5 w-5" />
                          MAINTENANCE PROTOCOL
                        </h3>
                        <div className="space-y-3">
                          {result.preventiveMaintenance.map((task, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-white font-mono">{task}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Business Impact */}
                    {result.businessImpact && (
                      <div className="bg-yellow-900/30 rounded-lg p-6 border border-yellow-600">
                        <h3 className="text-lg font-bold text-yellow-400 font-mono mb-3 flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5" />
                          OPERATIONAL IMPACT
                        </h3>
                        <p className="text-white font-mono leading-relaxed">{result.businessImpact}</p>
                      </div>
                    )}

                    {/* Action Controls */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <Button className="h-14 bg-green-600 hover:bg-green-700 font-mono font-bold">
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        DISPATCH PARTS ORDER
                      </Button>
                      <Button className="h-14 bg-red-600 hover:bg-red-700 font-mono font-bold">
                        <Zap className="h-5 w-5 mr-2" />
                        EMERGENCY SUPPORT
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-slate-900 border-t border-slate-700 py-3">
        <div className="container mx-auto px-6 flex items-center justify-between text-sm font-mono">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Power className="h-4 w-4 text-green-400" />
              <span className="text-green-400">AI CORE ACTIVE</span>
            </div>
            <div className="text-slate-400">SAVES $300+ PER SERVICE CALL</div>
          </div>
          <div className="text-slate-400">
            LAUNDRYIQ INDUSTRIAL DIAGNOSTIC SYSTEM
          </div>
        </div>
      </div>
    </div>
  );
}