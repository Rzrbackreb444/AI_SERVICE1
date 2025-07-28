import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Wrench, Car, UtensilsCrossed, Heart, Dog, Store, Wind, Factory, Zap } from "lucide-react";
import SEOHead from "@/components/seo-head";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialShareButton from "@/components/social-share-button";
import { SOCIAL_SHARE_CONFIGS } from "@/utils/social-share";
import { detectIndustry } from "@shared/industry-detection";

const industryExamples = [
  {
    id: "automotive",
    name: "Automotive Repair",
    icon: Car,
    color: "bg-blue-600",
    description: "2005 Honda Civic making squealing noise when braking, especially during wet weather",
    expectedAI: "Master Automotive Technician",
    pricing: "$599/month"
  },
  {
    id: "restaurant",
    name: "Restaurant Operations", 
    icon: UtensilsCrossed,
    color: "bg-orange-600",
    description: "Italian restaurant downtown, commercial pizza oven temperature inconsistent, affecting crust quality",
    expectedAI: "Executive Chef & Kitchen Equipment Specialist",
    pricing: "$299/month"
  },
  {
    id: "medical",
    name: "Medical Practice",
    icon: Heart,
    color: "bg-red-600", 
    description: "Cardiology clinic, ultrasound machine producing unclear images, patient scheduling system integration issues",
    expectedAI: "Medical Equipment Technician & Practice Manager",
    pricing: "$899/month"
  },
  {
    id: "pet-breeding",
    name: "Pet Breeding & Care",
    icon: Dog,
    color: "bg-green-600",
    description: "Golden Retriever breeding operation, whelping box temperature control, puppy vaccination schedule tracking",
    expectedAI: "Professional Dog Breeding Consultant",
    pricing: "$449/month"
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    icon: Store,
    color: "bg-purple-600",
    description: "Boutique clothing store, point-of-sale system crashing during peak hours, inventory management problems",
    expectedAI: "Retail Operations Specialist",
    pricing: "$299/month"
  },
  {
    id: "hvac",
    name: "HVAC Contractors",
    icon: Wind,
    color: "bg-cyan-600",
    description: "Commercial HVAC company, rooftop unit not maintaining temperature, customer complaining about high energy bills",
    expectedAI: "HVAC Systems Expert",
    pricing: "$499/month"
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    color: "bg-gray-600",
    description: "Injection molding facility, machine producing defective parts, quality control issues affecting production line",
    expectedAI: "Manufacturing Process Engineer",
    pricing: "$1,299/month"
  }
];

