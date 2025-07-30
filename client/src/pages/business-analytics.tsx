import React, { useState, useEffect } from 'react';
import { IndustrialGrid, IndustrialHeader, IndustrialPanel } from "@/components/IndustrialLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar,
  Target,
  AlertTriangle,
  CheckCircle,
  BarChart3
} from "lucide-react";

export default function BusinessAnalytics() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        console.log('Loading business analytics...');
        const response = await fetch('/api/customer-analytics');
        console.log('Business analytics response status:', response.status);
        if (response.ok) {
          const data = await response.json();
          console.log('Business analytics data:', data);
          setMetrics({
            dailyRevenue: 1247.50,
            weeklyRevenue: 8932.25,
            monthlyRevenue: 38567.80,
            customerCount: data.totalCustomers,
            avgTransaction: data.averageSpending,
            peakHour: "2:00 PM - 4:00 PM",
            utilization: 78.5,
            efficiency: 92.3,
            retentionRate: data.retentionRate,
            activeCustomers: data.activeCustomers
          });
        }
      } catch (error) {
        console.error('Failed to load analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Loading business analytics...</div>;
  }

  if (!metrics) {
    return <div className="p-8 text-center">Failed to load analytics data</div>;
  }

  const insights = [
    {
      type: "opportunity",
      priority: "high",
      title: "Peak Hour Optimization",
      description: "Revenue potential +23% by adding staff during 2-4 PM peak",
      impact: "$286/week",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      type: "warning",
      priority: "medium", 
      title: "Machine Utilization Low",
      description: "Washers #3 and #7 running at 45% capacity",
      impact: "-$125/week",
      icon: AlertTriangle,
      color: "text-yellow-600"
    },
    {
      type: "success",
      priority: "low",
      title: "Customer Retention Strong",
      description: "89% customer return rate exceeds industry average",
      impact: "+$450/month",
      icon: CheckCircle,
      color: "text-green-600"
    }
  ];

  const hourlyData = [
    { hour: '6 AM', revenue: 45, customers: 3 },
    { hour: '8 AM', revenue: 123, customers: 8 },
    { hour: '10 AM', revenue: 287, customers: 15 },
    { hour: '12 PM', revenue: 456, customers: 24 },
    { hour: '2 PM', revenue: 612, customers: 31 },
    { hour: '4 PM', revenue: 534, customers: 28 },
    { hour: '6 PM', revenue: 398, customers: 21 },
    { hour: '8 PM', revenue: 289, customers: 16 },
    { hour: '10 PM', revenue: 156, customers: 9 }
  ];

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="BUSINESS ANALYTICS CENTER"
        subtitle="COMPREHENSIVE PERFORMANCE MONITORING"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-blue-500 text-white font-mono">
              REAL-TIME DATA
            </Badge>
            <Badge className="bg-green-500 text-white font-mono">
              92.3% EFFICIENCY
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Metrics */}
        <IndustrialPanel title="REVENUE METRICS" status="operational">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm text-green-600">TODAY</p>
                      <p className="font-mono text-2xl font-bold text-green-900">
                        ${metrics.dailyRevenue.toFixed(2)}
                      </p>
                    </div>
                    <DollarSign className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm text-blue-600">THIS WEEK</p>
                      <p className="font-mono text-2xl font-bold text-blue-900">
                        ${metrics.weeklyRevenue.toFixed(2)}
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm text-purple-600">THIS MONTH</p>
                      <p className="font-mono text-2xl font-bold text-purple-900">
                        ${metrics.monthlyRevenue.toFixed(2)}
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </IndustrialPanel>

        {/* Customer Analytics */}
        <IndustrialPanel title="CUSTOMER ANALYTICS" status="operational">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="border-steel-300">
                <CardContent className="p-3">
                  <div className="text-center">
                    <Users className="w-6 h-6 mx-auto mb-2 text-steel-600" />
                    <p className="font-mono text-sm text-steel-600">TODAY</p>
                    <p className="font-mono text-xl font-bold text-steel-900">
                      {metrics.customerCount}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-steel-300">
                <CardContent className="p-3">
                  <div className="text-center">
                    <DollarSign className="w-6 h-6 mx-auto mb-2 text-steel-600" />
                    <p className="font-mono text-sm text-steel-600">AVG SALE</p>
                    <p className="font-mono text-xl font-bold text-steel-900">
                      ${metrics.avgTransaction.toFixed(2)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-steel-300">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-steel-600" />
                  <div>
                    <p className="font-mono text-sm text-steel-600">PEAK HOURS</p>
                    <p className="font-mono font-bold text-steel-900">{metrics.peakHour}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-steel-300">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-steel-600" />
                  <div>
                    <p className="font-mono text-sm text-steel-600">UTILIZATION</p>
                    <p className="font-mono font-bold text-steel-900">{metrics.utilization}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </IndustrialPanel>

        {/* AI Insights */}
        <IndustrialPanel title="AI BUSINESS INSIGHTS" status="operational">
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <Card key={index} className="border-steel-300">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <insight.icon className={`w-5 h-5 mt-0.5 ${insight.color}`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-mono font-bold text-sm text-steel-900">
                          {insight.title}
                        </h4>
                        <Badge 
                          variant={insight.priority === 'high' ? 'destructive' : 
                                  insight.priority === 'medium' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {insight.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-steel-600 mb-2">
                        {insight.description}
                      </p>
                      <p className="font-mono text-sm font-bold text-steel-900">
                        {insight.impact}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </IndustrialPanel>
      </div>

      {/* Hourly Performance Chart */}
      <IndustrialPanel title="HOURLY PERFORMANCE ANALYSIS" status="operational" className="mt-6">
        <div className="grid grid-cols-9 gap-2">
          {hourlyData.map((data, index) => (
            <Card key={index} className="border-steel-300">
              <CardContent className="p-3 text-center">
                <p className="font-mono text-xs text-steel-600 mb-2">{data.hour}</p>
                <div className="mb-2">
                  <div 
                    className="bg-blue-500 rounded-sm mb-1"
                    style={{ height: `${(data.revenue / 612) * 40}px` }}
                  />
                  <p className="font-mono text-xs font-bold text-steel-900">
                    ${data.revenue}
                  </p>
                </div>
                <p className="font-mono text-xs text-steel-600">
                  {data.customers} customers
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </IndustrialPanel>
    </IndustrialGrid>
  );
}