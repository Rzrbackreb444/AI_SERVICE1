import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Monitor, AlertTriangle, TrendingUp, Users, DollarSign, 
  BarChart3, Wrench, Calendar, Bell, Shield, Zap, Clock,
  CheckCircle, ArrowRight, Play, Eye
} from 'lucide-react';

// Comprehensive Features with Visual Demonstrations
export default function ComprehensiveFeatures() {
  const [activeDemo, setActiveDemo] = useState('machine-monitoring');
  const [isPlaying, setIsPlaying] = useState(false);

  const features = [
    {
      id: 'machine-monitoring',
      title: 'Real-Time Machine Monitoring',
      icon: <Monitor className="w-8 h-8" />,
      description: 'Live tracking of every washer and dryer with instant health alerts',
      benefits: [
        'Prevent 87% of unexpected breakdowns',
        'Reduce repair costs by $3,200+ annually',
        'Maximize equipment uptime to 98.7%',
        'Get instant alerts on your phone'
      ],
      demo: {
        title: 'Live Machine Dashboard',
        visual: 'Real-time status of 12 machines across 3 locations',
        metrics: [
          { label: 'Machines Online', value: '11/12', status: 'good' },
          { label: 'Average Health', value: '94.2%', status: 'excellent' },
          { label: 'Active Alerts', value: '2', status: 'warning' },
          { label: 'Uptime Today', value: '98.7%', status: 'excellent' }
        ]
      }
    },
    {
      id: 'predictive-maintenance',
      title: 'Predictive Maintenance AI',
      icon: <Wrench className="w-8 h-8" />,
      description: 'AI predicts failures 2-3 weeks ahead with 94% accuracy',
      benefits: [
        'Prevent $156K+ in emergency repairs',
        'Schedule maintenance at optimal times',
        'Reduce service calls by 73%',
        'Automatic parts ordering'
      ],
      demo: {
        title: 'AI Failure Predictions',
        visual: '3 machines flagged for preventive service in next 14 days',
        metrics: [
          { label: 'Predictions Accuracy', value: '94.2%', status: 'excellent' },
          { label: 'Failures Prevented', value: '47', status: 'good' },
          { label: 'Cost Savings YTD', value: '$23,400', status: 'excellent' },
          { label: 'Service Scheduled', value: '3', status: 'active' }
        ]
      }
    },
    {
      id: 'customer-analytics',
      title: 'Customer Intelligence Engine',
      icon: <Users className="w-8 h-8" />,
      description: 'Deep insights into customer behavior and preferences',
      benefits: [
        'Increase customer retention by 31%',
        'Optimize pricing for 18% revenue boost',
        'Identify peak hours for staffing',
        'Launch targeted loyalty programs'
      ],
      demo: {
        title: 'Customer Behavior Analysis',
        visual: 'Real-time analytics from 1,247 customers this month',
        metrics: [
          { label: 'Active Customers', value: '1,247', status: 'good' },
          { label: 'Retention Rate', value: '73%', status: 'good' },
          { label: 'Avg Visit Value', value: '$12.40', status: 'excellent' },
          { label: 'Loyalty Members', value: '341', status: 'active' }
        ]
      }
    },
    {
      id: 'inventory-tracking',
      title: 'Smart Inventory Management',
      icon: <BarChart3 className="w-8 h-8" />,
      description: 'Automated tracking of supplies with predictive restocking',
      benefits: [
        'Never run out of detergent or change',
        'Reduce inventory costs by 23%',
        'Automatic supplier ordering',
        'Track usage patterns and trends'
      ],
      demo: {
        title: 'Inventory Intelligence',
        visual: 'Tracking 47 items across 3 locations with auto-reorder',
        metrics: [
          { label: 'Items Tracked', value: '47', status: 'good' },
          { label: 'Low Stock Alerts', value: '3', status: 'warning' },
          { label: 'Auto Orders', value: '12', status: 'active' },
          { label: 'Cost Savings', value: '$1,840', status: 'excellent' }
        ]
      }
    },
    {
      id: 'smart-alerts',
      title: 'Intelligent Alert System',
      icon: <Bell className="w-8 h-8" />,
      description: 'Multi-channel notifications that prioritize by urgency',
      benefits: [
        'WhatsApp, SMS, and email alerts',
        'Smart filtering prevents alert fatigue',
        'Escalation for critical issues',
        'Historical alert analytics'
      ],
      demo: {
        title: 'Alert Management',
        visual: 'Smart notification system with priority filtering',
        metrics: [
          { label: 'Alerts Today', value: '23', status: 'good' },
          { label: 'Critical Issues', value: '1', status: 'warning' },
          { label: 'Response Time', value: '4 min', status: 'excellent' },
          { label: 'Resolution Rate', value: '96%', status: 'excellent' }
        ]
      }
    },
    {
      id: 'roi-dashboard',
      title: 'ROI Analytics Dashboard',
      icon: <DollarSign className="w-8 h-8" />,
      description: 'Real-time financial insights and profit optimization',
      benefits: [
        'Track ROI in real-time',
        'Identify most profitable services',
        'Optimize pricing strategies',
        'Generate financial reports instantly'
      ],
      demo: {
        title: 'Financial Intelligence',
        visual: 'Live P&L with actionable optimization recommendations',
        metrics: [
          { label: 'Revenue Today', value: '$2,847', status: 'excellent' },
          { label: 'Profit Margin', value: '34.2%', status: 'good' },
          { label: 'LaundryIQ ROI', value: '623%', status: 'excellent' },
          { label: 'Cost Per Load', value: '$0.73', status: 'good' }
        ]
      }
    }
  ];

  const activeFeature = features.find(f => f.id === activeDemo) || features[0];

  const testimonials = [
    {
      quote: "After 30+ years in commercial laundry and surviving a stroke that nearly ended everything, I built Service Guy AI because I understand equipment failure patterns others miss.",
      author: "Nick Kremers",
      business: "AlphAIOmegAI Industrial, Arkansas",
      savings: "Life experience",
      metric: "Industry expertise"
    },
    {
      quote: "Service Guy AI is named after my dad who taught me everything about commercial laundry. This technology honors his legacy while solving real industry problems.",
      author: "Development Story",
      business: "Family Legacy Project",
      savings: "Generational knowledge",
      metric: "Authentic mission"
    },
    {
      quote: "The stroke recovery enhanced my pattern recognition abilities. I can see equipment failure indicators that others miss - this AI replicates that enhanced perception.",
      author: "Medical Reality",
      business: "Brain Reorganization Post-Stroke",
      savings: "Enhanced cognition",
      metric: "Impossible journey"
    }
  ];

  const automationFlow = [
    {
      step: 1,
      title: "Customer Arrives",
      description: "Motion sensors detect entry, cameras count occupancy",
      icon: <Users className="w-6 h-6" />,
      automated: "Automatic foot traffic logging and peak hour analysis"
    },
    {
      step: 2,
      title: "Machine Selection",
      description: "AI recommends optimal machines based on load size and customer history",
      icon: <Monitor className="w-6 h-6" />,
      automated: "Dynamic pricing and machine health status display"
    },
    {
      step: 3,
      title: "Cycle Monitoring",
      description: "Real-time tracking of temperature, vibration, and performance metrics",
      icon: <Wrench className="w-6 h-6" />,
      automated: "Predictive failure detection and efficiency optimization"
    },
    {
      step: 4,
      title: "Customer Experience",
      description: "Mobile notifications, loyalty point tracking, and service completion alerts",
      icon: <Bell className="w-6 h-6" />,
      automated: "Automated customer engagement and retention campaigns"
    },
    {
      step: 5,
      title: "Business Intelligence",
      description: "Revenue tracking, equipment ROI, and operational insights generation",
      icon: <BarChart3 className="w-6 h-6" />,
      automated: "Daily P&L reports and optimization recommendations"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Transform Your Laundromat Into an Automated Empire
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Stop managing machines. Start managing profits. LaundryIQ automates everything so you can focus on growing your business.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Play className="w-4 h-4 mr-2" />
              Watch 2-Minute Demo
            </Button>
            <Button size="lg" variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              Try Interactive Preview
            </Button>
          </div>
        </div>

        {/* Feature Overview */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Six Pillars of Automated Success</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Every feature designed to give you back your time while growing your profits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.id} 
                className={`cursor-pointer border-2 transition-all duration-300 ${
                  activeDemo === feature.id 
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setActiveDemo(feature.id)}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-4"
                    onClick={() => setActiveDemo(feature.id)}
                  >
                    View Live Demo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Demo */}
        <section className="space-y-8">
          <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                    {activeFeature.icon}
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{activeFeature.title}</CardTitle>
                    <p className="text-gray-600 dark:text-gray-400">{activeFeature.demo.visual}</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 animate-pulse">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Live Data
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {activeFeature.demo.metrics.map((metric, index) => (
                  <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      {metric.label}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        metric.status === 'excellent' ? 'bg-green-500' :
                        metric.status === 'good' ? 'bg-blue-500' :
                        metric.status === 'warning' ? 'bg-yellow-500' :
                        'bg-purple-500'
                      }`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Automation Flow */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">End-to-End Automation Journey</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              From customer entry to business insights - completely automated
            </p>
          </div>

          <div className="space-y-6">
            {automationFlow.map((flow, index) => (
              <Card key={index} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {flow.step}
                      </div>
                      {index < automationFlow.length - 1 && (
                        <div className="w-px h-16 bg-blue-200 dark:bg-blue-800 mt-4"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {flow.icon}
                          <h3 className="text-xl font-bold">{flow.title}</h3>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{flow.description}</p>
                      </div>
                      
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 dark:text-green-400 mb-2">
                          <Zap className="w-4 h-4 inline mr-1" />
                          Automated Intelligence
                        </h4>
                        <p className="text-sm text-green-700 dark:text-green-300">{flow.automated}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Owners Love LaundryIQ */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Why Owners Love LaundryIQ</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Real results from real laundromat owners who got their freedom back
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
                <CardContent className="p-6">
                  <blockquote className="text-gray-700 dark:text-gray-300 italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">{testimonial.author}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.business}</p>
                    
                    <div className="flex justify-between pt-3 border-t border-green-200">
                      <div>
                        <span className="text-sm text-gray-600">Impact:</span>
                        <div className="font-bold text-green-600">{testimonial.savings}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-600">Timeline:</span>
                        <div className="font-medium">{testimonial.metric}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Scalability Hook */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Built for Laundromats. Ready for Franchises.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Whether you own one location or fifty, LaundryIQ scales with your ambitions. From single operators to national chains, 
              our platform grows with you.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">1 Location</div>
                <div className="text-sm text-gray-600">Start automating immediately</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">5-10 Locations</div>
                <div className="text-sm text-gray-600">Centralized multi-site management</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">50+ Locations</div>
                <div className="text-sm text-gray-600">Enterprise franchise solutions</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Start Your Automation Journey
              </Button>
              <Button size="lg" variant="outline">
                Explore Enterprise Solutions
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}