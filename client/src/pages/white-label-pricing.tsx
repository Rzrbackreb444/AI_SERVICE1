import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Zap, Users, DollarSign, ArrowRight } from "lucide-react";
import SEOHead from "@/components/seo-head";
import tlgfLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";

export default function WhiteLabelPricing() {
  return (
    <>
      <SEOHead 
        customTitle="White-Label AI Platform Pricing | $75K Setup + $8K Monthly"
        customDescription="Complete white-label licensing for our auto-detecting AI platform. $75K setup includes full customization, training, and implementation. $8K/month for unlimited usage."
        customKeywords="white label AI pricing, platform licensing costs, AI software licensing, industry detection pricing"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-x-hidden">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          
          {/* Header */}
          <div className="text-center mb-16">
            <img src={tlgfLogo} alt="TLFG Logo" className="h-16 mx-auto mb-8" />
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-lg px-6 py-2 mb-6">
              <Crown className="w-4 h-4 mr-2" />
              WHITE-LABEL PLATFORM PRICING
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              License the <span className="text-yellow-400">Auto-Detecting AI</span> Revolution
            </h1>
            <p className="text-xl text-blue-200 mb-8 max-w-4xl mx-auto">
              Complete platform licensing with your branding. Start with automotive, expand to any industry.
            </p>
          </div>

          {/* Main Pricing Card */}
          <div className="max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/50 text-white mb-12">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-4xl text-yellow-400 mb-4">
                  Complete White-Label Platform
                </CardTitle>
                <p className="text-xl text-blue-200">
                  Everything you need to launch your own auto-detecting AI service
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-2 gap-12 mb-8">
                  
                  {/* Setup Fee */}
                  <div className="text-center">
                    <div className="bg-white/10 rounded-xl p-8 mb-6">
                      <div className="text-6xl font-bold text-yellow-400 mb-2">$75,000</div>
                      <div className="text-2xl text-yellow-200 mb-4">One-Time Setup Fee</div>
                      <div className="text-lg text-blue-200">
                        Complete platform implementation and customization
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Full platform white-labeling with your branding</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Complete technical implementation and setup</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Staff training and onboarding (5 people)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Domain setup and hosting configuration</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Payment processing integration (Stripe)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">First 90 days technical support included</span>
                      </div>
                    </div>
                  </div>

                  {/* Monthly License */}
                  <div className="text-center">
                    <div className="bg-white/10 rounded-xl p-8 mb-6">
                      <div className="text-6xl font-bold text-green-400 mb-2">$8,000</div>
                      <div className="text-2xl text-green-200 mb-4">Monthly License</div>
                      <div className="text-lg text-blue-200">
                        Ongoing platform access and improvements
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Unlimited customer usage and transactions</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Continuous AI model improvements and updates</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">New industry detection modules added quarterly</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">24/7 technical support and platform monitoring</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Data analytics and customer insights dashboard</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Marketing materials and sales training resources</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ROI Calculation */}
                <div className="bg-gradient-to-r from-green-600/30 to-blue-600/30 rounded-xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-green-400 mb-4">ROI Breakdown</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-3xl font-bold text-green-400">15</div>
                      <div className="text-lg text-green-200">Customers to Break Even</div>
                      <div className="text-sm text-blue-200">At $599/month each</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-yellow-400">60 Days</div>
                      <div className="text-lg text-yellow-200">Typical Break-Even Time</div>
                      <div className="text-sm text-blue-200">Based on partner data</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-purple-400">500%+</div>
                      <div className="text-lg text-purple-200">Year 1 ROI Potential</div>
                      <div className="text-sm text-blue-200">After 2-3 years growth</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Scenarios */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-400 text-center">Start Small</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-blue-400">25 Customers</div>
                  <div className="space-y-2">
                    <div className="text-lg text-blue-200">Monthly Revenue: $12,475</div>
                    <div className="text-lg text-blue-200">Annual Revenue: $149,700</div>
                    <div className="text-sm text-green-300">Break even in 8 months</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white border-yellow-400">
                <CardHeader>
                  <CardTitle className="text-xl text-yellow-400 text-center">Growth Mode</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-yellow-400">75 Customers</div>
                  <div className="space-y-2">
                    <div className="text-lg text-yellow-200">Monthly Revenue: $37,425</div>
                    <div className="text-lg text-yellow-200">Annual Revenue: $449,100</div>
                    <div className="text-sm text-green-300">Strong ROI after Year 1</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-green-400 text-center">Established Business</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-green-400">150 Customers</div>
                  <div className="space-y-2">
                    <div className="text-lg text-green-200">Monthly Revenue: $74,850</div>
                    <div className="text-lg text-green-200">Annual Revenue: $898,200</div>
                    <div className="text-sm text-green-300">Sustainable growth achieved</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Industries Supported */}
            <Card className="bg-white/10 border-white/20 text-white mb-12">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-yellow-400">
                  Pre-Configured Industries
                </CardTitle>
                <p className="text-center text-blue-200">
                  Platform automatically detects and adapts to these industries (easily expandable)
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { name: 'Automotive', price: '$599/mo' },
                    { name: 'Restaurants', price: '$299/mo' },
                    { name: 'Medical', price: '$899/mo' },
                    { name: 'Pet Breeding', price: '$449/mo' },
                    { name: 'Retail/E-commerce', price: '$299/mo' },
                    { name: 'HVAC', price: '$499/mo' },
                    { name: 'Manufacturing', price: '$1,299/mo' },
                    { name: 'Custom Industries', price: 'Auto-priced' }
                  ].map((industry) => (
                    <div key={industry.name} className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 p-4 rounded-lg text-center">
                      <div className="font-bold text-white mb-2">{industry.name}</div>
                      <div className="text-yellow-400 font-semibold">{industry.price}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Section */}
            <Card className="bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-blue-400/50 text-white">
              <CardContent className="text-center py-12">
                <h3 className="text-3xl font-bold text-yellow-400 mb-6">
                  Ready to License the Platform?
                </h3>
                <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
                  Join the revolution. License our auto-detecting AI platform and start generating 
                  massive revenue in your industry within 60 days.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-black font-bold text-xl px-8 py-4"
                    onClick={() => window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=White-Label%20Platform%20Licensing&body=I%20am%20interested%20in%20licensing%20your%20auto-detecting%20AI%20platform%20for%20$75K%20setup%20and%20$8K/month.%20Please%20contact%20me%20to%20discuss%20implementation.'}
                  >
                    <DollarSign className="w-6 h-6 mr-2" />
                    License Now - $75K + $8K/mo
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white hover:text-black"
                    onClick={() => window.location.href = '/white-label'}
                  >
                    <Zap className="w-6 h-6 mr-2" />
                    See Platform Demo
                  </Button>
                </div>
                
                <div className="mt-8 text-lg text-yellow-300">
                  Contact: thelaundromatfb@gmail.com | Three Generations of Industry Expertise
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}