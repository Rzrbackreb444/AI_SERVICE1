import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Zap, DollarSign, Users, Clock } from 'lucide-react';

// Real-time dashboard with proactive AI insights
export default function OwnerCommandCenter() {
  const [dashboardData, setDashboardData] = useState({
    revenue: {
      daily: 847,
      trend: 12.5,
      target: 950
    },
    machines: {
      operational: 18,
      total: 20,
      efficiency: 94.2
    },
    customers: {
      active: 156,
      peak_hours: "2-4 PM",
      satisfaction: 4.7
    },
    alerts: [
      {
        type: 'opportunity',
        priority: 'high',
        message: 'High dryer usage detected - consider adjusting cycle pricing by 15%',
        impact: '+$180/week',
        action: 'Adjust Pricing'
      },
      {
        type: 'maintenance',
        priority: 'medium', 
        message: 'Water usage spike on Washer #7 - check valve health within 48 hours',
        impact: 'Prevent $850 repair',
        action: 'Schedule Check'
      },
      {
        type: 'revenue',
        priority: 'low',
        message: 'Customer loyalty program showing 23% retention increase',
        impact: '+$340/month',
        action: 'Expand Program'
      }
    ],
    predictions: {
      next_week_revenue: 6420,
      peak_day: 'Saturday',
      maintenance_needed: 'Washer #3 (89% confidence)',
      customer_growth: '+12 new regulars'
    }
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDashboardData(prev => ({
        ...prev,
        revenue: {
          ...prev.revenue,
          daily: prev.revenue.daily + Math.floor(Math.random() * 20) - 10
        },
        machines: {
          ...prev.machines,
          efficiency: Math.max(85, Math.min(98, prev.machines.efficiency + (Math.random() - 0.5) * 2))
        }
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (trend: number) => {
    return trend > 0 ? <TrendingUp className="w-4 h-4 text-green-500" /> : <TrendingDown className="w-4 h-4 text-red-500" />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return <DollarSign className="w-4 h-4" />;
      case 'maintenance': return <AlertTriangle className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Owner Command Center
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Real-time business intelligence with AI-powered insights
          </p>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Daily Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${dashboardData.revenue.daily}</span>
                <div className="flex items-center text-sm">
                  {getTrendIcon(dashboardData.revenue.trend)}
                  <span className={dashboardData.revenue.trend > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(dashboardData.revenue.trend)}%
                  </span>
                </div>
              </div>
              <Progress value={(dashboardData.revenue.daily / dashboardData.revenue.target) * 100} className="mt-2" />
              <p className="text-xs text-gray-500 mt-1">Target: ${dashboardData.revenue.target}</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Machine Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{dashboardData.machines.operational}/{dashboardData.machines.total}</span>
                <Zap className="w-5 h-5 text-blue-500" />
              </div>
              <Progress value={dashboardData.machines.efficiency} className="mt-2" />
              <p className="text-xs text-gray-500 mt-1">{dashboardData.machines.efficiency}% efficiency</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{dashboardData.customers.active}</span>
                <Users className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Peak: {dashboardData.customers.peak_hours}</p>
              <p className="text-xs text-gray-500">★ {dashboardData.customers.satisfaction}/5.0 satisfaction</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Week Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${dashboardData.predictions.next_week_revenue}</span>
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Peak: {dashboardData.predictions.peak_day}</p>
              <p className="text-xs text-gray-500">{dashboardData.predictions.customer_growth}</p>
            </CardContent>
          </Card>
        </div>

        {/* AI-Powered Proactive Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              AI Recommendations & Alerts
            </CardTitle>
            <CardDescription>
              Proactive insights to optimize revenue and prevent issues
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dashboardData.alerts.map((alert, index) => (
              <Alert key={index} className={`border ${getPriorityColor(alert.priority)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <AlertDescription className="font-medium text-gray-900 dark:text-gray-100">
                        {alert.message}
                      </AlertDescription>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          Impact: {alert.impact}
                        </Badge>
                        <Badge className={`text-xs ${getPriorityColor(alert.priority)}`}>
                          {alert.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <button className="px-3 py-1 text-xs font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    {alert.action}
                  </button>
                </div>
              </Alert>
            ))}
          </CardContent>
        </Card>

        {/* AI Learning & Predictions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Machine Learning Insights</CardTitle>
              <CardDescription>AI patterns detected from your operation data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-medium mb-2">Usage Pattern Recognition</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  System learned that Tuesday 2-4 PM has 34% higher dryer demand. Automatic pricing adjustment increased revenue by $180/week.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-medium mb-2">Predictive Maintenance</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  AI predicts {dashboardData.predictions.maintenance_needed} will need service in 8-12 days based on performance trends.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <h4 className="font-medium mb-2">Customer Behavior Analysis</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Loyalty program effectiveness varies by demographics. System automatically adjusts offers by customer segment.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Smart Integrations Active</CardTitle>
              <CardDescription>Automated vendor and service connections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <h4 className="font-medium">Auto Detergent Restock</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Connected to suppliers</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <h4 className="font-medium">Service Call Automation</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Scheduled maintenance alerts</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <h4 className="font-medium">QuickBooks Sync</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Real-time financial data</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <h4 className="font-medium">Customer CRM</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automated loyalty campaigns</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modular Architecture Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Whitelabel-Ready Architecture</CardTitle>
            <CardDescription>
              Modular automation workflows adaptable across industries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <h4 className="font-medium mb-2">Laundromat Module</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Equipment diagnostics</li>
                  <li>• Cycle optimization</li>
                  <li>• Chemical management</li>
                  <li>• Customer flow analysis</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <h4 className="font-medium mb-2">Car Wash Module</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Bay management</li>
                  <li>• Chemical dosing</li>
                  <li>• Payment optimization</li>
                  <li>• Weather integration</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <h4 className="font-medium mb-2">Restaurant Module</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Kitchen equipment</li>
                  <li>• Temperature monitoring</li>
                  <li>• Inventory alerts</li>
                  <li>• Health compliance</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}