import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, Brain, Wrench, DollarSign, CheckCircle, ArrowRight } from "lucide-react";
import { detectIndustry, customizeAIPersonality, getIndustryPricing, INDUSTRY_PROFILES, type IndustryProfile } from "@shared/industry-detection";
import SEOHead from "@/components/seo-head";

export default function AdaptiveServiceAI() {
  const [businessDescription, setBusinessDescription] = useState("");
  const [equipment, setEquipment] = useState<string[]>([]);
  const [equipmentInput, setEquipmentInput] = useState("");
  const [businessSize, setBusinessSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [detectedIndustry, setDetectedIndustry] = useState<IndustryProfile | null>(null);
  const [customPersonality, setCustomPersonality] = useState("");
  const [pricing, setPricing] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeIndustry = () => {
    if (!businessDescription.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate analysis delay for better UX
    setTimeout(() => {
      const industry = detectIndustry(businessDescription, equipment);
      const personality = customizeAIPersonality(industry);
      const price = getIndustryPricing(industry, businessSize);
      
      setDetectedIndustry(industry);
      setCustomPersonality(personality);
      setPricing(price);
      setIsAnalyzing(false);
    }, 1500);
  };

  const addEquipment = () => {
    if (equipmentInput.trim() && !equipment.includes(equipmentInput.trim())) {
      setEquipment([...equipment, equipmentInput.trim()]);
      setEquipmentInput("");
    }
  };

  const removeEquipment = (item: string) => {
    setEquipment(equipment.filter(e => e !== item));
  };

  useEffect(() => {
    if (detectedIndustry) {
      const newPricing = getIndustryPricing(detectedIndustry, businessSize);
      setPricing(newPricing);
    }
  }, [businessSize, detectedIndustry]);

  return (
    <>
      <SEOHead 
        customTitle="Adaptive AI Service Tech | Auto-Detecting Industry Solutions"
        customDescription="Revolutionary AI that automatically detects your industry and transforms into the perfect expert. From automotive to medical to restaurants - one platform, unlimited expertise."
        customKeywords="adaptive AI, industry detection, automotive AI, restaurant AI, medical AI, equipment diagnostics"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 py-16">
          
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg px-6 py-2 mb-6">
              <Brain className="w-4 h-4 mr-2" />
              Adaptive AI Technology
            </Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              AI That Adapts to <span className="text-blue-600">Any Industry</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto">
              Describe your business and watch our AI instantly transform into the perfect industry expert. 
              No configuration needed - just pure intelligence that understands your world.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Input Section */}
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
                  <Zap className="w-6 h-6 text-blue-500" />
                  Tell Us About Your Business
                </CardTitle>
                <p className="text-gray-600">Our AI will automatically detect your industry and customize itself</p>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div>
                  <Label htmlFor="business">Business Description</Label>
                  <Textarea
                    id="business"
                    placeholder="e.g., We run an automotive repair shop that services cars, trucks, and motorcycles. We do everything from oil changes to engine rebuilds..."
                    value={businessDescription}
                    onChange={(e) => setBusinessDescription(e.target.value)}
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="equipment">Equipment You Use</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="equipment"
                      placeholder="e.g., diagnostic scanner, lift, air compressor"
                      value={equipmentInput}
                      onChange={(e) => setEquipmentInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addEquipment()}
                    />
                    <Button onClick={addEquipment} variant="outline">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {equipment.map((item) => (
                      <Badge 
                        key={item} 
                        variant="secondary" 
                        className="cursor-pointer hover:bg-red-100"
                        onClick={() => removeEquipment(item)}
                      >
                        {item} ×
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="size">Business Size</Label>
                  <Select value={businessSize} onValueChange={(value: 'small' | 'medium' | 'large') => setBusinessSize(value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (1-10 employees)</SelectItem>
                      <SelectItem value="medium">Medium (11-50 employees)</SelectItem>
                      <SelectItem value="large">Large (50+ employees)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={analyzeIndustry}
                  disabled={!businessDescription.trim() || isAnalyzing}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                      Analyzing Your Industry...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Auto-Detect & Customize AI
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results Section */}
            <div className="space-y-6">
              
              {detectedIndustry && (
                <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-xl text-green-800 flex items-center gap-3">
                      <CheckCircle className="w-5 h-5" />
                      Industry Detected: {detectedIndustry.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Your AI Expert</h4>
                        <div className="bg-white p-4 rounded-lg">
                          <div className="text-lg font-semibold text-blue-600 mb-1">
                            {detectedIndustry.aiPersonality.role}
                          </div>
                          <div className="text-sm text-gray-600 mb-2">
                            {detectedIndustry.aiPersonality.experience}
                          </div>
                          <div className="text-sm text-gray-700">
                            <strong>Expertise:</strong> {detectedIndustry.aiPersonality.expertise.join(', ')}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Equipment Coverage</h4>
                        <div className="flex flex-wrap gap-2">
                          {detectedIndustry.equipmentTypes.slice(0, 4).map((equipment) => (
                            <Badge key={equipment} className="bg-blue-100 text-blue-800">
                              {equipment}
                            </Badge>
                          ))}
                          {detectedIndustry.equipmentTypes.length > 4 && (
                            <Badge className="bg-gray-100 text-gray-600">
                              +{detectedIndustry.equipmentTypes.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Pricing</h4>
                        <div className="bg-white p-4 rounded-lg">
                          <div className="text-3xl font-bold text-green-600 mb-1">
                            ${pricing}/month
                          </div>
                          <div className="text-sm text-gray-600">
                            Customized for {businessSize} {detectedIndustry.name.toLowerCase()} business
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Available Industries Preview */}
              <Card className="bg-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Supported Industries</CardTitle>
                  <p className="text-gray-600">Our AI automatically adapts to these industries and more</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {INDUSTRY_PROFILES.filter(p => p.id !== 'general').map((profile) => (
                      <div key={profile.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">{profile.name}</div>
                        <div className="text-sm text-gray-600">${profile.monthlyRate}/mo</div>
                        <div className="text-xs text-gray-500 mt-1">{profile.aiPersonality.role}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {detectedIndustry && (
                <div className="text-center">
                  <Button 
                    size="lg" 
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => {
                      // Navigate to signup or purchase flow
                      window.location.href = '/register';
                    }}
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Get Started - ${pricing}/month
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* How It Works */}
          <Card className="mt-16 bg-gradient-to-r from-gray-50 to-blue-50">
            <CardContent className="py-12">
              <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
                How Auto-Detection Works
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">1</span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Analyze Input</h4>
                  <p className="text-gray-600">
                    AI scans your business description and equipment list for industry keywords and patterns
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">2</span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Transform Personality</h4>
                  <p className="text-gray-600">
                    Instantly becomes the perfect expert for your industry with specialized knowledge and tone
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">3</span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Optimize Pricing</h4>
                  <p className="text-gray-600">
                    Automatically sets appropriate pricing based on industry complexity and business size
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}