import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Settings, Brain, Target, Wrench, BarChart3, Users, DollarSign, 
  AlertTriangle, Activity, Database, Code, Zap, TrendingUp, 
  CheckCircle, Clock, Search, FileText, Mail, Phone, MessageSquare,
  CreditCard, Globe, Smartphone, Camera, Video, Headphones, Monitor,
  Cpu, HardDrive, Wifi, Server, Shield, Lock, Key, Eye, 
  Download, Upload, Share2, Copy, Edit, Trash2, RefreshCw,
  PlayCircle, PauseCircle, StopCircle, SkipForward, SkipBack,
  Volume2, VolumeX, Maximize, Minimize, RotateCcw, Save
} from 'lucide-react';
import { Link } from 'wouter';

interface ToolSection {
  id: string;
  title: string;
  icon: any;
  tools: Tool[];
}

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  action: () => void;
  status?: 'active' | 'inactive' | 'warning' | 'error';
  premium?: boolean;
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('ai-tools');
  const [searchQuery, setSearchQuery] = useState('');

  // AI Tools Section
  const aiTools: Tool[] = [
    {
      id: 'service-guy-ai',
      name: 'Service Guy AI',
      description: 'AI-powered equipment diagnostics with 92% accuracy',
      icon: Brain,
      action: () => window.open('/service-guy-ai', '_blank'),
      status: 'active'
    },
    {
      id: 'location-analysis',
      name: 'Location Intelligence',
      description: 'AI location analysis with demographic data and profitability predictions',
      icon: Target,
      action: () => window.open('/location-analysis', '_blank'),
      status: 'active'
    },
    {
      id: 'predictive-maintenance',
      name: 'Predictive Maintenance',
      description: 'Predict equipment failures 2-3 weeks in advance',
      icon: AlertTriangle,
      action: () => console.log('Opening predictive maintenance'),
      status: 'active'
    },
    {
      id: 'revenue-optimization',
      name: 'Revenue Optimization AI',
      description: 'AI-powered pricing and revenue optimization',
      icon: TrendingUp,
      action: () => console.log('Opening revenue optimization'),
      status: 'active',
      premium: true
    },
    {
      id: 'customer-behavior',
      name: 'Customer Behavior AI',
      description: 'Analyze customer patterns and preferences',
      icon: Users,
      action: () => console.log('Opening customer behavior AI'),
      status: 'active',
      premium: true
    },
    {
      id: 'demand-forecasting',
      name: 'Demand Forecasting',
      description: 'Predict busy periods and optimize staffing',
      icon: BarChart3,
      action: () => console.log('Opening demand forecasting'),
      status: 'active'
    }
  ];

  // Business Management Tools
  const businessTools: Tool[] = [
    {
      id: 'pos-system',
      name: 'Complete POS System',
      description: 'Full point-of-sale with payment processing',
      icon: CreditCard,
      action: () => window.open('/complete-laundry-pos', '_blank'),
      status: 'active'
    },
    {
      id: 'analytics-dashboard',
      name: 'Analytics Dashboard',
      description: 'Real-time business intelligence and reporting',
      icon: BarChart3,
      action: () => window.open('/analytics-dashboard', '_blank'),
      status: 'active'
    },
    {
      id: 'revenue-dashboard',
      name: 'Revenue Dashboard',
      description: 'Financial tracking and profit analysis',
      icon: DollarSign,
      action: () => window.open('/revenue-dashboard', '_blank'),
      status: 'active'
    },
    {
      id: 'customer-management',
      name: 'Customer Management',
      description: 'Customer profiles, loyalty programs, and communications',
      icon: Users,
      action: () => console.log('Opening customer management'),
      status: 'active'
    },
    {
      id: 'inventory-management',
      name: 'Inventory Management',
      description: 'Track supplies, chemicals, and equipment parts',
      icon: Database,
      action: () => console.log('Opening inventory management'),
      status: 'active'
    },
    {
      id: 'staff-scheduling',
      name: 'Staff Scheduling',
      description: 'Employee scheduling and performance tracking',
      icon: Clock,
      action: () => console.log('Opening staff scheduling'),
      status: 'inactive'
    }
  ];

  // Equipment & Operations Tools
  const equipmentTools: Tool[] = [
    {
      id: 'equipment-monitoring',
      name: 'Real-time Equipment Monitoring',
      description: 'Live status of all washers, dryers, and auxiliary equipment',
      icon: Activity,
      action: () => console.log('Opening equipment monitoring'),
      status: 'active'
    },
    {
      id: 'parts-catalog',
      name: 'Parts Catalog & Ordering',
      description: 'Complete parts database with automated ordering',
      icon: Wrench,
      action: () => window.open('/parts-catalog', '_blank'),
      status: 'active'
    },
    {
      id: 'maintenance-scheduler',
      name: 'Maintenance Scheduler',
      description: 'Automated maintenance scheduling and tracking',
      icon: Settings,
      action: () => console.log('Opening maintenance scheduler'),
      status: 'active'
    },
    {
      id: 'energy-monitoring',
      name: 'Energy Usage Monitoring',
      description: 'Track and optimize utility consumption',
      icon: Zap,
      action: () => console.log('Opening energy monitoring'),
      status: 'warning'
    },
    {
      id: 'security-system',
      name: 'Security System Integration',
      description: 'Camera monitoring and access control',
      icon: Shield,
      action: () => console.log('Opening security system'),
      status: 'inactive'
    }
  ];

  // Marketing & Customer Tools
  const marketingTools: Tool[] = [
    {
      id: 'automated-marketing',
      name: 'Automated Marketing Campaigns',
      description: 'Email, SMS, and social media automation',
      icon: Mail,
      action: () => console.log('Opening automated marketing'),
      status: 'active',
      premium: true
    },
    {
      id: 'automated-blog',
      name: 'Automated Blog System',
      description: 'SEO-optimized content generation with high-ranking keywords',
      icon: FileText,
      action: () => window.open('/automated-blog-system', '_blank'),
      status: 'active',
      premium: true
    },
    {
      id: 'loyalty-program',
      name: 'Customer Loyalty Program',
      description: 'Points, rewards, and retention programs',
      icon: CheckCircle,
      action: () => console.log('Opening loyalty program'),
      status: 'active'
    },
    {
      id: 'social-media',
      name: 'Social Media Management',
      description: 'Automated social media posting and engagement',
      icon: Share2,
      action: () => console.log('Opening social media management'),
      status: 'inactive'
    },
    {
      id: 'review-management',
      name: 'Review Management',
      description: 'Monitor and respond to online reviews',
      icon: MessageSquare,
      action: () => console.log('Opening review management'),
      status: 'active'
    },
    {
      id: 'promotional-campaigns',
      name: 'Promotional Campaigns',
      description: 'Create and manage special offers and discounts',
      icon: DollarSign,
      action: () => console.log('Opening promotional campaigns'),
      status: 'active'
    }
  ];

  // Integration & API Tools
  const integrationTools: Tool[] = [
    {
      id: 'api-management',
      name: 'API Management',
      description: 'Manage API keys, webhooks, and integrations',
      icon: Code,
      action: () => window.open('/api-documentation', '_blank'),
      status: 'active'
    },
    {
      id: 'quickbooks-sync',
      name: 'QuickBooks Integration',
      description: 'Sync financial data with QuickBooks',
      icon: Database,
      action: () => console.log('Opening QuickBooks integration'),
      status: 'inactive'
    },
    {
      id: 'stripe-payments',
      name: 'Payment Processing',
      description: 'Stripe integration for card and mobile payments',
      icon: CreditCard,
      action: () => console.log('Opening payment processing'),
      status: 'active'
    },
    {
      id: 'website-integration',
      name: 'Website Integration',
      description: 'Connect with your business website',
      icon: Globe,
      action: () => console.log('Opening website integration'),
      status: 'warning'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App Management',
      description: 'Customer mobile app settings and features',
      icon: Smartphone,
      action: () => console.log('Opening mobile app management'),
      status: 'inactive'
    }
  ];

  // System & Security Tools
  const systemTools: Tool[] = [
    {
      id: 'user-management',
      name: 'User Management',
      description: 'Manage staff accounts, roles, and permissions',
      icon: Users,
      action: () => console.log('Opening user management'),
      status: 'active'
    },
    {
      id: 'backup-restore',
      name: 'Backup & Restore',
      description: 'Data backup and recovery management',
      icon: Download,
      action: () => console.log('Opening backup management'),
      status: 'active'
    },
    {
      id: 'security-settings',
      name: 'Security Settings',
      description: 'Two-factor auth, IP restrictions, audit logs',
      icon: Lock,
      action: () => console.log('Opening security settings'),
      status: 'active'
    },
    {
      id: 'system-logs',
      name: 'System Logs',
      description: 'View system activity and error logs',
      icon: FileText,
      action: () => console.log('Opening system logs'),
      status: 'active'
    },
    {
      id: 'performance-monitor',
      name: 'Performance Monitoring',
      description: 'System performance and uptime monitoring',
      icon: Monitor,
      action: () => console.log('Opening performance monitoring'),
      status: 'active'
    },
    {
      id: 'database-tools',
      name: 'Database Management',
      description: 'Database optimization and maintenance',
      icon: Database,
      action: () => console.log('Opening database tools'),
      status: 'warning'
    },
    {
      id: 'autopilot-system',
      name: 'Autopilot Dashboard',
      description: 'Fully automated business operations running 24/7',
      icon: Zap,
      action: () => window.open('/autopilot-dashboard', '_blank'),
      status: 'active',
      premium: true
    }
  ];

  const toolSections: ToolSection[] = [
    { id: 'ai-tools', title: 'AI Intelligence', icon: Brain, tools: aiTools },
    { id: 'business-tools', title: 'Business Management', icon: BarChart3, tools: businessTools },
    { id: 'equipment-tools', title: 'Equipment & Operations', icon: Wrench, tools: equipmentTools },
    { id: 'marketing-tools', title: 'Marketing & Customer', icon: Users, tools: marketingTools },
    { id: 'integration-tools', title: 'Integrations & API', icon: Code, tools: integrationTools },
    { id: 'system-tools', title: 'System & Security', icon: Shield, tools: systemTools }
  ];

  const getStatusColor = (status: string = 'inactive') => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const filteredSections = toolSections.map(section => ({
    ...section,
    tools: section.tools.filter(tool => 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.tools.length > 0);

  const activeToolSection = toolSections.find(section => section.id === activeSection);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Settings className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">Complete access to all LaundryIQ™ tools and features</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/insane-ai-demo">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                  <Brain className="w-4 h-4 mr-2" />
                  AI Demo
                </Button>
              </Link>
              <Badge className="bg-green-500 text-white px-3 py-1">
                All Systems Operational
              </Badge>
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search tools and features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4 text-center">
              <Brain className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">6</div>
              <div className="text-sm opacity-90">AI Tools</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4 text-center">
              <BarChart3 className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">6</div>
              <div className="text-sm opacity-90">Business Tools</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4 text-center">
              <Wrench className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">5</div>
              <div className="text-sm opacity-90">Equipment Tools</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">6</div>
              <div className="text-sm opacity-90">Marketing Tools</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white">
            <CardContent className="p-4 text-center">
              <Code className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">5</div>
              <div className="text-sm opacity-90">Integration Tools</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-gray-500 to-gray-600 text-white">
            <CardContent className="p-4 text-center">
              <Shield className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">7</div>
              <div className="text-sm opacity-90">System Tools</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tools Interface */}
        <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8">
            {toolSections.map((section) => {
              const Icon = section.icon;
              return (
                <TabsTrigger key={section.id} value={section.id} className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{section.title}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {toolSections.map((section) => (
            <TabsContent key={section.id} value={section.id} className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <section.icon className="w-8 h-8 text-blue-600" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  <p className="text-gray-600">{section.tools.length} tools available</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Card key={tool.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={tool.action}>
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 rounded-lg">
                              <Icon className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <CardTitle className="text-lg flex items-center gap-2">
                                {tool.name}
                                {tool.premium && (
                                  <Badge className="bg-purple-500 text-white text-xs">Pro</Badge>
                                )}
                              </CardTitle>
                            </div>
                          </div>
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(tool.status)}`} />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                        <div className="flex items-center justify-between">
                          <Badge 
                            className={`${
                              tool.status === 'active' ? 'bg-green-100 text-green-800' :
                              tool.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                              tool.status === 'error' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {tool.status === 'active' ? 'Active' :
                             tool.status === 'warning' ? 'Warning' :
                             tool.status === 'error' ? 'Error' : 'Inactive'}
                          </Badge>
                          <Button size="sm" variant="outline">
                            Open Tool
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Quick Actions */}
        <Card className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="text-xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="secondary" className="w-full" onClick={() => window.open('/insane-ai-demo', '_blank')}>
                <Brain className="w-4 h-4 mr-2" />
                AI Demo
              </Button>
              <Button variant="secondary" className="w-full" onClick={() => window.open('/service-guy-ai', '_blank')}>
                <Wrench className="w-4 h-4 mr-2" />
                Service Guy AI
              </Button>
              <Button variant="secondary" className="w-full" onClick={() => window.open('/analytics-dashboard', '_blank')}>
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button variant="secondary" className="w-full" onClick={() => window.open('/complete-laundry-pos', '_blank')}>
                <CreditCard className="w-4 h-4 mr-2" />
                POS System
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}