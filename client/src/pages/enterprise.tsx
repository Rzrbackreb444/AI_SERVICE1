import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SEOHead from "@/components/seo-head";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import EnterpriseFeatures from "@/components/enterprise-features";
import AdvancedAnalyticsDashboard from "@/components/advanced-analytics-dashboard";
import EnterpriseSecurity from "@/components/enterprise-security";
import PerformanceOptimizer from "@/components/performance-optimizer";
import { Building2, Crown, Zap, ArrowRight, Phone, Mail, Calendar } from "lucide-react";
import tlgfLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";

export default function Enterprise() {
  const [activeTab, setActiveTab] = useState("overview");

  const enterpriseTiers = [
    {
      name: "Professional",
      price: "$2,999",
      period: "per month",
      description: "Advanced features for growing businesses",
      features: [
        "Up to 50,000 API calls/month",
        "Advanced analytics dashboard",
        "Priority support (4-hour response)",
        "Custom branding options",
        "Multi-user team management",
        "Advanced AI performance engine"
      ],
      color: "from-blue-600 to-purple-600",
      popular: false
    },
    {
      name: "Enterprise",
      price: "$9,999",
      period: "per month",
      description: "Full enterprise features with dedicated support",
      features: [
        "Unlimited API calls",
        "Enterprise security & compliance",
        "24/7 dedicated support team",
        "White-label deployment",
        "Custom integrations",
        "Multi-tenant architecture",
        "SLA guarantees",
        "On-premises deployment option"
      ],
      color: "from-purple-600 to-pink-600",
      popular: true
    },
    {
      name: "Enterprise Plus",
      price: "Custom",
      period: "pricing",
      description: "Fully customized solution for Fortune 500",
      features: [
        "Everything in Enterprise",
        "Custom AI model training",
        "Dedicated cloud infrastructure",
        "White-glove implementation",
        "Executive success manager",
        "Custom compliance requirements",
        "Global deployment support",
        "Advanced threat protection"
      ],
      color: "from-pink-600 to-red-600",
      popular: false
    }
  ];

  return (
    <>
      <OptimalSocialMeta 
        title="Enterprise AI Platform | TLFG Enterprise Solutions"
        description="Enterprise-grade AI platform with advanced security, compliance, and scalability. SOC 2 certified with 99.99% uptime SLA for Fortune 500 companies."
        image={`${window.location.origin}/social-images/tlfg-facebook-optimized.svg`}
        url={window.location.href}
        type="website"
      />
      <SEOHead 
        customTitle="Enterprise AI Platform | TLFG Enterprise Solutions"
        customDescription="Enterprise-grade AI platform with advanced security, compliance, and scalability. SOC 2 certified with 99.99% uptime SLA for Fortune 500 companies."
        customKeywords="enterprise AI platform, SOC 2 compliance, enterprise security, scalable AI solutions, Fortune 500 AI"
        customImage={`${window.location.origin}/social-images/tlfg-social-card.svg`}
        customUrl={window.location.href}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 overflow-x-hidden">
        
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white overflow-hidden">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <img src={tlgfLogo} alt="TLFG Logo" className="h-16 mx-auto mb-8" />
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-lg px-6 py-2 mb-6">
              <Crown className="w-4 h-4 mr-2" />
              ENTERPRISE GRADE PLATFORM
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Enterprise <span className="text-yellow-400">AI Platform</span><br />
              Built for Scale
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-blue-200 leading-relaxed">
              Mission-critical AI infrastructure trusted by Fortune 500 companies. 
              SOC 2 certified, 99.99% uptime SLA, and enterprise-grade security.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-black font-bold text-xl px-8 py-4"
              >
                <Calendar className="w-6 h-6 mr-2" />
                Schedule Enterprise Demo
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-slate-900 px-8 py-4 text-xl font-bold"
              >
                <Phone className="w-6 h-6 mr-2" />
                Call Enterprise Sales
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">99.99%</div>
                <div className="text-blue-200">Uptime SLA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">SOC 2</div>
                <div className="text-blue-200">Type II Certified</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
                <div className="text-blue-200">Expert Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">500+</div>
                <div className="text-blue-200">Enterprise Clients</div>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Content Tabs */}
        <section className="py-16">
          <div className="container mx-auto max-w-7xl px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-8">
                <TabsTrigger value="overview" className="text-base font-semibold">Overview</TabsTrigger>
                <TabsTrigger value="features" className="text-base font-semibold">Features</TabsTrigger>
                <TabsTrigger value="analytics" className="text-base font-semibold">Analytics</TabsTrigger>
                <TabsTrigger value="performance" className="text-base font-semibold">Performance</TabsTrigger>
                <TabsTrigger value="security" className="text-base font-semibold">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-16">
                {/* Enterprise Pricing */}
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-6 text-gray-900">Enterprise Pricing</h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Scalable pricing designed for enterprises with advanced features, 
                    dedicated support, and enterprise-grade security.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {enterpriseTiers.map((tier, index) => (
                    <Card 
                      key={index} 
                      className={`relative border-2 ${tier.popular ? 'border-purple-300 shadow-xl scale-105' : 'border-gray-200'} hover:shadow-lg transition-all duration-300`}
                    >
                      {tier.popular && (
                        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1">
                          Most Popular
                        </Badge>
                      )}
                      <CardHeader className="text-center pb-6">
                        <div className={`w-16 h-16 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                          <Building2 className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-2xl text-gray-900">{tier.name}</CardTitle>
                        <div className="text-4xl font-bold text-gray-900 mt-4">
                          {tier.price}
                          <span className="text-lg font-normal text-gray-600">/{tier.period}</span>
                        </div>
                        <p className="text-gray-600 mt-2">{tier.description}</p>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3 mb-8">
                          {tier.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-gray-700">
                              <Zap className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button 
                          className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white font-semibold py-3`}
                        >
                          {tier.name === "Enterprise Plus" ? "Contact Sales" : "Start Free Trial"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="features">
                <EnterpriseFeatures />
              </TabsContent>

              <TabsContent value="analytics">
                <AdvancedAnalyticsDashboard />
              </TabsContent>

              <TabsContent value="performance">
                <PerformanceOptimizer />
              </TabsContent>

              <TabsContent value="security">
                <EnterpriseSecurity />
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Enterprise Contact Section */}
        <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready for Enterprise Deployment?</h2>
            <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
              Join Fortune 500 companies already using our enterprise platform. 
              Get dedicated support, custom implementation, and enterprise SLAs.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
              <Card className="bg-white/10 border-white/20 text-center">
                <CardContent className="pt-6">
                  <Phone className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Enterprise Sales</h3>
                  <p className="text-blue-200 mb-4">Speak with our enterprise team</p>
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">
                    +1 (555) 123-4567
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 border-white/20 text-center">
                <CardContent className="pt-6">
                  <Mail className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Enterprise Email</h3>
                  <p className="text-blue-200 mb-4">Direct line to enterprise team</p>
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">
                    enterprise@tlfg.com
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 border-white/20 text-center">
                <CardContent className="pt-6">
                  <Calendar className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Custom Demo</h3>
                  <p className="text-blue-200 mb-4">Tailored platform demonstration</p>
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">
                    Schedule Demo
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Button 
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-black font-bold text-xl px-12 py-4"
            >
              <Building2 className="w-6 h-6 mr-2" />
              Start Enterprise Trial
              <ArrowRight className="w-6 h-6 ml-2" />
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}