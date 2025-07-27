import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Book, 
  ShoppingCart,
  Zap,
  Thermometer,
  Droplets,
  RotateCcw,
  Settings,
  Play,
  Pause
} from "lucide-react";

const washingMachineAnimation = `
  .washing-machine {
    perspective: 1000px;
    transform-style: preserve-3d;
  }
  
  .machine-drum {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e8f4fd 0%, #b8ddf5 50%, #7cc7f0 100%);
    border: 8px solid #2563eb;
    position: relative;
    overflow: hidden;
    animation: drumRotate 4s ease-in-out infinite;
    box-shadow: 
      inset 0 0 50px rgba(37, 99, 235, 0.3),
      0 10px 30px rgba(0, 0, 0, 0.2);
  }
  
  .soapy-water {
    position: absolute;
    top: 20%;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, 
      rgba(255, 255, 255, 0.8) 0%,
      rgba(135, 206, 235, 0.9) 30%,
      rgba(30, 144, 255, 0.95) 100%);
    animation: waterSlosh 3s ease-in-out infinite;
    border-radius: 0 0 50% 50%;
  }
  
  .soap-bubbles {
    position: absolute;
    width: 100%;
    height: 100%;
  }
  
  .bubble {
    position: absolute;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.3));
    border-radius: 50%;
    animation: bubbleFloat 2s ease-in-out infinite;
  }
  
  .clothes-item {
    position: absolute;
    width: 40px;
    height: 20px;
    border-radius: 10px;
    animation: clothesSwirl 4s linear infinite;
  }
  
  .cockpit-panel {
    position: absolute;
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    border: 2px solid #3b82f6;
    border-radius: 12px;
    padding: 16px;
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    animation: panelGlow 2s ease-in-out infinite alternate;
  }
  
  @keyframes drumRotate {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(5deg); }
    75% { transform: rotate(-5deg); }
  }
  
  @keyframes waterSlosh {
    0%, 100% { transform: translateX(0) rotate(0deg); }
    25% { transform: translateX(-10px) rotate(-2deg); }
    75% { transform: translateX(10px) rotate(2deg); }
  }
  
  @keyframes bubbleFloat {
    0% { transform: translateY(0) scale(0.8); opacity: 0.7; }
    50% { transform: translateY(-20px) scale(1); opacity: 1; }
    100% { transform: translateY(-40px) scale(0.6); opacity: 0; }
  }
  
  @keyframes clothesSwirl {
    0% { transform: rotate(0deg) translateX(60px) rotate(0deg); }
    100% { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
  }
  
  @keyframes panelGlow {
    0% { box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(59, 130, 246, 0.3); }
    100% { box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(59, 130, 246, 0.6); }
  }
`;

const brands = [
  "Speed Queen", "Huebsch", "Wascomat", "Continental", "Milnor", "Pellerin", 
  "Maytag", "Whirlpool", "Electrolux", "Primus", "IPSO", "Crossover", "Dexter", "UniMac"
];

const errorCodes = {
  "Speed Queen": {
    "E01": "Door lock error - Check door alignment and latch mechanism",
    "E02": "Water fill timeout - Inspect water valves and pressure",
    "E03": "Drain pump error - Check drain pump and filter",
    "E04": "Imbalance error - Redistribute load and check shock absorbers",
    "E05": "Temperature sensor fault - Replace thermistor"
  },
  "Huebsch": {
    "F01": "Motor control error - Check motor connections and control board",
    "F02": "Heating element fault - Test element resistance and wiring",
    "F03": "Water level sensor error - Clean pressure switch and hoses",
    "F04": "Door switch malfunction - Replace door interlock switch"
  }
};

