import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, TrendingUp, Shield, Users, Clock, CheckCircle } from 'lucide-react';

// Trust Signals & Social Proof Page
export default function TrustSignals() {
  const testimonials = [
    {
      name: "Maria Santos",
      business: "Sunshine Laundromat, Miami FL",
      image: "/api/placeholder/80/80",
      quote: "LaundryIQ caught a bearing failure 2 weeks before it would have cost me $3,200. The AI is scary accurate.",
      savings: "$3,200",
      timeframe: "First month",
      rating: 5
    },
    {
      name: "David Chen", 
      business: "Metro Wash Centers (5 locations)",
      image: "/api/placeholder/80/80",
      quote: "Revenue up 18% across all locations. The predictive maintenance alone saves us $15K+ annually.",
      savings: "$47,000",
      timeframe: "Six months",
      rating: 5
    },
    {
      name: "Jennifer Rodriguez",
      business: "Family Coin Laundry, Phoenix AZ",
      image: "/api/placeholder/80/80", 
      quote: "I get my evenings back. LaundryIQ handles everything - I just check my phone for the daily summary.",
      savings: "7 hours weekly",
      timeframe: "Ongoing",
      rating: 5
    },
    {
      name: "Robert Kim",
      business: "Northside Laundromat, Seattle WA",
      image: "/api/placeholder/80/80",
      quote: "Best investment I've made. The customer analytics helped me optimize pricing and boost profit margins.",
      savings: "$1,800",
      timeframe: "Three months",
      rating: 5
    }
  ];

  const caseStudies = [
    {
      title: "Metro Laundromat Network: $156K Annual Savings",
      location: "Chicago, IL - 8 locations",
      challenge: "Rising maintenance costs and unpredictable equipment failures across multiple locations",
      solution: "Implemented LaundryIQ's predictive maintenance and centralized monitoring system",
      results: [
        "87% reduction in emergency service calls",
        "$156,300 annual maintenance cost savings", 
        "23% improvement in equipment uptime",
        "Centralized management of all 8 locations from single dashboard"
      ],
      timeframe: "12 months",
      roi: "947%"
    },
    {
      title: "Sunrise Coin Laundry: 45% Revenue Increase",
      location: "Austin, TX - Single location",
      challenge: "Stagnant revenue and difficulty optimizing pricing and operations",
      solution: "AI-powered revenue optimization and customer behavior analysis", 
      results: [
        "45% increase in monthly revenue",
        "Customer retention improved by 31%",
        "Optimal pricing strategies increased profit margins",
        "Automated loyalty program boosted repeat visits"
      ],
      timeframe: "8 months",
      roi: "623%"
    },
    {
      title: "Family Wash Express: From Chaos to Control",
      location: "Denver, CO - 3 locations",
      challenge: "Owner spending 60+ hours weekly managing operations manually",
      solution: "Complete automation suite with WhatsApp alerts and predictive analytics",
      results: [
        "Time commitment reduced to 15 hours weekly",
        "Zero emergency equipment failures in 6 months",
        "$23,400 saved in prevented downtime",
        "Family time restored, stress eliminated"
      ],
      timeframe: "6 months", 
      roi: "412%"
    }
  ];

  const metrics = [
    { label: "Laundromats Protected", value: "847", suffix: "+", icon: <Shield className="w-5 h-5" /> },
    { label: "Failures Prevented", value: "2,156", suffix: "+", icon: <CheckCircle className="w-5 h-5" /> },
    { label: "Hours Saved Weekly", value: "12,000", suffix: "+", icon: <Clock className="w-5 h-5" /> },
    { label: "Total Savings", value: "$4.2M", suffix: "+", icon: <TrendingUp className="w-5 h-5" /> }
  ];

  const certifications = [
    {
      title: "SOC 2 Type II Compliant",
      description: "Enterprise-grade security and data protection standards",
      icon: <Shield className="w-6 h-6 text-blue-600" />
    },
    {
      title: "99.9% Uptime SLA", 
      description: "Guaranteed reliability with redundant infrastructure",
      icon: <TrendingUp className="w-6 h-6 text-green-600" />
    },
    {
      title: "24/7 Monitoring",
      description: "Continuous system health monitoring and alerting", 
      icon: <Clock className="w-6 h-6 text-purple-600" />
    },
    {
      title: "Industry Expertise",
      description: "Built by 30+ year laundromat industry veterans",
      icon: <Users className="w-6 h-6 text-orange-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Trusted by Laundromat Owners Nationwide
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Real results from real businesses. See why LaundryIQ is the trusted choice for serious laundromat owners.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card key={index} className="text-center border-gray-200 hover:border-blue-300 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-3">
                  {metric.icon}
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {metric.value}{metric.suffix}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {metric.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Customer Testimonials */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Real feedback from laundromat owners who've transformed their businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-gray-200 hover:border-blue-300 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.business}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <blockquote className="text-gray-700 dark:text-gray-300 italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div>
                      <span className="text-sm text-gray-600">Savings:</span>
                      <div className="font-bold text-green-600">{testimonial.savings}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-600">Timeframe:</span>
                      <div className="font-medium">{testimonial.timeframe}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Detailed Case Studies */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Detailed Success Stories</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Deep dives into how LaundryIQ transformed real businesses
            </p>
          </div>

          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{study.title}</CardTitle>
                      <p className="text-gray-600 dark:text-gray-400">{study.location}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-lg px-3 py-1">
                      {study.roi} ROI
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-red-700 mb-2">The Challenge</h4>
                      <p className="text-gray-700 dark:text-gray-300">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-700 mb-2">LaundryIQ Solution</h4>
                      <p className="text-gray-700 dark:text-gray-300">{study.solution}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-700 mb-3">Results Achieved</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {study.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-blue-200">
                    <div>
                      <span className="text-sm text-gray-600">Implementation Time:</span>
                      <span className="font-medium ml-2">{study.timeframe}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      Read Full Case Study
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Trust & Security */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Enterprise-Grade Security & Reliability</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Built to Fortune 500 standards with industry-leading security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center border-gray-200 hover:border-blue-300 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-3">
                    {cert.icon}
                  </div>
                  <h4 className="font-semibold mb-2">{cert.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {cert.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Social Proof CTA */}
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 border-blue-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Join 800+ Successful Laundromat Owners
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Stop wondering if LaundryIQ works. Join the growing community of owners who've already transformed their businesses.
            </p>
            
            <div className="flex items-center justify-center gap-6 my-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">94.7%</div>
                <div className="text-sm text-gray-600">Customer Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">$8,400</div>
                <div className="text-sm text-gray-600">Average Annual Savings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">2.3x</div>
                <div className="text-sm text-gray-600">ROI Within First Year</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Your Success Story
              </Button>
              <Button size="lg" variant="outline">
                Talk to a Customer
              </Button>
            </div>
            
            <p className="text-sm text-gray-500">
              10-day free trial • No setup fees • Cancel anytime
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}