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
          partNumber: "Contact LaundryIQ for part numbers",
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
        solution: "Please check your internet connection and try again, or contact LaundryIQ support",
        parts: [],
        steps: ["Check internet connection", "Refresh page and try again", "Contact LaundryIQ if problem persists"],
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black relative overflow-hidden">
      {/* Cockpit Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
        backgroundSize: '100px 100px'
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        {/* Cockpit Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            {/* Animated Rings */}
            <div className="absolute -inset-4 rounded-full border-2 border-blue-400/30 animate-spin"></div>
            <div className="absolute -inset-8 rounded-full border border-purple-400/20 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }}></div>
            
            <div className="flex items-center justify-center mb-6 relative z-10">
              <img src={serviceGuyLogo} alt="Service Guy AI" className="w-20 h-20 mr-6 drop-shadow-2xl logo-no-bg-dark" />
              <div className="relative">
                <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent tracking-tight">
                  DIAGNOSTIC COCKPIT
                </h1>
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-400 rounded-full animate-ping shadow-lg shadow-green-400/50"></div>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-2xl text-blue-200 font-semibold mb-2">TAKE CONTROL • DIAGNOSE • REPAIR</p>
            <p className="text-lg text-gray-300">AI-Powered Equipment Command Center</p>
          </div>
          
          {/* Mission Control Status Bar */}
          <div className="mt-8 bg-black/40 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto border border-blue-500/30">
            <div className="grid grid-cols-4 gap-6 text-center">
              <div className="relative">
                <div className="w-3 h-3 bg-green-400 rounded-full mx-auto mb-2 animate-pulse shadow-lg shadow-green-400/50"></div>
                <div className="text-green-400 font-bold text-sm">AI ENGINE</div>
                <div className="text-white text-xs">ONLINE</div>
              </div>
              <div className="relative">
                <div className="w-3 h-3 bg-blue-400 rounded-full mx-auto mb-2 animate-pulse shadow-lg shadow-blue-400/50"></div>
                <div className="text-blue-400 font-bold text-sm">DATABASE</div>
                <div className="text-white text-xs">CONNECTED</div>
              </div>
              <div className="relative">
                <div className="w-3 h-3 bg-purple-400 rounded-full mx-auto mb-2 animate-pulse shadow-lg shadow-purple-400/50"></div>
                <div className="text-purple-400 font-bold text-sm">SENSORS</div>
                <div className="text-white text-xs">ACTIVE</div>
              </div>
              <div className="relative">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mx-auto mb-2 animate-pulse shadow-lg shadow-yellow-400/50"></div>
                <div className="text-yellow-400 font-bold text-sm">REPAIR MODE</div>
                <div className="text-white text-xs">READY</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Cockpit Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Left Panel - Equipment Selection */}
          <div className="lg:col-span-1">
            <Card className="bg-black/40 backdrop-blur-sm border-blue-500/30 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-white flex items-center">
                  <Wrench className="mr-3 h-6 w-6 text-blue-400" />
                  EQUIPMENT TARGETING
                </CardTitle>
                <div className="h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Equipment Type Selector */}
                <div className="space-y-3">
                  <label className="text-blue-200 font-semibold text-sm uppercase tracking-wide">TARGET TYPE</label>
                  <Select value={equipmentType} onValueChange={setEquipmentType}>
                    <SelectTrigger className="bg-gray-900/50 border-blue-500/50 text-white h-12 text-base">
                      <SelectValue placeholder="Select Equipment" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-blue-500/50">
                      <SelectItem value="washer" className="text-white hover:bg-blue-500/20">🔄 Commercial Washer</SelectItem>
                      <SelectItem value="dryer" className="text-white hover:bg-blue-500/20">🔥 Commercial Dryer</SelectItem>
                      <SelectItem value="folder" className="text-white hover:bg-blue-500/20">📋 Folder Unit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Brand Selector */}
                <div className="space-y-3">
                  <label className="text-blue-200 font-semibold text-sm uppercase tracking-wide">MANUFACTURER</label>
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger className="bg-gray-900/50 border-blue-500/50 text-white h-12 text-base">
                      <SelectValue placeholder="Select Brand" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-blue-500/50">
                      {equipmentBrands[equipmentType]?.map((brand) => (
                        <SelectItem key={brand} value={brand} className="text-white hover:bg-blue-500/20">
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Model Selector */}
                <div className="space-y-3">
                  <label className="text-blue-200 font-semibold text-sm uppercase tracking-wide">MODEL SERIES</label>
                  <Select value={selectedModel} onValueChange={setSelectedModel} disabled={!selectedBrand}>
                    <SelectTrigger className="bg-gray-900/50 border-blue-500/50 text-white h-12 text-base disabled:opacity-50">
                      <SelectValue placeholder="Select Model" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-blue-500/50">
                      {equipmentModels[selectedBrand]?.map((model) => (
                        <SelectItem key={model} value={model} className="text-white hover:bg-blue-500/20">
                          {model}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Equipment Status Display */}
                {selectedBrand && selectedModel && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-lg border border-green-500/30">
                    <div className="text-green-400 font-bold text-sm mb-2">TARGET ACQUIRED</div>
                    <div className="text-white font-semibold">{selectedBrand} {selectedModel}</div>
                    <div className="text-gray-300 text-sm">{equipmentType.charAt(0).toUpperCase() + equipmentType.slice(1)} Unit</div>
                  </div>
                )}
                
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - Problem Analysis */}
          <div className="lg:col-span-1">
            <Card className="bg-black/40 backdrop-blur-sm border-red-500/30 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-white flex items-center">
                  <AlertTriangle className="mr-3 h-6 w-6 text-red-400" />
                  ISSUE ANALYSIS
                </CardTitle>
                <div className="h-1 bg-gradient-to-r from-red-400 to-orange-400 rounded-full"></div>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div className="space-y-3">
                  <label className="text-red-200 font-semibold text-sm uppercase tracking-wide">DESCRIBE THE MALFUNCTION</label>
                  <Textarea
                    value={problemDescription}
                    onChange={(e) => setProblemDescription(e.target.value)}
                    placeholder="Equipment not starting, unusual noises, error codes, performance issues..."
                    className="bg-gray-900/50 border-red-500/50 text-white placeholder:text-gray-400 min-h-[120px] resize-none text-base"
                  />
                </div>

                {/* AI Analysis Preview */}
                {problemDescription.length > 10 && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-yellow-900/30 to-red-900/30 rounded-lg border border-yellow-500/30">
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                      <div className="text-yellow-400 font-bold text-sm">AI PRE-ANALYSIS</div>
                    </div>
                    <div className="text-white text-sm">
                      {problemDescription.toLowerCase().includes('leak') && 'Potential water system failure detected'}
                      {problemDescription.toLowerCase().includes('noise') && 'Mechanical component wear indicated'}
                      {problemDescription.toLowerCase().includes('start') && 'Electrical system malfunction likely'}
                      {problemDescription.toLowerCase().includes('heat') && 'Heating element or gas valve issue suspected'}
                      {!problemDescription.toLowerCase().match(/(leak|noise|start|heat)/) && 'Ready for comprehensive diagnostic scan'}
                    </div>
                  </div>
                )}

              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Command Center */}
          <div className="lg:col-span-1">
            <Card className="bg-black/40 backdrop-blur-sm border-green-500/30 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-white flex items-center">
                  <Zap className="mr-3 h-6 w-6 text-green-400" />
                  COMMAND CENTER
                </CardTitle>
                <div className="h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Diagnostic Button */}
                <Button
                  onClick={handleDiagnose}
                  disabled={!selectedBrand || !selectedModel || !problemDescription || isAnalyzing}
                  className="w-full h-16 text-xl font-black bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-700 text-white shadow-2xl transform hover:scale-105 transition-all duration-200"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                      ANALYZING...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Search className="mr-3 h-6 w-6" />
                      INITIATE SCAN
                    </div>
                  )}
                </Button>

                {/* System Status */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg">
                    <span className="text-gray-300">Equipment Lock</span>
                    <div className={`w-3 h-3 rounded-full ${selectedBrand && selectedModel ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg">
                    <span className="text-gray-300">Problem Analysis</span>
                    <div className={`w-3 h-3 rounded-full ${problemDescription.length > 10 ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg">
                    <span className="text-gray-300">AI Ready</span>
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full border-blue-500/50 text-blue-400 hover:bg-blue-500/20">
                    📋 View Maintenance Log
                  </Button>
                  <Button variant="outline" className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/20">
                    📞 Contact Technician
                  </Button>
                </div>

              </CardContent>
            </Card>
          </div>
        
        {/* Diagnostic Results - Mission Control Style */}
        {diagnosticResults.length > 0 && (
          <div className="mt-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-black text-white mb-4 flex items-center justify-center">
                <Target className="mr-4 h-10 w-10 text-green-400" />
                DIAGNOSTIC COMPLETE
                <Target className="ml-4 h-10 w-10 text-green-400" />
              </h2>
              <div className="h-1 w-32 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mx-auto"></div>
            </div>
            
            <div className="space-y-8">
              {diagnosticResults.map((result, index) => (
                <DiagnosticResultPanel key={index} result={result} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// Diagnostic Result Panel Component with Parts Ordering
const DiagnosticResultPanel = ({ result }: { result: any }) => {
  const [showPartsStore, setShowPartsStore] = useState(false);
  const [emergencyCall, setEmergencyCall] = useState(false);

  return (
    <div className="relative">
      {/* Animated Border */}
      <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 rounded-2xl blur opacity-30 animate-pulse"></div>
      
      <Card className="relative bg-black/60 backdrop-blur-sm border-0 overflow-hidden shadow-2xl">
        {/* Status Bar */}
        <div className="h-2 bg-gradient-to-r from-green-500 to-blue-500"></div>
        
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full mr-4 animate-pulse bg-green-400"></div>
              <CardTitle className="text-2xl font-bold text-white">
                {result.issue || "Equipment Diagnosis Complete"}
              </CardTitle>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-green-500 text-white font-bold px-4 py-2">
                RESOLVED
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Main Analysis */}
          <div className="bg-gray-900/50 rounded-xl p-6">
            <h3 className="text-blue-400 font-bold mb-3 uppercase tracking-wide">DIAGNOSIS</h3>
            <p className="text-white text-lg leading-relaxed">
              {result.solution || "Professional diagnosis complete with recommended repair actions."}
            </p>
          </div>

          {/* Parts Ordering Section */}
          <div className="bg-gray-900/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-purple-400 font-bold uppercase tracking-wide flex items-center">
                <Package className="mr-2 h-5 w-5" />
                PARTS ORDERING CENTER
              </h3>
              <Button
                onClick={() => setShowPartsStore(!showPartsStore)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-4 py-2"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                {showPartsStore ? 'Hide Store' : 'Open Parts Store'}
              </Button>
            </div>

            {showPartsStore && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Mock parts based on diagnosis */}
                  <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">Water Inlet Valve</h4>
                      <div className="text-green-400 font-bold">$47.99</div>
                    </div>
                    <div className="text-gray-400 text-sm mb-3">Part #: W10404050</div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="bg-green-500 hover:bg-green-600 text-white flex-1"
                        onClick={() => window.open('https://www.appliancepartspros.com/whirlpool-water-inlet-valve-w10404050.html', '_blank')}
                      >
                        <ExternalLink className="mr-1 h-3 w-3" />
                        Buy Now
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-blue-500/50 text-blue-400"
                      >
                        Compare Prices
                      </Button>
                    </div>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">Drive Belt</h4>
                      <div className="text-green-400 font-bold">$23.50</div>
                    </div>
                    <div className="text-gray-400 text-sm mb-3">Part #: W10006384</div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="bg-green-500 hover:bg-green-600 text-white flex-1"
                        onClick={() => window.open('https://www.searspartsdirect.com/product/w10006384', '_blank')}
                      >
                        <ExternalLink className="mr-1 h-3 w-3" />
                        Buy Now
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-blue-500/50 text-blue-400"
                      >
                        Compare Prices
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Price Comparison Tools */}
                <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-4 border border-blue-500/30">
                  <h4 className="text-blue-400 font-bold mb-3">💰 COST-EFFECTIVE SOLUTIONS</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-white font-semibold">OEM Parts</div>
                      <div className="text-green-400">$71.49</div>
                      <div className="text-gray-400 text-xs">Guaranteed fit</div>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Compatible</div>
                      <div className="text-yellow-400">$52.99</div>
                      <div className="text-gray-400 text-xs">90-day warranty</div>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Refurbished</div>
                      <div className="text-blue-400">$38.75</div>
                      <div className="text-gray-400 text-xs">30-day warranty</div>
                    </div>
                  </div>
                </div>

                {/* Emergency Parts Rush Order */}
                <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-lg p-4 border border-red-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-red-400 font-bold">🚨 EMERGENCY RUSH ORDER</h4>
                      <p className="text-gray-300 text-sm">Same-day delivery available for critical repairs</p>
                    </div>
                    <Button className="bg-red-500 hover:bg-red-600 text-white font-bold">
                      Rush Order (+$25)
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Emergency Human Support */}
          <div className="bg-gradient-to-r from-yellow-900/30 to-red-900/30 rounded-xl p-6 border border-yellow-500/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-yellow-400 font-bold uppercase tracking-wide flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                EMERGENCY TECHNICIAN SUPPORT
              </h3>
              {emergencyCall && (
                <div className="flex items-center text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  CONNECTED
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-gray-300 text-sm">
                  Can't find the solution? Our certified technicians are standing by 24/7 
                  to provide immediate human assistance.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                    <span className="text-gray-300">Average response: 2 minutes</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                    <span className="text-gray-300">Remote video diagnostics</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                    <span className="text-gray-300">30+ years experience</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => {
                    setEmergencyCall(true);
                    window.open('tel:+1-800-TLFG-911', '_self');
                  }}
                  className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-black text-lg py-4"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  CALL NOW: 1-800-TLFG-911
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/20"
                  onClick={() => window.open('mailto:emergency@thelaundromatfb.com?subject=URGENT: Equipment Failure&body=Diagnostic ID: ' + (result.diagnosticId || 'N/A'), '_blank')}
                >
                  📧 Emergency Email Support
                </Button>

                <div className="text-center">
                  <div className="text-yellow-400 font-bold text-lg">$75/call</div>
                  <div className="text-gray-400 text-xs">Credit applied to repair cost</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold px-6">
              📋 Generate Work Order
            </Button>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-6">
              📧 Email Full Report
            </Button>
            <Button 
              variant="outline" 
              className="border-blue-500/50 text-blue-400 hover:bg-blue-500/20"
              onClick={() => window.open('https://thelaundromatfinancialgroup.com/service-guy-demo', '_blank')}
            >
              🎥 Schedule Remote Session
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
              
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