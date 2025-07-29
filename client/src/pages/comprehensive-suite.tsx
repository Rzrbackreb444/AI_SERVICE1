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
  Clock,
  Zap
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function ComprehensiveSuite() {
  const { data: suite, isLoading } = useQuery({
    queryKey: ['/api/comprehensive-suite'],
    refetchInterval: 60000, // Refresh every minute for real-time data
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading comprehensive business suite...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Building2 className="h-12 w-12 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">
            LaundryIQ™ Comprehensive Business Suite
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          THE all-in-one business management platform that redefines commercial laundry operations.
          Complete operations, marketing, finance, staffing, and intelligence in one system.
        </p>
      </div>

      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-800">Monthly Revenue</p>
                <p className="text-3xl font-bold text-green-600">
                  ${suite?.finance?.cashFlow?.current?.toLocaleString() || '8,500'}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-800">Equipment Efficiency</p>
                <p className="text-3xl font-bold text-blue-600">
                  {suite?.maintenance?.efficiency || 87}%
                </p>
              </div>
              <Wrench className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-800">Net Profit Margin</p>
                <p className="text-3xl font-bold text-purple-600">
                  {suite?.finance?.profitability?.netMargin || 28}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-800">Cost Savings</p>
                <p className="text-3xl font-bold text-orange-600">
                  ${suite?.maintenance?.costAvoidance?.toLocaleString() || '18,000'}
                </p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="operations" className="w-full">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="marketing">Marketing</TabsTrigger>
          <TabsTrigger value="finance">Finance</TabsTrigger>
          <TabsTrigger value="staffing">Staffing</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="competitive">Competitive</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>

        {/* Operations Management */}
        <TabsContent value="operations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Equipment Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {suite?.operations?.equipmentStatus?.map((equipment: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-semibold">{equipment.equipmentId}</div>
                        <div className="text-sm text-gray-600">{equipment.type}</div>
                        <div className="text-sm">Efficiency: {equipment.efficiency}%</div>
                      </div>
                      <div className="text-right">
                        <Badge className={
                          equipment.status === 'optimal' ? 'bg-green-100 text-green-800' :
                          equipment.status === 'maintenance_needed' ? 'bg-yellow-100 text-yellow-800' :
                          equipment.status === 'down' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }>
                          {equipment.status.replace('_', ' ')}
                        </Badge>
                        <div className="text-sm text-gray-600 mt-1">
                          {equipment.utilizationRate}% utilization
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Operational Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Daily Throughput</span>
                      <span className="font-bold">{suite?.operations?.operationalMetrics?.dailyThroughput || 150} loads</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Peak Hours</h4>
                    <div className="space-y-1">
                      {suite?.operations?.operationalMetrics?.peakHours?.map((hour: string, index: number) => (
                        <div key={index} className="text-sm bg-blue-50 p-2 rounded">{hour}</div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Optimization Opportunities</h4>
                    <div className="space-y-1">
                      {suite?.operations?.operationalMetrics?.optimizationOpportunities?.map((opp: string, index: number) => (
                        <div key={index} className="text-sm text-gray-700">• {opp}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Marketing Intelligence */}
        <TabsContent value="marketing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Customer Acquisition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-semibold text-blue-800">Monthly Rate</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {suite?.marketing?.customerAcquisition?.currentRate || 25}
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="font-semibold text-green-800">Cost per Customer</div>
                      <div className="text-2xl font-bold text-green-600">
                        ${suite?.marketing?.customerAcquisition?.cost || 25}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Marketing Channels</h4>
                    <div className="space-y-3">
                      {suite?.marketing?.customerAcquisition?.channels?.map((channel: any, index: number) => (
                        <div key={index} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium">{channel.channel}</div>
                            <div className="text-sm text-gray-600">ROI: {channel.roi}x</div>
                          </div>
                          <div className="text-sm">
                            <div className="mb-1">Effectiveness: {channel.effectiveness}%</div>
                            <Progress value={channel.effectiveness} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Loyalty Program
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {suite?.marketing?.loyaltyProgram?.enrollment || 0}
                      </div>
                      <div className="text-sm text-gray-600">Enrolled</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {suite?.marketing?.loyaltyProgram?.retention || 0}%
                      </div>
                      <div className="text-sm text-gray-600">Retention</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        ${suite?.marketing?.loyaltyProgram?.revenueImpact?.toLocaleString() || '0'}
                      </div>
                      <div className="text-sm text-gray-600">Revenue Impact</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Optimization Opportunities</h4>
                    <div className="space-y-1">
                      {suite?.marketing?.loyaltyProgram?.optimizations?.map((opt: string, index: number) => (
                        <div key={index} className="text-sm text-gray-700">• {opt}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Financial Analytics */}
        <TabsContent value="finance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Profitability Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="font-semibold text-green-800">Gross Margin</div>
                    <div className="text-3xl font-bold text-green-600">
                      {suite?.finance?.profitability?.grossMargin || 65}%
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="font-semibold text-blue-800">Net Margin</div>
                    <div className="text-3xl font-bold text-blue-600">
                      {suite?.finance?.profitability?.netMargin || 28}%
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="font-semibold text-purple-800">Monthly Trend</div>
                    <div className="text-3xl font-bold text-purple-600">
                      {suite?.finance?.profitability?.monthlyTrend || 5}%
                    </div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="font-semibold text-orange-800">Year over Year</div>
                    <div className="text-3xl font-bold text-orange-600">
                      {suite?.finance?.profitability?.yearOverYear || 12}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Cost Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-b pb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Utilities</span>
                      <span className="font-bold">${suite?.finance?.costAnalysis?.utilities?.amount?.toLocaleString() || '2,500'}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Trend: {suite?.finance?.costAnalysis?.utilities?.trend || -3}% • 
                      Savings opportunities identified
                    </div>
                  </div>

                  <div className="border-b pb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Labor</span>
                      <span className="font-bold">${suite?.finance?.costAnalysis?.labor?.amount?.toLocaleString() || '3,000'}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Efficiency: {suite?.finance?.costAnalysis?.labor?.efficiency || 78}%
                    </div>
                  </div>

                  <div className="border-b pb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Supplies</span>
                      <span className="font-bold">${suite?.finance?.costAnalysis?.supplies?.amount?.toLocaleString() || '1,500'}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Waste: {suite?.finance?.costAnalysis?.supplies?.waste || 8}%
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Maintenance</span>
                      <span className="font-bold">${suite?.finance?.costAnalysis?.maintenance?.amount?.toLocaleString() || '1,200'}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Prevention: {suite?.finance?.costAnalysis?.maintenance?.prevention || 85}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Additional tabs would continue with similar structure */}
        <TabsContent value="staffing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Staff Management & Optimization</CardTitle>
              <CardDescription>Intelligent staffing recommendations and performance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-semibold text-blue-800">Current Staffing</div>
                  <div className="text-3xl font-bold text-blue-600">
                    {suite?.staffing?.scheduling?.currentStaffing || 8}
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="font-semibold text-green-800">Optimal Staffing</div>
                  <div className="text-3xl font-bold text-green-600">
                    {suite?.staffing?.scheduling?.optimalStaffing || 6}
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="font-semibold text-purple-800">Monthly Savings</div>
                  <div className="text-3xl font-bold text-purple-600">
                    ${suite?.staffing?.scheduling?.costSavings?.toLocaleString() || '2,400'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Continue with other tabs... */}
        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Predictive Maintenance Intelligence</CardTitle>
              <CardDescription>AI-powered equipment failure prediction and prevention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">
                  ${suite?.maintenance?.costAvoidance?.toLocaleString() || '18,000'}
                </div>
                <div className="text-gray-600">Annual Cost Avoidance</div>
                <div className="mt-4">
                  <div className="text-2xl font-bold text-blue-600">
                    {suite?.maintenance?.efficiency || 87}%
                  </div>
                  <div className="text-gray-600">Equipment Efficiency</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Optimization Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Optimization Engine</CardTitle>
              <CardDescription>AI-identified opportunities to increase monthly revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-6 rounded-lg">
                  <div className="font-semibold text-green-800 mb-2">Total Revenue Potential</div>
                  <div className="text-4xl font-bold text-green-600">
                    ${suite?.revenueOptimization?.totalPotential?.toLocaleString() || '10,500'}
                  </div>
                  <div className="text-sm text-green-700 mt-2">Monthly increase potential</div>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-2">ROI on LaundryIQ</div>
                  <div className="text-4xl font-bold text-blue-600">
                    {suite?.revenueOptimization?.roi || 580}%
                  </div>
                  <div className="text-sm text-blue-700 mt-2">Return on investment</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Transform Your Laundromat with Complete Business Intelligence
            </h3>
            <p className="mb-6 max-w-2xl mx-auto opacity-90">
              This comprehensive suite provides everything you need to optimize operations, 
              increase revenue, and reduce costs. Real AI intelligence that pays for itself.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule Demo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}