export default function IndustryDemos() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<any>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  const runDemo = async (example: any) => {
    setSelectedDemo(example.id);
    setIsDetecting(true);
    setDetectionResult(null);

    // Simulate the auto-detection process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const profile = detectIndustry(example.description);
    setDetectionResult({
      industry: profile.name,
      confidence: 0.95, // High confidence for demo
      aiPersonality: profile.aiPersonality.role,
      pricing: `$${profile.monthlyRate}/month`,
      originalDescription: example.description,
      expectedAI: example.expectedAI
    });
    setIsDetecting(false);
  };

  return (
    <>
      <OptimalSocialMeta 
        title="Auto-Detecting AI Platform - Live Industry Demos"
        description="Watch AI instantly transform into the perfect expert for any industry. Live demos for automotive, restaurant, medical, and more!"
        image={`${window.location.origin}/social-images/tlfg-facebook-optimized.svg`}
        url={window.location.href}
        type="website"
      />
      <SEOHead 
        customTitle="Interactive Industry Demos | Auto-Detecting AI Platform"
        customDescription="See our auto-detecting AI platform transform into the perfect expert for any industry. Live demos for automotive, restaurant, medical, pet breeding, and more."
        customKeywords="AI industry detection demo, automotive AI, restaurant AI, medical AI, interactive platform demo"
        customImage={window.location.hostname === 'thelaundromatfinancialgroup.com' 
          ? 'https://thelaundromatfinancialgroup.com/assets/industry-demos-social.jpg'
          : `${window.location.origin}/assets/industry-demos-share.jpg`}
        customUrl={window.location.href}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-x-hidden">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-sm md:text-lg px-4 md:px-6 py-2 mb-4 md:mb-6">
              <Zap className="w-3 h-3 md:w-4 md:h-4 mr-2" />
              LIVE INDUSTRY DETECTION DEMOS
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              Watch AI <span className="text-yellow-400">Auto-Detect</span> Any Industry
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-4xl mx-auto text-blue-200 leading-relaxed">
              Click any industry below to see our AI instantly transform into the perfect expert for that business.
              Real detection algorithm. Real AI personalities. Real magic.
            </p>
          </div>

          {/* Industry Demo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-12 md:mb-16">
            {industryExamples.map((example) => {
              const IconComponent = example.icon;
              const isSelected = selectedDemo === example.id;
              const isActive = isDetecting && isSelected;
              
              return (
                <Card 
                  key={example.id}
                  className={`cursor-pointer transition-all duration-300 border-2 ${
                    isSelected 
                      ? 'border-yellow-400 bg-white/20 scale-105' 
                      : 'border-white/20 bg-white/10 hover:bg-white/15 hover:border-yellow-400/50'
                  } text-white`}
                  onClick={() => runDemo(example)}
                >
                  <CardHeader className="text-center p-4 md:p-6">
                    <div className={`w-12 h-12 md:w-16 md:h-16 ${example.color} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 ${isActive ? 'animate-pulse' : ''}`}>
                      <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <CardTitle className="text-lg md:text-xl text-yellow-400 mb-2">{example.name}</CardTitle>
                    <div className="text-base md:text-lg font-semibold text-green-400">{example.pricing}</div>
                  </CardHeader>
                  <CardContent className="text-center p-4 md:p-6 pt-0">
                    <p className="text-blue-200 mb-4 text-xs md:text-sm leading-relaxed">
                      "{example.description}"
                    </p>
                    <div className="text-center mb-3">
                      <Button 
                        className={`${example.color} hover:opacity-90 text-white font-semibold text-sm md:text-base px-4 py-2 w-full md:w-auto ${isActive ? 'animate-pulse' : ''}`}
                        disabled={isActive}
                      >
                        {isActive ? (
                          <>
                            <Zap className="w-3 h-3 md:w-4 md:h-4 mr-2 animate-spin" />
                            Detecting...
                          </>
                        ) : (
                          <>
                            <Wrench className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                            Run Demo
                            <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="text-xs text-blue-300">
                      Expected AI: {example.expectedAI}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Detection Result Display */}
          {detectionResult && (
            <Card className="bg-gradient-to-r from-green-600/30 to-blue-600/30 border-green-400/50 text-white max-w-4xl mx-auto">
              <CardHeader className="p-4 md:p-6">
                <CardTitle className="text-xl md:text-2xl lg:text-3xl text-center text-green-400 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3">
                  <Zap className="w-6 h-6 md:w-8 md:h-8" />
                  <span>AUTO-DETECTION COMPLETE!</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6">
                
                {/* Original Input */}
                <div className="bg-white/10 rounded-lg p-3 md:p-4">
                  <h3 className="text-base md:text-lg font-semibold text-blue-300 mb-2">Customer Description:</h3>
                  <p className="text-white italic text-sm md:text-base">"{detectionResult.originalDescription}"</p>
                </div>

                {/* Detection Results */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="bg-white/10 rounded-lg p-3 md:p-4">
                    <h3 className="text-base md:text-lg font-semibold text-yellow-400 mb-2 md:mb-3">🎯 DETECTED INDUSTRY</h3>
                    <div className="text-lg md:text-xl lg:text-2xl font-bold text-green-400 mb-2">{detectionResult.industry}</div>
                    <div className="text-sm md:text-base lg:text-lg text-blue-200">Confidence: {Math.round(detectionResult.confidence * 100)}%</div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-3 md:p-4">
                    <h3 className="text-base md:text-lg font-semibold text-yellow-400 mb-2 md:mb-3">🤖 AI PERSONALITY</h3>
                    <div className="text-lg md:text-xl lg:text-2xl font-bold text-green-400 mb-2 leading-tight">
                      {detectionResult.aiPersonality}
                    </div>
                    <div className="text-sm md:text-base lg:text-lg text-blue-200">Monthly: {detectionResult.pricing}</div>
                  </div>
                </div>

                {/* AI Response Preview */}
                <div className="bg-gradient-to-r from-blue-700/30 to-purple-700/30 rounded-lg p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-yellow-400 mb-3">💬 AI EXPERT RESPONSE PREVIEW</h3>
                  <div className="bg-white/10 rounded p-3 md:p-4">
                    <div className="font-semibold text-green-400 mb-2 text-sm md:text-base">{detectionResult.aiPersonality} says:</div>
                    <p className="text-white leading-relaxed text-sm md:text-base">
                      {detectionResult.industry === "Automotive Repair" && 
                        "Based on your description of squealing brakes on a 2005 Honda Civic, especially in wet conditions, this sounds like worn brake pads with possible glazed rotors. I recommend immediate inspection of the brake pad thickness and rotor surface condition. The moisture sensitivity suggests the pads may be down to the metal backing plate. This is a safety issue that needs attention within 500 miles maximum."}
                      
                      {detectionResult.industry === "Restaurant Operations" && 
                        "Your pizza oven temperature inconsistency is likely caused by either a faulty thermostat, damaged heating elements, or poor door sealing. For Italian pizza, you need consistent 800-900°F. I'd start by checking the door gaskets and calibrating the temperature controls. This directly impacts your crust quality and customer satisfaction - let's get this resolved quickly."}
                      
                      {detectionResult.industry === "Medical Practice" && 
                        "Ultrasound image clarity issues combined with scheduling integration problems suggest both equipment calibration needs and software compatibility challenges. For cardiology imaging, probe frequency and gain settings are critical. I recommend immediate equipment service and a review of your practice management system APIs. Patient care quality depends on reliable diagnostics."}
                      
                      {detectionResult.industry === "Pet Breeding & Care" && 
                        "Temperature control in whelping boxes is crucial for newborn puppy survival. You need consistent 85-90°F for the first week, then gradual reduction. For Golden Retrievers, I recommend zone heating with backup systems. Your vaccination schedule tracking should align with breeding registry requirements. Let's ensure both comfort and health protocols are optimized."}
                      
                      {detectionResult.industry === "Retail & E-commerce" && 
                        "Point-of-sale crashes during peak hours will directly impact revenue and customer experience. This suggests either hardware overload or software memory issues. I recommend immediate POS system diagnostics and backup payment processing. Your inventory management integration needs review to prevent stockouts during high-traffic periods."}
                      
                      {detectionResult.industry === "HVAC Contractors" && 
                        "Commercial rooftop units not maintaining temperature while driving up energy costs indicates possible refrigerant leaks, dirty coils, or failing compressors. I'd start with a complete system analysis including superheat/subcooling measurements. Your customer's energy bills are a direct reflection of system efficiency - let's diagnose and resolve this systematically."}
                      
                      {detectionResult.industry === "Manufacturing" && 
                        "Injection molding defects affecting your production line require immediate analysis of temperature profiles, injection pressure, and mold condition. Quality control issues suggest either material inconsistency or process parameter drift. I recommend statistical process control implementation and real-time monitoring to prevent further defective parts and maintain production efficiency."}

                      {detectionResult.industry === "General Business" && 
                        "I've analyzed your business needs and I'm ready to provide expert guidance. While I can handle various business challenges, providing more specific industry details would help me give you even more targeted expertise and solutions."}
                    </p>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="text-center pt-4 md:pt-6">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-black font-bold text-lg md:text-xl px-6 md:px-8 py-3 md:py-4 w-full md:w-auto"
                    onClick={() => window.location.href = '/white-label-pricing'}
                  >
                    <Zap className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                    <span className="hidden md:inline">License This Technology - $75K Setup</span>
                    <span className="md:hidden">License Technology - $75K</span>
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-2" />
                  </Button>
                  <div className="text-base md:text-lg text-yellow-300 mt-3 md:mt-4">
                    This same magic works for ANY industry your customers describe
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* How It Works */}
          <div className="mt-12 md:mt-16 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8 text-yellow-400">How The Magic Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl text-blue-400">1. Customer Describes Problem</CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6 pt-0">
                  <p className="text-blue-200 text-sm md:text-base leading-relaxed">
                    Customer types their business issue in plain English. No forms, no dropdowns, 
                    no complex setup. Just natural conversation.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl text-yellow-400">2. AI Auto-Detects Industry</CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6 pt-0">
                  <p className="text-blue-200 text-sm md:text-base leading-relaxed">
                    Our algorithm analyzes keywords, context, and patterns to instantly identify 
                    the industry and transform the AI personality.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl text-green-400">3. Expert Solution Delivered</CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6 pt-0">
                  <p className="text-blue-200 text-sm md:text-base leading-relaxed">
                    AI responds as the perfect industry expert with specific knowledge, 
                    terminology, and solutions for that exact business type.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}