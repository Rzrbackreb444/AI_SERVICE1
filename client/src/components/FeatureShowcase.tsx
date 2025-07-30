import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Monitor, Brain, DollarSign, Users, 
  Package, Bell, BarChart3, Smartphone,
  CheckCircle, AlertTriangle, TrendingUp,
  Clock, Wrench, Shield
} from 'lucide-react';

interface Feature {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  metrics: {
    label: string;
    value: string;
    color: string;
  }[];
}

const features: Feature[] = [
  {
    id: 'dashboard',
    icon: <Monitor className="w-8 h-8" />,
    title: 'Smart Dashboard',
    subtitle: 'Real-time business intelligence',
    description: 'Get instant visibility into every aspect of your operation with AI-powered insights and predictive analytics.',
    benefits: [
      'Live machine status monitoring',
      'Revenue tracking and forecasting', 
      'Customer behavior analysis',
      'Automated business reports'
    ],
    metrics: [
      { label: 'Uptime', value: '99.2%', color: 'text-green-600' },
      { label: 'Revenue', value: '+23%', color: 'text-blue-600' },
      { label: 'Efficiency', value: '94%', color: 'text-purple-600' }
    ]
  },
  {
    id: 'roi',
    icon: <DollarSign className="w-8 h-8" />,
    title: 'ROI Tracker',
    subtitle: 'Maximize profitability',
    description: 'Track every dollar with precision. Identify profit opportunities and optimize pricing strategies automatically.',
    benefits: [
      'Real-time profit calculations',
      'Cost optimization alerts',
      'Pricing strategy recommendations',
      'Investment ROI tracking'
    ],
    metrics: [
      { label: 'Avg ROI', value: '347%', color: 'text-green-600' },
      { label: 'Cost Savings', value: '$2,400', color: 'text-blue-600' },
      { label: 'Profit Margin', value: '+18%', color: 'text-purple-600' }
    ]
  },
  {
    id: 'maintenance',
    icon: <Brain className="w-8 h-8" />,
    title: 'Predictive Maintenance',
    subtitle: 'AI prevents breakdowns',
    description: 'Our AI analyzes equipment patterns to predict failures 2-3 weeks before they happen, saving thousands in repairs.',
    benefits: [
      '94% prediction accuracy',
      'Prevents emergency service calls',
      'Schedules maintenance optimally',
      'Orders parts automatically'
    ],
    metrics: [
      { label: 'Accuracy', value: '94.2%', color: 'text-green-600' },
      { label: 'Early Warning', value: '2-3 weeks', color: 'text-blue-600' },
      { label: 'Savings', value: '$3,200', color: 'text-purple-600' }
    ]
  },
  {
    id: 'alerts',
    icon: <Bell className="w-8 h-8" />,
    title: 'Inventory Alerts',
    subtitle: 'Never run out of supplies',
    description: 'Smart inventory management that tracks usage patterns and automatically orders supplies before you run out.',
    benefits: [
      'Automated supply ordering',
      'Usage pattern analysis',
      'Bulk discount optimization',
      'Emergency stock alerts'
    ],
    metrics: [
      { label: 'Cost Reduction', value: '23%', color: 'text-green-600' },
      { label: 'Time Saved', value: '8 hrs/week', color: 'text-blue-600' },
      { label: 'Accuracy', value: '99.1%', color: 'text-purple-600' }
    ]
  },
  {
    id: 'crm',
    icon: <Users className="w-8 h-8" />,
    title: 'CRM & Loyalty Tools',
    subtitle: 'Build customer relationships',
    description: 'Automated customer engagement with loyalty programs, targeted promotions, and retention campaigns.',
    benefits: [
      'Automated loyalty programs',
      'Customer behavior tracking',
      'Targeted promotion campaigns',
      'Churn prevention alerts'
    ],
    metrics: [
      { label: 'Retention', value: '+31%', color: 'text-green-600' },
      { label: 'Revenue/Customer', value: '+18%', color: 'text-blue-600' },
      { label: 'Satisfaction', value: '4.8/5', color: 'text-purple-600' }
    ]
  },
  {
    id: 'monitoring',
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Remote Monitoring',
    subtitle: '24/7 peace of mind',
    description: 'Monitor your entire operation from anywhere with real-time alerts via SMS, WhatsApp, and email.',
    benefits: [
      'Multi-channel alert system',
      'Mobile app access',
      'Real-time notifications',
      'Emergency response protocols'
    ],
    metrics: [
      { label: 'Response Time', value: '<30 sec', color: 'text-green-600' },
      { label: 'Uptime', value: '99.9%', color: 'text-blue-600' },
      { label: 'Peace of Mind', value: '24/7', color: 'text-purple-600' }
    ]
  }
];

