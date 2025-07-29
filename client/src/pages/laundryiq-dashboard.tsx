import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Clock
} from "lucide-react";
import serviceGuyImage from "@assets/service guy ai_1753751983924.png";

export default function LaundryIQDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Mock data for now - replace with real API calls
  const dashboardData = {
    aiDiagnoses: 34,
    totalSavings: 47200,
    machinesMonitored: 12,
    maintenanceAlerts: 3,
    revenueIncrease: 23,
    customerSatisfaction: 96
  };

  const recentActivity = [
    {
      id: 1,
      type: "diagnosis",
      title: "Washer #3 - Belt Issue Detected",
      time: "2 hours ago",
      status: "resolved",
      savings: "$850"
    },
    {
      id: 2,
      type: "maintenance",
      title: "Dryer #7 - Preventive Maintenance Due",
      time: "1 day ago",
      status: "scheduled",
      savings: "$1,200"
    },
    {
      id: 3,
      type: "analysis",
      title: "Location Analysis Completed",
      time: "3 days ago",
      status: "completed",
      savings: "$12,500"
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold">Loading LaundryIQ™...</h2>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Please log in to access LaundryIQ™</h2>
          <Link href="/magic-login">
            <Button>Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <img 
                src={serviceGuyImage} 
                alt="Service Guy AI" 
                className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 p-2"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome to LaundryIQ™, {user?.firstName || 'User'}!
                </h1>
                <p className="text-gray-600">
                  Your AI-powered laundromat management platform
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Alerts ({dashboardData.maintenanceAlerts})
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
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Savings</p>
                  <p className="text-3xl font-bold">${dashboardData.totalSavings.toLocaleString()}</p>
                </div>
                <DollarSign className="w-10 h-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">AI Diagnoses</p>
                  <p className="text-3xl font-bold">{dashboardData.aiDiagnoses}</p>
                </div>
                <Brain className="w-10 h-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Revenue Increase</p>
                  <p className="text-3xl font-bold">{dashboardData.revenueIncrease}%</p>
                </div>
                <TrendingUp className="w-10 h-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Machines Monitored</p>
                  <p className="text-3xl font-bold">{dashboardData.machinesMonitored}</p>
                </div>
                <Activity className="w-10 h-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="border-blue-200 bg-blue-50 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="w-6 h-6 text-blue-600" />
                Service Guy AI
              </CardTitle>
              <CardDescription>
                AI-powered equipment diagnostics with 92% accuracy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Diagnoses This Month</span>
                  <span>{dashboardData.aiDiagnoses}/50</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(dashboardData.aiDiagnoses / 50) * 100}%` }}
                  ></div>
                </div>
              </div>
              <Link href="/service-guy-ai">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Start Diagnosis
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-6 h-6 text-green-600" />
                Location Intelligence
              </CardTitle>
              <CardDescription>
                Advanced demographic and market analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">89%</div>
                <div className="text-sm text-gray-600">Prediction Accuracy</div>
              </div>
              <Link href="/location-analysis">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Analyze Location
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-purple-600" />
                Business Analytics
              </CardTitle>
              <CardDescription>
                Real-time performance insights and forecasting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{dashboardData.customerSatisfaction}%</div>
                <div className="text-sm text-gray-600">Customer Satisfaction</div>
              </div>
              <Link href="/analytics">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest AI diagnoses and system alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {activity.type === 'diagnosis' && <Brain className="w-5 h-5 text-blue-600" />}
                      {activity.type === 'maintenance' && <Wrench className="w-5 h-5 text-orange-600" />}
                      {activity.type === 'analysis' && <MapPin className="w-5 h-5 text-green-600" />}
                      <div>
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-gray-600">{activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant={activity.status === 'resolved' ? 'default' : 
                                activity.status === 'scheduled' ? 'secondary' : 'outline'}
                        className="mb-1 text-xs"
                      >
                        {activity.status}
                      </Badge>
                      <p className="text-xs font-semibold text-green-600">{activity.savings}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Active Alerts
              </CardTitle>
              <CardDescription>
                Equipment maintenance and system notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <div>
                      <p className="font-medium text-sm">Washer #2 - High Vibration</p>
                      <p className="text-xs text-gray-600">Requires immediate attention</p>
                    </div>
                  </div>
                  <Badge variant="destructive" className="text-xs">Critical</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-yellow-600" />
                    <div>
                      <p className="font-medium text-sm">Dryer #5 - Maintenance Due</p>
                      <p className="text-xs text-gray-600">Scheduled for tomorrow</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">Scheduled</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-sm">Washer #8 - Calibration Complete</p>
                      <p className="text-xs text-gray-600">Running optimally</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">Complete</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/service-guy-ai">
              <Button variant="outline" className="w-full h-16 flex flex-col gap-1">
                <Brain className="w-5 h-5" />
                <span className="text-xs">New Diagnosis</span>
              </Button>
            </Link>
            <Link href="/parts-catalog">
              <Button variant="outline" className="w-full h-16 flex flex-col gap-1">
                <Wrench className="w-5 h-5" />
                <span className="text-xs">Order Parts</span>
              </Button>
            </Link>
            <Link href="/location-analysis">
              <Button variant="outline" className="w-full h-16 flex flex-col gap-1">
                <MapPin className="w-5 h-5" />
                <span className="text-xs">Market Analysis</span>
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="outline" className="w-full h-16 flex flex-col gap-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-xs">View Reports</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}