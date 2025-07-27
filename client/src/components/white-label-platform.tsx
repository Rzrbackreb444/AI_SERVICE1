import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Star, Zap, Globe, Wrench, BarChart3, ExternalLink } from "lucide-react";
import { WHITE_LABEL_PRICING, INDUSTRY_CONFIGS } from "@shared/white-label-config";

export default function WhiteLabelPlatform() {
  const partnerLink = "https://go.mypartner.io/referral-partner/?ref=001Qk00000KW1FBIA1";
  
  const industries = Object.entries(INDUSTRY_CONFIGS);
  
  const features = {
    serviceGuyAI: [
      "Immersive Industry-Specific Cockpits",
      "AI-Powered Diagnostic Engine",
      "Real-Time Equipment Monitoring",
      "Animated Equipment Simulations",
      "Parts Integration & Ordering",
      "Step-by-Step Repair Guides",
      "Custom Branding & Colors",
      "White-Label Domain Support"
    ],
    locationAnalysis: [
      "Real US Census Bureau Data",
      "Market Intelligence Reports",
      "Demographic Analysis",
      "Competition Mapping",
      "ROI Projections",
      "Traffic Pattern Analysis",
      "Industry-Specific Factors",
      "Professional PDF Reports"
    ],
    platform: [
      "Complete Source Code Access",
      "Multi-Industry Configuration",
      "Custom Domain Setup",
      "Advanced API Integration",
      "24/7 Technical Support",
      "Regular Feature Updates",
      "Training & Documentation",
      "Revenue Sharing Model"
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg px-6 py-2 mb-6">
            <Star className="w-4 h-4 mr-2" />
            White-Label Partner Program
          </Badge>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Modular AI Tools Platform
          </h1>
          <p className="text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
            Complete white-label solution with AI Service Tech and Location Analysis tools. 
            Fully customizable for any industry with immersive cockpit experiences.
          </p>
          <div className="flex justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-xl px-8 py-4"
              onClick={() => window.open(partnerLink, '_blank')}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Partner with Us
            </Button>
            <Button size="lg" variant="outline" className="border-blue-400 text-blue-400 hover:bg-blue-400/10 text-xl px-8 py-4">
              View Live Demo
            </Button>
          </div>
        </div>

        {/* Industry Showcase */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Supported Industries</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map(([key, config]) => (
              <Card key={key} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3" style={{ color: config.primaryColor }}>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.primaryColor }}></div>
                    {config.displayName}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{config.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-400">Equipment Types:</div>
                    <div className="flex flex-wrap gap-1">
                      {config.equipmentTypes.slice(0, 3).map((equipment) => (
                        <Badge key={equipment} variant="secondary" className="text-xs">
                          {equipment}
                        </Badge>
                      ))}
                      {config.equipmentTypes.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{config.equipmentTypes.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mb-16">
          <Tabs defaultValue="service-guy" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 mb-8">
              <TabsTrigger value="service-guy" className="text-lg">
                <Wrench className="w-5 h-5 mr-2" />
                AI Service Tech
              </TabsTrigger>
              <TabsTrigger value="location" className="text-lg">
                <BarChart3 className="w-5 h-5 mr-2" />
                Location Analysis
              </TabsTrigger>
              <TabsTrigger value="platform" className="text-lg">
                <Globe className="w-5 h-5 mr-2" />
                Full Platform
              </TabsTrigger>
            </TabsList>

            <TabsContent value="service-guy">
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl text-center text-blue-400">AI Service Tech Tool</CardTitle>
                  <p className="text-center text-gray-300 text-lg">
                    Immersive diagnostic cockpits with industry-specific animations and real-time equipment monitoring
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-green-400">Key Features</h3>
                      <div className="space-y-3">
                        {features.serviceGuyAI.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-blue-400">Pricing Tiers</h3>
                      <div className="space-y-4">
                        {Object.entries(WHITE_LABEL_PRICING.serviceGuyAI).map(([tier, pricing]) => (
                          <div key={tier} className="p-4 bg-slate-700/50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold capitalize">{tier}</span>
                              <span className="text-green-400 font-bold">${pricing.monthly}/mo</span>
                            </div>
                            <div className="text-sm text-gray-400">
                              {pricing.features.join(" • ")}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="location">
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl text-center text-green-400">Location Analysis Tool</CardTitle>
                  <p className="text-center text-gray-300 text-lg">
                    Real US Census data integration with industry-specific market intelligence and ROI projections
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-green-400">Key Features</h3>
                      <div className="space-y-3">
                        {features.locationAnalysis.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-blue-400">Pricing Options</h3>
                      <div className="space-y-4">
                        {Object.entries(WHITE_LABEL_PRICING.locationAnalysis).map(([tier, pricing]) => (
                          <div key={tier} className="p-4 bg-slate-700/50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold capitalize">{tier} Analysis</span>
                              <span className="text-green-400 font-bold">${pricing.price}</span>
                            </div>
                            <div className="text-sm text-gray-400">
                              {pricing.features.join(" • ")}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="platform">
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl text-center text-purple-400">Complete White-Label Platform</CardTitle>
                  <p className="text-center text-gray-300 text-lg">
                    Full platform licensing with complete customization, multi-industry support, and revenue sharing
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-green-400">Platform Features</h3>
                      <div className="space-y-3">
                        {features.platform.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-blue-400">License Tiers</h3>
                      <div className="space-y-4">
                        {Object.entries(WHITE_LABEL_PRICING.whiteLabelLicense).map(([tier, pricing]) => (
                          <div key={tier} className="p-4 bg-slate-700/50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold capitalize">{tier}</span>
                              <div className="text-right">
                                <div className="text-green-400 font-bold">${pricing.monthly}/mo</div>
                                <div className="text-sm text-gray-400">${pricing.setup} setup</div>
                              </div>
                            </div>
                            <div className="text-sm text-gray-400">
                              {pricing.features.join(" • ")}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Revenue Model */}
        <Card className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border-green-500/50 backdrop-blur-sm mb-16">
          <CardHeader>
            <CardTitle className="text-3xl text-center text-green-400">
              <Zap className="w-8 h-8 inline mr-3" />
              Revenue Sharing Model
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">70%</div>
                <div className="text-xl font-semibold mb-2">Your Revenue</div>
                <div className="text-gray-300">Keep majority of subscription and analysis fees</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">30%</div>
                <div className="text-xl font-semibold mb-2">Platform Fee</div>
                <div className="text-gray-300">Covers hosting, updates, and support</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">∞</div>
                <div className="text-xl font-semibold mb-2">Scale Potential</div>
                <div className="text-gray-300">Unlimited customers and revenue growth</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Partner CTA */}
        <Card className="bg-slate-800/50 border-blue-500/50 backdrop-blur-sm">
          <CardContent className="text-center py-12">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Ready to Partner with Us?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join our exclusive partner program and build your own AI-powered business intelligence platform. 
              Complete white-label solution with ongoing support and revenue sharing.
            </p>
            <div className="flex justify-center gap-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-xl px-12 py-6"
                onClick={() => window.open(partnerLink, '_blank')}
              >
                <ExternalLink className="w-6 h-6 mr-3" />
                Start Partnership
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-blue-400 text-blue-400 hover:bg-blue-400/10 text-xl px-12 py-6"
              >
                Schedule Demo
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-6">
              Partner Link: {partnerLink}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}