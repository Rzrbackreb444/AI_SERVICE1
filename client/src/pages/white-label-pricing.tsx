import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, Star, Zap, Building, Globe, DollarSign, TrendingUp, Rocket } from "lucide-react";
import { WHITE_LABEL_PRICING } from "@shared/white-label-config";
import SEOHead from "@/components/seo-head";
import StripeCheckout from "@/components/stripe-checkout";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function WhiteLabelPricing() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isSettingUpPayment, setIsSettingUpPayment] = useState(false);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [partnerInfo, setPartnerInfo] = useState({
    company: "",
    email: "",
    website: "",
    industry: "",
    description: ""
  });
  const { toast } = useToast();

  const handlePurchaseSetup = async (product: string) => {
    if (!partnerInfo.company || !partnerInfo.email) {
      toast({
        title: "Information Required",
        description: "Please fill in your company name and email address.",
        variant: "destructive"
      });
      return;
    }

    setIsSettingUpPayment(true);
    setSelectedProduct(product);

    try {
      const response = await apiRequest("POST", "/api/stripe/white-label-setup", {
        product,
        partnerInfo
      });

      const data = await response.json();
      setClientSecret(data.clientSecret);
    } catch (error: any) {
      toast({
        title: "Setup Error",
        description: error.message || "Failed to setup payment",
        variant: "destructive"
      });
      setIsSettingUpPayment(false);
    }
  };

  const calculateAnnualRevenue = (productType: string) => {
    const pricing = WHITE_LABEL_PRICING[productType as keyof typeof WHITE_LABEL_PRICING];
    if (!pricing) return { conservative: 0, realistic: 0, aggressive: 0 };

    const setupFee = (pricing as any).unlimited?.setupFee || (pricing as any).enterprise?.setupFee || 0;
    const monthlyLicense = (pricing as any).unlimited?.monthlyLicense || (pricing as any).enterprise?.monthlyLicense || 0;
    const revenueShare = (pricing as any).unlimited?.revenueShare || (pricing as any).enterprise?.revenueShare || 0.7;

    // Assuming partner sells to end customers
    const avgCustomerValue = productType === 'fullPlatform' ? 1200 : productType === 'aiServiceTech' ? 600 : 400;
    
    return {
      conservative: Math.round((50 * avgCustomerValue * revenueShare * 12) - (monthlyLicense * 12)), // 50 customers
      realistic: Math.round((200 * avgCustomerValue * revenueShare * 12) - (monthlyLicense * 12)), // 200 customers  
      aggressive: Math.round((500 * avgCustomerValue * revenueShare * 12) - (monthlyLicense * 12)) // 500 customers
    };
  };

  if (clientSecret && selectedProduct) {
    const pricing = WHITE_LABEL_PRICING[selectedProduct as keyof typeof WHITE_LABEL_PRICING];
    const setupFee = (pricing as any).unlimited?.setupFee || (pricing as any).enterprise?.setupFee || 0;
    
    return (
      <>
        <SEOHead 
          customTitle="White-Label Payment | Complete Your Platform Purchase"
          customDescription="Secure payment processing for white-label platform licensing. Start your business transformation today."
        />
        
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
          <StripeCheckout
            type="white-label-setup"
            tier={selectedProduct}
            amount={setupFee}
            description={`White-Label ${selectedProduct} Setup`}
            clientSecret={clientSecret}
            customerInfo={partnerInfo}
            onSuccess={() => {
              toast({
                title: "Payment Successful!",
                description: "Welcome to the partner program. We'll contact you within 24 hours.",
              });
            }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <SEOHead 
        customTitle="White-Label Platform Pricing | Partner with TLFG"
        customDescription="License TLFG's complete AI platform for unlimited industries. AI Service Tech, Location Analysis, and full platform solutions. Revenue sharing model with enterprise support."
        customKeywords="white label software licensing, AI platform licensing, business intelligence reseller, location analysis licensing, AI service tech licensing, software partner program"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4 py-16">
          
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg px-6 py-2 mb-6">
              <Building className="w-4 h-4 mr-2" />
              White-Label Partner Program
            </Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              License Our Complete Platform
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto">
              Transform any industry with our modular AI platform. Complete source code access, 
              unlimited customization, and 70% revenue sharing. Build your empire today.
            </p>
            <div className="flex justify-center gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">70%</div>
                <div className="text-sm text-gray-600">Revenue Share</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">∞</div>
                <div className="text-sm text-gray-600">Industries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>

          {/* Partner Information Form */}
          <Card className="max-w-2xl mx-auto mb-16 bg-white shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-900">Partner Information</CardTitle>
              <p className="text-center text-gray-600">Tell us about your business to get started</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company Name *</Label>
                  <Input
                    id="company"
                    value={partnerInfo.company}
                    onChange={(e) => setPartnerInfo(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Your Company Inc."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Business Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={partnerInfo.email}
                    onChange={(e) => setPartnerInfo(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="ceo@yourcompany.com"
                    required
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={partnerInfo.website}
                    onChange={(e) => setPartnerInfo(prev => ({ ...prev, website: e.target.value }))}
                    placeholder="https://yourcompany.com"
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Target Industry</Label>
                  <Input
                    id="industry"
                    value={partnerInfo.industry}
                    onChange={(e) => setPartnerInfo(prev => ({ ...prev, industry: e.target.value }))}
                    placeholder="e.g., Healthcare, Automotive, Food Service"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Business Description</Label>
                <Textarea
                  id="description"
                  value={partnerInfo.description}
                  onChange={(e) => setPartnerInfo(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your business and how you plan to use our platform..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {Object.entries(WHITE_LABEL_PRICING).map(([product, pricing]) => {
              const isEnterprise = product === 'fullPlatform';
              const setupFee = (pricing as any).unlimited?.setupFee || (pricing as any).enterprise?.setupFee || 0;
              const monthlyFee = (pricing as any).unlimited?.monthlyLicense || (pricing as any).enterprise?.monthlyLicense || 0;
              const features = (pricing as any).unlimited?.features || (pricing as any).enterprise?.features || [];
              const revenue = calculateAnnualRevenue(product);
              
              return (
                <Card key={product} className={`relative hover:shadow-2xl transition-all duration-300 ${
                  isEnterprise ? 'border-2 border-purple-500 scale-105' : 'border-gray-200'
                }`}>
                  {isEnterprise && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-purple-500 text-white px-4 py-1">
                        <Rocket className="w-3 h-3 mr-1" />
                        Best Value
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl font-bold capitalize text-gray-900">
                      {product === 'aiServiceTech' ? 'AI Service Tech' : 
                       product === 'locationAnalysis' ? 'Location Analysis' : 'Full Platform'}
                    </CardTitle>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-green-600">
                        ${setupFee.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">One-time setup fee</div>
                      <div className="text-xl font-semibold text-blue-600">
                        ${monthlyFee.toLocaleString()}/mo
                      </div>
                      <div className="text-sm text-gray-600">Licensing fee</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {features.slice(0, 6).map((feature: string) => (
                        <div key={feature} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                      {features.length > 6 && (
                        <div className="text-center text-sm text-gray-500">
                          +{features.length - 6} more features
                        </div>
                      )}
                    </div>
                    
                    {/* Revenue Potential */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Annual Revenue Potential
                      </h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Conservative:</span>
                          <span className="font-semibold text-green-600">${revenue.conservative.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Realistic:</span>
                          <span className="font-semibold text-blue-600">${revenue.realistic.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Aggressive:</span>
                          <span className="font-semibold text-purple-600">${revenue.aggressive.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <Button 
                      onClick={() => handlePurchaseSetup(product)}
                      disabled={isSettingUpPayment}
                      className={`w-full ${
                        isEnterprise 
                          ? 'bg-purple-600 hover:bg-purple-700' 
                          : 'bg-gray-800 hover:bg-gray-900'
                      } text-white`}
                    >
                      {isSettingUpPayment ? (
                        <>Setting up...</>
                      ) : (
                        <>
                          <DollarSign className="w-4 h-4 mr-2" />
                          Get Started
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Success Stories */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 mb-16">
            <CardContent className="py-12">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Partner with TLFG?</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Join successful partners who are transforming industries with our technology
                </p>
              </div>
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">$16M+</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">Partner Revenue</div>
                  <div className="text-gray-600">Generated in 2024</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">Industries</div>
                  <div className="text-gray-600">Successfully launched</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">92%</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">Success Rate</div>
                  <div className="text-gray-600">Partner satisfaction</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-orange-600 mb-2">30 Days</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">To Revenue</div>
                  <div className="text-gray-600">Average launch time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-gray-900">Ready to Get Started?</CardTitle>
              <p className="text-center text-gray-700 text-lg">
                Have questions? Our partnership team is here to help
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4">
                <div className="text-lg font-semibold text-gray-900">Contact Our Partnership Team</div>
                <div className="text-gray-700">
                  <strong>Email:</strong> thelaundromatfb@gmail.com
                </div>
                <div className="text-gray-700">
                  <strong>Response Time:</strong> Within 4 hours
                </div>
                <Button 
                  onClick={() => {
                    const subject = encodeURIComponent("White-Label Partnership Inquiry");
                    const body = encodeURIComponent(`
Hello TLFG Partnership Team,

I'm interested in learning more about your white-label platform licensing opportunities.

Company: ${partnerInfo.company || '[Company Name]'}
Industry: ${partnerInfo.industry || '[Target Industry]'}
Website: ${partnerInfo.website || '[Website URL]'}

Please contact me to discuss partnership opportunities.

Best regards
                    `);
                    window.open(`mailto:thelaundromatfb@gmail.com?subject=${subject}&body=${body}`, '_blank');
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Contact Partnership Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}