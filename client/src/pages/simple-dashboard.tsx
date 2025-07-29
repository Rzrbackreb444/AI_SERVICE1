import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  CheckCircle,
  Brain,
  Zap,
  Clock,
  ArrowRight
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function SimpleDashboard() {
  const { data: businessInsights } = useQuery({
    queryKey: ['/api/ai/business-insights'],
    refetchInterval: 300000,
  });

  const { data: suite } = useQuery({
    queryKey: ['/api/comprehensive-suite'],
    refetchInterval: 300000,
  });

  const monthlyRevenue = businessInsights?.revenueOptimization?.currentMonthlyRevenue || 0;
  const roi = businessInsights?.roiProjection?.roi || 0;
  const totalSavings = businessInsights?.totalMonthlySavings || 0;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-xl p-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Brain className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">LaundryIQ™ Dashboard</h1>
            <p className="text-blue-100">Your AI-powered business intelligence center</p>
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
            <div className="text-2xl font-bold">87%</div>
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
                <Button size="sm" className="mt-3 w-full" onClick={() => window.location.href = '/service-guy-ai'}>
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
                <Button size="sm" className="mt-3 w-full" onClick={() => window.location.href = '/comprehensive-suite'}>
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
                <Button size="sm" className="mt-3 w-full" onClick={() => window.location.href = '/pos'}>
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
                <Button size="sm" className="mt-3 w-full" onClick={() => window.location.href = '/laundry-intelligence-hub'}>
                  View Intelligence
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment & Revenue Overview */}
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
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-semibold">WM001</div>
                  <div className="text-sm text-gray-600">Washer</div>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-100 text-green-800">optimal</Badge>
                  <div className="text-sm text-gray-600 mt-1">92% efficiency</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-semibold">DR001</div>
                  <div className="text-sm text-gray-600">Dryer</div>
                </div>
                <div className="text-right">
                  <Badge className="bg-yellow-100 text-yellow-800">maintenance needed</Badge>
                  <div className="text-sm text-gray-600 mt-1">78% efficiency</div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full" onClick={() => window.location.href = '/service-guy-ai'}>
                AI Equipment Diagnostics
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
                  ${businessInsights?.revenueOptimization?.potentialIncrease?.toLocaleString() || '2,000'}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-medium text-sm">Pricing Optimization</div>
                  <div className="text-xs text-gray-600">$300/month potential</div>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-medium text-sm">Equipment Efficiency</div>
                  <div className="text-xs text-gray-600">$200/month potential</div>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-medium text-sm">Customer Retention</div>
                  <div className="text-xs text-gray-600">$400/month potential</div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full" onClick={() => window.location.href = '/comprehensive-suite'}>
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
                <div className="font-medium">AI Diagnostics Online</div>
                <div className="text-sm text-gray-600">Equipment diagnostic system ready</div>
              </div>
              <div className="text-xs text-gray-500 ml-auto">Just now</div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <Zap className="h-5 w-5 text-green-600" />
              <div>
                <div className="font-medium">Business Intelligence Active</div>
                <div className="text-sm text-gray-600">Revenue optimization analyzing operations</div>
              </div>
              <div className="text-xs text-gray-500 ml-auto">2 min ago</div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <Target className="h-5 w-5 text-purple-600" />
              <div>
                <div className="font-medium">ROI Target Achieved</div>
                <div className="text-sm text-gray-600">{roi.toFixed(0)}% return on LaundryIQ investment</div>
              </div>
              <div className="text-xs text-gray-500 ml-auto">5 min ago</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Banner */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              LaundryIQ™ is Transforming Your Business
            </h3>
            <p className="text-gray-600 mb-4">
              Your AI platform is generating {roi.toFixed(0)}% ROI and saving ${totalSavings.toLocaleString()}/month.
              This is the industry transformation you envisioned.
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={() => window.location.href = '/comprehensive-suite'}>
                Explore All Features
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '/about'}>
                Learn More
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}