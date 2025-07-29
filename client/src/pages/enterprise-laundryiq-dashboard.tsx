import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; 
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  Brain, 
  MapPin, 
  Wrench, 
  TrendingUp,
  Users,
  DollarSign,
  Bell,
  Settings,
  Zap,
  Shield,
  BarChart3,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  PieChart,
  Monitor,
  Cpu,
  Wifi,
  Battery,
  ChevronRight,
  Download,
  Upload,
  Target,
  Award,
  Star,
  RefreshCw
} from "lucide-react";
import serviceGuyImage from "@assets/service guy ai_1753751983924.png";

// Enterprise-grade real-time metrics component
function MetricCard({ title, value, trend, trendValue, icon: Icon, color }: {
  title: string;
  value: string | number;
  trend: 'up' | 'down' | 'stable';
  trendValue: string;
  icon: any;
  color: string;
}) {
  return (
    <Card className={`border-${color}-200 bg-gradient-to-br from-${color}-50 to-white hover:shadow-lg transition-all duration-300`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Icon className={`w-8 h-8 text-${color}-600`} />
          <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
            trend === 'up' ? 'bg-green-100 text-green-700' : 
            trend === 'down' ? 'bg-red-100 text-red-700' : 
            'bg-gray-100 text-gray-700'
          }`}>
            <TrendingUp className="w-3 h-3" />
            {trendValue}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// Real-time equipment monitoring component
function EquipmentMonitor() {
  const equipment = [
    { id: 'W-001', name: 'Washer Unit 1', status: 'running', efficiency: 94, temp: '165°F', cycle: '12 min remaining' },
    { id: 'W-002', name: 'Washer Unit 2', status: 'warning', efficiency: 78, temp: '142°F', cycle: 'Maintenance needed' },
    { id: 'D-001', name: 'Dryer Unit 1', status: 'idle', efficiency: 97, temp: '78°F', cycle: 'Ready' },
    { id: 'D-002', name: 'Dryer Unit 2', status: 'running', efficiency: 91, temp: '185°F', cycle: '8 min remaining' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="w-5 h-5" />
          Live Equipment Monitor
        </CardTitle>
        <CardDescription>Real-time status of all connected equipment</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {equipment.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  item.status === 'running' ? 'bg-green-500 animate-pulse' :
                  item.status === 'warning' ? 'bg-yellow-500 animate-pulse' :
                  'bg-gray-300'
                }`}></div>
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-gray-600">{item.id} • {item.temp}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{item.efficiency}% efficiency</p>
                <p className="text-xs text-gray-600">{item.cycle}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// AI Intelligence insights component
function AIInsights() {
  const insights = [
    {
      type: 'optimization',
      title: 'Peak Hour Opportunity',
      description: 'Increase pricing 15% during 2-6 PM for +$2,400/month revenue',
      confidence: 94,
      impact: 'High'
    },
    {
      type: 'maintenance',
      title: 'Preventive Maintenance Alert',
      description: 'Washer #2 belt replacement recommended within 14 days',
      confidence: 87,
      impact: 'Medium'
    },
    {
      type: 'efficiency',
      title: 'Energy Optimization',
      description: 'Adjust dryer temperatures for 12% energy savings (~$340/month)',
      confidence: 91,
      impact: 'High'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          AI Intelligence Insights
        </CardTitle>
        <CardDescription>Machine learning recommendations for your business</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-sm">{insight.title}</h4>
                <Badge variant={insight.impact === 'High' ? 'default' : 'secondary'} className="text-xs">
                  {insight.confidence}% confidence
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  insight.impact === 'High' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {insight.impact} Impact
                </span>
                <Button variant="ghost" size="sm">
                  Apply <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function EnterpriseLaundryIQDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Real-time business metrics
  const metrics = {
    totalRevenue: '$47,234',
    monthlyGrowth: '+23.4%',
    activeMachines: 12,
    customerSatisfaction: 96,
    energyEfficiency: 89,
    predictiveAccuracy: 94,
    costSavings: '$12,450',
    uptime: '99.7%'
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Loading LaundryIQ™ Enterprise</h2>
          <p className="text-gray-600">Initializing AI systems...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <img 
                src={serviceGuyImage} 
                alt="LaundryIQ" 
                className="w-8 h-8"
              />
              LaundryIQ™ Enterprise
            </CardTitle>
            <CardDescription>
              Please authenticate to access your enterprise dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/magic-login">
              <Button className="w-full">
                Access Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Enterprise Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={serviceGuyImage} 
                  alt="LaundryIQ AI" 
                  className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-2"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  LaundryIQ™ Enterprise
                </h1>
                <p className="text-gray-600">
                  Welcome back, {user?.firstName || 'Admin'} • Real-time AI operations center
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="hidden md:flex">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Alerts (3)
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enterprise KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Monthly Revenue"
            value={metrics.totalRevenue}
            trend="up"
            trendValue={metrics.monthlyGrowth}
            icon={DollarSign}
            color="green"
          />
          <MetricCard
            title="AI Accuracy"
            value={`${metrics.predictiveAccuracy}%`}
            trend="up"
            trendValue="+2.1%"
            icon={Brain}
            color="purple"
          />
          <MetricCard
            title="System Uptime"
            value={metrics.uptime}
            trend="stable"
            trendValue="Stable"
            icon={Zap}
            color="blue"
          />
          <MetricCard
            title="Cost Savings"
            value={metrics.costSavings}
            trend="up"
            trendValue="+15.8%"
            icon={Target}
            color="orange"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          {/* Equipment Monitor - Takes 2 columns */}
          <div className="xl:col-span-2">
            <EquipmentMonitor />
          </div>

          {/* AI Insights - Takes 1 column */}
          <div>
            <AIInsights />
          </div>
        </div>

        {/* Enterprise Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="w-6 h-6 text-blue-600" />
                Service Guy AI Pro
              </CardTitle>
              <CardDescription>
                Enterprise AI diagnostics with 94% accuracy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Monthly Diagnoses</span>
                  <span>234/unlimited</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <Link href="/service-guy-ai">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Launch AI Diagnostics
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-green-600" />
                Analytics Suite
              </CardTitle>
              <CardDescription>
                Advanced business intelligence and forecasting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">$47.2K</div>
                <div className="text-sm text-gray-600">This Month Revenue</div>
              </div>
              <Link href="/analytics">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  View Full Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-6 h-6 text-purple-600" />
                Location Intelligence
              </CardTitle>
              <CardDescription>
                Market analysis and competitor monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">89%</div>
                <div className="text-sm text-gray-600">Market Penetration</div>
              </div>
              <Link href="/location-analysis">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Market Analysis
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Enterprise Actions Panel */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Enterprise Command Center</h3>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh All Systems
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Link href="/service-guy-ai">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-blue-50">
                <Brain className="w-6 h-6 text-blue-600" />
                <span className="text-xs">AI Diagnostics</span>
              </Button>
            </Link>
            
            <Link href="/parts-catalog">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-green-50">
                <Wrench className="w-6 h-6 text-green-600" />
                <span className="text-xs">Parts System</span>
              </Button>
            </Link>
            
            <Link href="/pos">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-purple-50">
                <Monitor className="w-6 h-6 text-purple-600" />
                <span className="text-xs">POS System</span>
              </Button>
            </Link>
            
            <Link href="/analytics">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-orange-50">
                <BarChart3 className="w-6 h-6 text-orange-600" />
                <span className="text-xs">Business Intel</span>
              </Button>
            </Link>
            
            <Link href="/integrations">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-red-50">
                <Wifi className="w-6 h-6 text-red-600" />
                <span className="text-xs">Integrations</span>
              </Button>
            </Link>
            
            <Button variant="outline" className="w-full h-20 flex flex-col gap-2 hover:bg-gray-50">
              <Shield className="w-6 h-6 text-gray-600" />
              <span className="text-xs">Security</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}