import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Bell,
  Download,
  Calendar,
  MapPin,
  Wrench,
  Package,
  Truck,
  CreditCard,
  Smartphone,
  Wifi,
  Shield,
  Target,
  Award
} from 'lucide-react';

interface DashboardMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  icon: React.ComponentType<any>;
}

interface MachineStatus {
  id: string;
  type: 'washer' | 'dryer';
  status: 'running' | 'idle' | 'maintenance' | 'error';
  timeRemaining?: number;
  revenue: number;
  efficiency: number;
}

interface RecentOrder {
  id: string;
  customer: string;
  service: string;
  status: 'pending' | 'processing' | 'ready' | 'delivered';
  value: number;
  timestamp: string;
}

export default function ProfessionalDashboard() {
  const [metrics] = useState<DashboardMetric[]>([
    {
      label: 'Monthly Revenue',
      value: '$47,892',
      change: '+18.3%',
      trend: 'up',
      icon: DollarSign
    },
    {
      label: 'Active Customers',
      value: '1,247',
      change: '+12.7%',
      trend: 'up',
      icon: Users
    },
    {
      label: 'Equipment Efficiency',
      value: '94.2%',
      change: '+3.1%',
      trend: 'up',
      icon: Zap
    },
    {
      label: 'AI Diagnostics',
      value: '23 Issues',
      change: 'Prevented',
      trend: 'up',
      icon: Shield
    }
  ]);

  const [machines] = useState<MachineStatus[]>([
    { id: 'W001', type: 'washer', status: 'running', timeRemaining: 15, revenue: 324.50, efficiency: 96 },
    { id: 'W002', type: 'washer', status: 'idle', revenue: 289.75, efficiency: 94 },
    { id: 'W003', type: 'washer', status: 'maintenance', revenue: 0, efficiency: 0 },
    { id: 'D001', type: 'dryer', status: 'running', timeRemaining: 8, revenue: 412.25, efficiency: 98 },
    { id: 'D002', type: 'dryer', status: 'error', revenue: 156.00, efficiency: 45 },
    { id: 'D003', type: 'dryer', status: 'idle', revenue: 378.90, efficiency: 92 }
  ]);

  const [recentOrders] = useState<RecentOrder[]>([
    { id: 'ORD-001', customer: 'Sarah Johnson', service: 'Wash & Fold', status: 'processing', value: 24.50, timestamp: '2 hours ago' },
    { id: 'ORD-002', customer: 'Mike Chen', service: 'Pickup & Delivery', status: 'ready', value: 18.75, timestamp: '3 hours ago' },
    { id: 'ORD-003', customer: 'Lisa Rodriguez', service: 'Dry Cleaning', status: 'delivered', value: 32.00, timestamp: '4 hours ago' },
    { id: 'ORD-004', customer: 'David Kim', service: 'Commercial', status: 'pending', value: 145.00, timestamp: '5 hours ago' }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': case 'processing': return 'bg-green-500';
      case 'idle': case 'pending': return 'bg-yellow-500';
      case 'maintenance': case 'ready': return 'bg-blue-500';
      case 'error': return 'bg-red-500';
      case 'delivered': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Business Intelligence Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Real-time insights for your laundromat operations
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        {metric.label}
                      </p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                        {metric.value}
                      </p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className={`w-4 h-4 mr-1 ${
                          metric.trend === 'up' ? 'text-green-500' : 
                          metric.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                        }`} />
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-full">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="machines">Equipment</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            <TabsTrigger value="operations">Operations</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Revenue Performance
                  </CardTitle>
                  <CardDescription>Last 30 days vs previous period</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">$47,892</p>
                      <p className="text-green-600 font-medium">+18.3% vs last month</p>
                      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600">Week 1</p>
                          <p className="font-semibold">$11,247</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Week 2</p>
                          <p className="font-semibold">$12,891</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Week 3</p>
                          <p className="font-semibold">$13,456</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Customer Activity
                  </CardTitle>
                  <CardDescription>Active customers and retention metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Total Active Customers</span>
                      <span className="font-semibold">1,247</span>
                    </div>
                    <Progress value={85} className="w-full" />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-600">New This Month</p>
                        <p className="text-xl font-bold text-green-600">+127</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Retention Rate</p>
                        <p className="text-xl font-bold text-blue-600">94.2%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and system shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Package className="w-6 h-6 mb-2" />
                    <span className="text-xs">New Order</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Wrench className="w-6 h-6 mb-2" />
                    <span className="text-xs">Maintenance</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Users className="w-6 h-6 mb-2" />
                    <span className="text-xs">Add Customer</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <BarChart3 className="w-6 h-6 mb-2" />
                    <span className="text-xs">Reports</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Settings className="w-6 h-6 mb-2" />
                    <span className="text-xs">Settings</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Truck className="w-6 h-6 mb-2" />
                    <span className="text-xs">Delivery</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Equipment Tab */}
          <TabsContent value="machines" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {machines.map((machine) => (
                <Card key={machine.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">
                        {machine.type === 'washer' ? '🫧' : '🌪️'} {machine.id}
                      </CardTitle>
                      <Badge className={`text-white ${getStatusColor(machine.status)}`}>
                        {getStatusText(machine.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {machine.timeRemaining && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Time Remaining</span>
                          <span className="font-medium">{machine.timeRemaining} min</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Daily Revenue</span>
                        <span className="font-medium">${machine.revenue}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Efficiency</span>
                          <span className="font-medium">{machine.efficiency}%</span>
                        </div>
                        <Progress value={machine.efficiency} className="w-full" />
                      </div>
                      {machine.status === 'error' && (
                        <Button size="sm" variant="destructive" className="w-full">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Diagnose Issue
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Latest customer orders and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Badge className={`text-white ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </Badge>
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-sm text-slate-600">{order.service} • {order.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${order.value}</p>
                        <p className="text-sm text-slate-600">{order.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="ai-insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-500" />
                    AI Diagnostics
                  </CardTitle>
                  <CardDescription>Predictive maintenance and issue prevention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-medium text-green-800 dark:text-green-200">
                            23 Issues Prevented This Month
                          </p>
                          <p className="text-sm text-green-600">
                            Estimated savings: $8,247
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Diagnostic Accuracy</span>
                        <span className="font-medium">92.4%</span>
                      </div>
                      <Progress value={92} className="w-full" />
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600">Scans Completed</p>
                          <p className="text-xl font-bold">1,247</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Issues Detected</p>
                          <p className="text-xl font-bold">23</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-500" />
                    Performance Optimization
                  </CardTitle>
                  <CardDescription>AI-powered business recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-4">
                      <p className="font-medium text-blue-800 dark:text-blue-200">
                        Peak Hour Optimization
                      </p>
                      <p className="text-sm text-blue-600 mt-1">
                        Increase revenue by 12% with dynamic pricing 2-5 PM
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 p-4">
                      <p className="font-medium text-green-800 dark:text-green-200">
                        Customer Retention
                      </p>
                      <p className="text-sm text-green-600 mt-1">
                        Deploy loyalty program for 23% retention boost
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-900/20 p-4">
                      <p className="font-medium text-orange-800 dark:text-orange-200">
                        Equipment Efficiency
                      </p>
                      <p className="text-sm text-orange-600 mt-1">
                        Schedule maintenance for D002 within 48 hours
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}