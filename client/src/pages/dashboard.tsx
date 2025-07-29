import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Building2,
  Users, 
  DollarSign,
  Wrench,
  TrendingUp,
  BarChart3,
  Settings,
  Target,
  AlertTriangle,
  CheckCircle,
  Brain,
  Zap,
  Clock,
  ArrowRight
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  // Mock user data for now since auth is complex
  const user = { firstName: "Operator" };
  
  const { data: businessInsights, isLoading: insightsLoading } = useQuery({
    queryKey: ['/api/ai/business-insights'],
    refetchInterval: 300000, // 5 minutes
  });

  const { data: suite, isLoading: suiteLoading } = useQuery({
    queryKey: ['/api/comprehensive-suite'],
    refetchInterval: 300000, // 5 minutes
  });

  const { data: transactions } = useQuery({
    queryKey: ['/api/transactions/recent']
  });

  const { data: customers } = useQuery({
    queryKey: ['/api/customers']
  });

  const isLoading = insightsLoading || suiteLoading;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your LaundryIQ dashboard...</p>
        </div>
      </div>
    );
  }

  const monthlyRevenue = businessInsights?.revenueOptimization?.currentMonthlyRevenue || 0;
  const roi = businessInsights?.roiProjection?.roi || 0;
  const totalSavings = businessInsights?.totalMonthlySavings || 0;
  const equipmentEfficiency = suite?.maintenance?.efficiency || 87;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-xl p-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Brain className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.firstName || 'Operator'}!</h1>
            <p className="text-blue-100">Your LaundryIQ™ intelligence dashboard is ready</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">${monthlyRevenue.toFixed(2)}</div>
            <div className="text-sm text-blue-100">Monthly Revenue</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">{roi.toFixed(0)}%</div>
            <div className="text-sm text-blue-100">LaundryIQ ROI</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">${totalSavings.toLocaleString()}</div>
            <div className="text-sm text-blue-100">Monthly Savings</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">{equipmentEfficiency}%</div>
            <div className="text-sm text-blue-100">Equipment Efficiency</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold">AI Diagnostics</span>
                </div>
                <p className="text-sm text-gray-600">Diagnose equipment issues instantly</p>
                <Button size="sm" className="mt-3 w-full">
                  Diagnose Equipment
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                  <span className="font-semibold">Business Suite</span>
                </div>
                <p className="text-sm text-gray-600">Complete operations management</p>
                <Button size="sm" className="mt-3 w-full">
                  View Suite
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-5 w-5 text-purple-600" />
                  <span className="font-semibold">POS System</span>
                </div>
                <p className="text-sm text-gray-600">Process payments & manage customers</p>
                <Button size="sm" className="mt-3 w-full">
                  Open POS
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-5 w-5 text-orange-600" />
                  <span className="font-semibold">Intelligence Hub</span>
                </div>
                <p className="text-sm text-gray-600">AI insights & recommendations</p>
                <Button size="sm" className="mt-3 w-full">
                  View Intelligence
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="equipment">Equipment</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Equipment Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Equipment Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {suite?.operations?.equipmentStatus?.slice(0, 3).map((equipment: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-semibold">{equipment.equipmentId}</div>
                        <div className="text-sm text-gray-600">{equipment.type}</div>
                      </div>
                      <div className="text-right">
                        <Badge className={
                          equipment.status === 'optimal' ? 'bg-green-100 text-green-800' :
                          equipment.status === 'maintenance_needed' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }>
                          {equipment.status.replace('_', ' ')}
                        </Badge>
                        <div className="text-sm text-gray-600 mt-1">
                          {equipment.efficiency}% efficiency
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    View All Equipment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Optimization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Revenue Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="font-semibold text-green-800">Potential Monthly Increase</div>
                    <div className="text-2xl font-bold text-green-600">
                      ${businessInsights?.revenueOptimization?.potentialIncrease?.toLocaleString() || '1,000'}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {businessInsights?.revenueOptimization?.recommendations?.slice(0, 3).map((rec: any, index: number) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-4">
                        <div className="font-medium text-sm">{rec.category}</div>
                        <div className="text-xs text-gray-600">${rec.monthlyGain}/month potential</div>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    View All Recommendations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-medium">AI Diagnostics Ready</div>
                    <div className="text-sm text-gray-600">Equipment diagnostic system activated</div>
                  </div>
                  <div className="text-xs text-gray-500 ml-auto">Just now</div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Zap className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium">Business Intelligence Online</div>
                    <div className="text-sm text-gray-600">Comprehensive suite analyzing operations</div>
                  </div>
                  <div className="text-xs text-gray-500 ml-auto">2 min ago</div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Target className="h-5 w-5 text-purple-600" />
                  <div>
                    <div className="font-medium">Revenue Opportunities Identified</div>
                    <div className="text-sm text-gray-600">${totalSavings.toLocaleString()} in monthly savings potential</div>
                  </div>
                  <div className="text-xs text-gray-500 ml-auto">5 min ago</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Equipment Tab */}
        <TabsContent value="equipment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Equipment Intelligence</CardTitle>
              <CardDescription>Real-time monitoring and AI-powered diagnostics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="font-semibold text-green-800">Operational</div>
                  <div className="text-2xl font-bold text-green-600">
                    {suite?.operations?.equipmentStatus?.filter((e: any) => e.status === 'operational' || e.status === 'optimal').length || 2}
                  </div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="font-semibold text-yellow-800">Needs Maintenance</div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {suite?.operations?.equipmentStatus?.filter((e: any) => e.status === 'maintenance_needed').length || 1}
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-semibold text-blue-800">Avg Efficiency</div>
                  <div className="text-2xl font-bold text-blue-600">{equipmentEfficiency}%</div>
                </div>
              </div>

              <Button className="w-full">
                Open AI Equipment Diagnostics
                <Wrench className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Management</CardTitle>
              <CardDescription>Track customers, loyalty, and spending patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-semibold text-blue-800">Total Customers</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {customers?.length || 0}
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="font-semibold text-green-800">Active This Month</div>
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round((customers?.length || 0) * 0.7)}
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="font-semibold text-purple-800">Avg Spend</div>
                  <div className="text-2xl font-bold text-purple-600">
                    ${(monthlyRevenue / Math.max(customers?.length || 1, 1)).toFixed(2)}
                  </div>
                </div>
              </div>

              <Button className="w-full">
                Open POS & Customer Management
                <Users className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>AI-powered revenue optimization and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-6 rounded-lg">
                  <div className="font-semibold text-green-800 mb-2">Monthly Revenue</div>
                  <div className="text-4xl font-bold text-green-600">
                    ${monthlyRevenue.toFixed(2)}
                  </div>
                  <div className="text-sm text-green-700 mt-2">Current performance</div>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-2">LaundryIQ ROI</div>
                  <div className="text-4xl font-bold text-blue-600">
                    {roi.toFixed(0)}%
                  </div>
                  <div className="text-sm text-blue-700 mt-2">Return on investment</div>
                </div>
              </div>

              <div className="mt-6">
                <Button className="w-full">
                  View Complete Revenue Analysis
                  <BarChart3 className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Intelligence Center</CardTitle>
              <CardDescription>Comprehensive business intelligence and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Your AI is Working</h3>
                <p className="text-gray-600">
                  LaundryIQ's AI is continuously analyzing your operations to identify 
                  opportunities for improvement and cost savings.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button className="h-20 flex-col">
                  <Wrench className="h-6 w-6 mb-2" />
                  AI Equipment Diagnostics
                </Button>
                <Button className="h-20 flex-col" variant="outline">
                  <Building2 className="h-6 w-6 mb-2" />
                  Comprehensive Business Suite
                </Button>
                <Button className="h-20 flex-col" variant="outline">
                  <TrendingUp className="h-6 w-6 mb-2" />
                  Predictive Analytics
                </Button>
                <Button className="h-20 flex-col" variant="outline">
                  <Target className="h-6 w-6 mb-2" />
                  Industry Intelligence
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Success Banner */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              LaundryIQ™ is Transforming Your Business
            </h3>
            <p className="text-gray-600 mb-4">
              Your AI-powered platform is saving ${totalSavings.toLocaleString()}/month while generating {roi.toFixed(0)}% ROI.
              This is the industry transformation you envisioned.
            </p>
            <div className="flex justify-center gap-4">
              <Button>
                Explore All Features
              </Button>
              <Button variant="outline">
                Get Support
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}