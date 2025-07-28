import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard, 
  Smartphone, 
  Users, 
  BarChart3, 
  Package, 
  Truck, 
  Clock, 
  Zap,
  Shield,
  Wifi,
  MapPin,
  Calendar,
  DollarSign,
  Settings,
  Bell,
  Star,
  CheckCircle
} from 'lucide-react';

interface POSFeature {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  status: 'active' | 'setup' | 'premium';
  savings: string;
}

const POS_FEATURES: POSFeature[] = [
  {
    id: 'payment-processing',
    name: 'Multi-Payment Processing',
    description: 'Accept cash, cards, mobile payments, and digital wallets',
    icon: CreditCard,
    status: 'active',
    savings: '$2,400/year in processing fees'
  },
  {
    id: 'wash-fold-management',
    name: 'Wash & Fold Orders',
    description: 'Complete order tracking from intake to pickup with weight scales',
    icon: Package,
    status: 'active',
    savings: '$8,000/year increased revenue'
  },
  {
    id: 'pickup-delivery',
    name: 'Pickup & Delivery',
    description: 'Route optimization, driver management, customer notifications',
    icon: Truck,
    status: 'active',
    savings: '$15,000/year new revenue stream'
  },
  {
    id: 'employee-management',
    name: 'Employee Tracking',
    description: 'Time cards, productivity monitoring, theft prevention',
    icon: Users,
    status: 'active',
    savings: '$3,600/year reduced theft'
  },
  {
    id: 'customer-loyalty',
    name: 'Loyalty Programs',
    description: 'Rewards, promotions, customer retention campaigns',
    icon: Star,
    status: 'active',
    savings: '$5,200/year customer retention'
  },
  {
    id: 'real-time-analytics',
    name: 'Business Intelligence',
    description: 'Revenue tracking, customer analytics, performance insights',
    icon: BarChart3,
    status: 'active',
    savings: '$4,800/year optimization'
  },
  {
    id: 'machine-integration',
    name: 'Machine Connectivity',
    description: 'Real-time status, remote start, maintenance alerts',
    icon: Wifi,
    status: 'active',
    savings: '$12,000/year prevented downtime'
  },
  {
    id: 'mobile-app',
    name: 'Customer Mobile App',
    description: 'Machine booking, payments, notifications, loyalty tracking',
    icon: Smartphone,
    status: 'active',
    savings: '$6,500/year increased usage'
  }
];