export default function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState('dashboard');
  const currentFeature = features.find(f => f.id === activeFeature) || features[0];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
          <BarChart3 className="w-4 h-4 mr-2" />
          Platform Features
        </Badge>
        <h2 className="text-4xl font-bold">Everything You Need to Succeed</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Six powerful tools working together to transform your laundromat into a predictable, profitable business
        </p>
      </div>

      {/* Feature Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {features.map((feature) => (
          <Button
            key={feature.id}
            variant={activeFeature === feature.id ? "default" : "outline"}
            className={`h-auto p-4 flex flex-col items-center gap-2 transition-all ${
              activeFeature === feature.id 
                ? 'bg-blue-600 text-white shadow-lg scale-105' 
                : 'hover:bg-blue-50'
            }`}
            onClick={() => setActiveFeature(feature.id)}
          >
            <div className={`p-2 rounded-lg ${
              activeFeature === feature.id 
                ? 'bg-white/20 text-white' 
                : 'bg-blue-100 text-blue-600'
            }`}>
              {feature.icon}
            </div>
            <div className="text-center">
              <div className="font-semibold text-sm">{feature.title}</div>
              <div className={`text-xs ${
                activeFeature === feature.id ? 'text-blue-100' : 'text-gray-600'
              }`}>
                {feature.subtitle}
              </div>
            </div>
          </Button>
        ))}
      </div>

      {/* Feature Detail */}
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 text-white rounded-lg">
                  {currentFeature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{currentFeature.title}</h3>
                  <p className="text-gray-600">{currentFeature.subtitle}</p>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                {currentFeature.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Key Benefits:</h4>
                <div className="space-y-2">
                  {currentFeature.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Live Metrics */}
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Live Metrics
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  {currentFeature.metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className={`text-2xl font-bold ${metric.color}`}>
                        {metric.value}
                      </div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Preview */}
              <div className="bg-slate-900 p-6 rounded-lg text-white">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">LaundryIQ Dashboard</h4>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                
                {activeFeature === 'dashboard' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Machines Online</span>
                      <span className="text-green-400">11/12</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Today's Revenue</span>
                      <span className="text-blue-400">$1,247</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Active Customers</span>
                      <span className="text-purple-400">23</span>
                    </div>
                  </div>
                )}

                {activeFeature === 'maintenance' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-amber-900/30 rounded border border-amber-600">
                      <span className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        Washer #7 Alert
                      </span>
                      <span className="text-amber-400">14 days</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Prediction Accuracy</span>
                      <span className="text-green-400">94.2%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Parts Ordered</span>
                      <span className="text-blue-400">Auto</span>
                    </div>
                  </div>
                )}

                {activeFeature === 'roi' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Monthly ROI</span>
                      <span className="text-green-400">347%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Cost Savings</span>
                      <span className="text-blue-400">$2,400</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Profit Increase</span>
                      <span className="text-purple-400">+18%</span>
                    </div>
                  </div>
                )}

                {(activeFeature === 'alerts' || activeFeature === 'crm' || activeFeature === 'monitoring') && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>System Status</span>
                      <span className="text-green-400">Active</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Alerts Sent</span>
                      <span className="text-blue-400">24/7</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800 rounded">
                      <span>Response Time</span>
                      <span className="text-purple-400">&lt;30s</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Try This Feature
                </Button>
                <Button variant="outline" className="flex-1">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <p className="text-lg text-gray-600 mb-6">
          Ready to see all features working together?
        </p>
        <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
          <Shield className="w-5 h-5 mr-2" />
          Start 10-Day Free Trial
        </Button>
      </div>
    </div>
  );
}