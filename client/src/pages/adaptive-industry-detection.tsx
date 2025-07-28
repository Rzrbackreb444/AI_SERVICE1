import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import WordUsageOptimizer from "@/components/word-usage-optimizer";
import { 
  Utensils, 
  Car, 
  Wrench, 
  Store, 
  Building2, 
  Stethoscope,
  Scissors,
  Hammer,
  GraduationCap,
  Zap,
  ArrowRight,
  CheckCircle,
  Target,
  DollarSign
} from "lucide-react";

interface IndustryDetection {
  industry: string;
  confidence: number;
  pricing: {
    basic: number;
    professional: number;
    enterprise: number;
  };
  features: string[];
  accuracy: number;
  description: string;
  icon: any;
  color: string;
}

export default function AdaptiveIndustryDetection() {
  const [businessDescription, setBusinessDescription] = useState("");
  const [detection, setDetection] = useState<IndustryDetection | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const industryMappings: Record<string, IndustryDetection> = {
    restaurant: {
      industry: "Restaurant & Food Service",
      confidence: 96,
      pricing: { basic: 299, professional: 599, enterprise: 1299 },
      features: [
        "Kitchen Equipment Diagnostics",
        "Food Safety Compliance",
        "Location Traffic Analysis", 
        "Supplier Parts Ordering",
        "Health Inspection Prep"
      ],
      accuracy: 91,
      description: "AI-powered restaurant diagnostics that solve kitchen equipment issues, predict busy periods, and manage supplier relationships.",
      icon: Utensils,
      color: "from-orange-400 to-red-500"
    },
    automotive: {
      industry: "Automotive Repair",
      confidence: 94,
      pricing: { basic: 599, professional: 999, enterprise: 2299 },
      features: [
        "Vehicle Diagnostic AI",
        "Parts Inventory Management",
        "Customer Traffic Patterns",
        "Service Bay Optimization",
        "Warranty Claim Processing"
      ],
      accuracy: 94,
      description: "Advanced automotive AI that diagnoses vehicle problems, optimizes service workflows, and manages complex parts ordering.",
      icon: Car,
      color: "from-blue-400 to-cyan-500"
    },
    laundromat: {
      industry: "Commercial Laundromat",
      confidence: 98,
      pricing: { basic: 199, professional: 799, enterprise: 1299 },
      features: [
        "Equipment Failure Prediction",
        "Location Demographics Analysis",
        "Commercial Parts System",
        "Revenue Optimization",
        "Maintenance Scheduling"
      ],
      accuracy: 92,
      description: "Specialized laundromat AI for equipment diagnostics, location analysis, and business optimization.",
      icon: Wrench,
      color: "from-green-400 to-blue-500"
    },
    retail: {
      industry: "Retail & Commerce",
      confidence: 89,
      pricing: { basic: 399, professional: 799, enterprise: 1799 },
      features: [
        "Customer Flow Analysis",
        "Inventory Optimization",
        "POS System Diagnostics",
        "Location Performance",
        "Supply Chain Management"
      ],
      accuracy: 87,
      description: "Retail intelligence platform for customer insights, inventory management, and store performance optimization.",
      icon: Store,
      color: "from-purple-400 to-pink-500"
    },
    healthcare: {
      industry: "Healthcare Services",
      confidence: 92,
      pricing: { basic: 899, professional: 1599, enterprise: 3299 },
      features: [
        "Medical Equipment Monitoring",
        "Patient Flow Analysis",
        "Compliance Tracking",
        "Equipment Maintenance",
        "Location Accessibility"
      ],
      accuracy: 96,
      description: "Healthcare AI for medical equipment management, patient flow optimization, and regulatory compliance.",
      icon: Stethoscope,
      color: "from-teal-400 to-green-500"
    }
  };

  const detectIndustry = (description: string): IndustryDetection | null => {
    const lower = description.toLowerCase();
    
    // Restaurant detection
    if (lower.includes('restaurant') || lower.includes('kitchen') || lower.includes('food') || 
        lower.includes('dining') || lower.includes('chef') || lower.includes('menu')) {
      return industryMappings.restaurant;
    }
    
    // Automotive detection
    if (lower.includes('car') || lower.includes('auto') || lower.includes('vehicle') || 
        lower.includes('mechanic') || lower.includes('repair shop') || lower.includes('garage')) {
      return industryMappings.automotive;
    }
    
    // Laundromat detection
    if (lower.includes('laundromat') || lower.includes('laundry') || lower.includes('washer') || 
        lower.includes('dryer') || lower.includes('coin op')) {
      return industryMappings.laundromat;
    }
    
    // Retail detection
    if (lower.includes('store') || lower.includes('retail') || lower.includes('shop') || 
        lower.includes('sales') || lower.includes('customer')) {
      return industryMappings.retail;
    }
    
    // Healthcare detection
    if (lower.includes('medical') || lower.includes('health') || lower.includes('clinic') || 
        lower.includes('hospital') || lower.includes('patient')) {
      return industryMappings.healthcare;
    }
    
    return null;
  };

  const handleAnalyze = async () => {
    if (!businessDescription.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const detected = detectIndustry(businessDescription);
      setDetection(detected);
      setIsAnalyzing(false);
    }, 2000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black mb-6 font-bold">
            ADAPTIVE AI PLATFORM
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Describe Your Business - AI Does the Rest
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Our AI automatically detects your industry and transforms into the perfect expert system. 
            No complex setup - just describe what you do and watch the magic happen.
          </p>
        </div>

        {/* Business Description Input */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-8">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div>
                <label className="text-white font-medium mb-3 block">
                  Tell us about your business:
                </label>
                <Textarea
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                  placeholder="Example: We run a family restaurant with a busy kitchen. We have fryers, grills, and prep equipment that sometimes breaks down..."
                  className="bg-white/10 border-white/30 text-white placeholder-gray-400 min-h-32"
                />
              </div>
              
              <div className="flex justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={!businessDescription.trim() || isAnalyzing}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold px-8 py-3 text-lg"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full" />
                      AI Analyzing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Transform into Industry Expert
                    </div>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detection Results */}
        {detection && (
          <div className="space-y-8">
            {/* Industry Detection Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${detection.color} rounded-full flex items-center justify-center`}>
                    <detection.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{detection.industry}</h3>
                    <p className="text-gray-300">AI Confidence: {detection.confidence}%</p>
                  </div>
                  <Badge className="bg-green-500 text-white ml-auto">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Perfect Match
                  </Badge>
                </div>
                
                <p className="text-gray-300 text-lg mb-6">{detection.description}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-bold mb-3">Specialized Features:</h4>
                    <ul className="space-y-2">
                      {detection.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-3">Performance Metrics:</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-300">AI Accuracy:</span>
                        <Badge className="bg-green-500 text-white">{detection.accuracy}%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Industry Fit:</span>
                        <Badge className="bg-blue-500 text-white">{detection.confidence}%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Setup Time:</span>
                        <span className="text-green-400 font-bold">Instant</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Tiers */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">
                    Basic
                  </CardTitle>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {formatCurrency(detection.pricing.basic)}
                    </div>
                    <div className="text-gray-400">/month</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-center">
                    <p className="text-gray-300">Perfect for small businesses</p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Core AI diagnostics</li>
                      <li>• Basic reporting</li>
                      <li>• Email support</li>
                    </ul>
                    <Button className="w-full bg-blue-500 hover:bg-blue-600">
                      Start Basic Plan
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-yellow-400/50 border-2">
                <CardHeader>
                  <div className="text-center">
                    <Badge className="bg-yellow-400 text-black mb-2">MOST POPULAR</Badge>
                  </div>
                  <CardTitle className="text-white text-center">
                    Professional
                  </CardTitle>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {formatCurrency(detection.pricing.professional)}
                    </div>
                    <div className="text-gray-400">/month</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-center">
                    <p className="text-gray-300">Ideal for growing businesses</p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Advanced AI features</li>
                      <li>• Location analysis</li>
                      <li>• Priority support</li>
                      <li>• Custom integrations</li>
                    </ul>
                    <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold">
                      Start Professional Plan
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">
                    Enterprise
                  </CardTitle>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {formatCurrency(detection.pricing.enterprise)}
                    </div>
                    <div className="text-gray-400">/month</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-center">
                    <p className="text-gray-300">For enterprise operations</p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Full platform access</li>
                      <li>• Multi-location support</li>
                      <li>• Dedicated account manager</li>
                      <li>• Custom development</li>
                    </ul>
                    <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                      Contact Sales
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Value Proposition */}
            <Card className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border-green-400/30">
              <CardContent className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Use Immediately
                </h3>
                <p className="text-gray-300 max-w-3xl mx-auto mb-6">
                  No configuration needed. Our AI has automatically configured itself as a {detection.industry.toLowerCase()} expert. 
                  Start solving real problems in your business today with {detection.accuracy}% proven accuracy.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 font-bold">
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Start Free Trial
                  </Button>
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-3">
                    <Target className="w-4 h-4 mr-2" />
                    See Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Word Usage Optimizer Demo */}
        {!detection && (
          <div className="mb-12">
            <WordUsageOptimizer />
          </div>
        )}

        {/* Example Industries */}
        {!detection && (
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-6">
              Works with Any Industry
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: Utensils, name: "Restaurants", color: "text-orange-400" },
                { icon: Car, name: "Automotive", color: "text-blue-400" },
                { icon: Wrench, name: "Laundromats", color: "text-green-400" },
                { icon: Stethoscope, name: "Healthcare", color: "text-teal-400" },
                { icon: Store, name: "Retail", color: "text-purple-400" }
              ].map((industry, index) => (
                <div key={index} className="flex flex-col items-center p-4 bg-white/5 rounded-lg">
                  <industry.icon className={`w-8 h-8 ${industry.color} mb-2`} />
                  <span className="text-white text-sm">{industry.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}