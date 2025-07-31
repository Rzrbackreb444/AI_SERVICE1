import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Shield,
  Zap,
  BarChart3,
  Users,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Activity,
  Gauge,
  Lightbulb,
  Cpu,
  Globe,
  Building,
  ArrowUp,
  ArrowDown,
  Star,
  Clock,
  Wrench
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface EnterpriseAnalytics {
  marketIntelligence: {
    marketSize: number;
    growthRate: number;
    marketShare: number;
    competitivePosition: string;
  };
  aiInsights: {
    revenueOptimization: AIInsight[];
    riskAssessment: RiskFactor[];
    predictiveForecasts: Forecast[];
    performanceBenchmarks: Benchmark[];
  };
  businessMetrics: {
    totalRevenue: number;
    profitMargin: number;
    customerGrowth: number;
    operationalEfficiency: number;
  };
}

interface AIInsight {
  category: string;
  title: string;
  description: string;
  impact: number;
  confidence: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  implementation: string;
}

interface RiskFactor {
  risk: string;
  probability: number;
  impact: number;
  mitigation: string;
  status: 'ACTIVE' | 'MONITORED' | 'MITIGATED';
}

interface Forecast {
  metric: string;
  currentValue: number;
  projectedValue: number;
  timeframe: string;
  confidence: number;
}

interface Benchmark {
  metric: string;
  industryAverage: number;
  yourPerformance: number;
  percentile: number;
  status: 'ABOVE' | 'AT' | 'BELOW';
}

