import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Building, Factory, Globe, TrendingUp, Users, Zap,
  DollarSign, BarChart3, Settings, Shield, CheckCircle
} from 'lucide-react';

// Scalability & Whitelabel Architecture Showcase
export default function ScalabilityShowcase() {
  const deploymentTiers = [
    {
      name: 'Single Location',
      price: '$149/month',
      setup: '2-hour setup',
      features: [
        'Core AI diagnostics',
        'Equipment monitoring',
        'Basic business intelligence',
        'WhatsApp alerts',
        '5 integrations included'
      ],
      marketSize: '28,000 single laundromats',
      revenue: '$4.2M annual potential'
    },
    {
      name: 'Multi-Location Chain',
      price: '$299/month',
      setup: '1-day implementation',
      features: [
        'Centralized dashboard',
        'Cross-location analytics',
        'Advanced predictive AI',
        'Staff management tools',
        'Unlimited integrations'
      ],
      marketSize: '3,200 chain operations',
      revenue: '$11.5M annual potential'
    },
    {
      name: 'Enterprise Franchise',
      price: '$599/month',
      setup: '3-day deployment',
      features: [
        'White-label branding',
        'Custom workflows',
        'API access',
        'Dedicated support',
        'Training & certification'
      ],
      marketSize: '850 franchise networks',
      revenue: '$6.1M annual potential'
    }
  ];

  const industryExpansion = [
    {
      industry: 'Car Washes',
      market: '62,000 locations',
      adaptation: 'Vehicle diagnostics, chemical monitoring, customer flow optimization',
      revenue: '$110M annual potential',
      timeline: 'Q3 2025',
      difficulty: 'Medium'
    },
    {
      industry: 'Restaurants',
      market: '660,000 locations', 
      adaptation: 'Kitchen equipment monitoring, food safety compliance, inventory optimization',
      revenue: '$980M annual potential',
      timeline: 'Q4 2025',
      difficulty: 'High'
    },
    {
      industry: 'Hotels',
      market: '56,000 properties',
      adaptation: 'HVAC optimization, guest experience analytics, energy management',
      revenue: '$335M annual potential',
      timeline: 'Q2 2026',
      difficulty: 'High'
    },
    {
      industry: 'Fitness Centers',
      market: '41,000 gyms',
      adaptation: 'Equipment maintenance, member behavior analytics, energy optimization',
      revenue: '$243M annual potential',
      timeline: 'Q1 2026',
      difficulty: 'Medium'
    }
  ];

  const architectureFeatures = [
    {
      component: 'Modular AI Engine',
      description: 'Industry-agnostic machine learning core that adapts to any equipment type',
      scalability: 'Scales to 10,000+ machines per instance',
      customization: 'Equipment-specific training models'
    },
    {
      component: 'Universal Data Pipeline',
      description: 'Standardized data ingestion from any IoT sensor or equipment API',
      scalability: 'Processes 1M+ data points per hour',
      customization: 'Custom data mapping and transformation rules'
    },
    {
      component: 'White-Label Interface',
      description: 'Completely rebrandable dashboard and mobile app system',
      scalability: 'Unlimited brand configurations',
      customization: 'Custom workflows, reports, and user roles'
    },
    {
      component: 'Multi-Tenant Security',
      description: 'Enterprise-grade isolation with SOC 2 compliance',
      scalability: 'Supports 1000+ tenant organizations',
      customization: 'Custom security policies and access controls'
    }
  ];

  const revenueProjections = [
    {
      year: 'Year 1',
      laundromats: '$21.8M',
      total_expansion: '$21.8M',
      customer_count: '12,000 locations'
    },
    {
      year: 'Year 2', 
      laundromats: '$35.2M',
      car_washes: '$18.5M',
      total_expansion: '$53.7M',
      customer_count: '28,500 locations'
    },
    {
      year: 'Year 3',
      laundromats: '$47.1M',
      car_washes: '$42.3M',
      restaurants: '$125.8M',
      total_expansion: '$215.2M',
      customer_count: '89,200 locations'
    },
    {
      year: 'Year 4',
      laundromats: '$52.8M',
      car_washes: '$68.9M',
      restaurants: '$287.6M',
      hotels: '$89.4M',
      fitness: '$34.2M',
      total_expansion: '$532.9M',
      customer_count: '156,800 locations'
    },
    {
      year: 'Year 5',
      laundromats: '$58.1M',
      car_washes: '$89.7M',
      restaurants: '$456.3M',
      hotels: '$178.9M',
      fitness: '$67.8M',
      other_industries: '$234.5M',
      total_expansion: '$1.085B',
      customer_count: '298,500 locations'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-900 dark:to-purple-900 p-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Built to Scale Across Industries
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            From single laundromats to global franchise networks. One platform, unlimited possibilities.
          </p>
        </div>

        {/* Deployment Tiers */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Scalable Deployment Options</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Same powerful platform, configured for every business size
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {deploymentTiers.map((tier, index) => (
              <Card key={index} className={`border-2 ${
                index === 1 ? 'border-blue-300 bg-blue-50/50 dark:bg-blue-900/20' : 'border-gray-200'
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    {index === 1 && <Badge className="bg-blue-100 text-blue-800">Most Popular</Badge>}
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600">{tier.price}</div>
                    <div className="text-sm text-gray-600">Setup: {tier.setup}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <div className="text-sm">
                      <span className="text-gray-600">Market Size:</span>
                      <div className="font-semibold">{tier.marketSize}</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Revenue Potential:</span>
                      <div className="font-semibold text-green-600">{tier.revenue}</div>
                    </div>
                  </div>

                  <Button className="w-full" variant={index === 1 ? "default" : "outline"}>
                    {index === 1 ? 'Start Free Trial' : 'Learn More'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Industry Expansion Roadmap */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Multi-Industry Expansion Roadmap</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Proven platform architecture ready for immediate industry adaptation
            </p>
          </div>

          <div className="space-y-6">
            {industryExpansion.map((industry, index) => (
              <Card key={index} className="border-purple-200 bg-purple-50/30 dark:bg-purple-900/10">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    <div className="md:col-span-2">
                      <h3 className="text-xl font-bold text-purple-800 dark:text-purple-400 mb-2">
                        {industry.industry}
                      </h3>
                      <div className="space-y-1 text-sm">
                        <div><span className="text-gray-600">Market:</span> <span className="font-semibold">{industry.market}</span></div>
                        <div><span className="text-gray-600">Timeline:</span> <span className="font-semibold">{industry.timeline}</span></div>
                        <div><span className="text-gray-600">Complexity:</span> 
                          <Badge className={`ml-2 ${
                            industry.difficulty === 'High' ? 'bg-red-100 text-red-800' :
                            industry.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {industry.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <h4 className="font-semibold mb-2">Platform Adaptations</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{industry.adaptation}</p>
                    </div>

                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">{industry.revenue}</div>
                      <div className="text-xs text-gray-600">Annual Potential</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Modular Platform Architecture</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Built for infinite scalability and industry customization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {architectureFeatures.map((feature, index) => (
              <Card key={index} className="border-blue-200 hover:border-blue-300 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Settings className="w-6 h-6 text-blue-600" />
                    {feature.component}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 dark:text-gray-300">{feature.description}</p>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h5 className="font-semibold text-green-800 dark:text-green-400 mb-1">Scalability</h5>
                      <p className="text-sm text-green-700 dark:text-green-300">{feature.scalability}</p>
                    </div>
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <h5 className="font-semibold text-purple-800 dark:text-purple-400 mb-1">Customization</h5>
                      <p className="text-sm text-purple-700 dark:text-purple-300">{feature.customization}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Revenue Projections */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">5-Year Revenue Trajectory</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Conservative projections based on market penetration and expansion timeline
            </p>
          </div>

          <Card className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
            <CardContent className="p-8">
              <div className="space-y-6">
                {revenueProjections.map((year, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="font-bold text-xl">{year.year}</div>
                    
                    <div className="md:col-span-2 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Laundromats:</span>
                        <span className="font-semibold">{year.laundromats}</span>
                      </div>
                      {year.car_washes && (
                        <div className="flex justify-between text-sm">
                          <span>Car Washes:</span>
                          <span className="font-semibold">{year.car_washes}</span>
                        </div>
                      )}
                      {year.restaurants && (
                        <div className="flex justify-between text-sm">
                          <span>Restaurants:</span>
                          <span className="font-semibold">{year.restaurants}</span>
                        </div>
                      )}
                      {year.hotels && (
                        <div className="flex justify-between text-sm">
                          <span>Hotels:</span>
                          <span className="font-semibold">{year.hotels}</span>
                        </div>
                      )}
                      {year.fitness && (
                        <div className="flex justify-between text-sm">
                          <span>Fitness:</span>
                          <span className="font-semibold">{year.fitness}</span>
                        </div>
                      )}
                      {year.other_industries && (
                        <div className="flex justify-between text-sm">
                          <span>Other Industries:</span>
                          <span className="font-semibold">{year.other_industries}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{year.total_expansion}</div>
                      <div className="text-sm text-gray-600">{year.customer_count}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-green-200">
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold">$1.085 Billion Revenue Potential by Year 5</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    Conservative 15-20% market penetration across target industries
                  </p>
                  <div className="flex items-center justify-center gap-8">
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-600">298,500</div>
                      <div className="text-sm text-gray-600">Total Locations</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-purple-600">$3,636</div>
                      <div className="text-sm text-gray-600">Avg Revenue/Location</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-green-600">$867M</div>
                      <div className="text-sm text-gray-600">Net Profit (80% margin)</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Build the Next Billion-Dollar Platform
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              LaundryIQ's modular architecture is ready for immediate industry expansion. Join us in revolutionizing equipment intelligence across all industries.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Explore Partnership Opportunities
              </Button>
              <Button size="lg" variant="outline">
                Download Technical Architecture
              </Button>
            </div>
            <p className="text-sm text-gray-500">
              White-label opportunities • API access • Enterprise support
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}