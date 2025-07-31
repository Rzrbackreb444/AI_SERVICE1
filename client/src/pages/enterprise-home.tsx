import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  ArrowRight, 
  CheckCircle, 
  Bot, 
  MapPin, 
  Wrench, 
  Brain,
  Zap,
  Shield,
  Globe,
  Users,
  BarChart3,
  Database,
  Cpu,
  TrendingUp,
  Target,
  Award,
  Building2
} from "lucide-react";
import MinimalLogo from "@/components/MinimalLogo";
import OptimalSocialMeta from "@/components/optimal-social-meta";

export default function EnterpriseHome() {
  const enterpriseFeatures = [
    {
      icon: <Brain className="w-8 h-8 text-blue-600" />,
      title: "AI-Powered Operations",
      description: "Intelligent systems that continuously optimize every aspect of your laundromat business",
      features: [
        "92% diagnostic accuracy across all equipment",
        "Predictive maintenance scheduling",
        "Real-time performance optimization",
        "Automated cost reduction strategies"
      ],
      value: "$47K+ Annual Savings"
    },
    {
      icon: <Database className="w-8 h-8 text-emerald-600" />,
      title: "Comprehensive POS System",
      description: "Complete point-of-sale solution replacing multiple expensive systems",
      features: [
        "Multi-payment processing",
        "Wash & fold management",
        "Pickup & delivery coordination",
        "Employee performance tracking"
      ],
      value: "Replaces $1,400/month solutions"
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
      title: "Business Intelligence",
      description: "Real-time analytics and insights for data-driven decision making",
      features: [
        "Revenue optimization algorithms",
        "Customer behavior analysis",
        "Market trend identification",
        "Competitive positioning insights"
      ],
      value: "15-25% Revenue Increase"
    },
    {
      icon: <Globe className="w-8 h-8 text-indigo-600" />,
      title: "Marketing Automation",
      description: "Automated content creation and customer acquisition systems",
      features: [
        "SEO-optimized content generation",
        "Social media automation",
        "Customer retention campaigns",
        "Local market domination strategies"
      ],
      value: "80% Marketing Cost Reduction"
    }
  ];

  const testimonials = [
    {
      name: "Nick Kremers",
      title: "Platform Creator & Stroke Survivor",
      location: "Arkansas",
      quote: "After 30+ years in commercial laundry and surviving a stroke, I built this AI system because I understand equipment failure patterns others miss.",
      savings: "Life Experience",
      rating: 5
    },
    {
      name: "Development Story",
      title: "Service Guy AI Named After Dad",
      location: "Family Legacy", 
      quote: "Service Guy AI is named after my dad who taught me everything about commercial laundry. This technology honors his legacy while solving real industry problems.",
      savings: "Generational Knowledge",
      rating: 5
    },
    {
      name: "Medical Reality",
      title: "Enhanced Pattern Recognition",
      location: "Post-Stroke Recovery",
      quote: "The stroke recovery enhanced my pattern recognition abilities. I can see equipment failure indicators that others miss - this AI replicates that enhanced perception.",
      savings: "Enhanced Cognition",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Professional",
      price: "$149",
      period: "/month",
      description: "Complete AI operations platform for single locations",
      features: [
        "AI-powered equipment diagnostics",
        "Comprehensive POS system",
        "Real-time business analytics",
        "Marketing automation tools",
        "24/7 technical support",
        "Mobile optimization"
      ],
      popular: true
    },
    {
      name: "Enterprise", 
      price: "$399",
      period: "/month",
      description: "Advanced multi-location management with white-label options",
      features: [
        "Everything in Professional",
        "Multi-location management",
        "White-label branding",
        "Advanced API access",
        "Custom integrations",
        "Dedicated account manager",
        "SLA guarantees"
      ],
      popular: false
    },
    {
      name: "Enterprise Plus",
      price: "Custom",
      period: "pricing",
      description: "Fully customized solutions for large operations",
      features: [
        "Everything in Enterprise",
        "Custom development",
        "On-premise deployment",
        "Advanced security compliance",
        "Priority support",
        "Training & consultation"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <OptimalSocialMeta 
        title="LaundryIQ™ - Professional AI Operations Platform"
        description="Enterprise-grade laundromat management platform with AI-powered diagnostics, comprehensive POS, and intelligent business optimization."
      />

      {/* Enterprise Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <MinimalLogo size="lg" variant="primary" />
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/enterprise" className="text-gray-600 hover:text-blue-600 font-medium">Enterprise</Link>
              <Link href="/pricing" className="text-gray-600 hover:text-blue-600 font-medium">Pricing</Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600 font-medium">About</Link>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">
                Start Free Trial
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-blue-100 text-blue-800 px-4 py-2 text-sm font-semibold">
            Fortune 500-Grade Platform
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Intelligent Laundromat
            <br />
            <span className="text-transparent bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text">
              Operations Platform
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Replace expensive legacy systems with one comprehensive AI-powered platform. 
            Reduce costs by 80% while increasing profits by 25%+.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-gray-300 px-8 py-4 text-lg font-semibold">
              Watch Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">$2.3M+</div>
              <div className="text-gray-600">Customer Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">92%</div>
              <div className="text-gray-600">Diagnostic Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Active Locations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Enterprise-Grade Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional tools that scale from single locations to multi-state operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {enterpriseFeatures.map((feature, index) => (
              <Card key={index} className="p-8 bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                <CardHeader className="pb-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-gray-50">
                      {feature.icon}
                    </div>
                    <div className="ml-4">
                      <CardTitle className="text-2xl font-bold text-gray-900">{feature.title}</CardTitle>
                      <div className="text-lg font-semibold text-emerald-600">{feature.value}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600">
              Real results from real laundromat operators
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-white shadow-lg border-0">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.title}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                    <div className="text-sm font-semibold text-emerald-600 mt-2">{testimonial.savings}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Professional Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Enterprise-grade platform at a fraction of competitor costs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`p-8 bg-white shadow-lg border-0 relative ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</CardTitle>
                  <div className="text-4xl font-black text-gray-900 mb-2">
                    {plan.price}<span className="text-lg font-normal text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full py-3 ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}>
                    {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-emerald-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-12">
            Join hundreds of successful laundromat operators using LaundryIQ™
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <MinimalLogo size="lg" variant="white" />
              <p className="text-gray-400 mt-4">
                Professional AI operations platform for the commercial laundry industry.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features">Features</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="/enterprise">Enterprise</Link></li>
                <li><Link href="/api">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/blog">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/docs">Documentation</Link></li>
                <li><Link href="/status">Status</Link></li>
                <li><Link href="/security">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 LaundryIQ™. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}