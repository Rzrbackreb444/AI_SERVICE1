import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Settings,
  Zap,
  BarChart3,
  Brain,
  Target,
  Clock,
  Package,
  Gauge
} from "lucide-react";
import { IndustrialPanel, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";
import { useQuery } from "@tanstack/react-query";

interface BusinessIntelligence {
  revenueAnalytics: {
    dailyRevenue: number;
    weeklyRevenue: number;
    monthlyRevenue: number;
    yearlyProjection: number;
    growthRate: number;
    peakHours: string[];
    seasonalTrends: {
      spring: number;
      summer: number;
      fall: number;
      winter: number;
    };
  };
  customerIntelligence: {
    totalCustomers: number;
    activeCustomers: number;
    newCustomers: number;
    churnRate: number;
    lifetimeValue: number;
    segmentation: {
      premium: { count: number; avgSpend: number };
      regular: { count: number; avgSpend: number };
      occasional: { count: number; avgSpend: number };
    };
    loyaltyProgram: {
      enrolled: number;
      pointsIssued: number;
      pointsRedeemed: number;
      redemptionRate: number;
    };
  };
  operationalMetrics: {
    machineUtilization: number;
    energyEfficiency: number;
    waterUsage: number;
    maintenanceCosts: number;
    downtimeHours: number;
    cycleTime: number;
    throughputRate: number;
  };
  predictiveInsights: {
    demandForecast: {
      nextWeek: number;
      nextMonth: number;
      confidence: number;
    };
    maintenanceAlerts: Array<{
      equipment: string;
      prediction: string;
      probability: number;
      timeframe: string;
      cost: number;
    }>;
    opportunityAnalysis: Array<{
      opportunity: string;
      potentialRevenue: number;
      implementation: string;
      roi: number;
    }>;
  };
}

interface EquipmentAnalytics {
  fleetOverview: {
    totalMachines: number;
    operational: number;
    maintenance: number;
    offline: number;
    avgAge: number;
    totalCycles: number;
    avgEfficiency: number;
  };
  performanceMetrics: {
    washers: Array<{
      id: string;
      efficiency: number;
      cycles: number;
      energyUsage: number;
      waterUsage: number;
      maintenanceScore: number;
      predictedFailure: {
        component: string;
        probability: number;
        timeframe: string;
      } | null;
    }>;
    dryers: Array<{
      id: string;
      efficiency: number;
      cycles: number;
      energyUsage: number;
      temperatureControl: number;
      maintenanceScore: number;
      predictedFailure: {
        component: string;
        probability: number;
        timeframe: string;
      } | null;
    }>;
  };
  costAnalysis: {
    totalEnergyCost: number;
    totalWaterCost: number;
    maintenanceCosts: number;
    partsCosts: number;
    laborCosts: number;
    totalOperatingCost: number;
    costPerCycle: number;
    benchmarkComparison: {
      industryAverage: number;
      savings: number;
    };
  };
  recommendations: Array<{
    priority: string;
    equipment: string;
    issue: string;
    action: string;
    cost: number;
    savings: number;
    urgency: string;
  }>;
}

export default function AdvancedDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const { data: businessIntelligence, isLoading: biLoading } = useQuery<BusinessIntelligence>({
    queryKey: ['/api/business-intelligence'],
  });

  const { data: equipmentAnalytics, isLoading: eaLoading } = useQuery<EquipmentAnalytics>({
    queryKey: ['/api/equipment-analytics'],
  });

  if (biLoading || eaLoading) {
    return (
      <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
        <IndustrialHeader 
          title="LAUNDRYIQ ENTERPRISE COMMAND CENTER"
          subtitle="LOADING ADVANCED ANALYTICS..."
          controls={<Badge className="bg-orange-500 text-white font-mono animate-pulse">INITIALIZING</Badge>}
        />
      </IndustrialGrid>
    );
  }

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="LAUNDRYIQ ENTERPRISE COMMAND CENTER"
        subtitle="COMPREHENSIVE BUSINESS INTELLIGENCE PLATFORM"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <Activity className="h-4 w-4 mr-1" />
              ALL SYSTEMS OPERATIONAL
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              <Brain className="h-4 w-4 mr-1" />
              AI ANALYTICS ACTIVE
            </Badge>
          </div>
        }
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-steel-200 font-mono">
          <TabsTrigger value="overview" className="font-mono">OVERVIEW</TabsTrigger>
          <TabsTrigger value="revenue" className="font-mono">REVENUE</TabsTrigger>
          <TabsTrigger value="operations" className="font-mono">OPERATIONS</TabsTrigger>
          <TabsTrigger value="predictions" className="font-mono">PREDICTIONS</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-green-300 bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-green-700">
                      ${businessIntelligence?.revenueAnalytics.monthlyRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-green-600">Monthly Revenue</div>
                    <div className="text-xs text-green-500 mt-1">
                      +{businessIntelligence?.revenueAnalytics.growthRate}% growth
                    </div>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-blue-700">
                      {businessIntelligence?.customerIntelligence.totalCustomers}
                    </div>
                    <div className="text-sm text-blue-600">Total Customers</div>
                    <div className="text-xs text-blue-500 mt-1">
                      {businessIntelligence?.customerIntelligence.newCustomers} new this month
                    </div>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-purple-700">
                      {businessIntelligence?.operationalMetrics.machineUtilization}%
                    </div>
                    <div className="text-sm text-purple-600">Machine Utilization</div>
                    <div className="text-xs text-purple-500 mt-1">
                      {equipmentAnalytics?.fleetOverview.operational}/{equipmentAnalytics?.fleetOverview.totalMachines} online
                    </div>
                  </div>
                  <Gauge className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-bold text-orange-700">
                      {businessIntelligence?.operationalMetrics.energyEfficiency}%
                    </div>
                    <div className="text-sm text-orange-600">Energy Efficiency</div>
                    <div className="text-xs text-orange-500 mt-1">
                      ${equipmentAnalytics?.costAnalysis.benchmarkComparison.savings}% vs industry
                    </div>
                  </div>
                  <Zap className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Critical Alerts */}
          {businessIntelligence?.predictiveInsights.maintenanceAlerts && businessIntelligence.predictiveInsights.maintenanceAlerts.length > 0 && (
            <IndustrialPanel title="CRITICAL MAINTENANCE ALERTS" status="warning">
              <div className="space-y-3">
                {businessIntelligence.predictiveInsights.maintenanceAlerts.map((alert, index) => (
                  <Card key={index} className="border-red-200 bg-red-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                          <div>
                            <div className="font-mono font-bold text-red-900">{alert.equipment}</div>
                            <div className="text-sm text-red-700 mb-1">{alert.prediction}</div>
                            <div className="text-xs text-red-600">
                              {alert.probability}% probability • {alert.timeframe}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-mono text-red-700">Repair Cost</div>
                          <div className="text-lg font-mono font-bold text-red-900">${alert.cost}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>
          )}

          {/* Equipment Status Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <IndustrialPanel title="WASHER FLEET STATUS" status="operational">
              <div className="space-y-3">
                {equipmentAnalytics?.performanceMetrics.washers.map((washer) => (
                  <div key={washer.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${washer.predictedFailure ? 'bg-red-500' : washer.efficiency > 90 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                      <div>
                        <div className="font-mono font-bold text-steel-900">{washer.id}</div>
                        <div className="text-sm text-steel-600">{washer.cycles} cycles • {washer.efficiency}% efficiency</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-steel-700">Maintenance Score</div>
                      <div className="text-lg font-mono font-bold text-steel-900">{washer.maintenanceScore}/100</div>
                    </div>
                  </div>
                ))}
              </div>
            </IndustrialPanel>

            <IndustrialPanel title="DRYER FLEET STATUS" status="operational">
              <div className="space-y-3">
                {equipmentAnalytics?.performanceMetrics.dryers.map((dryer) => (
                  <div key={dryer.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${dryer.predictedFailure ? 'bg-red-500' : dryer.efficiency > 90 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                      <div>
                        <div className="font-mono font-bold text-steel-900">{dryer.id}</div>
                        <div className="text-sm text-steel-600">{dryer.cycles} cycles • {dryer.efficiency}% efficiency</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-steel-700">Maintenance Score</div>
                      <div className="text-lg font-mono font-bold text-steel-900">{dryer.maintenanceScore}/100</div>
                    </div>
                  </div>
                ))}
              </div>
            </IndustrialPanel>
          </div>

        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6 mt-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Revenue Trends */}
            <IndustrialPanel title="REVENUE ANALYTICS" status="operational">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <div className="text-sm font-mono text-green-700">DAILY REVENUE</div>
                    <div className="text-xl font-mono font-bold text-green-900">
                      ${businessIntelligence?.revenueAnalytics.dailyRevenue}
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                    <div className="text-sm font-mono text-blue-700">WEEKLY REVENUE</div>
                    <div className="text-xl font-mono font-bold text-blue-900">
                      ${businessIntelligence?.revenueAnalytics.weeklyRevenue.toLocaleString()}
                    </div>
                  </div>
                </div>
                
                <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                  <div className="text-sm font-mono text-purple-700">YEARLY PROJECTION</div>
                  <div className="text-2xl font-mono font-bold text-purple-900">
                    ${businessIntelligence?.revenueAnalytics.yearlyProjection.toLocaleString()}
                  </div>
                  <div className="text-sm text-purple-600 mt-1">
                    Based on current growth trends
                  </div>
                </div>
              </div>
            </IndustrialPanel>

            {/* Customer Segmentation */}
            <IndustrialPanel title="CUSTOMER INTELLIGENCE" status="operational">
              <div className="space-y-4">
                {businessIntelligence?.customerIntelligence.segmentation && Object.entries(businessIntelligence.customerIntelligence.segmentation).map(([segment, data]) => (
                  <div key={segment} className="p-3 bg-slate-50 border border-slate-200 rounded">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-mono font-bold text-steel-900 capitalize">{segment} Customers</div>
                        <div className="text-sm text-steel-600">{data.count} customers</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-mono text-steel-700">Avg Spend</div>
                        <div className="text-lg font-mono font-bold text-steel-900">${data.avgSpend}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </IndustrialPanel>

          </div>

          {/* Opportunity Analysis */}
          <IndustrialPanel title="REVENUE OPPORTUNITIES" status="operational">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {businessIntelligence?.predictiveInsights.opportunityAnalysis.map((opportunity, index) => (
                <Card key={index} className="border-green-200 bg-green-50">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-green-500 text-white rounded-full p-2 flex-shrink-0">
                        <Target className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-mono font-bold text-green-900 mb-2">{opportunity.opportunity}</div>
                        <div className="text-sm text-green-700 mb-2">{opportunity.implementation}</div>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-mono font-bold text-green-900">
                            ${opportunity.potentialRevenue.toLocaleString()}
                          </span>
                          <Badge className="bg-green-600 text-white font-mono">
                            {opportunity.roi}% ROI
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </IndustrialPanel>

        </TabsContent>

        {/* Operations Tab */}
        <TabsContent value="operations" className="space-y-6 mt-6">
          
          {/* Operational Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-steel-300">
              <CardHeader>
                <CardTitle className="font-mono text-steel-900 flex items-center">
                  <Zap className="h-5 w-5 mr-2" />
                  ENERGY EFFICIENCY
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-mono font-bold text-steel-900 mb-2">
                  {businessIntelligence?.operationalMetrics.energyEfficiency}%
                </div>
                <Progress value={businessIntelligence?.operationalMetrics.energyEfficiency} className="mb-2" />
                <div className="text-sm text-steel-600">
                  Target: 95% efficiency
                </div>
              </CardContent>
            </Card>

            <Card className="border-steel-300">
              <CardHeader>
                <CardTitle className="font-mono text-steel-900 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  DOWNTIME HOURS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-mono font-bold text-steel-900 mb-2">
                  {businessIntelligence?.operationalMetrics.downtimeHours}
                </div>
                <div className="text-sm text-steel-600">
                  This month • Target: &lt;5 hours
                </div>
              </CardContent>
            </Card>

            <Card className="border-steel-300">
              <CardHeader>
                <CardTitle className="font-mono text-steel-900 flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  THROUGHPUT RATE
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-mono font-bold text-steel-900 mb-2">
                  {businessIntelligence?.operationalMetrics.throughputRate}
                </div>
                <div className="text-sm text-steel-600">
                  Loads per hour
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cost Analysis */}
          <IndustrialPanel title="OPERATIONAL COST ANALYSIS" status="operational">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded">
                <div className="text-sm font-mono text-red-700">ENERGY COSTS</div>
                <div className="text-xl font-mono font-bold text-red-900">
                  ${equipmentAnalytics?.costAnalysis.totalEnergyCost}
                </div>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                <div className="text-sm font-mono text-blue-700">WATER COSTS</div>
                <div className="text-xl font-mono font-bold text-blue-900">
                  ${equipmentAnalytics?.costAnalysis.totalWaterCost}
                </div>
              </div>
              <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                <div className="text-sm font-mono text-orange-700">MAINTENANCE</div>
                <div className="text-xl font-mono font-bold text-orange-900">
                  ${equipmentAnalytics?.costAnalysis.maintenanceCosts}
                </div>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded">
                <div className="text-sm font-mono text-green-700">COST PER CYCLE</div>
                <div className="text-xl font-mono font-bold text-green-900">
                  ${equipmentAnalytics?.costAnalysis.costPerCycle}
                </div>
              </div>
            </div>
          </IndustrialPanel>

        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6 mt-6">
          
          {/* Demand Forecast */}
          <IndustrialPanel title="DEMAND FORECASTING" status="operational">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                  <div className="text-sm font-mono text-blue-700">NEXT WEEK FORECAST</div>
                  <div className="text-2xl font-mono font-bold text-blue-900">
                    ${businessIntelligence?.predictiveInsights.demandForecast.nextWeek.toLocaleString()}
                  </div>
                  <div className="text-sm text-blue-600 mt-1">
                    Revenue projection
                  </div>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                  <div className="text-sm font-mono text-purple-700">NEXT MONTH FORECAST</div>
                  <div className="text-2xl font-mono font-bold text-purple-900">
                    ${businessIntelligence?.predictiveInsights.demandForecast.nextMonth.toLocaleString()}
                  </div>
                  <div className="text-sm text-purple-600 mt-1">
                    Revenue projection
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-mono font-bold text-green-600 mb-2">
                    {businessIntelligence?.predictiveInsights.demandForecast.confidence}%
                  </div>
                  <div className="text-lg font-mono text-steel-700">CONFIDENCE</div>
                  <div className="text-sm text-steel-600 mt-1">
                    Based on historical data and trends
                  </div>
                </div>
              </div>
            </div>
          </IndustrialPanel>

          {/* Recommendations */}
          <IndustrialPanel title="AI RECOMMENDATIONS" status="operational">
            <div className="space-y-4">
              {equipmentAnalytics?.recommendations.map((rec, index) => (
                <Card key={index} className={`${rec.priority === 'critical' ? 'border-red-200 bg-red-50' : rec.priority === 'high' ? 'border-orange-200 bg-orange-50' : 'border-blue-200 bg-blue-50'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`${rec.priority === 'critical' ? 'bg-red-500' : rec.priority === 'high' ? 'bg-orange-500' : 'bg-blue-500'} text-white rounded-full p-2 flex-shrink-0`}>
                          <Wrench className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${rec.priority === 'critical' ? 'bg-red-600' : rec.priority === 'high' ? 'bg-orange-600' : 'bg-blue-600'} text-white font-mono uppercase`}>
                              {rec.priority}
                            </Badge>
                            <span className="font-mono font-bold">{rec.equipment}</span>
                          </div>
                          <div className="text-sm mb-1"><strong>Issue:</strong> {rec.issue}</div>
                          <div className="text-sm mb-2"><strong>Action:</strong> {rec.action}</div>
                          <div className="text-xs text-gray-600">Urgency: {rec.urgency}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-mono">Cost: ${rec.cost}</div>
                        <div className="text-sm font-mono text-green-600">Saves: ${rec.savings}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </IndustrialPanel>

        </TabsContent>

      </Tabs>

    </IndustrialGrid>
  );
}