export default function EnterpriseIntelligencePlatform() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [analysisMode, setAnalysisMode] = useState('comprehensive');

  // Enterprise Analytics Data
  const enterpriseAnalytics = useQuery({
    queryKey: ['/api/enterprise-analytics', selectedTimeframe, analysisMode],
    refetchInterval: 30000
  });

  // Advanced AI Insights
  const aiInsights = useQuery({
    queryKey: ['/api/ai-insights', selectedTimeframe],
    refetchInterval: 60000
  });

  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const formatPercentage = (value: number) => 
    `${(value * 100).toFixed(1)}%`;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'border-red-500 text-red-400 bg-red-900/20';
      case 'HIGH': return 'border-orange-500 text-orange-400 bg-orange-900/20';
      case 'MEDIUM': return 'border-yellow-500 text-yellow-400 bg-yellow-900/20';
      default: return 'border-green-500 text-green-400 bg-green-900/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ABOVE': return 'text-green-400';
      case 'AT': return 'text-blue-400';
      default: return 'text-red-400';
    }
  };

  // Mock data for demonstration (will be replaced with real API data)
  const mockAnalytics: EnterpriseAnalytics = {
    marketIntelligence: {
      marketSize: 127500000,
      growthRate: 0.084,
      marketShare: 0.18,
      competitivePosition: 'Market Leader'
    },
    aiInsights: {
      revenueOptimization: [
        {
          category: 'PRICING',
          title: 'Dynamic Peak Hour Pricing',
          description: 'AI analysis shows 23% revenue increase potential during 10am-2pm and 6pm-8pm periods',
          impact: 12400,
          confidence: 0.94,
          priority: 'HIGH',
          implementation: 'Implement within 3-4 weeks using existing POS system'
        },
        {
          category: 'SERVICES',
          title: 'Premium Service Tier',
          description: 'Customer behavior analysis identifies demand for same-day service at 40% premium',
          impact: 8900,
          confidence: 0.87,
          priority: 'MEDIUM',
          implementation: 'Test pilot program with 20% of customer base'
        }
      ],
      riskAssessment: [
        {
          risk: 'Equipment Failure During Peak Hours',
          probability: 0.28,
          impact: 15600,
          mitigation: 'Implement predictive maintenance program',
          status: 'MONITORED'
        },
        {
          risk: 'New Competitor Market Entry',
          probability: 0.35,
          impact: 23000,
          mitigation: 'Strengthen customer loyalty programs and service differentiation',
          status: 'ACTIVE'
        }
      ],
      predictiveForecasts: [
        {
          metric: 'Monthly Revenue',
          currentValue: 52000,
          projectedValue: 67200,
          timeframe: '6 months',
          confidence: 0.89
        },
        {
          metric: 'Customer Base',
          currentValue: 1240,
          projectedValue: 1680,
          timeframe: '6 months',
          confidence: 0.82
        }
      ],
      performanceBenchmarks: [
        {
          metric: 'Revenue per Customer',
          industryAverage: 1850,
          yourPerformance: 2340,
          percentile: 78,
          status: 'ABOVE'
        },
        {
          metric: 'Customer Retention Rate',
          industryAverage: 0.72,
          yourPerformance: 0.84,
          percentile: 85,
          status: 'ABOVE'
        },
        {
          metric: 'Equipment Utilization',
          industryAverage: 0.68,
          yourPerformance: 0.87,
          percentile: 92,
          status: 'ABOVE'
        }
      ]
    },
    businessMetrics: {
      totalRevenue: 52000,
      profitMargin: 0.34,
      customerGrowth: 0.18,
      operationalEfficiency: 0.91
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Enterprise Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Brain className="w-8 h-8 text-blue-400" />
                <h1 className="text-4xl font-bold text-white">Enterprise Intelligence Platform</h1>
              </div>
              <p className="text-slate-400 text-lg">AI-Powered Business Analytics & Strategic Intelligence</p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                className="bg-slate-800 border border-slate-600 text-white px-4 py-2 rounded-lg"
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
              <Badge variant="outline" className="border-green-500 text-green-400 px-3 py-1">
                <Activity className="w-4 h-4 mr-2" />
                AI Systems: Active
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="executive" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border-slate-700 h-12">
            <TabsTrigger value="executive" className="data-[state=active]:bg-slate-700 text-sm">
              Executive Overview
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="data-[state=active]:bg-slate-700 text-sm">
              AI Intelligence
            </TabsTrigger>
            <TabsTrigger value="market" className="data-[state=active]:bg-slate-700 text-sm">
              Market Analysis
            </TabsTrigger>
            <TabsTrigger value="predictions" className="data-[state=active]:bg-slate-700 text-sm">
              Predictions
            </TabsTrigger>
            <TabsTrigger value="benchmarks" className="data-[state=active]:bg-slate-700 text-sm">
              Benchmarks
            </TabsTrigger>
          </TabsList>

          {/* Executive Overview */}
          <TabsContent value="executive" className="space-y-8">
            {/* Executive KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-green-900/30 to-green-800/30 border-green-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-400 text-sm font-medium uppercase tracking-wide">Total Revenue</p>
                      <p className="text-3xl font-bold text-white mt-1">
                        {formatCurrency(mockAnalytics.businessMetrics.totalRevenue)}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <ArrowUp className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 text-sm font-medium">
                          +{formatPercentage(0.184)} vs last period
                        </span>
                      </div>
                    </div>
                    <DollarSign className="w-12 h-12 text-green-400/70" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 border-blue-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-400 text-sm font-medium uppercase tracking-wide">Profit Margin</p>
                      <p className="text-3xl font-bold text-white mt-1">
                        {formatPercentage(mockAnalytics.businessMetrics.profitMargin)}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <Target className="w-4 h-4 text-blue-400" />
                        <span className="text-blue-400 text-sm font-medium">
                          Above industry avg
                        </span>
                      </div>
                    </div>
                    <BarChart3 className="w-12 h-12 text-blue-400/70" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 border-purple-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-400 text-sm font-medium uppercase tracking-wide">Customer Growth</p>
                      <p className="text-3xl font-bold text-white mt-1">
                        {formatPercentage(mockAnalytics.businessMetrics.customerGrowth)}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <Users className="w-4 h-4 text-purple-400" />
                        <span className="text-purple-400 text-sm font-medium">
                          Monthly growth rate
                        </span>
                      </div>
                    </div>
                    <TrendingUp className="w-12 h-12 text-purple-400/70" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-900/30 to-orange-800/30 border-orange-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-400 text-sm font-medium uppercase tracking-wide">Efficiency Score</p>
                      <p className="text-3xl font-bold text-white mt-1">
                        {formatPercentage(mockAnalytics.businessMetrics.operationalEfficiency)}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <Gauge className="w-4 h-4 text-orange-400" />
                        <span className="text-orange-400 text-sm font-medium">
                          Operational excellence
                        </span>
                      </div>
                    </div>
                    <Activity className="w-12 h-12 text-orange-400/70" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Market Intelligence Summary */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Globe className="w-6 h-6 text-blue-400" />
                  Market Intelligence Summary
                </CardTitle>
                <CardDescription className="text-slate-400 text-base">
                  AI-powered market analysis and competitive positioning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-white">Market Size</h4>
                      <Building className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-2xl font-bold text-blue-400 mb-2">
                      {formatCurrency(mockAnalytics.marketIntelligence.marketSize)}
                    </p>
                    <p className="text-sm text-slate-400">Total addressable market</p>
                  </div>

                  <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-white">Market Share</h4>
                      <Target className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-2xl font-bold text-green-400 mb-2">
                      {formatPercentage(mockAnalytics.marketIntelligence.marketShare)}
                    </p>
                    <p className="text-sm text-slate-400">Regional market position</p>
                  </div>

                  <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-white">Growth Rate</h4>
                      <TrendingUp className="w-5 h-5 text-purple-400" />
                    </div>
                    <p className="text-2xl font-bold text-purple-400 mb-2">
                      {formatPercentage(mockAnalytics.marketIntelligence.growthRate)}
                    </p>
                    <p className="text-sm text-slate-400">Annual growth projection</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="w-5 h-5 text-yellow-400" />
                    <h4 className="font-semibold text-white">Competitive Position</h4>
                  </div>
                  <p className="text-lg text-blue-400 font-medium">
                    {mockAnalytics.marketIntelligence.competitivePosition}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    Based on AI analysis of market data, customer feedback, and competitive intelligence
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Intelligence Tab */}
          <TabsContent value="ai-insights" className="space-y-8">
            {/* Revenue Optimization */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Lightbulb className="w-6 h-6 text-yellow-400" />
                  AI Revenue Optimization Insights
                </CardTitle>
                <CardDescription className="text-slate-400 text-base">
                  Machine learning analysis identifies high-impact revenue opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.aiInsights.revenueOptimization.map((insight, index) => (
                    <div key={index} className={`p-6 rounded-lg border ${getPriorityColor(insight.priority)}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline" className="border-slate-500 text-slate-300">
                              {insight.category}
                            </Badge>
                            <Badge variant="outline" className={getPriorityColor(insight.priority)}>
                              {insight.priority}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-semibold text-white mb-2">{insight.title}</h3>
                          <p className="text-slate-300 leading-relaxed">{insight.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-400">
                            +{formatCurrency(insight.impact)}
                          </p>
                          <p className="text-sm text-slate-400">Potential monthly impact</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-600">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-slate-400">
                              AI Confidence: {formatPercentage(insight.confidence)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-slate-400">
                              {insight.implementation}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Implement Strategy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Assessment */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Shield className="w-6 h-6 text-red-400" />
                  AI Risk Assessment & Mitigation
                </CardTitle>
                <CardDescription className="text-slate-400 text-base">
                  Predictive risk analysis with proactive mitigation strategies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.aiInsights.riskAssessment.map((risk, index) => (
                    <div key={index} className="p-5 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline" className={
                              risk.status === 'ACTIVE' ? 'border-red-500 text-red-400' :
                              risk.status === 'MONITORED' ? 'border-yellow-500 text-yellow-400' :
                              'border-green-500 text-green-400'
                            }>
                              {risk.status}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-white mb-2">{risk.risk}</h4>
                          <p className="text-sm text-slate-300 mb-3">{risk.mitigation}</p>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-lg font-semibold text-red-400">
                            {formatCurrency(risk.impact)}
                          </p>
                          <p className="text-xs text-slate-400">Potential impact</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-slate-400">Probability</span>
                            <span className="text-sm font-semibold text-orange-400">
                              {formatPercentage(risk.probability)}
                            </span>
                          </div>
                          <Progress value={risk.probability * 100} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-slate-400">Risk Level</span>
                            <span className="text-sm font-semibold text-red-400">
                              {risk.probability > 0.3 ? 'HIGH' : risk.probability > 0.15 ? 'MEDIUM' : 'LOW'}
                            </span>
                          </div>
                          <Progress 
                            value={risk.probability * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Market Analysis Tab */}
          <TabsContent value="market" className="space-y-8">
            <div className="text-center py-8">
              <Brain className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Advanced Market Intelligence</h3>
              <p className="text-slate-400">Comprehensive market analysis coming soon...</p>
            </div>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="predictions" className="space-y-8">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Cpu className="w-6 h-6 text-blue-400" />
                  AI Predictive Forecasting
                </CardTitle>
                <CardDescription className="text-slate-400 text-base">
                  Machine learning models predict future business performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockAnalytics.aiInsights.predictiveForecasts.map((forecast, index) => (
                    <div key={index} className="p-5 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-white">{forecast.metric}</h4>
                        <Badge variant="outline" className="border-blue-500 text-blue-400">
                          {formatPercentage(forecast.confidence)} Confidence
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">Current</span>
                          <span className="text-lg font-semibold text-white">
                            {forecast.metric.includes('Revenue') ? 
                              formatCurrency(forecast.currentValue) : 
                              forecast.currentValue.toLocaleString()
                            }
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">Projected ({forecast.timeframe})</span>
                          <span className="text-lg font-semibold text-green-400">
                            {forecast.metric.includes('Revenue') ? 
                              formatCurrency(forecast.projectedValue) : 
                              forecast.projectedValue.toLocaleString()
                            }
                          </span>
                        </div>
                        
                        <div className="pt-2 border-t border-slate-600">
                          <div className="flex items-center gap-2">
                            <ArrowUp className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-green-400 font-medium">
                              +{formatPercentage((forecast.projectedValue - forecast.currentValue) / forecast.currentValue)} growth
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Benchmarks Tab */}
          <TabsContent value="benchmarks" className="space-y-8">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-green-400" />
                  Industry Performance Benchmarks
                </CardTitle>
                <CardDescription className="text-slate-400 text-base">
                  Compare your performance against industry standards and top performers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockAnalytics.aiInsights.performanceBenchmarks.map((benchmark, index) => (
                    <div key={index} className="p-5 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-white text-lg">{benchmark.metric}</h4>
                        <Badge variant="outline" className={
                          benchmark.status === 'ABOVE' ? 'border-green-500 text-green-400' :
                          benchmark.status === 'AT' ? 'border-blue-500 text-blue-400' :
                          'border-red-500 text-red-400'
                        }>
                          {benchmark.percentile}th Percentile
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-slate-400">Industry Average</span>
                            <span className="text-sm font-medium text-slate-300">
                              {benchmark.metric.includes('Rate') || benchmark.metric.includes('Retention') ? 
                                formatPercentage(benchmark.industryAverage) : 
                                benchmark.metric.includes('Revenue') ?
                                formatCurrency(benchmark.industryAverage) :
                                benchmark.industryAverage.toLocaleString()
                              }
                            </span>
                          </div>
                          <Progress value={50} className="h-2 mb-4" />
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-slate-400">Your Performance</span>
                            <span className={`text-sm font-semibold ${getStatusColor(benchmark.status)}`}>
                              {benchmark.metric.includes('Rate') || benchmark.metric.includes('Retention') ? 
                                formatPercentage(benchmark.yourPerformance) : 
                                benchmark.metric.includes('Revenue') ?
                                formatCurrency(benchmark.yourPerformance) :
                                benchmark.yourPerformance.toLocaleString()
                              }
                            </span>
                          </div>
                          <Progress 
                            value={benchmark.percentile} 
                            className="h-2 mb-4"
                          />
                        </div>
                      </div>
                      
                      <div className="pt-3 border-t border-slate-600">
                        <div className="flex items-center gap-2">
                          {benchmark.status === 'ABOVE' ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-red-400" />
                          )}
                          <span className={`text-sm font-medium ${getStatusColor(benchmark.status)}`}>
                            {benchmark.status === 'ABOVE' ? 'Exceeding' : 
                             benchmark.status === 'AT' ? 'Meeting' : 'Below'} industry standard
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}