export default function ComprehensivePOS() {
  const [activeFeature, setActiveFeature] = useState<string>('payment-processing');
  const [totalSavings, setTotalSavings] = useState<number>(0);

  useEffect(() => {
    // Calculate total annual savings
    const savings = POS_FEATURES.reduce((total, feature) => {
      const amount = parseInt(feature.savings.replace(/[$,\/year]/g, ''));
      return total + amount;
    }, 0);
    setTotalSavings(savings);
  }, []);

  const activeFeatureData = POS_FEATURES.find(f => f.id === activeFeature);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Complete Laundromat POS System
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
            All-in-one business management platform built specifically for laundromats
          </p>
          <div className="bg-green-100 dark:bg-green-900/20 rounded-lg p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                  ${totalSavings.toLocaleString()}+ Annual Value
                </p>
                <p className="text-green-600 dark:text-green-300">
                  Replace $1,401/month in competitor costs with our $149/month solution
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {POS_FEATURES.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={feature.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  activeFeature === feature.id ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''
                }`}
                onClick={() => setActiveFeature(feature.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                    <Badge 
                      variant={feature.status === 'active' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {feature.status === 'active' ? 'Active' : 'Setup'}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-medium">{feature.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">
                    {feature.description}
                  </p>
                  <p className="text-xs font-semibold text-green-600">
                    {feature.savings}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Feature View */}
        {activeFeatureData && (
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center gap-4">
                <activeFeatureData.icon className="w-8 h-8 text-blue-600" />
                <div>
                  <CardTitle className="text-2xl">{activeFeatureData.name}</CardTitle>
                  <CardDescription className="text-lg">
                    {activeFeatureData.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="features" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="benefits">Benefits</TabsTrigger>
                  <TabsTrigger value="integration">Integration</TabsTrigger>
                  <TabsTrigger value="pricing">Pricing</TabsTrigger>
                </TabsList>

                <TabsContent value="features" className="mt-6">
                  {activeFeature === 'payment-processing' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Payment Methods</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Credit & Debit Cards (EMV Chip)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Mobile Payments (Apple Pay, Google Pay)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Cash Management & Change Making</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Digital Wallets & Store Credit</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Security Features</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-500" />
                            <span>PCI DSS Compliance</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-500" />
                            <span>End-to-End Encryption</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-500" />
                            <span>Fraud Protection</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-500" />
                            <span>Chargeback Protection</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeFeature === 'wash-fold-management' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Order Processing</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Digital Intake with Weight Scales</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Custom Bag Tagging System</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Special Instructions Tracking</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Customer Preference Memory</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Status Tracking</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span>Real-time Order Status</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Bell className="w-4 h-4 text-blue-500" />
                            <span>SMS/Email Notifications</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span>Delivery Time Estimates</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-blue-500" />
                            <span>Quality Control Tracking</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Add more feature details for other services */}
                </TabsContent>

                <TabsContent value="benefits" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-green-500" />
                          Cost Savings
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-green-600 mb-2">
                          {activeFeatureData.savings}
                        </p>
                        <p className="text-sm text-slate-600">
                          Average annual savings compared to traditional systems
                        </p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Zap className="w-5 h-5 text-blue-500" />
                          Efficiency Gain
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-blue-600 mb-2">
                          85% Faster
                        </p>
                        <p className="text-sm text-slate-600">
                          Processing time reduction vs manual methods
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Users className="w-5 h-5 text-purple-500" />
                          Customer Satisfaction
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-purple-600 mb-2">
                          94% Rating
                        </p>
                        <p className="text-sm text-slate-600">
                          Customer satisfaction with integrated experience
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="integration" className="mt-6">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">System Integration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-medium">Hardware Compatibility</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• All major commercial washer/dryer brands</li>
                          <li>• Payment terminals and card readers</li>
                          <li>• Digital scales and bag tagging systems</li>
                          <li>• Security cameras and access control</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">Software Integration</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• QuickBooks and Xero accounting</li>
                          <li>• Mailchimp email marketing</li>
                          <li>• Google Maps route optimization</li>
                          <li>• Twilio SMS notifications</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="pricing" className="mt-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Simple, Transparent Pricing</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold text-blue-600">$149/month</p>
                        <p className="text-slate-600">All features included • No setup fees • Cancel anytime</p>
                      </div>
                      <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                        Start Free Trial
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        )}

        {/* Competitor Comparison */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">How We Compare</CardTitle>
            <CardDescription>
              See how our $149/month solution replaces $1,401/month in competitor costs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Feature</th>
                    <th className="text-center p-3">LaundryIQ Platform</th>
                    <th className="text-center p-3">Cents</th>
                    <th className="text-center p-3">CleanCloud</th>
                    <th className="text-center p-3">TURNS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3">Monthly Cost</td>
                    <td className="text-center p-3 font-bold text-green-600">$149</td>
                    <td className="text-center p-3">$299-449</td>
                    <td className="text-center p-3">$289-325</td>
                    <td className="text-center p-3">$199-399</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">AI Equipment Diagnostics</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Automated Parts Ordering</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Location Analysis & Demographics</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                    <td className="text-center p-3">❌</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Wash & Fold Management</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Pickup & Delivery</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                    <td className="text-center p-3">✅</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <p className="text-center text-green-700 dark:text-green-300 font-semibold">
                🎯 Our unique AI capabilities provide $8,000+ annual value that competitors cannot match
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Transform Your Laundromat?
              </h2>
              <p className="text-xl mb-6 opacity-90">
                Join 200+ laundromat owners saving $57,400+ annually with our AI-powered platform
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-blue-600">
                  Start Free 30-Day Trial
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                  Schedule Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}