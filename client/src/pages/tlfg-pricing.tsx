import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, TrendingUp } from "lucide-react";
import { TLFG_PRICING } from "@shared/white-label-config";
import SEOHead from "@/components/seo-head";
import FundingRouter from "@/components/funding-router";

export default function TLFGPricing() {
  const handleLocationAnalysisPurchase = (tier: string) => {
    // Redirect to location analysis with pricing tier
    window.location.href = `/location-analysis?tier=${tier}`;
  };

  const handleServiceGuySubscribe = (tier: string) => {
    // Redirect to service guy AI with pricing tier
    window.location.href = `/service-guy-ai?tier=${tier}`;
  };

  return (
    <>
      <SEOHead 
        customTitle="TLFG Pricing | AI Business Intelligence & Location Analysis Services"
        customDescription="Professional pricing for TLFG's AI diagnostic tools and location analysis services. Real Census data, advanced AI diagnostics, and comprehensive business intelligence solutions."
        customKeywords="TLFG pricing, AI business tools pricing, location analysis cost, business intelligence pricing, AI diagnostic software pricing, census data analysis pricing"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-16">
          
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg px-6 py-2 mb-6">
              <Star className="w-4 h-4 mr-2" />
              Professional Business Intelligence
            </Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              TLFG Pricing Plans
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Advanced AI diagnostic tools and professional location analysis services. 
              Real Census data integration and cutting-edge business intelligence.
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">1000+</div>
                <div className="text-sm text-gray-600">Satisfied Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">95%</div>
                <div className="text-sm text-gray-600">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">AI Support</div>
              </div>
            </div>
          </div>

          {/* Location Analysis Pricing */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Location Analysis Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(TLFG_PRICING.locationAnalysis).map(([tier, pricing]) => (
                <Card key={tier} className={`relative hover:shadow-2xl transition-all duration-300 ${
                  tier === 'multi' ? 'border-2 border-blue-500 scale-105' : 'border-gray-200'
                }`}>
                  {tier === 'multi' && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-500 text-white px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl font-bold capitalize text-gray-900">
                      {tier === 'single' ? 'Single Location' : tier === 'multi' ? 'Multi-Location' : 'Enterprise'}
                    </CardTitle>
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      ${pricing.price.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">One-time analysis</div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {pricing.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button 
                      onClick={() => handleLocationAnalysisPurchase(tier)}
                      className={`w-full ${
                        tier === 'multi' 
                          ? 'bg-blue-600 hover:bg-blue-700' 
                          : 'bg-gray-800 hover:bg-gray-900'
                      } text-white`}
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Get Analysis
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Service Guy AI Pricing */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">AI Service Tech Subscriptions</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(TLFG_PRICING.serviceGuyAI).map(([tier, pricing]) => (
                <Card key={tier} className={`relative hover:shadow-2xl transition-all duration-300 ${
                  tier === 'professional' ? 'border-2 border-green-500 scale-105' : 'border-gray-200'
                }`}>
                  {tier === 'professional' && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-green-500 text-white px-4 py-1">Recommended</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl font-bold capitalize text-gray-900">
                      {tier}
                    </CardTitle>
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      ${pricing.monthly}
                    </div>
                    <div className="text-sm text-gray-600">per month</div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {pricing.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button 
                      onClick={() => handleServiceGuySubscribe(tier)}
                      className={`w-full ${
                        tier === 'professional' 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-gray-800 hover:bg-gray-900'
                      } text-white`}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Start Subscription
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Value Proposition */}
          <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200 mb-16">
            <CardContent className="py-12">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TLFG?</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Three generations of expertise combined with cutting-edge AI technology. 
                  Real data, real results, real ROI for your business.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">Accuracy Rate</div>
                  <div className="text-gray-600">Real US Census Bureau data integration</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">60%</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">Cost Savings</div>
                  <div className="text-gray-600">Reduce service costs with AI diagnostics</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">AI Support</div>
                  <div className="text-gray-600">Always-on intelligent assistance</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Funding Options */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-gray-900">Need Funding for Your Business?</CardTitle>
              <p className="text-center text-gray-700 text-lg">
                We also provide professional business funding consultation and solutions
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <FundingRouter fundingType="general" className="justify-center" />
              <p className="text-sm text-gray-600 mt-4">
                SBA loans, equipment financing, working capital, and more funding solutions available
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}