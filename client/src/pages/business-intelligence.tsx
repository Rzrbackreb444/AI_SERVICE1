import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  Target,
  Zap,
  BarChart3,
  PieChart,
  Calendar,
  MapPin,
  Wrench,
  Lightbulb,
  Calculator,
  Brain,
  Eye,
  Shield
} from 'lucide-react';

interface BusinessMetric {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  insight: string;
  actionable: string;
}

interface AIInsight {
  type: 'opportunity' | 'warning' | 'optimization' | 'prediction';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  action: string;
  potentialValue: string;
}

interface EquipmentAlert {
  id: string;
  equipment: string;
  issue: string;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  estimatedCost: number;
  timeToFailure: string;
  recommended: string;
}

export default function BusinessIntelligence() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [businessMetrics, setBusinessMetrics] = useState<BusinessMetric[]>([]);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [equipmentAlerts, setEquipmentAlerts] = useState<EquipmentAlert[]>([]);

  useEffect(() => {
    // Simulate real business data
    const metrics: BusinessMetric[] = [
      {
        label: "Revenue This Month",
        value: "$24,580",
        change: 12.3,
        trend: 'up',
        insight: "Up 12% from last month due to increased wash-fold orders",
        actionable: "Consider promoting wash-fold service during peak hours to maintain growth"
      },
      {
        label: "Customer Retention",
        value: "84%",
        change: -2.1,
        trend: 'down',
        insight: "Slight decline in repeat customers, likely seasonal",
        actionable: "Launch loyalty program with 10% discount after 5 visits"
      },
      {
        label: "Average Order Value",
        value: "$18.75",
        change: 8.4,
        trend: 'up',
        insight: "Customers spending more per visit, indicates quality satisfaction",
        actionable: "Upsell premium services like fabric softener and express service"
      },
      {
        label: "Equipment Efficiency",
        value: "92%",
        change: -1.8,
        trend: 'down',
        insight: "Washer #3 running 15% slower, affecting overall efficiency",
        actionable: "Schedule maintenance for Washer #3 this weekend to prevent downtime"
      },
      {
        label: "Peak Hour Utilization",
        value: "78%",
        change: 15.2,
        trend: 'up',
        insight: "High demand 6-8pm weekdays, capacity at limit",
        actionable: "Consider extended hours or appointment system for peak times"
      },
      {
        label: "Cost Per Load",
        value: "$2.34",
        change: -3.1,
        trend: 'up',
        insight: "Utility costs decreased due to energy-efficient practices",
        actionable: "Document energy savings for potential utility rebates"
      }
    ];

    const insights: AIInsight[] = [
      {
        type: 'opportunity',
        title: 'Untapped Revenue Stream Identified',
        description: 'Analysis shows 67% of customers drive from 2+ miles away, indicating strong pickup/delivery demand potential.',
        impact: 'high',
        confidence: 89,
        action: 'Launch pickup service within 3-mile radius',
        potentialValue: '$4,200/month additional revenue'
      },
      {
        type: 'prediction',
        title: 'Equipment Failure Prevention',
        description: 'Dryer #2 showing early signs of heating element degradation based on cycle time analysis.',
        impact: 'high',
        confidence: 94,
        action: 'Replace heating element within 2 weeks',
        potentialValue: 'Avoid $1,800 emergency repair + 3 days downtime'
      },
      {
        type: 'optimization',
        title: 'Staffing Efficiency Opportunity',
        description: 'Current staffing pattern has 23% downtime during 2-4pm weekdays when demand is lowest.',
        impact: 'medium',
        confidence: 82,
        action: 'Reduce staff by 1 person during 2-4pm slot',
        potentialValue: 'Save $680/month in labor costs'
      },
      {
        type: 'warning',
        title: 'Customer Satisfaction Risk',
        description: 'Wait times increased 34% during evening rush hour, negative reviews mention this specifically.',
        impact: 'medium',
        confidence: 76,
        action: 'Implement express lane or appointment system',
        potentialValue: 'Prevent estimated $2,100/month in lost customers'
      }
    ];

    const alerts: EquipmentAlert[] = [
      {
        id: '1',
        equipment: 'Commercial Washer #3',
        issue: 'Unusual vibration during spin cycle',
        urgency: 'high',
        estimatedCost: 450,
        timeToFailure: '2-3 weeks',
        recommended: 'Replace shock absorbers and check drum alignment'
      },
      {
        id: '2',
        equipment: 'Dryer #2 Heating Element',
        issue: 'Temperature inconsistency, 12% longer dry times',
        urgency: 'medium',
        estimatedCost: 320,
        timeToFailure: '4-6 weeks',
        recommended: 'Replace heating element and clean ventilation system'
      },
      {
        id: '3',
        equipment: 'Water Heater',
        issue: 'Efficiency decreased 8%, higher energy usage',
        urgency: 'low',
        estimatedCost: 280,
        timeToFailure: '8-12 weeks',
        recommended: 'Flush system and replace thermostat'
      }
    ];

    setBusinessMetrics(metrics);
    setAiInsights(insights);
    setEquipmentAlerts(alerts);
  }, [selectedTimeframe]);

  const getMetricIcon = (label: string) => {
    if (label.includes('Revenue')) return DollarSign;
    if (label.includes('Customer')) return Users;
    if (label.includes('Equipment')) return Wrench;
    if (label.includes('Hour')) return Clock;
    if (label.includes('Cost')) return Calculator;
    return TrendingUp;
  };

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'opportunity': return Target;
      case 'warning': return AlertTriangle;
      case 'optimization': return Zap;
      case 'prediction': return Brain;
      default: return Lightbulb;
    }
  };

  const getInsightColor = (type: AIInsight['type']) => {
    switch (type) {
      case 'opportunity': return 'bg-green-100 text-green-800 border-green-200';
      case 'warning': return 'bg-red-100 text-red-800 border-red-200';
      case 'optimization': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'prediction': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Business Intelligence Dashboard
              </h1>
              <p className="text-gray-600 dark:text-slate-300 mt-2">
                Real-time insights and AI recommendations for your laundromat business
              </p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 3 Months</option>
                <option value="1y">Last Year</option>
              </select>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                AI Analysis Active
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Business Overview</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="equipment">Equipment Health</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessMetrics.map((metric, index) => {
                const IconComponent = getMetricIcon(metric.label);
                return (
                  <Card key={index} className="relative overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg ${
                          metric.trend === 'up' ? 'bg-green-100 text-green-600' :
                          metric.trend === 'down' ? 'bg-red-100 text-red-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div className={`flex items-center gap-1 text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' :
                          metric.trend === 'down' ? 'text-red-600' :
                          'text-gray-600'
                        }`}>
                          {metric.trend === 'up' ? <TrendingUp className="h-4 w-4" /> :
                           metric.trend === 'down' ? <TrendingDown className="h-4 w-4" /> :
                           <div className="h-4 w-4" />}
                          {Math.abs(metric.change)}%
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-slate-400">
                            {metric.label}
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                          <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                            What this means:
                          </div>
                          <div className="text-xs text-gray-600 dark:text-slate-400 mb-2">
                            {metric.insight}
                          </div>
                          <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                            💡 {metric.actionable}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  Recommended Actions This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <div className="font-medium text-green-800 dark:text-green-400">High Impact</div>
                    </div>
                    <div className="text-sm text-green-700 dark:text-green-300 mb-2">
                      Schedule Washer #3 maintenance to prevent $1,800 emergency repair
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Schedule Maintenance
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <div className="font-medium text-blue-800 dark:text-blue-400">Revenue Opportunity</div>
                    </div>
                    <div className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                      Launch pickup service - potential $4,200/month additional revenue
                    </div>
                    <Button size="sm" variant="outline" className="border-blue-600 text-blue-600">
                      View Business Plan
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid gap-6">
              {aiInsights.map((insight, index) => {
                const IconComponent = getInsightIcon(insight.type);
                return (
                  <Card key={index} className={`border-l-4 ${getInsightColor(insight.type)}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getInsightColor(insight.type)}`}>
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                              {insight.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {insight.impact.toUpperCase()} IMPACT
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-slate-400">
                                <Eye className="h-3 w-3" />
                                {insight.confidence}% confident
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-600 dark:text-green-400">
                            {insight.potentialValue}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-slate-500">potential value</div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <p className="text-gray-700 dark:text-slate-300">
                          {insight.description}
                        </p>
                        
                        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                          <div className="font-medium text-gray-900 dark:text-white mb-2">
                            Recommended Action:
                          </div>
                          <div className="text-sm text-gray-700 dark:text-slate-300 mb-3">
                            {insight.action}
                          </div>
                          <Button size="sm">
                            Implement Recommendation
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="equipment" className="space-y-6">
            <div className="grid gap-4">
              {equipmentAlerts.map(alert => (
                <Card key={alert.id} className="border-l-4 border-orange-400">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getUrgencyColor(alert.urgency)}`} />
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                            {alert.equipment}
                          </h3>
                          <p className="text-gray-600 dark:text-slate-400">{alert.issue}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-red-600">
                          ${alert.estimatedCost}
                        </div>
                        <div className="text-xs text-gray-500">repair cost</div>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                        <div className="text-xs text-gray-600 dark:text-slate-400 uppercase tracking-wide">
                          Time to Failure
                        </div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {alert.timeToFailure}
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                        <div className="text-xs text-gray-600 dark:text-slate-400 uppercase tracking-wide">
                          Urgency Level
                        </div>
                        <div className="font-medium text-gray-900 dark:text-white capitalize">
                          {alert.urgency}
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                        <div className="text-xs text-gray-600 dark:text-slate-400 uppercase tracking-wide">
                          Recommended
                        </div>
                        <div className="font-medium text-gray-900 dark:text-white text-sm">
                          {alert.recommended}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">
                        Schedule Repair
                      </Button>
                      <Button size="sm" variant="outline">
                        Get Quote
                      </Button>
                      <Button size="sm" variant="ghost">
                        Dismiss
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-600" />
                    Revenue Forecast
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-slate-400">Next Month</span>
                      <span className="font-semibold text-green-600">$26,850</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-slate-400">Next Quarter</span>
                      <span className="font-semibold text-green-600">$82,400</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-slate-400">Year End</span>
                      <span className="font-semibold text-green-600">$347,200</span>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg mt-4">
                      <div className="text-sm text-green-800 dark:text-green-400">
                        📈 Projected 18% growth if current trends continue
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Equipment Failure Risk</span>
                      <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Customer Churn Risk</span>
                      <Badge className="bg-green-100 text-green-800">Low</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Seasonal Demand Drop</span>
                      <Badge className="bg-orange-100 text-orange-800">High</Badge>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mt-4">
                      <div className="text-sm text-blue-800 dark:text-blue-400">
                        🛡️ Overall business health: 87% stable
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}