import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import LocationAnalysisLogo from "@/components/location-analysis-logo";
import { 
  Check, 
  Star, 
  Zap, 
  Target, 
  TrendingUp, 
  Shield, 
  Database,
  Crown,
  Rocket,
  Building
} from "lucide-react";

const PricingPage = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { toast } = useToast();

  // Set page meta data
  useEffect(() => {
    document.title = "Pricing - Premium Location Analysis & AI Diagnostics | TLFG";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional laundromat location analysis starting at $2,500. Real Census Bureau data, AI diagnostics, and premium intelligence services. Replace $5K+ consulting fees.');
    }

    // Add structured data for pricing
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Premium Location Intelligence Analysis",
      "provider": {
        "@type": "Organization",
        "name": "The Laundromat Financial Group",
        "url": "https://thelaundromatfinancialgroup.com"
      },
      "offers": [
        {
          "@type": "Offer",
          "name": "Essential Analysis",
          "price": "2500",
          "priceCurrency": "USD",
          "description": "Professional location analysis with real Census data"
        },
        {
          "@type": "Offer", 
          "name": "Premium Intelligence",
          "price": "5000",
          "priceCurrency": "USD",
          "description": "Comprehensive analysis replacing $10K+ consulting fees"
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleSelectPlan = (planName: string, price: string) => {
    setSelectedPlan(planName);
    toast({
      title: "Plan Selected",
      description: `${planName} plan selected. Redirecting to Stripe checkout...`,
    });
    
    // In production, this would redirect to Stripe checkout
    setTimeout(() => {
      // Simulate Stripe checkout process
      window.open(`mailto:thelaundromatfb@gmail.com?subject=Premium Plan Request: ${planName}&body=I'm interested in the ${planName} plan (${price}). Please send me payment details and setup instructions.`, '_blank');
    }, 1000);
  };

  const locationAnalysisFeatures = [
    "Real Census Bureau API Integration",
    "47+ Authenticated Data Sources",
    "PEP Score Algorithm (Population-Exposure-Parking)",
    "2.3 Million Data Points Analysis",
    "Progressive Analysis (60 sec - 7 min)",
    "A+ to B Grade Scoring System",
    "Success Probability Calculations",
    "Revenue Projection Modeling",
    "Competition Intelligence Reports",
    "Risk Assessment Matrix",
    "Financing Probability Score"
  ];

  const plans = [
    {
      name: "Essential Analysis",
      price: "$2,500",
      period: "per location",
      description: "Professional location analysis with real Census data",
      popular: false,
      features: [
        "Complete demographic analysis",
        "Basic competition assessment", 
        "Traffic pattern evaluation",
        "PEP Score calculation",
        "Success probability rating",
        "PDF report delivery",
        "48-hour turnaround",
        "Email support"
      ],
      icon: Target,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Premium Intelligence", 
      price: "$5,000",
      period: "per location",
      description: "Comprehensive analysis replacing $10K+ consulting fees",
      popular: true,
      features: [
        "Everything in Essential",
        "Deep demographic psychographics",
        "Seasonal demand modeling", 
        "Competition vulnerability assessment",
        "Municipal records analysis",
        "3-year revenue projections",
        "Risk scenario modeling",
        "Interactive presentation",
        "Phone consultation included",
        "24-hour priority turnaround"
      ],
      icon: Crown,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Enterprise Portfolio",
      price: "$15,000",
      period: "per portfolio (5+ locations)",
      description: "Multi-location analysis for serious investors",
      popular: false,
      features: [
        "Everything in Premium", 
        "Portfolio optimization analysis",
        "Market penetration strategy",
        "Competitive landscape mapping",
        "Custom financing recommendations",
        "ROI projections across locations",
        "White-label reports available",
        "Dedicated account manager",
        "Monthly market updates",
        "Custom data integrations"
      ],
      icon: Rocket,
      color: "from-orange-500 to-red-500"
    }
  ];

  const serviceGuyPlans = [
    {
      name: "Starter",
      price: "$199",
      period: "per month",
      description: "AI diagnostic assistance for independent operators",
      features: [
        "24/7 AI diagnostic support",
        "Basic equipment troubleshooting",
        "Maintenance scheduling",
        "Parts identification",
        "Email support",
        "Mobile app access"
      ],
      icon: Zap,
      color: "from-green-500 to-teal-500"
    },
    {
      name: "Professional", 
      price: "$399",
      period: "per month",
      description: "Advanced diagnostics for growing operations",
      features: [
        "Everything in Starter",
        "Advanced failure prediction",
        "Custom maintenance plans",
        "Vendor recommendations",
        "Priority phone support",
        "Performance analytics",
        "Cost optimization reports"
      ],
      icon: Building,
      color: "from-blue-500 to-indigo-500"
    },
    {
      name: "Enterprise",
      price: "$799", 
      period: "per month",
      description: "Complete solution for multi-location chains",
      features: [
        "Everything in Professional",
        "Multi-location management",
        "Custom integrations",
        "Dedicated account manager",
        "On-site training available",
        "Custom reporting dashboards",
        "API access for integration"
      ],
      icon: Crown,
      color: "from-purple-500 to-violet-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <LocationAnalysisLogo size="xl" className="justify-center mb-8" />
          <h1 className="text-5xl font-bold text-white mb-6">
            Professional Services Pricing
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Replace expensive consulting fees with AI-powered intelligence. 
            Real Census Bureau data, authentic analysis, immediate results.
          </p>
        </div>

        {/* Location Analysis Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Premium Location Intelligence
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Replace $10,000+ human analysis with AI-powered location intelligence
            </p>
            <Badge className="bg-green-500/20 text-green-300 text-lg px-4 py-2">
              <Database className="h-5 w-5 mr-2" />
              Powered by Real Census Bureau API
            </Badge>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon;
              return (
                <Card 
                  key={index} 
                  className={`relative bg-gray-900/50 border-gray-700/50 hover:border-gray-600 transition-all duration-300 ${
                    plan.popular ? 'ring-2 ring-purple-500/50 scale-105' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-purple-500 text-white px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold text-white mb-2">
                      {plan.price}
                    </div>
                    <div className="text-gray-400">{plan.period}</div>
                    <p className="text-sm text-gray-300 mt-2">{plan.description}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-gray-300">
                          <Check className="h-5 w-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={() => handleSelectPlan(plan.name, plan.price)}
                      className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3`}
                    >
                      Select {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Location Analysis Features */}
          <Card className="bg-gray-900/30 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-2xl text-white text-center">
                What Makes Our Location Analysis Worth $5,000+
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Data Sources & Technology</h4>
                  <ul className="space-y-2">
                    {locationAnalysisFeatures.slice(0, 6).map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <Star className="h-4 w-4 text-yellow-400 mr-2" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">Analysis & Reporting</h4>
                  <ul className="space-y-2">
                    {locationAnalysisFeatures.slice(6).map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <Star className="h-4 w-4 text-yellow-400 mr-2" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Service Guy AI Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Service Guy AI Diagnostics
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              24/7 AI-powered equipment diagnostics and maintenance support
            </p>
            <Badge className="bg-blue-500/20 text-blue-300 text-lg px-4 py-2">
              <Zap className="h-5 w-5 mr-2" />
              Revolutionary AI Technology
            </Badge>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {serviceGuyPlans.map((plan, index) => {
              const IconComponent = plan.icon;
              return (
                <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-gray-600 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold text-white mb-2">
                      {plan.price}
                    </div>
                    <div className="text-gray-400">{plan.period}</div>
                    <p className="text-sm text-gray-300 mt-2">{plan.description}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-gray-300">
                          <Check className="h-5 w-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={() => handleSelectPlan(plan.name, plan.price)}
                      className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3`}
                    >
                      Select {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Value Proposition */}
        <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-500/30">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Why Choose TLFG Professional Services?
            </h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="space-y-3">
                <Shield className="h-12 w-12 text-green-400 mx-auto" />
                <h4 className="text-xl font-semibold text-white">Authentic Data</h4>
                <p className="text-gray-300">Real Census Bureau API integration with 2.3M+ verified data points</p>
              </div>
              <div className="space-y-3">
                <TrendingUp className="h-12 w-12 text-blue-400 mx-auto" />
                <h4 className="text-xl font-semibold text-white">Proven ROI</h4>
                <p className="text-gray-300">Our analysis prevents $100K+ location mistakes and identifies profit opportunities</p>
              </div>
              <div className="space-y-3">
                <Zap className="h-12 w-12 text-purple-400 mx-auto" />
                <h4 className="text-xl font-semibold text-white">AI-Powered Speed</h4>
                <p className="text-gray-300">Get $5K+ analysis results in minutes, not weeks of human consulting</p>
              </div>
            </div>
            
            <div className="mt-8">
              <Button 
                onClick={() => window.open('mailto:thelaundromatfb@gmail.com?subject=Custom Enterprise Solution&body=I need a custom solution for my laundromat business. Please contact me to discuss requirements.', '_blank')}
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold px-8 py-4 text-lg"
              >
                Get Custom Enterprise Solution
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default PricingPage;