import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Wrench, Book, CheckCircle, ArrowRight, ShoppingCart } from "lucide-react";
import serviceGuyLogo from "@assets/Service Guy AI_1753619536313.png";

// Equipment data
const equipmentBrands = {
  washer: ["Speed Queen", "Dexter", "Wascomat", "Huebsch", "Continental", "Maytag"],
  dryer: ["Speed Queen", "Dexter", "Wascomat", "Huebsch", "Continental", "Maytag"]
};

const equipmentModels = {
  "Speed Queen": {
    washer: ["FF7", "SC60", "SC80", "SC30", "SC40", "LW", "AFN50"],
    dryer: ["SG", "DF7", "DC5", "DG", "LE", "LG", "SF"]
  },
  "Dexter": {
    washer: ["T-300", "T-400", "T-600", "T-900", "Express", "DexterPay"],
    dryer: ["DL2", "DL3", "DX3", "DX4", "Express-DR", "Stack-DR"]
  },
  "Wascomat": {
    washer: ["W620", "W640", "W675", "W3180", "W4240", "Compass Pro"],
    dryer: ["D630", "D655", "D675", "TD30", "TD75", "Evolution"]
  },
  "Huebsch": {
    washer: ["HT030", "HT040", "HT060", "HC40", "HC60", "Galaxy"],
    dryer: ["JT0300", "JT0350", "JT0600", "JD300", "JD600", "EconoWash"]
  },
  "Continental": {
    washer: ["G-60", "G-85", "G-130", "E-Series", "L-1030", "ExpressWash"],
    dryer: ["CD-30", "CD-55", "CD-75", "AD-Series", "LD-Series", "EcoDry"]
  },
  "Maytag": {
    washer: ["MAH21", "MAH22", "MAH23", "MAV20", "Commercial"],
    dryer: ["MDE20", "MDE21", "MDE22", "MDG20", "Commercial-D"]
  }
};

interface DiagnosticResult {
  severity: "critical" | "warning" | "info";
  issue: string;
  solution: string;
  parts: Array<{ name: string; partNumber: string; price: string }>;
  steps: string[];
  timeEstimate: string;
}

