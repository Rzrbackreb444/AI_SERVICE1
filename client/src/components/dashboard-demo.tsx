import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LaundryIQLogo } from "./LaundryIQLogo";
import { 
  RevenueChart, 
  EquipmentEfficiencyChart, 
  RouteEfficiencyChart,
  UtilityUsageChart,
  ROIForecastChart,
  StaffEfficiencyChart
} from "./enterprise-charts";

// Sample data for demonstration
const DEMO_DATA = {
  revenue: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 }
  ],
  equipmentEfficiency: [
    { name: 'Washers', value: 94 },
    { name: 'Dryers', value: 89 },
    { name: 'Folders', value: 96 },
    { name: 'Pressers', value: 87 }
  ],
  routeEfficiency: [
    { driver: 'Mike', deliveries: 24, avgTime: 12 },
    { driver: 'Sarah', deliveries: 28, avgTime: 10 },
    { driver: 'David', deliveries: 22, avgTime: 15 },
    { driver: 'Lisa', deliveries: 26, avgTime: 11 }
  ],
  utilityUsage: [
    { day: 'Mon', electricity: 145, water: 67, gas: 23 },
    { day: 'Tue', electricity: 132, water: 72, gas: 19 },
    { day: 'Wed', electricity: 158, water: 69, gas: 25 },
    { day: 'Thu', electricity: 141, water: 74, gas: 21 },
    { day: 'Fri', electricity: 167, water: 78, gas: 28 },
    { day: 'Sat', electricity: 189, water: 89, gas: 34 },
    { day: 'Sun', electricity: 124, water: 56, gas: 18 }
  ],
  roiForecast: [
    { month: 'Jan', actual: 12.5, predicted: 13.2, target: 15.0 },
    { month: 'Feb', actual: 14.1, predicted: 14.8, target: 15.0 },
    { month: 'Mar', actual: 13.7, predicted: 15.2, target: 15.0 },
    { month: 'Apr', actual: 15.9, predicted: 16.1, target: 15.0 },
    { month: 'May', actual: null, predicted: 16.8, target: 15.0 },
    { month: 'Jun', actual: null, predicted: 17.2, target: 15.0 }
  ],
  staffEfficiency: [
    { employee: 'John', efficiency: 94 },
    { employee: 'Maria', efficiency: 89 },
    { employee: 'Alex', efficiency: 96 },
    { employee: 'Kate', efficiency: 87 },
    { employee: 'Tom', efficiency: 92 }
  ]
};

export default function DashboardDemo() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with LaundryIQ Branding */}
      <div className="bg-white shadow-sm border-b border-blue-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <LaundryIQLogo showText={true} />
            <Badge variant="outline" className="text-blue-600 border-blue-600">
              Demo Dashboard
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-green-100 text-green-800">
              92.4% AI Accuracy
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              Live Intelligence
            </Badge>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="p-6">
        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">$67,000</div>
              <p className="text-xs text-green-600">+22% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Equipment Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">94.2%</div>
              <p className="text-xs text-blue-600">+3.1% improvement</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Cost Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">28%</div>
              <p className="text-xs text-green-600">Utility optimization</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">12</div>
              <p className="text-xs text-gray-600">Active optimizations</p>
            </CardContent>
          </Card>
        </div>

        {/* AI Intelligence Showcase */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              🧠 AI Intelligence Insights - Live Now
            </CardTitle>
            <CardDescription>
              Your intelligent system has identified optimization opportunities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2">Equipment Recommendation</h4>
                <p className="text-sm text-gray-700">
                  Washer #3 showing early wear patterns. Schedule maintenance in 5 days to prevent $2,400 breakdown cost.
                </p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">92.4% Confidence</Badge>
              </div>
              <div className="bg-white p-4 rounded-lg border border-green-100">
                <h4 className="font-semibold text-green-800 mb-2">Route Optimization</h4>
                <p className="text-sm text-gray-700">
                  Adjusting delivery routes based on traffic patterns will save 2.3 hours daily and $340/month in fuel.
                </p>
                <Badge className="mt-2 bg-green-100 text-green-800">Save $4,080/year</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <RevenueChart
              data={DEMO_DATA.revenue}
              title="Revenue Tracking"
              description="Monthly revenue with AI trend analysis"
              height={300}
            />
          </div>
          
          <EquipmentEfficiencyChart
            data={DEMO_DATA.equipmentEfficiency}
            title="Equipment Performance"
            height={300}
          />
          
          <RouteEfficiencyChart
            data={DEMO_DATA.routeEfficiency}
            title="Delivery Optimization"
            height={300}
          />
          
          <UtilityUsageChart
            data={DEMO_DATA.utilityUsage}
            title="Smart Utility Monitoring"
            height={300}
          />
          
          <ROIForecastChart
            data={DEMO_DATA.roiForecast}
            title="AI Revenue Forecasting"
            height={300}
          />
        </div>

        {/* Competitive Advantage Section */}
        <Card className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-800">
              🎯 LaundryIQ™ Competitive Advantage
            </CardTitle>
            <CardDescription>
              Why businesses choose our intelligent platform over competitors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">$149/mo</div>
                <div className="text-sm text-gray-600">LaundryIQ™ Complete Platform</div>
                <div className="text-xs text-green-600 mt-1">All AI features included</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">$1,821/mo</div>
                <div className="text-sm text-gray-600">Competitors Combined</div>
                <div className="text-xs text-red-600 mt-1">Basic features only</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">1,222%</div>
                <div className="text-sm text-gray-600">More Value</div>
                <div className="text-xs text-green-600 mt-1">At 91% less cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}