export default function ServiceGuyAICockpit() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [diagnosisStep, setDiagnosisStep] = useState(0);
  const [isWashing, setIsWashing] = useState(true);
  const [diagnosisResults, setDiagnosisResults] = useState<any>(null);
  const [repairInstructions, setRepairInstructions] = useState<any[]>([]);
  const [showManuals, setShowManuals] = useState(false);

  useEffect(() => {
    // Add CSS animation styles
    const style = document.createElement('style');
    style.textContent = washingMachineAnimation;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const diagnoseIssueMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/service-guy/diagnose", data);
      return response.json();
    },
    onSuccess: (data) => {
      setDiagnosisResults(data);
      setRepairInstructions(data.repairInstructions || []);
      setDiagnosisStep(1);
      toast({
        title: "Diagnosis Complete",
        description: `Found ${data.causes?.length || 0} potential causes`,
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Diagnosis Error",
        description: error.message || "Failed to diagnose issue",
        variant: "destructive",
      });
    }
  });

  const handleDiagnosis = () => {
    if (!selectedBrand || !issueDescription) {
      toast({
        title: "Missing Information",
        description: "Please select brand and describe the issue",
        variant: "destructive",
      });
      return;
    }

    diagnoseIssueMutation.mutate({
      brand: selectedBrand,
      model: selectedModel,
      issue: issueDescription,
      errorCode: errorCode
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCAxMzAsIDI0NiwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CjwvcGF0dGVybj4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPgo8L3N2Zz4=')] opacity-20"></div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Service Guy AI Diagnostic Cockpit
          </h1>
          <p className="text-xl text-blue-200">
            Immersive commercial laundry equipment diagnostics and repair guidance
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 min-h-[600px]">
            
            {/* Left Panel - Machine Selection */}
            <div className="space-y-6">
              <Card className="cockpit-panel relative border-blue-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-300">
                    <Settings className="h-5 w-5" />
                    Machine Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-blue-200">Equipment Brand</Label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger className="bg-slate-700 border-blue-500 text-white">
                        <SelectValue placeholder="Select brand..." />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-blue-500">
                        {brands.map((brand) => (
                          <SelectItem key={brand} value={brand} className="text-white hover:bg-slate-700">
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-blue-200">Model Number</Label>
                    <Input
                      placeholder="e.g., SC60BC2OU60001"
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="bg-slate-700 border-blue-500 text-white placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <Label className="text-blue-200">Error Code (if any)</Label>
                    <Input
                      placeholder="e.g., E01, F02"
                      value={errorCode}
                      onChange={(e) => setErrorCode(e.target.value)}
                      className="bg-slate-700 border-blue-500 text-white placeholder-slate-400"
                    />
                  </div>

                  {selectedBrand && errorCode && errorCodes[selectedBrand as keyof typeof errorCodes]?.[errorCode] && (
                    <div className="bg-blue-900/50 border border-blue-500 rounded-lg p-3">
                      <p className="text-sm text-blue-200 font-medium">Error Code Reference:</p>
                      <p className="text-xs text-blue-100 mt-1">
                        {errorCodes[selectedBrand as keyof typeof errorCodes][errorCode]}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="cockpit-panel border-yellow-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-300">
                    <AlertTriangle className="h-5 w-5" />
                    Issue Description
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Describe the problem in detail: What symptoms are you experiencing? When did it start? Any unusual sounds, error messages, or performance issues?"
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    rows={6}
                    className="bg-slate-700 border-yellow-500 text-white placeholder-slate-400 resize-none"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Center - Animated Washing Machine */}
            <div className="flex items-center justify-center">
              <div className="washing-machine relative">
                <div className="machine-drum">
                  <div className="soapy-water">
                    <div className="soap-bubbles">
                      {[...Array(15)].map((_, i) => (
                        <div
                          key={i}
                          className="bubble"
                          style={{
                            width: `${Math.random() * 20 + 10}px`,
                            height: `${Math.random() * 20 + 10}px`,
                            left: `${Math.random() * 80 + 10}%`,
                            top: `${Math.random() * 60 + 20}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${Math.random() * 2 + 2}s`
                          }}
                        />
                      ))}
                    </div>
                    
                    {/* Clothes items */}
                    <div
                      className="clothes-item bg-red-400"
                      style={{ 
                        top: '40%', 
                        left: '50%',
                        animationDelay: '0s',
                        transform: 'translate(-50%, -50%)'
                      }}
                    />
                    <div
                      className="clothes-item bg-blue-400"
                      style={{ 
                        top: '60%', 
                        left: '50%',
                        animationDelay: '1s',
                        transform: 'translate(-50%, -50%)'
                      }}
                    />
                    <div
                      className="clothes-item bg-green-400"
                      style={{ 
                        top: '50%', 
                        left: '50%',
                        animationDelay: '2s',
                        transform: 'translate(-50%, -50%)'
                      }}
                    />
                  </div>
                </div>

                {/* Machine Controls */}
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                  <Button
                    onClick={() => setIsWashing(!isWashing)}
                    className={`${isWashing ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
                  >
                    {isWashing ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isWashing ? 'Pause' : 'Start'} Cycle
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Panel - Diagnosis & Actions */}
            <div className="space-y-6">
              <Card className="cockpit-panel border-green-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-300">
                    <Wrench className="h-5 w-5" />
                    Diagnostic Center
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    onClick={handleDiagnosis}
                    disabled={diagnoseIssueMutation.isPending || !selectedBrand || !issueDescription}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    {diagnoseIssueMutation.isPending ? (
                      <>
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Start Diagnosis
                      </>
                    )}
                  </Button>

                  {diagnosisResults && (
                    <div className="space-y-3">
                      <div className="bg-green-900/50 border border-green-500 rounded-lg p-3">
                        <h4 className="font-semibold text-green-300 mb-2">Probable Causes:</h4>
                        <div className="space-y-2">
                          {diagnosisResults.causes?.map((cause: string, index: number) => (
                            <div key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                              <span className="text-sm text-green-100">{cause}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Button 
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          onClick={() => setShowManuals(!showManuals)}
                        >
                          <Book className="h-4 w-4 mr-2" />
                          {showManuals ? 'Hide' : 'View'} Service Manual
                        </Button>
                        
                        {diagnosisResults.estimatedRepairCost && (
                          <div className="bg-green-900/50 border border-green-500 rounded-lg p-3 text-center">
                            <p className="text-sm text-green-300">Estimated Repair Cost</p>
                            <p className="text-lg font-bold text-green-100">{diagnosisResults.estimatedRepairCost}</p>
                            <p className="text-xs text-green-400">vs. $500-800 technician cost</p>
                          </div>
                        )}
                        
                        {diagnosisResults.savedUntil && (
                          <div className="bg-blue-900/50 border border-blue-500 rounded-lg p-2">
                            <p className="text-xs text-blue-200">
                              Instructions saved until: {new Date(diagnosisResults.savedUntil).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="cockpit-panel border-purple-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-300">
                    <ShoppingCart className="h-5 w-5" />
                    Parts & Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {repairInstructions.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-purple-300">Required Parts:</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {repairInstructions.flatMap(instruction => instruction.parts || []).map((part: string, index: number) => (
                          <Button 
                            key={index} 
                            variant="outline" 
                            size="sm" 
                            className="border-purple-500 text-purple-300 hover:bg-purple-900/50 text-xs"
                            onClick={() => {
                              toast({
                                title: "Part Selected",
                                description: `${part} added to parts list`,
                                variant: "default",
                              });
                            }}
                          >
                            {part}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Order All Parts
                  </Button>
                  
                  {diagnosisResults?.toolsRequired && (
                    <div className="bg-purple-900/50 border border-purple-500 rounded-lg p-3">
                      <h4 className="text-sm font-semibold text-purple-300 mb-2">Tools Required:</h4>
                      <ul className="text-xs text-purple-100 space-y-1">
                        {diagnosisResults.toolsRequired.map((tool: string, index: number) => (
                          <li key={index} className="flex items-center gap-2">
                            <Wrench className="h-3 w-3" />
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Step-by-Step Repair Instructions */}
          {repairInstructions.length > 0 && (
            <div className="col-span-full mt-8">
              <Card className="cockpit-panel border-amber-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-300">
                    <Wrench className="h-5 w-5" />
                    Step-by-Step Repair Instructions
                  </CardTitle>
                  <CardDescription className="text-amber-200">
                    Professional repair guidance with part numbers and timing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="instructions" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-slate-700">
                      <TabsTrigger value="instructions" className="text-white">Repair Steps</TabsTrigger>
                      <TabsTrigger value="maintenance" className="text-white">Preventative Maintenance</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="instructions" className="space-y-4 mt-6">
                      {repairInstructions.map((instruction, index) => (
                        <div key={index} className="border border-amber-500 rounded-lg p-4 bg-amber-900/20">
                          <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center font-bold text-white">
                              {instruction.step}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-amber-300 mb-2">{instruction.title}</h4>
                              <p className="text-amber-100 mb-3">{instruction.description}</p>
                              
                              {instruction.parts.length > 0 && (
                                <div className="mb-3">
                                  <p className="text-xs font-medium text-amber-300 mb-2">Required Parts:</p>
                                  <div className="space-y-1">
                                    {instruction.parts.map((part: string, partIndex: number) => (
                                      <Button
                                        key={partIndex}
                                        variant="outline"
                                        size="sm"
                                        className="mr-2 mb-1 border-amber-500 text-amber-300 hover:bg-amber-900/50 text-xs"
                                        onClick={() => {
                                          toast({
                                            title: "Part Added",
                                            description: `${part} added to order list`,
                                            variant: "default",
                                          });
                                        }}
                                      >
                                        <ShoppingCart className="h-3 w-3 mr-1" />
                                        {part}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              <div className="flex items-center gap-4 text-xs text-amber-200">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {instruction.estimatedTime}
                                </span>
                                {diagnosisResults?.difficultyLevel && index === 0 && (
                                  <span className="flex items-center gap-1">
                                    <AlertTriangle className="h-3 w-3" />
                                    {diagnosisResults.difficultyLevel}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </TabsContent>
                    
                    <TabsContent value="maintenance" className="space-y-4 mt-6">
                      {diagnosisResults?.preventativeMaintenance && (
                        <div className="space-y-3">
                          <h4 className="font-semibold text-amber-300 mb-4">Recommended Maintenance Schedule</h4>
                          {diagnosisResults.preventativeMaintenance.map((item: string, index: number) => (
                            <div key={index} className="flex items-start gap-3 p-3 border border-amber-500 rounded-lg bg-amber-900/20">
                              <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                              <span className="text-amber-100">{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Service Manual Display */}
          {showManuals && diagnosisResults && (
            <div className="col-span-full mt-8">
              <Card className="cockpit-panel border-indigo-500 bg-slate-800/80 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-indigo-300">
                    <Book className="h-5 w-5" />
                    Service Manual - {diagnosisResults.brand} {diagnosisResults.model}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-indigo-900/50 border border-indigo-500 rounded-lg p-6">
                    <h4 className="font-semibold text-indigo-300 mb-4">Error Code Reference</h4>
                    <div className="space-y-3">
                      <div className="border border-indigo-400 rounded p-3">
                        <p className="font-medium text-indigo-200">Error Code: {diagnosisResults.errorCode}</p>
                        <p className="text-indigo-100 mt-1">
                          Common causes include door lock mechanism failure, wiring harness issues, 
                          or control board communication errors. Follow diagnosis steps to isolate the problem.
                        </p>
                      </div>
                      <div className="border border-indigo-400 rounded p-3">
                        <p className="font-medium text-indigo-200">Troubleshooting Sequence:</p>
                        <ol className="list-decimal list-inside text-indigo-100 mt-2 space-y-1">
                          <li>Visual inspection of door seal and latch</li>
                          <li>Test door lock electrical continuity</li>
                          <li>Check control board error codes</li>
                          <li>Verify proper water pressure and temperature</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}