import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, DollarSign, TrendingUp, CheckCircle, Zap, Crown, Rocket } from "lucide-react";
import SEOHead from "@/components/seo-head";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialShareButton from "@/components/social-share-button";
import { SOCIAL_SHARE_CONFIGS } from "@/utils/social-share";
import tlgfLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";

export default function WhiteLabelLanding() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <OptimalSocialMeta 
        title="White-Label AI Platform Licensing - Unlimited Industries"
        description="License our revolutionary auto-detecting AI platform. $75K setup + $8K/month. Proven revenue potential across unlimited industries."
        image={`${window.location.origin}/social-images/tlfg-facebook-optimized.svg`}
        url={window.location.href}
        type="website"
      />
      <SEOHead 
        customTitle="White-Label Auto-Detecting AI Platform | Unlimited Industry Licensing"
        customDescription="License our revolutionary auto-detecting AI platform that transforms into the perfect expert for ANY industry. $75K setup + $8K/month. Proven $36M+ revenue potential."
        customKeywords="white label AI platform, industry detection software, licensing opportunities, automotive AI, restaurant AI, medical AI"
        customImage={window.location.hostname === 'thelaundromatfinancialgroup.com' 
          ? 'https://thelaundromatfinancialgroup.com/assets/white-label-social-share.jpg'
          : `${window.location.origin}/assets/white-label-demo-share.jpg`}
        customUrl={window.location.href}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-x-hidden">
        
        {/* Hero Section */}
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="text-center mb-12 md:mb-16">
            <img src={tlgfLogo} alt="TLFG Logo" className="h-12 md:h-16 mx-auto mb-6 md:mb-8" />
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-sm md:text-lg px-4 md:px-6 py-2 mb-4 md:mb-6">
              <Crown className="w-3 h-3 md:w-4 md:h-4 mr-2" />
              REVOLUTIONARY PLATFORM LICENSING
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              License the <span className="text-yellow-400">Auto-Detecting</span> AI Revolution
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-4xl mx-auto text-blue-200 leading-relaxed">
              Your customers describe their business → Our AI instantly transforms into the perfect industry expert. 
              ONE PLATFORM. UNLIMITED INDUSTRIES. PROVEN RESULTS.
            </p>
            <div className="flex flex-col gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-black font-bold text-lg md:text-xl px-6 md:px-8 py-3 md:py-4 w-full md:w-auto"
                onClick={() => setIsModalOpen(true)}
              >
                <Rocket className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                <span className="hidden md:inline">License Now - $75K Setup</span>
                <span className="md:hidden">License Now - $75K</span>
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-2" />
              </Button>
              <div className="text-base md:text-lg text-yellow-200">
                + $8,000/month licensing fee
              </div>
            </div>
          </div>

          {/* Platform Credibility */}
          <div className="bg-gradient-to-r from-blue-800/50 to-purple-800/50 rounded-xl p-8 mb-16 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Zap className="w-8 h-8 text-blue-300" />
              <div className="text-4xl font-bold text-blue-300">PROVEN</div>
            </div>
            <div className="text-xl text-blue-200">
              Auto-Detecting AI Technology That Actually Works
            </div>
            <div className="text-lg text-blue-300 mt-2">
              Three generations of commercial equipment expertise
            </div>
          </div>

          {/* What You Get */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-yellow-400 flex items-center gap-3">
                  <Zap className="w-6 h-6" />
                  Complete Auto-Detecting Platform
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-semibold">Industry Auto-Detection Engine</div>
                    <div className="text-blue-200">AI analyzes customer input and instantly adapts to their industry</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-semibold">Dynamic AI Personalities</div>
                    <div className="text-blue-200">Transforms into Master Mechanic, Executive Chef, Medical Technician, etc.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-semibold">Intelligent Pricing Engine</div>
                    <div className="text-blue-200">Automatically adjusts pricing based on industry complexity</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-semibold">White-Label Customization</div>
                    <div className="text-blue-200">Your branding, your customers, your revenue</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-green-400 flex items-center gap-3">
                  <DollarSign className="w-6 h-6" />
                  Massive Revenue Potential
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-6 bg-green-500/20 rounded-lg">
                  <div className="text-4xl font-bold text-green-400 mb-2">$500K+</div>
                  <div className="text-lg text-green-200">Realistic Year 1 Partner Revenue</div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-blue-500/20 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">$599</div>
                    <div className="text-sm text-blue-200">Automotive Monthly</div>
                  </div>
                  <div className="bg-purple-500/20 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">$899</div>
                    <div className="text-sm text-purple-200">Medical Monthly</div>
                  </div>
                </div>
                <div className="text-center text-yellow-300 font-semibold">
                  Auto-detects ANY industry and sets optimal pricing
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Industry Demos */}
          <Card className="bg-white/10 border-white/20 text-white mb-16">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-yellow-400">
                🎯 LIVE INDUSTRY DETECTION DEMOS
              </CardTitle>
              <p className="text-center text-blue-200 text-lg">
                Click any industry to see the AI instantly transform into the perfect expert
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Automotive Repair', customers: '150K shops', revenue: '$599/mo', route: '/industry-demos', demo: 'squealing-brakes' },
                  { name: 'Restaurants', customers: '1M locations', revenue: '$299/mo', route: '/industry-demos', demo: 'pizza-oven' },
                  { name: 'Medical Practices', customers: '250K practices', revenue: '$899/mo', route: '/industry-demos', demo: 'ultrasound' },
                  { name: 'Pet Breeding', customers: '50K breeders', revenue: '$449/mo', route: '/industry-demos', demo: 'whelping-box' },
                  { name: 'Retail & E-commerce', customers: '500K stores', revenue: '$299/mo', route: '/industry-demos', demo: 'pos-system' },
                  { name: 'HVAC Contractors', customers: '120K businesses', revenue: '$499/mo', route: '/industry-demos', demo: 'rooftop-unit' },
                  { name: 'Manufacturing', customers: '250K facilities', revenue: '$1,299/mo', route: '/industry-demos', demo: 'injection-molding' },
                  { name: 'See ALL Demos', customers: 'Interactive', revenue: 'Live AI', route: '/industry-demos', demo: 'all' }
                ].map((industry) => (
                  <div 
                    key={industry.name} 
                    className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 p-4 rounded-lg text-center cursor-pointer hover:from-blue-500/40 hover:to-purple-500/40 transition-all duration-300 border-2 border-transparent hover:border-yellow-400/50"
                    onClick={() => window.location.href = industry.route}
                  >
                    <div className="font-bold text-white mb-2">{industry.name}</div>
                    <div className="text-sm text-blue-200 mb-1">{industry.customers}</div>
                    <div className="text-lg font-semibold text-yellow-400 mb-2">{industry.revenue}</div>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold"
                    >
                      <Zap className="w-3 h-3 mr-1" />
                      LIVE DEMO
                    </Button>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-xl px-8 py-4"
                  onClick={() => window.location.href = '/industry-demos'}
                >
                  <Zap className="w-6 h-6 mr-2" />
                  See ALL Industry Demos
                  <ArrowRight className="w-6 h-6 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Partner Benefits */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8 text-yellow-400">Why License Our Platform</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-green-400">Instant Competitive Advantage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-200">
                    Nobody else has true auto-detection. Your customers will experience magic 
                    that your competitors simply cannot match.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-400">Proven Technology</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-200">
                    Built on decades of commercial equipment expertise and real-world 
                    industry knowledge from three generations of service experience.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">Unlimited Scalability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-200">
                    Start with your core industry, then expand to ANY industry as 
                    opportunities arise. No limits.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Pricing */}
          <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400/30 text-white max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-yellow-400">
                White-Label Licensing
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 p-6 rounded-lg">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">$75,000</div>
                  <div className="text-lg text-yellow-200 mb-4">Setup Fee</div>
                  <ul className="text-left text-blue-200 space-y-2">
                    <li>• Complete platform customization</li>
                    <li>• Your branding integration</li>
                    <li>• Technical implementation</li>
                    <li>• Staff training included</li>
                  </ul>
                </div>
                <div className="bg-white/10 p-6 rounded-lg">
                  <div className="text-4xl font-bold text-green-400 mb-2">$8,000</div>
                  <div className="text-lg text-green-200 mb-4">Monthly License</div>
                  <ul className="text-left text-blue-200 space-y-2">
                    <li>• Unlimited customer usage</li>
                    <li>• Continuous AI improvements</li>
                    <li>• Technical support</li>
                    <li>• New industry additions</li>
                  </ul>
                </div>
              </div>
              <div className="text-xl text-yellow-300 font-semibold">
                ROI: Break even with just 15 customers at $599/month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="bg-white max-w-lg w-full">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Get Started with White-Label Licensing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Ready to license our revolutionary auto-detecting AI platform? 
                    Contact us to discuss implementation and start generating revenue.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="font-semibold text-blue-900 mb-2">Next Steps:</div>
                    <ol className="list-decimal list-inside space-y-1 text-blue-800">
                      <li>Schedule platform demonstration</li>
                      <li>Discuss your target market</li>
                      <li>Customize for your industry</li>
                      <li>Begin revenue generation</li>
                    </ol>
                  </div>
                  <div className="text-center">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white mr-4"
                      onClick={() => window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=White-Label%20Licensing%20Inquiry&body=I%20am%20interested%20in%20licensing%20your%20auto-detecting%20AI%20platform.%20Please%20contact%20me%20to%20discuss%20implementation.'}
                    >
                      Contact Us Now
                    </Button>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Close
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </>
  );
}