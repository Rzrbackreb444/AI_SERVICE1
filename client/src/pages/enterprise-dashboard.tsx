import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield, 
  Zap, 
  Database, 
  Plug, 
  Bell, 
  TrendingUp, 
  Users, 
  DollarSign,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
  BarChart3,
  Settings
} from 'lucide-react';

interface SystemStatus {
  overall: 'healthy' | 'degraded' | 'critical';
  components: {
    ai: 'operational' | 'degraded' | 'down';
    payments: 'operational' | 'degraded' | 'down';
    database: 'operational' | 'degraded' | 'down';
    integrations: 'operational' | 'degraded' | 'down';
    notifications: 'operational' | 'degraded' | 'down';
  };
  alerts: number;
  uptime: string;
  lastCheck: Date;
}

interface EnterpriseMetrics {
  revenue: {
    monthly: number;
    growth: number;
    churnRate: number;
  };
  customers: {
    total: number;
    active: number;
    newThisMonth: number;
  };
  platform: {
    aiAccuracy: number;
    responseTime: number;
    uptime: number;
  };
  support: {
    ticketsResolved: number;
    averageResponseTime: number;
    satisfaction: number;
  };
}

export default function EnterpriseDashboard() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [metrics, setMetrics] = useState<EnterpriseMetrics | null>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statusRes, metricsRes, alertsRes] = await Promise.all([
        fetch('/api/system/health'),
        fetch('/api/enterprise/metrics'),
        fetch('/api/system/alerts')
      ]);

      if (statusRes.ok) setSystemStatus(await statusRes.json());
      if (metricsRes.ok) setMetrics(await metricsRes.json());
      if (alertsRes.ok) {
        const alertData = await alertsRes.json();
        setAlerts(alertData.alerts || []);
      }
    } catch (error) {
      console.error('Dashboard data fetch failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const testNotifications = async () => {
    try {
      const response = await fetch('/api/system/test-notifications', {
        method: 'POST'
      });
      
      if (response.ok) {
        const result = await response.json();
        alert(`Test notifications sent!\nEmail: ${result.results.email ? '✓' : '✗'}\nSMS: ${result.results.sms ? '✓' : '✗'}\nWhatsApp: ${result.results.whatsapp ? '✓' : '✗'}`);
      }
    } catch (error) {
      alert('Test notification failed');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
      case 'healthy':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'degraded':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'down':
      case 'critical':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
      case 'healthy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'degraded':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'down':
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Enterprise Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">LaundryIQ Enterprise Dashboard</h1>
          <p className="text-gray-600">Complete platform monitoring and business intelligence</p>
        </div>

        {/* System Status Overview */}
        {systemStatus && (
          <div className="mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  System Status
                </CardTitle>
                <div className="flex items-center gap-2">
                  {getStatusIcon(systemStatus.overall)}
                  <Badge className={getStatusColor(systemStatus.overall)}>
                    {systemStatus.overall.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="text-center">
                    <Zap className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                    <p className="font-medium">AI Services</p>
                    <Badge className={`mt-1 ${getStatusColor(systemStatus.components.ai)}`}>
                      {systemStatus.components.ai}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-500" />
                    <p className="font-medium">Payments</p>
                    <Badge className={`mt-1 ${getStatusColor(systemStatus.components.payments)}`}>
                      {systemStatus.components.payments}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <Database className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                    <p className="font-medium">Database</p>
                    <Badge className={`mt-1 ${getStatusColor(systemStatus.components.database)}`}>
                      {systemStatus.components.database}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <Plug className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                    <p className="font-medium">Integrations</p>
                    <Badge className={`mt-1 ${getStatusColor(systemStatus.components.integrations)}`}>
                      {systemStatus.components.integrations}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <Bell className="w-8 h-8 mx-auto mb-2 text-red-500" />
                    <p className="font-medium">Notifications</p>
                    <Badge className={`mt-1 ${getStatusColor(systemStatus.components.notifications)}`}>
                      {systemStatus.components.notifications}
                    </Badge>
                  </div>
                </div>
                <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
                  <span>Uptime: {systemStatus.uptime}</span>
                  <span>Active Alerts: {systemStatus.alerts}</span>
                  <Button onClick={testNotifications} variant="outline" size="sm">
                    Test Notifications
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Active Alerts */}
        {alerts.length > 0 && (
          <div className="mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Active Alerts ({alerts.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.slice(0, 5).map((alert, index) => (
                    <Alert key={index} className={alert.type === 'critical' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'}>
                      <AlertDescription>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{alert.title}</p>
                            <p className="text-sm text-gray-600 mt-1">{alert.impact}</p>
                            <p className="text-sm text-blue-600 mt-1">{alert.suggestedAction}</p>
                          </div>
                          <Badge className={alert.type === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                            {alert.type}
                          </Badge>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="metrics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="metrics">Business Metrics</TabsTrigger>
            <TabsTrigger value="platform">Platform Analytics</TabsTrigger>
            <TabsTrigger value="support">Support Center</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
          </TabsList>

          <TabsContent value="metrics">
            {metrics && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${metrics.revenue.monthly.toLocaleString()}</div>
                    <p className="text-xs text-green-600">
                      +{metrics.revenue.growth}% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metrics.customers.total}</div>
                    <p className="text-xs text-blue-600">
                      +{metrics.customers.newThisMonth} this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">AI Accuracy</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metrics.platform.aiAccuracy}%</div>
                    <p className="text-xs text-green-600">
                      Industry leading accuracy
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Platform Uptime</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metrics.platform.uptime}%</div>
                    <p className="text-xs text-green-600">
                      {metrics.platform.responseTime}ms avg response
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="platform">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>AI Diagnostic Accuracy</span>
                      <span className="font-bold">{metrics?.platform.aiAccuracy}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Response Time</span>
                      <span className="font-bold">{metrics?.platform.responseTime}ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>System Uptime</span>
                      <span className="font-bold">{metrics?.platform.uptime}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Monthly Growth Rate</span>
                      <span className="font-bold text-green-600">+{metrics?.revenue.growth}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Customer Churn Rate</span>
                      <span className="font-bold">{metrics?.revenue.churnRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annual Run Rate</span>
                      <span className="font-bold">${(metrics?.revenue.monthly || 0) * 12}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="support">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    AI Chat Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      24/7 AI-powered customer support with comprehensive knowledge of LaundryIQ platform
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{metrics?.support.ticketsResolved}</div>
                        <p className="text-sm text-gray-600">Tickets Resolved</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{metrics?.support.averageResponseTime}min</div>
                        <p className="text-sm text-gray-600">Avg Response</p>
                      </div>
                    </div>
                    <Button className="w-full">
                      Access Support Center
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Support Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Customer Satisfaction</span>
                      <span className="font-bold">{metrics?.support.satisfaction}/5.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>First Response Time</span>
                      <span className="font-bold">{metrics?.support.averageResponseTime} minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Resolution Rate</span>
                      <span className="font-bold">94%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="integrations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plug className="w-5 h-5" />
                  Business Integrations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">QuickBooks Online</h3>
                    <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    <p className="text-sm text-gray-600 mt-2">Auto-sync transactions and customers</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">Mailchimp</h3>
                    <Badge className="bg-yellow-100 text-yellow-800">Available</Badge>
                    <p className="text-sm text-gray-600 mt-2">Email marketing automation</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">DoorDash Drive</h3>
                    <Badge className="bg-yellow-100 text-yellow-800">Available</Badge>
                    <p className="text-sm text-gray-600 mt-2">On-demand delivery service</p>
                  </div>
                </div>
                <div className="mt-6">
                  <Button>
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Integrations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}