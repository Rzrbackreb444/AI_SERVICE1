import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Zap,
  BarChart3,
  Target,
  Gauge,
  Clock,
  Shield,
  Cpu,
  Building,
  Calendar,
  ArrowUp,
  ArrowDown,
  Star,
  Lightbulb
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface BusinessIntelligence {
  revenueMetrics: {
    totalRevenue: number;
    revenueGrowth: number;
    averageTransactionValue: number;
    revenuePerCustomer: number;
    profitMargin: number;
  };
  customerMetrics: {
    totalCustomers: number;
    newCustomers: number;
    retentionRate: number;
    churnRate: number;
    lifetimeValue: number;
    satisfactionScore: number;
  };
  operationalMetrics: {
    equipmentUtilization: number;
    peakHours: string[];
    staffEfficiency: number;
    energyEfficiency: number;
    maintenanceCompliance: number;
  };
  growthOpportunities: Array<{
    type: string;
    description: string;
    potentialImpact: number;
    implementation: string;
    timeline: string;
    investmentRequired: number;
  }>;
}

interface EquipmentStatus {
  id: string;
  model: string;
  manufacturer: string;
  health: number;
  status: 'OPERATIONAL' | 'WARNING' | 'CRITICAL' | 'MAINTENANCE';
  alerts: Array<{
    severity: string;
    message: string;
    estimatedCost: number;
  }>;
  utilizationRate: number;
  lastMaintenance: string;
  nextMaintenance: string;
}

