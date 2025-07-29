import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Calendar,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  Zap,
  Clock,
  Users,
  Settings,
  AlertCircle
} from "lucide-react";

interface RevenueOptimization {
  category: string;
  currentRevenue: number;
  optimizedRevenue: number;
  improvement: number;
  confidence: number;
  timeToImplement: string;
  actions: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  impact: 'minor' | 'moderate' | 'significant' | 'major';
}

interface PricingAnalysis {
  serviceType: string;
  currentPrice: number;
  optimalPrice: number;
  demandElasticity: number;
  competitorAverage: number;
  recommendedAdjustment: number;
  projectedImpact: number;
}

export default function RevenueOptimization() {
  const [selectedMetric, setSelectedMetric] = useState<'revenue' | 'pricing' | 'efficiency'>('revenue');
  
  // Get revenue optimization data
  const { data: optimizations, isLoading: optimizationsLoading } = useQuery({
    queryKey: ['/api/analytics/revenue-optimizations'],
    refetchInterval: 60000
  });

  // Get pricing analysis
  const { data: pricingData, isLoading: pricingLoading } = useQuery({
    queryKey: ['/api/analytics/pricing-analysis'],
    refetchInterval: 300000 // 5 minutes
  });

  // Get efficiency metrics
  const { data: efficiencyData, isLoading: efficiencyLoading } = useQuery({
    queryKey: ['/api/analytics/efficiency-metrics'],
    refetchInterval: 30000
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'major': return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'significant': return <BarChart3 className="w-5 h-5 text-blue-600" />;
      case 'moderate': return <Activity className="w-5 h-5 text-yellow-600" />;
      case 'minor': return <Clock className="w-5 h-5 text-gray-600" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  if (optimizationsLoading || pricingLoading || efficiencyLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Revenue Optimization</h1>
          <div className="animate-pulse bg-gray-200 h-8 w-32 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse bg-gray-200 h-48 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  const totalOptimization = Array.isArray(optimizations) ? 
    optimizations.reduce((sum: number, opt: RevenueOptimization) => sum + opt.improvement, 0) : 0;
  const avgConfidence = Array.isArray(optimizations) && optimizations.length > 0 ?
    optimizations.reduce((sum: number, opt: RevenueOptimization) => sum + opt.confidence, 0) / optimizations.length : 0;
  const highPriorityCount = Array.isArray(optimizations) ?
    optimizations.filter((opt: RevenueOptimization) => opt.priority === 'high' || opt.priority === 'critical').length : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Revenue Optimization</h1>
          <p className="text-gray-600 mt-1">AI-powered profit forecasting and revenue enhancement</p>
        </div>
        <div className="flex space-x-2">
          {(['revenue', 'pricing', 'efficiency'] as const).map((metric) => (
            <Button
              key={metric}
              variant={selectedMetric === metric ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedMetric(metric)}
            >
              {metric.charAt(0).toUpperCase() + metric.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Optimization Potential</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+${totalOptimization.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Monthly revenue increase</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">High Priority Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{highPriorityCount}</div>
            <p className="text-xs text-gray-500 mt-1">Immediate action needed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Confidence Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{avgConfidence.toFixed(1)}%</div>
            <p className="text-xs text-gray-500 mt-1">Average recommendation confidence</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Optimizations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(optimizations) ? optimizations.length : 0}</div>
            <p className="text-xs text-gray-500 mt-1">Revenue opportunities</p>
          </CardContent>
        </Card>
      </div>

      {selectedMetric === 'revenue' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-500" />
              <span>Revenue Optimization Opportunities</span>
            </CardTitle>
            <CardDescription>
              AI-identified opportunities to increase revenue and profitability
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.isArray(optimizations) && optimizations.map((optimization: RevenueOptimization, index: number) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getImpactIcon(optimization.impact)}
                      <div>
                        <h3 className="font-semibold">{optimization.category}</h3>
                        <p className="text-sm text-gray-600">Impact: {optimization.impact}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getPriorityColor(optimization.priority)} text-white`}>
                        {optimization.priority.toUpperCase()}
                      </Badge>
                      <p className="text-sm text-gray-600 mt-1">
                        {optimization.timeToImplement}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Current Revenue</p>
                      <p className="text-lg font-bold">
                        ${optimization.currentRevenue.toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700">Optimized Revenue</p>
                      <p className="text-lg font-bold text-green-600">
                        ${optimization.optimizedRevenue.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Improvement</p>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-lg font-bold text-green-600">
                          +${optimization.improvement.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Confidence Level</p>
                    <div className="flex items-center space-x-2">
                      <Progress value={optimization.confidence} className="flex-1" />
                      <span className="text-sm font-medium">{optimization.confidence}%</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">Recommended Actions:</p>
                    <ul className="text-sm text-gray-900 space-y-1">
                      {optimization.actions.map((action, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-blue-500 mt-0.5">•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedMetric === 'pricing' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-500" />
              <span>Dynamic Pricing Analysis</span>
            </CardTitle>
            <CardDescription>
              Optimal pricing recommendations based on demand elasticity and competitor analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.isArray(pricingData) && pricingData.map((pricing: PricingAnalysis, index: number) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{pricing.serviceType}</h3>
                      <p className="text-sm text-gray-600">Current: ${pricing.currentPrice.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        ${pricing.optimalPrice.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600">Optimal Price</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Competitor Avg</p>
                      <p className="text-sm">${pricing.competitorAverage.toFixed(2)}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700">Demand Elasticity</p>
                      <p className="text-sm">{pricing.demandElasticity.toFixed(2)}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Adjustment</p>
                      <p className={`text-sm font-medium ${pricing.recommendedAdjustment > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {pricing.recommendedAdjustment > 0 ? '+' : ''}${pricing.recommendedAdjustment.toFixed(2)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700">Projected Impact</p>
                      <p className="text-sm font-bold text-green-600">
                        +${pricing.projectedImpact.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedMetric === 'efficiency' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>Operational Efficiency</span>
            </CardTitle>
            <CardDescription>
              Performance metrics and efficiency optimization recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {efficiencyData && Object.entries(efficiencyData).map(([key, data]: [string, any]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3>
                    <Activity className="w-5 h-5 text-blue-500" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current</span>
                      <span className="font-medium">{data.current}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Target</span>
                      <span className="font-medium text-green-600">{data.target}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Improvement</span>
                      <span className={`font-medium ${data.improvement > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {data.improvement > 0 ? '+' : ''}{data.improvement}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}