import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Wrench, MapPin, Users, DollarSign, TrendingUp, 
  Shield, Clock, Zap, AlertTriangle, CheckCircle,
  BarChart3, Settings, Phone, Calculator
} from 'lucide-react';

export default function ComprehensiveLaundromatPlatform() {
  const [activeModule, setActiveModule] = useState('equipment');

  const modules = [
    {
      id: 'equipment',
      title: 'Equipment Intelligence',
      icon: Wrench,
      color: 'blue',
      savings: '$2,000+ annually',
      features: [
        'AI Equipment Diagnostics',
        'Predictive Maintenance Alerts', 
        'Automated Parts Ordering',
        'Service Tech Coordination',
        'Performance Tracking'
      ]
    },
    {
      id: 'location',
      title: 'Location & Business Intelligence',
      icon: MapPin,
      color: 'green',
      savings: '15-25% utility reduction',
      features: [
        'Demographics Analysis',
        'Competitor Intelligence',
        'Utility Cost Optimization',
        'Revenue Forecasting',
        'Market Analysis'
      ]
    },
    {
      id: 'operations',
      title: 'Operational Management',
      icon: Users,
      color: 'purple',
      savings: '20+ hours saved weekly',
      features: [
        'Customer Database & Loyalty',
        'Staff Scheduling',
        'Inventory Management',
        'Payment Processing',
        'Automated Marketing'
      ]
    },
    {
      id: 'financial',
      title: 'Financial Optimization',
      icon: DollarSign,
      color: 'orange',
      savings: '10-15% revenue increase',
      features: [
        'Real-time P&L Tracking',
        'Equipment Financing',
        'Tax Optimization',
        'Insurance Claims',
        'ROI Analysis'
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500 text-white border-blue-200',
      green: 'bg-green-500 text-white border-green-200', 
      purple: 'bg-purple-500 text-white border-purple-200',
      orange: 'bg-orange-500 text-white border-orange-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Laundromat Management Platform
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              One powerful solution for ALL your structural and operational challenges
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <Badge className="bg-green-100 text-green-800">
                <TrendingUp className="h-4 w-4 mr-1" />
                Built by Industry Expert
              </Badge>
              <Badge className="bg-blue-100 text-blue-800">
                <Shield className="h-4 w-4 mr-1" />
                30+ Years Experience
              </Badge>
              <Badge className="bg-purple-100 text-purple-800">
                <Zap className="h-4 w-4 mr-1" />
                AI-Powered Intelligence
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Core Problem Statement */}
        <Card className="mb-8 bg-red-50 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-8 w-8 text-red-500 mt-1" />
              <div>
                <h2 className="text-xl font-bold text-red-900 mb-2">
                  The Industry's Fragmented Tool Problem
                </h2>
                <p className="text-red-800 mb-4">
                  Laundromat owners juggle 8-12 different systems: separate tools for equipment monitoring, 
                  customer management, accounting, marketing, maintenance scheduling, and more. 
                  This costs $1,500+ monthly and creates operational chaos.
                </p>
                <div className="bg-red-100 p-4 rounded-lg">
                  <p className="font-semibold text-red-900">
                    Our Solution: ONE comprehensive platform that handles everything.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Module Overview Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card 
                key={module.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  activeModule === module.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setActiveModule(module.id)}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 rounded-full ${getColorClasses(module.color)} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                  <Badge variant="secondary" className="mx-auto">
                    {module.savings}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {module.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Module View */}
        <Tabs value={activeModule} onValueChange={setActiveModule} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            {modules.map((module) => (
              <TabsTrigger key={module.id} value={module.id} className="text-sm">
                {module.title.split(' ')[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="equipment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="h-6 w-6 text-blue-500" />
                  Equipment Intelligence Module
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">AI Equipment Diagnostics</h3>
                    <p className="text-gray-600 mb-4">
                      Input equipment symptoms and get instant AI-powered diagnosis with repair costs, 
                      action steps, and prevention tips. Saves $200-400 per avoided service call.
                    </p>
                    <Button className="mb-4">Try Equipment Diagnostic</Button>
                    
                    <h4 className="font-medium mb-2">Predictive Maintenance</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• 2-3 week failure predictions</li>
                      <li>• Automated maintenance schedules</li>
                      <li>• Parts ordering before failure</li>
                      <li>• Service tech coordination</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-3">ROI Example</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Avoided service calls (monthly):</span>
                        <span className="font-medium">3 calls</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average service call cost:</span>
                        <span className="font-medium">$275</span>
                      </div>
                      <div className="flex justify-between font-semibold text-blue-900 border-t pt-2">
                        <span>Monthly savings:</span>
                        <span>$825</span>
                      </div>
                      <div className="text-center mt-3 text-blue-800">
                        <strong>Platform pays for itself 5.5x over</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-green-500" />
                  Location & Business Intelligence Module
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Demographics & Market Analysis</h3>
                    <p className="text-gray-600 mb-4">
                      Analyze potential locations using real Census data, competitor intelligence, 
                      and foot traffic patterns. Make data-driven expansion decisions.
                    </p>
                    
                    <h4 className="font-medium mb-2">Utility Optimization</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Real-time usage monitoring</li>
                      <li>• Peak-hour cost optimization</li>
                      <li>• Equipment efficiency tracking</li>
                      <li>• 15-25% utility cost reduction</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-3">Location Analysis Output</h4>
                    <div className="space-y-2 text-sm">
                      <div>Population density: <strong>High (8,500/sq mi)</strong></div>
                      <div>Median income: <strong>$52,000</strong></div>
                      <div>Competitor density: <strong>Low (2 within 3 miles)</strong></div>
                      <div>Foot traffic score: <strong>8.2/10</strong></div>
                      <div className="border-t pt-2 mt-3">
                        <strong className="text-green-800">Recommendation: Excellent location</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="operations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-purple-500" />
                  Operational Management Module  
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Customer & Staff Management</h3>
                    <p className="text-gray-600 mb-4">
                      Complete customer database with loyalty programs, automated marketing, 
                      and staff scheduling. Reduce management time by 20+ hours weekly.
                    </p>
                    
                    <h4 className="font-medium mb-2">Key Features</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Customer loyalty tracking</li>
                      <li>• Automated SMS/email campaigns</li>
                      <li>• Staff scheduling optimization</li>
                      <li>• Inventory management</li>
                      <li>• Payment processing integration</li>
                    </ul>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-3">Time Savings</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Manual scheduling:</span>
                        <span>3 hours → 15 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Customer outreach:</span>
                        <span>5 hours → Automated</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Inventory tracking:</span>
                        <span>2 hours → 30 min</span>
                      </div>
                      <div className="flex justify-between font-semibold text-purple-900 border-t pt-2">
                        <span>Weekly time saved:</span>
                        <span>22+ hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-6 w-6 text-orange-500" />
                  Financial Optimization Module
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Complete Financial Intelligence</h3>
                    <p className="text-gray-600 mb-4">
                      Real-time P&L tracking, equipment financing coordination, tax optimization, 
                      and ROI analysis. Increase revenue by 10-15% through data-driven decisions.
                    </p>
                    
                    <h4 className="font-medium mb-2">Financial Tools</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Live profit/loss dashboards</li>
                      <li>• Equipment financing assistance</li>
                      <li>• Tax deduction optimization</li>
                      <li>• Insurance claim support</li>
                      <li>• Investment ROI tracking</li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-3">Revenue Impact</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current monthly revenue:</span>
                        <span>$12,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Optimization increase:</span>
                        <span className="text-green-600">+12%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cost reductions:</span>
                        <span className="text-green-600">$850/month</span>
                      </div>
                      <div className="flex justify-between font-semibold text-orange-900 border-t pt-2">
                        <span>Additional monthly profit:</span>
                        <span className="text-green-600">+$2,290</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Pricing Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-center mb-8">Simple, Transparent Pricing</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Starter</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">$149<span className="text-sm text-gray-500">/month</span></div>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Single location</li>
                  <li>• Equipment diagnostics</li>
                  <li>• Basic analytics</li>
                  <li>• Customer management</li>
                  <li>• Email support</li>
                </ul>
                <Button className="w-full">Start Free Trial</Button>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-blue-500">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold">Professional</h3>
                  <Badge className="bg-blue-500 text-white">Most Popular</Badge>
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-4">$299<span className="text-sm text-gray-500">/month</span></div>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Up to 3 locations</li>
                  <li>• All Starter features</li>
                  <li>• Predictive maintenance</li>
                  <li>• Advanced analytics</li>
                  <li>• Location intelligence</li>
                  <li>• Phone support</li>
                </ul>
                <Button className="w-full bg-blue-600">Start Free Trial</Button>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">$599<span className="text-sm text-gray-500">/month</span></div>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Unlimited locations</li>
                  <li>• All Professional features</li>
                  <li>• Multi-location reporting</li>
                  <li>• Dedicated account manager</li>
                  <li>• Custom integrations</li>
                  <li>• Priority support</li>
                </ul>
                <Button className="w-full">Contact Sales</Button>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                <strong>ROI Guarantee:</strong> Save more than your subscription cost or get your money back
              </p>
              <div className="flex justify-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  14-day free trial
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  No setup fees
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Cancel anytime
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}