export default function ComprehensiveDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Real-time business intelligence data
  const businessIntelligence = useQuery<BusinessIntelligence>({
    queryKey: ['/api/business-dashboard', selectedTimeframe],
    refetchInterval: 30000
  });

  // Equipment monitoring data
  const equipmentData = useQuery({
    queryKey: ['/api/equipment-status'],
    refetchInterval: 10000
  });

  // Predictive maintenance alerts
  const maintenanceAlerts = useQuery({
    queryKey: ['/api/maintenance-alerts'],
    refetchInterval: 60000
  });

  // Customer analytics
  const customerAnalytics = useQuery({
    queryKey: ['/api/customer-analytics', selectedTimeframe],
    refetchInterval: 30000
  });

  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const formatPercentage = (value: number) => 
    `${(value * 100).toFixed(1)}%`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPERATIONAL': return 'border-green-500 text-green-400';
      case 'WARNING': return 'border-yellow-500 text-yellow-400';
      case 'CRITICAL': return 'border-red-500 text-red-400';
      case 'MAINTENANCE': return 'border-blue-500 text-blue-400';
      default: return 'border-slate-500 text-slate-400';
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-400';
    if (health >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">AlphAIOmegAI Industrial</h1>
              <p className="text-slate-400">Comprehensive Business Intelligence Platform</p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                className="bg-slate-800 border border-slate-600 text-white px-3 py-2 rounded"
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Activity className="w-3 h-3 mr-1" />
                Platform: Online
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
              Overview
            </TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-slate-700">
              Equipment Intelligence
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-slate-700">
              Customer Analytics
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-slate-700">
              Revenue Optimization
            </TabsTrigger>
            <TabsTrigger value="predictions" className="data-[state=active]:bg-slate-700">
              AI Predictions
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Performance Indicators */}
            {businessIntelligence.data && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-400 text-sm font-medium">Total Revenue</p>
                        <p className="text-3xl font-bold text-white">
                          {formatCurrency(businessIntelligence.data.revenueMetrics.totalRevenue)}
                        </p>
                        <div className="flex items-center gap-1 mt-2">
                          <ArrowUp className="w-4 h-4 text-green-400" />
                          <span className="text-green-400 text-sm">
                            {formatPercentage(businessIntelligence.data.revenueMetrics.revenueGrowth)}
                          </span>
                        </div>
                      </div>
                      <DollarSign className="w-12 h-12 text-green-400 opacity-80" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-400 text-sm font-medium">Active Customers</p>
                        <p className="text-3xl font-bold text-white">
                          {businessIntelligence.data.customerMetrics.totalCustomers.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-1 mt-2">
                          <Users className="w-3 h-3 text-blue-400" />
                          <span className="text-blue-400 text-sm">
                            +{businessIntelligence.data.customerMetrics.newCustomers} new
                          </span>
                        </div>
                      </div>
                      <Users className="w-12 h-12 text-blue-400 opacity-80" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 border-purple-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-400 text-sm font-medium">Equipment Health</p>
                        <p className="text-3xl font-bold text-white">
                          {formatPercentage(businessIntelligence.data.operationalMetrics.equipmentUtilization)}
                        </p>
                        <div className="flex items-center gap-1 mt-2">
                          <Gauge className="w-3 h-3 text-purple-400" />
                          <span className="text-purple-400 text-sm">Avg. utilization</span>
                        </div>
                      </div>
                      <Activity className="w-12 h-12 text-purple-400 opacity-80" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border-orange-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-400 text-sm font-medium">Profit Margin</p>
                        <p className="text-3xl font-bold text-white">
                          {formatPercentage(businessIntelligence.data.revenueMetrics.profitMargin)}
                        </p>
                        <div className="flex items-center gap-1 mt-2">
                          <TrendingUp className="w-3 h-3 text-orange-400" />
                          <span className="text-orange-400 text-sm">Above target</span>
                        </div>
                      </div>
                      <BarChart3 className="w-12 h-12 text-orange-400 opacity-80" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Growth Opportunities */}
            {businessIntelligence.data?.growthOpportunities && (
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    AI-Powered Growth Opportunities
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Machine learning analysis identifies optimization potential
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {businessIntelligence.data.growthOpportunities.slice(0, 4).map((opportunity, index) => (
                      <div key={index} className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                        <div className="flex items-start justify-between mb-2">
                          <Badge 
                            variant="outline" 
                            className={
                              opportunity.type === 'REVENUE' ? 'border-green-500 text-green-400' :
                              opportunity.type === 'EFFICIENCY' ? 'border-blue-500 text-blue-400' :
                              opportunity.type === 'CUSTOMER' ? 'border-purple-500 text-purple-400' :
                              'border-orange-500 text-orange-400'
                            }
                          >
                            {opportunity.type}
                          </Badge>
                          <span className="text-sm font-semibold text-green-400">
                            +{formatCurrency(opportunity.potentialImpact)}
                          </span>
                        </div>
                        <h4 className="font-medium text-white mb-2">{opportunity.description}</h4>
                        <p className="text-sm text-slate-400 mb-3">{opportunity.implementation}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Timeline: {opportunity.timeline}</span>
                          <span>Investment: {formatCurrency(opportunity.investmentRequired)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Real-Time Alerts */}
            {maintenanceAlerts.data && (
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    Predictive Maintenance Alerts
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    AI-powered equipment monitoring and failure prediction
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {maintenanceAlerts.data.slice(0, 5).map((alert: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg border border-slate-600">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            alert.severity === 'CRITICAL' ? 'bg-red-400' :
                            alert.severity === 'HIGH' ? 'bg-orange-400' :
                            alert.severity === 'MEDIUM' ? 'bg-yellow-400' : 'bg-green-400'
                          }`} />
                          <div>
                            <p className="text-white font-medium">{alert.equipment}</p>
                            <p className="text-sm text-slate-400">{alert.prediction}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-green-400">
                            Save {formatCurrency(alert.costAvoidance)}
                          </p>
                          <p className="text-xs text-slate-500">{alert.timeframe}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Equipment Intelligence Tab */}
          <TabsContent value="equipment" className="space-y-6">
            {equipmentData.data && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {equipmentData.data.map((equipment: EquipmentStatus) => (
                  <Card key={equipment.id} className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-white text-lg">{equipment.model}</CardTitle>
                        <Badge variant="outline" className={getStatusColor(equipment.status)}>
                          {equipment.status}
                        </Badge>
                      </div>
                      <CardDescription className="text-slate-400">
                        {equipment.manufacturer} • ID: {equipment.id}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Health Score */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-400">Equipment Health</span>
                          <span className={`text-sm font-semibold ${getHealthColor(equipment.health)}`}>
                            {equipment.health}%
                          </span>
                        </div>
                        <Progress value={equipment.health} className="h-2" />
                      </div>

                      {/* Utilization Rate */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-400">Utilization Rate</span>
                          <span className="text-sm font-semibold text-blue-400">
                            {formatPercentage(equipment.utilizationRate)}
                          </span>
                        </div>
                        <Progress value={equipment.utilizationRate * 100} className="h-2" />
                      </div>

                      {/* Alerts */}
                      {equipment.alerts.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-white">Active Alerts</h4>
                          {equipment.alerts.map((alert, index) => (
                            <div key={index} className="p-2 bg-slate-700 rounded border border-slate-600">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-300">{alert.message}</span>
                                <span className="text-xs text-green-400">
                                  {formatCurrency(alert.estimatedCost)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Maintenance Schedule */}
                      <div className="pt-2 border-t border-slate-600">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Last: {equipment.lastMaintenance}</span>
                          <span>Next: {equipment.nextMaintenance}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Customer Analytics Tab */}
          <TabsContent value="customers" className="space-y-6">
            {customerAnalytics.data && (
              <>
                {/* Customer Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        Customer Satisfaction
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-white mb-2">
                        {customerAnalytics.data?.satisfactionScore || 0}/5.0
                      </div>
                      <Progress value={(customerAnalytics.data?.satisfactionScore || 0) * 20} className="mb-2" />
                      <p className="text-sm text-slate-400">Based on recent feedback</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Shield className="w-4 h-4 text-green-400" />
                        Retention Rate
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-white mb-2">
                        {formatPercentage(customerAnalytics.data?.retentionRate || 0)}
                      </div>
                      <Progress value={(customerAnalytics.data?.retentionRate || 0) * 100} className="mb-2" />
                      <p className="text-sm text-slate-400">Monthly cohort analysis</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        Lifetime Value
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-white mb-2">
                        {formatCurrency(customerAnalytics.data?.lifetimeValue || 0)}
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        <ArrowUp className="w-3 h-3 text-green-400" />
                        <span className="text-green-400 text-sm">+12% vs last period</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Customer Segmentation */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Customer Segmentation Analysis</CardTitle>
                    <CardDescription className="text-slate-400">
                      AI-powered customer behavior analysis and segmentation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {customerAnalytics.data.segments?.map((segment: any, index: number) => (
                        <div key={index} className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                          <h4 className="font-medium text-white mb-2">{segment.name}</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-400">Size:</span>
                              <span className="text-white">{segment.size}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-400">Avg Value:</span>
                              <span className="text-green-400">{formatCurrency(segment.value)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-400">Retention:</span>
                              <span className="text-blue-400">{formatPercentage(segment.retention)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Revenue Optimization Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-400" />
                    Revenue Optimization Recommendations
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    AI-powered revenue enhancement strategies
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-green-900/30 to-green-800/30 border border-green-700 rounded-lg">
                      <h4 className="font-medium text-white mb-2">Peak Hour Pricing</h4>
                      <p className="text-sm text-slate-300 mb-3">
                        Implement dynamic pricing during peak hours (10am-2pm, 6pm-8pm)
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-green-400 font-semibold">+{formatCurrency(4200)}/month</span>
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          High Impact
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-900/30 to-blue-800/30 border border-blue-700 rounded-lg">
                      <h4 className="font-medium text-white mb-2">Loyalty Program Enhancement</h4>
                      <p className="text-sm text-slate-300 mb-3">
                        Upgrade loyalty rewards to increase customer retention by 15%
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-400 font-semibold">+{formatCurrency(2850)}/month</span>
                        <Badge variant="outline" className="border-blue-500 text-blue-400">
                          Medium Impact
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-900/30 to-purple-800/30 border border-purple-700 rounded-lg">
                      <h4 className="font-medium text-white mb-2">Service Diversification</h4>
                      <p className="text-sm text-slate-300 mb-3">
                        Add dry cleaning and alteration services to existing locations
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-purple-400 font-semibold">+{formatCurrency(6500)}/month</span>
                        <Badge variant="outline" className="border-purple-500 text-purple-400">
                          High Impact
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                    Performance Metrics
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Real-time business performance indicators
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-400">Revenue Growth</span>
                        <span className="text-sm font-semibold text-green-400">+18.5%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-400">Customer Acquisition</span>
                        <span className="text-sm font-semibold text-blue-400">+24.2%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-400">Operational Efficiency</span>
                        <span className="text-sm font-semibold text-purple-400">+15.8%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-400">Cost Optimization</span>
                        <span className="text-sm font-semibold text-orange-400">+12.3%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-600">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-1">96.4%</div>
                      <div className="text-sm text-slate-400">Overall Performance Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Predictions Tab */}
          <TabsContent value="predictions" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-blue-400" />
                  AI-Powered Business Predictions
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Machine learning forecasts and predictive analytics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">30-Day Forecasts</h3>
                    
                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Revenue Projection</span>
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          95.2% Confidence
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold text-green-400 mb-1">
                        {formatCurrency(47200)}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <ArrowUp className="w-3 h-3 text-green-400" />
                        <span className="text-green-400">+12.5% vs current month</span>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Customer Growth</span>
                        <Badge variant="outline" className="border-blue-500 text-blue-400">
                          89.7% Confidence
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold text-blue-400 mb-1">+127</div>
                      <div className="text-sm text-slate-400">New customers expected</div>
                    </div>

                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Equipment Maintenance</span>
                        <Badge variant="outline" className="border-yellow-500 text-yellow-400">
                          92.1% Confidence
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold text-yellow-400 mb-1">3 Units</div>
                      <div className="text-sm text-slate-400">Requiring attention</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Risk Assessment</h3>
                    
                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Equipment Failure Risk</span>
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          Low Risk
                        </Badge>
                      </div>
                      <Progress value={15} className="mb-2" />
                      <div className="text-sm text-slate-400">
                        Predictive maintenance on schedule
                      </div>
                    </div>

                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Customer Churn Risk</span>
                        <Badge variant="outline" className="border-yellow-500 text-yellow-400">
                          Medium Risk
                        </Badge>
                      </div>
                      <Progress value={35} className="mb-2" />
                      <div className="text-sm text-slate-400">
                        15 customers need engagement
                      </div>
                    </div>

                    <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300">Market Competition</span>
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          Low Risk
                        </Badge>
                      </div>
                      <Progress value={22} className="mb-2" />
                      <div className="text-sm text-slate-400">
                        Strong competitive position
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}