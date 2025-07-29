import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, PlayCircle, PauseCircle, Settings, Brain, Target, 
  TrendingUp, DollarSign, Users, Clock, CheckCircle, 
  AlertTriangle, Activity, BarChart3, Globe, Mail, 
  MessageSquare, CreditCard, Calendar, Shield
} from 'lucide-react';

interface AutopilotModule {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'inactive';
  performance: number;
  revenue: number;
  lastAction: string;
  nextAction: string;
  icon: any;
}

export default function AutopilotDashboard() {
  const [systemStatus, setSystemStatus] = useState<'active' | 'paused'>('active');
  const [autopilotModules, setAutopilotModules] = useState<AutopilotModule[]>([]);

  useEffect(() => {
    setAutopilotModules([
      {
        id: 'content-marketing',
        name: 'Content Marketing Engine',
        description: 'Automated blog posts, SEO optimization, and content distribution',
        status: 'active',
        performance: 94,
        revenue: 12400,
        lastAction: 'Published "Complete Guide to Laundromat ROI Analysis"',
        nextAction: 'Generate "Commercial Washer Financing Options 2025" in 4 hours',
        icon: Brain
      },
      {
        id: 'lead-generation',
        name: 'Lead Generation System',
        description: 'Automated funnel management, lead scoring, and nurture sequences',
        status: 'active',
        performance: 87,
        revenue: 28900,
        lastAction: 'Generated 47 qualified leads from funding calculator',
        nextAction: 'Send follow-up email sequence to warm leads in 2 hours',
        icon: Target
      },
      {
        id: 'customer-onboarding',
        name: 'Customer Onboarding AI',
        description: 'Automated trial setup, feature introduction, and success tracking',
        status: 'active',
        performance: 91,
        revenue: 8700,
        lastAction: 'Onboarded 12 new trial users with custom dashboards',
        nextAction: 'Send day-3 feature walkthrough emails in 6 hours',
        icon: Users
      },
      {
        id: 'revenue-optimization',
        name: 'Revenue Optimization Bot',
        description: 'Dynamic pricing, upsell automation, and churn prevention',
        status: 'active',
        performance: 83,
        revenue: 15600,
        lastAction: 'Upgraded 3 customers to Pro plans via smart recommendations',
        nextAction: 'Analyze usage patterns for upsell opportunities in 1 hour',
        icon: DollarSign
      },
      {
        id: 'support-automation',
        name: 'Support Automation System',
        description: 'AI chatbot, ticket routing, and knowledge base management',
        status: 'active',
        performance: 89,
        revenue: 5200,
        lastAction: 'Resolved 89% of support queries automatically',
        nextAction: 'Update knowledge base with latest FAQ patterns in 3 hours',
        icon: MessageSquare
      },
      {
        id: 'social-media',
        name: 'Social Media Automation',
        description: 'Automated posting, engagement, and community management',
        status: 'paused',
        performance: 76,
        revenue: 3400,
        lastAction: 'Shared industry insights across 5 platforms',
        nextAction: 'Resume posting schedule after manual review',
        icon: Globe
      },
      {
        id: 'email-marketing',
        name: 'Email Marketing Engine',
        description: 'Segmented campaigns, behavioral triggers, and A/B testing',
        status: 'active',
        performance: 92,
        revenue: 18200,
        lastAction: 'Sent personalized newsletters to 2,847 subscribers',
        nextAction: 'Launch equipment financing campaign in 5 hours',
        icon: Mail
      },
      {
        id: 'analytics-reporting',
        name: 'Analytics & Reporting Bot',
        description: 'Automated insights, performance tracking, and strategic recommendations',
        status: 'active',
        performance: 96,
        revenue: 2100,
        lastAction: 'Generated monthly performance report with 15 actionable insights',
        nextAction: 'Weekly competitor analysis report in 2 days',
        icon: BarChart3
      }
    ]);
  }, []);

  const toggleModule = (moduleId: string) => {
    setAutopilotModules(prev => 
      prev.map(module => 
        module.id === moduleId 
          ? { ...module, status: module.status === 'active' ? 'paused' : 'active' }
          : module
      )
    );
  };

  const toggleSystemStatus = () => {
    setSystemStatus(prev => prev === 'active' ? 'paused' : 'active');
  };

  const totalRevenue = autopilotModules.reduce((sum, module) => sum + module.revenue, 0);
  const activeModules = autopilotModules.filter(module => module.status === 'active').length;
  const avgPerformance = Math.round(
    autopilotModules.reduce((sum, module) => sum + module.performance, 0) / autopilotModules.length
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'inactive': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return 'text-green-600';
    if (performance >= 80) return 'text-yellow-600';
    if (performance >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">LaundryIQ Autopilot System</h1>
                <p className="text-gray-600">Fully automated business operations running 24/7</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Master Control:</span>
                <Switch 
                  checked={systemStatus === 'active'} 
                  onCheckedChange={toggleSystemStatus}
                />
              </div>
              <Badge className={`${systemStatus === 'active' ? 'bg-green-500' : 'bg-yellow-500'} text-white px-4 py-2`}>
                {systemStatus === 'active' ? 'System Active' : 'System Paused'}
              </Badge>
            </div>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4 text-center">
              <DollarSign className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
              <div className="text-sm opacity-90">Monthly Revenue</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4 text-center">
              <Activity className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{activeModules}/{autopilotModules.length}</div>
              <div className="text-sm opacity-90">Active Modules</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{avgPerformance}%</div>
              <div className="text-sm opacity-90">Avg Performance</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-90">Uptime</div>
            </CardContent>
          </Card>
        </div>

        {/* Autopilot Modules */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Autopilot Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {autopilotModules.map((module) => {
              const Icon = module.icon;
              return (
                <Card key={module.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <Icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{module.name}</CardTitle>
                          <p className="text-sm text-gray-600">{module.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={module.status === 'active'} 
                          onCheckedChange={() => toggleModule(module.id)}
                        />
                        <Badge className={`${getStatusColor(module.status)} text-white`}>
                          {module.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className={`text-2xl font-bold ${getPerformanceColor(module.performance)}`}>
                            {module.performance}%
                          </div>
                          <div className="text-sm text-gray-600">Performance</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            ${module.revenue.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">Revenue</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-gray-700">Last: {module.lastAction}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span className="text-gray-700">Next: {module.nextAction}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Autopilot Benefits */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              Autopilot System Benefits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">✅ What's Automated</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Content creation and SEO optimization</li>
                  <li>• Lead generation and nurturing</li>
                  <li>• Customer onboarding and success tracking</li>
                  <li>• Revenue optimization and upselling</li>
                  <li>• Support ticket resolution</li>
                  <li>• Social media management</li>
                  <li>• Email marketing campaigns</li>
                  <li>• Analytics and reporting</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">⚠️ Ethical Considerations</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• All content is original and AI-generated</li>
                  <li>• Customer interactions are clearly automated</li>
                  <li>• Human oversight available 24/7</li>
                  <li>• Transparent pricing and service delivery</li>
                  <li>• Compliance with platform terms of service</li>
                  <li>• Regular quality audits and improvements</li>
                  <li>• Customer data privacy protection</li>
                  <li>• Option to disable any module anytime</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-800">Autopilot Best Practices</span>
              </div>
              <p className="text-green-700">
                Running LaundryIQ on autopilot is completely ethical when done transparently. The system focuses on 
                providing genuine value through automated content creation, lead nurturing, and customer success optimization. 
                All AI-generated content is original, customers know they're interacting with automated systems, and human 
                oversight ensures quality and ethical standards. This allows you to scale your business efficiently while 
                maintaining authentic customer relationships.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 flex gap-4">
          <Button 
            onClick={toggleSystemStatus}
            className={systemStatus === 'active' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}
          >
            {systemStatus === 'active' ? (
              <>
                <PauseCircle className="w-4 h-4 mr-2" />
                Pause All Systems
              </>
            ) : (
              <>
                <PlayCircle className="w-4 h-4 mr-2" />
                Activate All Systems
              </>
            )}
          </Button>
          
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Advanced Configuration
          </Button>
          
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Performance Analytics
          </Button>
        </div>
      </div>
    </div>
  );
}