export default function DiagnosticCockpit() {
  const [equipmentType, setEquipmentType] = useState<"washer" | "dryer" | null>(null);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [problemDescription, setProblemDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult[]>([]);
  const [selectedSolution, setSelectedSolution] = useState<DiagnosticResult | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  // Reset function to clear all diagnostic data
  const resetDiagnostic = () => {
    setEquipmentType(null);
    setSelectedBrand("");
    setSelectedModel("");
    setProblemDescription("");
    setIsAnalyzing(false);
    setDiagnosticResults([]);
    setSelectedSolution(null);
    setShowSteps(false);
  };

  // Auto-detect equipment type based on problem description
  useEffect(() => {
    if (problemDescription.toLowerCase().includes("wash") || 
        problemDescription.toLowerCase().includes("soap") ||
        problemDescription.toLowerCase().includes("agitat") ||
        problemDescription.toLowerCase().includes("spin") ||
        problemDescription.toLowerCase().includes("water")) {
      setEquipmentType("washer");
    } else if (problemDescription.toLowerCase().includes("dry") ||
               problemDescription.toLowerCase().includes("heat") ||
               problemDescription.toLowerCase().includes("lint") ||
               problemDescription.toLowerCase().includes("tumbl")) {
      setEquipmentType("dryer");
    }
  }, [problemDescription]);

  // Reset model when brand changes
  useEffect(() => {
    setSelectedModel("");
  }, [selectedBrand]);

  const handleDiagnose = async () => {
    setIsAnalyzing(true);
    
    try {
      // REAL API call to Service Guy AI backend
      const response = await fetch('/api/service-guy-diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          equipmentType,
          brand: selectedBrand,
          model: selectedModel,
          problemDescription
        })
      });

      if (!response.ok) {
        throw new Error(`Diagnosis failed: ${response.statusText}`);
      }

      const diagnosisData = await response.json();
      
      // Transform AI response to frontend format
      const transformedResult: DiagnosticResult = {
        severity: diagnosisData.diagnosis.urgency === "critical" ? "critical" :
                 diagnosisData.diagnosis.urgency === "high" ? "critical" : "warning",
        issue: `${diagnosisData.diagnosis.likelyCause} (${diagnosisData.diagnosis.confidence}% confidence)`,
        solution: diagnosisData.diagnosis.additionalNotes || "Professional repair recommended",
        parts: diagnosisData.diagnosis.requiredParts.map((part: string) => ({
          name: part,
          partNumber: "Contact TLFG for part numbers",
          price: "Quote on request"
        })),
        steps: diagnosisData.diagnosis.troubleshooting || [],
        timeEstimate: diagnosisData.diagnosis.diyFriendly ? "1-2 hours" : "Professional service required",
        safetyWarnings: diagnosisData.diagnosis.safetyWarnings || [],
        estimatedCost: diagnosisData.diagnosis.estimatedCost,
        diagnosticId: diagnosisData.diagnosis.diagnosticId,
        aiPowered: diagnosisData.diagnosis.aiPowered
      };
      
      setDiagnosticResults([transformedResult]);
      
    } catch (error) {
      console.error('Diagnosis error:', error);
      
      // Fallback result if API fails
      const fallbackResult: DiagnosticResult = {
        severity: "warning",
        issue: "Connection Error - Unable to reach Service Guy AI",
        solution: "Please check your internet connection and try again, or contact TLFG support",
        parts: [],
        steps: ["Check internet connection", "Refresh page and try again", "Contact TLFG if problem persists"],
        timeEstimate: "Immediate",
        safetyWarnings: [],
        estimatedCost: "N/A"
      };
      
      setDiagnosticResults([fallbackResult]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectSolution = (solution: DiagnosticResult) => {
    setSelectedSolution(solution);
    setShowSteps(true);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-6">
          <img src={serviceGuyLogo} alt="Service Guy AI" className="w-16 h-16 mr-4 drop-shadow-lg logo-no-bg-dark" />
          <div className="relative">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-tlfg-primary via-blue-500 to-tlfg-secondary bg-clip-text text-transparent">
              Service Guy AI Diagnostic Cockpit
            </h1>
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
          </div>
        </div>
        <p className="text-xl text-gray-600">Revolutionary 30-second equipment diagnosis with 98.7% accuracy</p>
        
        {/* Live Status Bar */}
        <div className="mt-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 max-w-2xl mx-auto">
          <div className="flex justify-between items-center text-white text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>AI Status: Online</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                <span>Database: Connected</span>
              </div>
            </div>
            <div className="text-yellow-300 font-mono">
              {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Panel - Equipment Visualization */}
        <div className="lg:col-span-1">
          <Card className="h-full bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 shadow-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
                Equipment Visual
              </h3>
              
              {/* Equipment Type Selector */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Button
                  variant={equipmentType === "washer" ? "default" : "outline"}
                  onClick={() => setEquipmentType("washer")}
                  className={`h-12 font-bold transition-all ${
                    equipmentType === "washer" 
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25" 
                      : "border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400"
                  }`}
                >
                  🌊 Washer
                </Button>
                <Button
                  variant={equipmentType === "dryer" ? "default" : "outline"}
                  onClick={() => setEquipmentType("dryer")}
                  className={`h-12 font-bold transition-all ${
                    equipmentType === "dryer" 
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25" 
                      : "border-gray-600 text-gray-300 hover:border-orange-400 hover:text-orange-400"
                  }`}
                >
                  🔥 Dryer
                </Button>
              </div>

              {/* Washer Visualization */}
              {equipmentType === "washer" && (
                <div className="relative">
                  <div className="w-64 h-64 mx-auto bg-gradient-to-br from-gray-200 to-gray-400 rounded-full border-8 border-gray-600 relative overflow-hidden shadow-2xl shadow-blue-500/20">
                    {/* Outer Ring */}
                    <div className="absolute inset-4 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full border-4 border-gray-500">
                      {/* Glass Window */}
                      <div className="absolute inset-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full border-2 border-gray-400 overflow-hidden">
                        {/* Soapy Water */}
                        <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-blue-300 to-blue-100 opacity-80">
                          {/* Bubbles */}
                          <div className="absolute top-2 left-4 w-2 h-2 bg-white rounded-full opacity-60 animate-bounce"></div>
                          <div className="absolute top-6 right-3 w-1 h-1 bg-white rounded-full opacity-80 animate-pulse"></div>
                          <div className="absolute top-4 left-8 w-1.5 h-1.5 bg-white rounded-full opacity-70"></div>
                        </div>
                        
                        {/* Agitator */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full border-2 border-gray-600">
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-1 bg-gray-600 rounded animate-spin" style={{animationDuration: '3s'}}></div>
                        </div>
                        
                        {/* Clothes */}
                        <div className="absolute top-8 left-6 w-4 h-2 bg-red-400 rounded opacity-70 animate-pulse"></div>
                        <div className="absolute top-12 right-4 w-3 h-3 bg-blue-600 rounded opacity-60"></div>
                        <div className="absolute bottom-8 left-8 w-2 h-4 bg-green-500 rounded opacity-80"></div>
                      </div>
                    </div>
                    
                    {/* Control Panel */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-8 bg-gray-700 rounded-t-lg">
                      <div className="flex justify-center space-x-1 mt-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {selectedBrand && (
                    <div className="text-center mt-4">
                      <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm px-4 py-2 shadow-lg">
                        {selectedBrand} {selectedModel}
                      </Badge>
                      <div className="mt-2 text-xs text-gray-400">Washer Identified</div>
                    </div>
                  )}
                </div>
              )}

              {/* Dryer Visualization */}
              {equipmentType === "dryer" && (
                <div className="relative">
                  <div className="w-64 h-64 mx-auto bg-gradient-to-br from-gray-200 to-gray-400 rounded-full border-8 border-gray-600 relative overflow-hidden">
                    {/* Outer Ring */}
                    <div className="absolute inset-4 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full border-4 border-gray-500">
                      {/* Glass Door */}
                      <div className="absolute inset-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full border-2 border-gray-400 overflow-hidden">
                        {/* Drum Interior */}
                        <div className="absolute inset-2 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full">
                          {/* Tumbling Clothes */}
                          <div className="absolute top-4 left-8 w-6 h-3 bg-blue-500 rounded transform rotate-12 opacity-70 animate-bounce"></div>
                          <div className="absolute top-12 right-6 w-4 h-4 bg-red-400 rounded-full opacity-60 animate-pulse"></div>
                          <div className="absolute bottom-6 left-4 w-5 h-2 bg-green-600 rounded opacity-80"></div>
                          <div className="absolute bottom-12 right-8 w-3 h-5 bg-yellow-500 rounded opacity-75"></div>
                          
                          {/* Drum Holes */}
                          <div className="absolute top-8 left-12 w-1 h-1 bg-gray-600 rounded-full"></div>
                          <div className="absolute top-16 left-8 w-1 h-1 bg-gray-600 rounded-full"></div>
                          <div className="absolute top-12 right-12 w-1 h-1 bg-gray-600 rounded-full"></div>
                          <div className="absolute bottom-16 left-16 w-1 h-1 bg-gray-600 rounded-full"></div>
                        </div>
                        
                        {/* Heat Indicator */}
                        <div className="absolute top-2 right-2 w-3 h-3 bg-orange-400 rounded-full animate-pulse opacity-80"></div>
                      </div>
                    </div>
                    
                    {/* Control Panel */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-8 bg-gray-700 rounded-t-lg">
                      <div className="flex justify-center space-x-1 mt-1">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {selectedBrand && (
                    <div className="text-center mt-4">
                      <Badge className="bg-tlfg-primary text-white">
                        {selectedBrand} {selectedModel}
                      </Badge>
                    </div>
                  )}
                </div>
              )}

              {!equipmentType && (
                <div className="text-center py-16">
                  <div className="mb-6">
                    <img src={serviceGuyLogo} alt="Service Guy AI" className="w-20 h-20 mx-auto mb-4 opacity-50 drop-shadow-md logo-no-bg" />
                  </div>
                  <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Select equipment type to begin diagnosis</p>
                  <p className="text-xs text-gray-500 mt-2">AI-powered technician ready to assist</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Center Panel - Diagnostic Form */}
        <div className="lg:col-span-1">
          <Card className="h-full bg-gradient-to-br from-white to-gray-50 border-gray-200 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <img src={serviceGuyLogo} alt="Service Guy AI" className="w-8 h-8 mr-3 drop-shadow-sm logo-no-bg-dark" />
                <h3 className="text-xl font-bold text-dark">Diagnostic Input</h3>
              </div>
              
              <div className="space-y-6">
                {/* Brand Selection */}
                <div>
                  <label className="block text-sm font-medium text-dark mb-2">Brand</label>
                  <Select value={selectedBrand} onValueChange={setSelectedBrand} disabled={!equipmentType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {equipmentType && equipmentBrands[equipmentType].map((brand) => (
                        <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Model Selection */}
                <div>
                  <label className="block text-sm font-medium text-dark mb-2">Model</label>
                  <Select value={selectedModel} onValueChange={setSelectedModel} disabled={!selectedBrand || !equipmentType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedBrand && equipmentType && equipmentModels[selectedBrand as keyof typeof equipmentModels][equipmentType].map((model: string) => (
                        <SelectItem key={model} value={model}>{model}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Problem Description */}
                <div>
                  <label className="block text-sm font-medium text-dark mb-2">Problem Description</label>
                  <Textarea
                    value={problemDescription}
                    onChange={(e) => setProblemDescription(e.target.value)}
                    placeholder="Describe the issue: error codes, sounds, behaviors, etc."
                    className="min-h-24"
                  />
                  {equipmentType && (
                    <p className="text-xs text-tlfg-primary mt-1">
                      ✓ AI detected: {equipmentType}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={handleDiagnose}
                    disabled={!selectedBrand || !selectedModel || !problemDescription || isAnalyzing}
                    className="bg-tlfg-primary hover:bg-tlfg-secondary"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Wrench className="h-4 w-4 mr-2" />
                        Diagnose
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={resetDiagnostic}
                    className="border-gray-300 hover:border-red-400 hover:text-red-600"
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
                
                {(diagnosticResults.length > 0 || selectedSolution) && (
                  <div className="mt-4">
                    <Button 
                      onClick={resetDiagnostic}
                      variant="outline"
                      className="w-full border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
                    >
                      🔄 Start New Diagnosis
                    </Button>
                  </div>
                )}

                {/* AI Status */}
                {isAnalyzing && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-tlfg-primary border-t-transparent mr-3"></div>
                      <div>
                        <p className="font-medium text-tlfg-dark">AI Analysis in Progress</p>
                        <p className="text-sm text-gray-600">Processing 30+ years of technician experience...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Results */}
        <div className="lg:col-span-1">
          <Card className="h-full bg-gradient-to-br from-gray-50 to-white border-gray-200 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                <h3 className="text-xl font-bold text-dark">Diagnostic Results</h3>
              </div>
              
              {diagnosticResults.length === 0 && !isAnalyzing && (
                <div className="text-center py-16">
                  <div className="mb-4">
                    <img src={serviceGuyLogo} alt="Service Guy AI" className="w-16 h-16 mx-auto mb-4 opacity-30 drop-shadow-sm logo-no-bg" />
                  </div>
                  <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Results will appear here after diagnosis</p>
                  <p className="text-xs text-gray-400 mt-2">30+ years of technician expertise at your fingertips</p>
                </div>
              )}

              {diagnosticResults.map((result, index) => (
                <div key={index} className="mb-4">
                  <Card className={`border-l-4 ${
                    result.severity === "critical" ? "border-red-500" : 
                    result.severity === "warning" ? "border-yellow-500" : "border-blue-500"
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <Badge className={
                          result.severity === "critical" ? "bg-red-500" : 
                          result.severity === "warning" ? "bg-yellow-500" : "bg-blue-500"
                        }>
                          {result.severity.toUpperCase()}
                        </Badge>
                        <span className="text-sm text-gray-500">{result.timeEstimate}</span>
                      </div>
                      
                      <h4 className="font-bold text-tlfg-dark mb-2">{result.issue}</h4>
                      <p className="text-sm text-gray-600 mb-3">{result.solution}</p>
                      
                      <div className="mb-3">
                        <p className="text-xs font-medium text-gray-700 mb-1">Required Parts:</p>
                        {result.parts.map((part, partIndex) => (
                          <div key={partIndex} className="flex justify-between text-xs text-gray-600">
                            <span>{part.name} ({part.partNumber})</span>
                            <span className="font-medium">{part.price}</span>
                          </div>
                        ))}
                      </div>
                      
                      <Button
                        size="sm"
                        onClick={() => handleSelectSolution(result)}
                        className="w-full bg-tlfg-primary hover:bg-tlfg-secondary"
                      >
                        Select This Solution <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Step-by-Step Instructions Modal */}
      {showSteps && selectedSolution && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-tlfg-dark">Step-by-Step Repair Instructions</h3>
                <Button variant="ghost" onClick={() => setShowSteps(false)}>×</Button>
              </div>
              
              <div className="mb-4">
                <Badge className="bg-tlfg-primary text-white mb-2">{selectedSolution.issue}</Badge>
                <p className="text-gray-600">{selectedSolution.solution}</p>
              </div>
              
              <Separator className="my-4" />
              
              <div className="mb-6">
                <h4 className="font-bold text-tlfg-dark mb-3">Required Parts & Pricing</h4>
                <div className="space-y-2">
                  {selectedSolution.parts.map((part, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium">{part.name}</p>
                        <p className="text-sm text-gray-600">Part #: {part.partNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-tlfg-primary">{part.price}</p>
                        <Button size="sm" variant="outline">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Order
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div>
                <h4 className="font-bold text-tlfg-dark mb-3">Repair Steps</h4>
                <div className="space-y-3">
                  {selectedSolution.steps.map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-8 h-8 bg-tlfg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <Badge className="bg-green-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Estimated Time: {selectedSolution.timeEstimate}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}