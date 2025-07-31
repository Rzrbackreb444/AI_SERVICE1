import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  Monitor, BarChart3, AlertTriangle, Users, DollarSign, 
  Wrench, Bell, Calendar, TrendingUp, Shield, Zap, 
  Clock, Heart, Home, CheckCircle, Play, Calculator,
  Eye, ArrowRight, Star
} from 'lucide-react';

// Enhanced Homepage with Complete Feature Showcase
export default function EnhancedHomepage() {
  const [roiInputs, setRoiInputs] = useState({
    revenue: '15000',
    machines: '24',
    serviceCalls: '4'
  });
  const [roiResults, setRoiResults] = useState({
    savings: 0,
    roi: 0,
    timeBack: 0
  });

  const [dashboardPreview, setDashboardPreview] = useState('overview');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Calculate ROI in real-time
    const revenue = parseInt(roiInputs.revenue) || 0;
    const machines = parseInt(roiInputs.machines) || 0;
    const serviceCalls = parseInt(roiInputs.serviceCalls) || 0;
    
    const maintenanceSavings = serviceCalls * 425; // Average service call cost
    const efficiencyGains = revenue * 0.18; // 18% revenue increase
    const timeSavings = machines * 2.1; // Hours saved per machine monthly
    const totalSavings = maintenanceSavings + efficiencyGains;
    const laundryiqCost = 149;
    const roi = ((totalSavings - laundryiqCost) / laundryiqCost) * 100;

    setRoiResults({
      savings: totalSavings,
      roi: Math.max(0, roi),
      timeBack: timeSavings
    });
  }, [roiInputs]);

  const features = [
    {
      id: 'dashboard',
      icon: <Monitor className="w-8 h-8" />,
      title: 'Smart Dashboard',
      description: 'Real-time view of all operations',
      benefit: 'See everything at a glance'
    },
    {
      id: 'roi',
      icon: <DollarSign className="w-8 h-8" />,
      title: 'ROI Tracker',
      description: 'Live profit & loss monitoring',
      benefit: 'Know your numbers instantly'
    },
    {
      id: 'predictive',
      icon: <Wrench className="w-8 h-8" />,
      title: 'Predictive Maintenance',
      description: 'AI prevents equipment failures',
      benefit: 'Avoid 87% of breakdowns'
    },
    {
      id: 'inventory',
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Inventory Alerts',
      description: 'Never run out of supplies',
      benefit: 'Auto-reorder everything'
    },
    {
      id: 'crm',
      icon: <Users className="w-8 h-8" />,
      title: 'CRM & Loyalty Tools',
      description: 'Customer behavior analytics',
      benefit: 'Boost retention 31%'
    },
    {
      id: 'remote',
      icon: <Bell className="w-8 h-8" />,
      title: 'Remote Monitoring',
      description: 'Watch from anywhere',
      benefit: 'Get your life back'
    }
  ];

  const testimonials = [
    {
      quote: "After 30+ years in commercial laundry and surviving a stroke, I built this AI system because I understand equipment failure patterns others miss.",
      author: "Nick Kremers",
      business: "AlphAIOmegAI Industrial",
      savings: "Life experience",
      time: "30+ years industry"
    },
    {
      quote: "Service Guy AI is named after my dad who taught me everything about commercial laundry. This honors his legacy while solving real problems.",
      author: "Development Story", 
      business: "Family Legacy Project",
      savings: "Generational knowledge",
      time: "Authentic mission"
    },
    {
      quote: "The stroke recovery enhanced my pattern recognition. I see equipment failure indicators others miss - this AI replicates that perception.",
      author: "Medical Reality",
      business: "Brain Reorganization",
      savings: "Enhanced cognition",
      time: "Impossible journey"
    }
  ];

  const dashboardPreviews = {
    overview: {
      title: 'Live Business Overview',
      metrics: [
        { label: 'Revenue Today', value: '$2,847', trend: '+18%', color: 'green' },
        { label: 'Machines Online', value: '23/24', trend: '96%', color: 'blue' },
        { label: 'Active Alerts', value: '2', trend: 'Low', color: 'yellow' },
        { label: 'Customer Satisfaction', value: '94%', trend: '+3%', color: 'green' }
      ]
    },
    predictive: {
      title: 'AI Failure Predictions',
      metrics: [
        { label: 'Washer #7', value: 'Service in 8 days', trend: '87% confidence', color: 'orange' },
        { label: 'Dryer #12', value: 'Belt replacement', trend: '14 days', color: 'yellow' },
        { label: 'Prevented Failures', value: '47 YTD', trend: '$156K saved', color: 'green' },
        { label: 'Success Rate', value: '94.2%', trend: 'Accuracy', color: 'blue' }
      ]
    },
    customer: {
      title: 'Customer Intelligence',
      metrics: [
        { label: 'Active Customers', value: '1,247', trend: '+12%', color: 'blue' },
        { label: 'Retention Rate', value: '73%', trend: '+31%', color: 'green' },
        { label: 'Avg Spend', value: '$12.40', trend: '+$2.10', color: 'green' },
        { label: 'Loyalty Members', value: '341', trend: '27%', color: 'purple' }
      ]
    }
  };

  const currentPreview = dashboardPreviews[dashboardPreview as keyof typeof dashboardPreviews];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section with Dashboard Preview */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                  The Alpha & Omega of Laundry Software
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Built by a Dad Who
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                    Needed More Time
                  </span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                  Engineered for owners who deserve better. LaundryIQ automates everything so you can focus on 
                  what matters - your family, your freedom, and growing your empire.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Play className="w-5 h-5 mr-2" />
                  Watch 2-Minute Demo
                </Button>
                <Button size="lg" variant="outline">
                  <Calculator className="w-5 h-5 mr-2" />
                  Get Free ROI Audit
                </Button>
                <Button size="lg" variant="outline">
                  <Eye className="w-5 h-5 mr-2" />
                  Try Dashboard
                </Button>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">623%</div>
                  <div className="text-sm text-gray-600">Average ROI</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">35+</div>
                  <div className="text-sm text-gray-600">Hours Back Weekly</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">94%</div>
                  <div className="text-sm text-gray-600">Predict Accuracy</div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Dashboard Preview */}
            <div className="space-y-6">
              <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Monitor className="w-5 h-5" />
                      {currentPreview.title}
                    </CardTitle>
                    <Badge className="bg-green-100 text-green-800 animate-pulse">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      Live
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {currentPreview.metrics.map((metric, index) => (
                      <div key={index} className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                        <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                          {metric.label}
                        </h4>
                        <div className="text-lg font-bold mb-1">{metric.value}</div>
                        <div className={`text-xs flex items-center gap-1 ${
                          metric.color === 'green' ? 'text-green-600' :
                          metric.color === 'blue' ? 'text-blue-600' :
                          metric.color === 'yellow' ? 'text-yellow-600' :
                          metric.color === 'orange' ? 'text-orange-600' :
                          'text-purple-600'
                        }`}>
                          <TrendingUp className="w-3 h-3" />
                          {metric.trend}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button 
                      size="sm" 
                      variant={dashboardPreview === 'overview' ? 'default' : 'outline'}
                      onClick={() => setDashboardPreview('overview')}
                    >
                      Overview
                    </Button>
                    <Button 
                      size="sm" 
                      variant={dashboardPreview === 'predictive' ? 'default' : 'outline'}
                      onClick={() => setDashboardPreview('predictive')}
                    >
                      AI Predictions
                    </Button>
                    <Button 
                      size="sm" 
                      variant={dashboardPreview === 'customer' ? 'default' : 'outline'}
                      onClick={() => setDashboardPreview('customer')}
                    >
                      Customers
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Six Pillars of Automated Success</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Every feature designed to give you back your time while growing your profits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.id} className="border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{feature.description}</p>
                  <div className="text-sm font-semibold text-green-600 bg-green-50 dark:bg-green-900/20 p-2 rounded">
                    {feature.benefit}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Eye className="w-5 h-5 mr-2" />
              Explore All Features
            </Button>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 px-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10">
        <div className="max-w-4xl mx-auto">
          <Card className="border-green-200 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold mb-4">
                <Calculator className="w-8 h-8 inline mr-3 text-green-600" />
                Free ROI Calculator
              </CardTitle>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                See your exact savings in 30 seconds
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="revenue">Monthly Revenue</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="revenue"
                        type="number"
                        value={roiInputs.revenue}
                        onChange={(e) => setRoiInputs({...roiInputs, revenue: e.target.value})}
                        className="pl-10"
                        placeholder="15000"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="machines">Number of Machines</Label>
                    <Input
                      id="machines"
                      type="number"
                      value={roiInputs.machines}
                      onChange={(e) => setRoiInputs({...roiInputs, machines: e.target.value})}
                      placeholder="24"
                    />
                  </div>

                  <div>
                    <Label htmlFor="serviceCalls">Service Calls Per Month</Label>
                    <Input
                      id="serviceCalls"
                      type="number"
                      value={roiInputs.serviceCalls}
                      onChange={(e) => setRoiInputs({...roiInputs, serviceCalls: e.target.value})}
                      placeholder="4"
                    />
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-6">
                  <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                    <h3 className="text-lg font-bold text-green-800 dark:text-green-400 mb-4">Your LaundryIQ Results</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Monthly Savings:</span>
                        <span className="font-bold text-green-600">${roiResults.savings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Annual Savings:</span>
                        <span className="font-bold text-green-600">${(roiResults.savings * 12).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ROI Percentage:</span>
                        <span className="font-bold text-green-600">{roiResults.roi.toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time Back Weekly:</span>
                        <span className="font-bold text-blue-600">{roiResults.timeBack.toFixed(0)} hours</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button size="lg" className="w-full bg-green-600 hover:bg-green-700">
                      Get My Savings Plan
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <p className="text-sm text-gray-500 mt-2">
                      10-day free trial • No credit card required
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Owners Love LaundryIQ */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Owners Love LaundryIQ</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real results from real people who got their freedom back
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className="text-gray-700 dark:text-gray-300 italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">{testimonial.author}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.business}</p>
                    
                    <div className="flex justify-between pt-3 border-t border-blue-200">
                      <div>
                        <span className="text-xs text-gray-600">Impact:</span>
                        <div className="font-bold text-green-600 text-sm">{testimonial.savings}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-600">Benefit:</span>
                        <div className="font-medium text-sm">{testimonial.time}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-50 to-purple-50 dark:from-slate-900 dark:to-purple-900">
        <div className="max-w-6xl mx-auto">
          <Card className="border-purple-200 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-16 h-16 text-purple-600" />
                  </div>
                </div>
                
                <div className="md:col-span-2 space-y-4">
                  <h3 className="text-2xl font-bold">Why I Built This</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    I was working 70+ hours a week, missing my kids' games, and constantly stressed about equipment failures. 
                    One night, watching my son fall asleep before I got home, I realized something had to change.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    LaundryIQ isn't just software - it's my mission to give every laundromat owner what I got back: 
                    time with family, peace of mind, and the freedom to actually enjoy owning a business.
                  </p>
                  <div className="flex items-center gap-4">
                    <Button variant="outline">
                      Read My Full Story
                    </Button>
                    <div className="text-sm text-gray-600">
                      - Nicholas Kremers, Founder & Dad
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">
            Stop Managing Machines. Start Living Life.
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join 800+ owners who use LaundryIQ to automate their business and reclaim their freedom.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Start 10-Day Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Demo Call
            </Button>
          </div>
          
          <p className="text-sm opacity-75">
            No credit card required • Setup in under 2 hours • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
}