import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  AlertTriangle,
  CheckCircle,
  Zap,
  Phone,
  ShoppingCart,
  Wrench,
  Activity,
  Clock,
  DollarSign,
  Truck,
  Shield,
  Star,
  AlertCircle,
  Settings,
  Gauge,
  Wifi,
  Battery,
  Signal
} from "lucide-react";

interface PartSuggestion {
  partNumber: string;
  name: string;
  price: number;
  urgency: "low" | "medium" | "high" | "critical";
  inStock: boolean;
  estimatedDelivery: string;
  description: string;
  compatibility: number;
  warrantyMonths: number;
  supplierRating: number;
}

interface DiagnosticResult {
  issue: string;
  severity: "low" | "medium" | "high" | "critical";
  confidence: number;
  solution: string;
  estimatedCost: number;
  estimatedTime: string;
  preventiveMeasures: string[];
  parts: PartSuggestion[];
}

interface CockpitProps {
  equipmentType: string;
  symptoms: string[];
  onDiagnosisComplete: (result: DiagnosticResult) => void;
}

export function DiagnosticCockpitPremium({ 
  equipmentType, 
  symptoms, 
  onDiagnosisComplete 
}: CockpitProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [showEmergencyContact, setShowEmergencyContact] = useState(false);
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const { toast } = useToast();

  const diagnosticSteps = [
    "Initializing diagnostic protocols...",
    "Analyzing symptom patterns...",
    "Cross-referencing equipment database...",
    "Identifying potential failure points...",
    "Calculating repair probabilities...",
    "Sourcing optimal replacement parts...",
    "Generating comprehensive solution..."
  ];

  useEffect(() => {
    if (isAnalyzing) {
      const stepDuration = 1200;
      diagnosticSteps.forEach((step, index) => {
        setTimeout(() => {
          setCurrentStep(step);
          setProgress(((index + 1) / diagnosticSteps.length) * 100);
        }, index * stepDuration);
      });

      setTimeout(() => {
        const mockResult: DiagnosticResult = {
          issue: "Drive Belt Tension Failure",
          severity: "high",
          confidence: 94,
          solution: "Replace drive belt and inspect pulley alignment. Recommended immediate attention to prevent motor damage.",
          estimatedCost: 245,
          estimatedTime: "2-3 hours",
          preventiveMeasures: [
            "Monthly belt tension inspection",
            "Quarterly pulley alignment check",
            "Annual drive system lubrication"
          ],
          parts: [
            {
              partNumber: "DB-4400-HX",
              name: "Heavy Duty Drive Belt",
              price: 89.99,
              urgency: "high",
              inStock: true,
              estimatedDelivery: "Next Day",
              description: "Premium reinforced drive belt for commercial washers",
              compatibility: 98,
              warrantyMonths: 24,
              supplierRating: 4.8
            },
            {
              partNumber: "TT-9900-ADJ",
              name: "Belt Tension Tool",
              price: 34.99,
              urgency: "medium",
              inStock: true,
              estimatedDelivery: "2-3 Days",
              description: "Professional belt tension adjustment tool",
              compatibility: 100,
              warrantyMonths: 12,
              supplierRating: 4.6
            },
            {
              partNumber: "PL-3300-SET",
              name: "Pulley Alignment Kit",
              price: 159.99,
              urgency: "medium",
              inStock: false,
              estimatedDelivery: "5-7 Days",
              description: "Complete pulley alignment and inspection kit",
              compatibility: 95,
              warrantyMonths: 36,
              supplierRating: 4.9
            }
          ]
        };
        
        setResult(mockResult);
        setIsAnalyzing(false);
        onDiagnosisComplete(mockResult);
        
        toast({
          title: "Diagnosis Complete",
          description: "AI analysis finished with 94% confidence",
        });
      }, diagnosticSteps.length * 1200);
    }
  }, [isAnalyzing, onDiagnosisComplete, toast]);

  const startDiagnosis = () => {
    setIsAnalyzing(true);
    setProgress(0);
    setResult(null);
  };

  const handlePartSelect = (partNumber: string) => {
    setSelectedParts(prev => 
      prev.includes(partNumber) 
        ? prev.filter(p => p !== partNumber)
        : [...prev, partNumber]
    );
  };

  const handleOrderParts = () => {
    if (selectedParts.length === 0) {
      toast({
        title: "No Parts Selected",
        description: "Please select parts to order",
        variant: "destructive"
      });
      return;
    }
    
    const selectedPartDetails = result?.parts.filter(p => selectedParts.includes(p.partNumber));
    const totalCost = selectedPartDetails?.reduce((sum, part) => sum + part.price, 0) || 0;
    
    toast({
      title: "Order Initiated",
      description: `${selectedParts.length} parts ordered for $${totalCost.toFixed(2)}`,
    });
  };

  const handleEmergencyContact = () => {
    setShowEmergencyContact(true);
    toast({
      title: "Emergency Support Activated",
      description: "Connecting you with senior technician...",
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-red-500 bg-red-50 dark:bg-red-950";
      case "high": return "text-orange-500 bg-orange-50 dark:bg-orange-950";
      case "medium": return "text-yellow-500 bg-yellow-50 dark:bg-yellow-950";
      default: return "text-green-500 bg-green-50 dark:bg-green-950";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical": return "bg-red-500";
      case "high": return "bg-orange-500";
      case "medium": return "bg-yellow-500";
      default: return "bg-green-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      {/* Cockpit Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Service Guy AI™ Diagnostic Cockpit</h1>
              <p className="text-blue-300">Premium Equipment Analysis System</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-green-400">
              <Wifi className="w-4 h-4" />
              <span className="text-sm">Connected</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-400">
              <Signal className="w-4 h-4" />
              <span className="text-sm">5G</span>
            </div>
            <div className="flex items-center space-x-2 text-yellow-400">
              <Battery className="w-4 h-4" />
              <span className="text-sm">97%</span>
            </div>
          </div>
        </div>

        {/* System Status Bar */}
        <div className="bg-slate-800/50 rounded-lg p-4 backdrop-blur">
          <div className="grid grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-sm text-gray-300">System Load</div>
                <div className="text-lg font-semibold">12%</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-sm text-gray-300">Response Time</div>
                <div className="text-lg font-semibold">0.8ms</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-sm text-gray-300">Security</div>
                <div className="text-lg font-semibold">Active</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-orange-400" />
              <div>
                <div className="text-sm text-gray-300">Uptime</div>
                <div className="text-lg font-semibold">99.9%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Equipment Info & Controls */}
        <div className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center text-white">
                <Settings className="w-5 h-5 mr-2 text-blue-400" />
                Equipment Profile
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-300">Type</label>
                  <div className="text-white font-medium">{equipmentType}</div>
                </div>
                <div>
                  <label className="text-sm text-gray-300">Reported Symptoms</label>
                  <div className="space-y-1">
                    {symptoms.map((symptom, index) => (
                      <Badge key={index} variant="outline" className="block w-fit text-white border-slate-600">
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <Separator className="my-4 bg-slate-600" />
              
              <div className="space-y-3">
                <Button 
                  onClick={startDiagnosis}
                  disabled={isAnalyzing}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Activity className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Start AI Diagnosis
                    </>
                  )}
                </Button>
                
                <Button 
                  onClick={handleEmergencyContact}
                  variant="outline"
                  className="w-full border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Technician
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact Modal */}
          <AnimatePresence>
            {showEmergencyContact && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              >
                <Card className="bg-slate-800 border-red-500 max-w-md w-full">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Phone className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Emergency Support</h3>
                      <p className="text-gray-300 mb-6">
                        Senior Technician Available 24/7
                      </p>
                      <div className="bg-slate-700 rounded-lg p-4 mb-6">
                        <div className="text-2xl font-bold text-white">1-800-LAUNDRY</div>
                        <div className="text-sm text-gray-300">Priority Line - No Wait Time</div>
                      </div>
                      <Button 
                        onClick={() => setShowEmergencyContact(false)}
                        className="w-full bg-red-600 hover:bg-red-700"
                      >
                        Close
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center Panel - Analysis Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Analysis Progress */}
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 rounded-lg p-6 backdrop-blur border border-slate-700"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-6 h-6 text-blue-400 mr-3 animate-spin" />
                <h3 className="text-lg font-semibold text-white">AI Analysis in Progress</h3>
              </div>
              <Progress value={progress} className="mb-4" />
              <p className="text-blue-300 text-sm">{currentStep}</p>
            </motion.div>
          )}

          {/* Diagnosis Results */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Issue Summary */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${getSeverityColor(result.severity)}`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{result.issue}</h3>
                        <p className="text-gray-300">Confidence: {result.confidence}%</p>
                      </div>
                    </div>
                    <Badge className={getSeverityColor(result.severity)}>
                      {result.severity.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-white mb-2">Recommended Solution</h4>
                    <p className="text-gray-300">{result.solution}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Est. Cost:</span>
                      <span className="font-semibold text-white">${result.estimatedCost}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300">Est. Time:</span>
                      <span className="font-semibold text-white">{result.estimatedTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Parts Ordering System */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-white flex items-center">
                      <ShoppingCart className="w-5 h-5 mr-2 text-green-400" />
                      Recommended Parts
                    </h3>
                    <Button 
                      onClick={handleOrderParts}
                      disabled={selectedParts.length === 0}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Order Selected ({selectedParts.length})
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {result.parts.map((part, index) => (
                      <motion.div
                        key={part.partNumber}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedParts.includes(part.partNumber)
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-slate-600 hover:border-slate-500'
                        }`}
                        onClick={() => handlePartSelect(part.partNumber)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <button className="text-blue-400 font-mono font-semibold hover:text-blue-300">
                                {part.partNumber}
                              </button>
                              <Badge className={`${getUrgencyColor(part.urgency)} text-white text-xs`}>
                                {part.urgency}
                              </Badge>
                              {part.inStock ? (
                                <Badge className="bg-green-500 text-white text-xs">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  In Stock
                                </Badge>
                              ) : (
                                <Badge className="bg-yellow-500 text-white text-xs">
                                  <Clock className="w-3 h-3 mr-1" />
                                  Backorder
                                </Badge>
                              )}
                            </div>
                            
                            <h4 className="font-semibold text-white mb-1">{part.name}</h4>
                            <p className="text-gray-300 text-sm mb-3">{part.description}</p>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <Truck className="w-4 h-4 text-blue-400" />
                                <span className="text-gray-300">{part.estimatedDelivery}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Shield className="w-4 h-4 text-purple-400" />
                                <span className="text-gray-300">{part.warrantyMonths} mo warranty</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span className="text-gray-300">{part.supplierRating}/5</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400" />
                                <span className="text-gray-300">{part.compatibility}% compatible</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-2xl font-bold text-white">${part.price}</div>
                            <div className="text-sm text-gray-300">Each</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Preventive Measures */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white flex items-center mb-4">
                    <Wrench className="w-5 h-5 mr-2 text-yellow-400" />
                    Preventive Maintenance
                  </h3>
                  <div className="space-y-2">
                    {result.preventiveMeasures.map((measure, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300">{measure}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}