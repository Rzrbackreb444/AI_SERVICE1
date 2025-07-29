import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  Settings,
  DollarSign,
  Calendar,
  Activity,
  Target,
  CheckCircle,
  XCircle
} from "lucide-react";

interface PredictiveInsight {
  equipmentId: string;
  equipmentName: string;
  failureProbability: number;
  daysUntilFailure: number;
  predictedIssue: string;
  recommendedAction: string;
  costAvoidance: number;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  lastMaintenance: string;
  cyclesRemaining: number;
}

interface RevenuePredicton {
  period: string;
  predictedRevenue: number;
  actualRevenue?: number;
  variance: number;
  confidence: number;
  factors: string[];
}

export default function PredictiveAnalytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  
  // Get predictive insights
  const { data: insights, isLoading: insightsLoading } = useQuery({
    queryKey: ['/api/analytics/predictive-insights', selectedTimeframe],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  // Get revenue predictions
  const { data: revenueData, isLoading: revenueLoading } = useQuery({
    queryKey: ['/api/analytics/revenue-predictions', selectedTimeframe],
    refetchInterval: 60000 // Refresh every minute
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'high': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'medium': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'low': return <CheckCircle className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  if (insightsLoading || revenueLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Predictive Analytics</h1>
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

  const totalCostAvoidance = Array.isArray(insights) ? insights.reduce((sum: number, insight: PredictiveInsight) => sum + insight.costAvoidance, 0) : 0;
  const criticalAlerts = Array.isArray(insights) ? insights.filter((insight: PredictiveInsight) => insight.severity === 'critical').length : 0;
  const avgConfidence = Array.isArray(insights) && insights.length > 0 ? insights.reduce((sum: number, insight: PredictiveInsight) => sum + insight.confidence, 0) / insights.length : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Predictive Analytics</h1>
          <p className="text-gray-600 mt-1">AI-powered equipment failure prediction and revenue forecasting</p>
        </div>
        <div className="flex space-x-2">
          {(['7d', '30d', '90d'] as const).map((period) => (
            <Button
              key={period}
              variant={selectedTimeframe === period ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTimeframe(period)}
            >
              {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Cost Avoidance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalCostAvoidance.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Potential savings from predictions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Critical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalAlerts}</div>
            <p className="text-xs text-gray-500 mt-1">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Prediction Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{avgConfidence.toFixed(1)}%</div>
            <p className="text-xs text-gray-500 mt-1">Average confidence level</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Equipment Monitored</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(insights) ? insights.length : 0}</div>
            <p className="text-xs text-gray-500 mt-1">Active predictions</p>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Failure Predictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <span>Equipment Failure Predictions</span>
          </CardTitle>
          <CardDescription>
            AI analysis of equipment performance data to predict failures 2-3 weeks in advance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.isArray(insights) && insights.map((insight: PredictiveInsight) => (
              <div key={insight.equipmentId} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getSeverityIcon(insight.severity)}
                    <div>
                      <h3 className="font-semibold">{insight.equipmentName}</h3>
                      <p className="text-sm text-gray-600">{insight.equipmentId}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${getSeverityColor(insight.severity)} text-white`}>
                      {insight.severity.toUpperCase()}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">
                      {insight.daysUntilFailure} days remaining
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Failure Probability</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Progress value={insight.failureProbability} className="flex-1" />
                      <span className="text-sm font-medium">{insight.failureProbability}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700">Confidence Level</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Progress value={insight.confidence} className="flex-1" />
                      <span className="text-sm font-medium">{insight.confidence}%</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700">Cost Avoidance</p>
                    <p className="text-lg font-bold text-green-600 mt-1">
                      ${insight.costAvoidance.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded p-3">
                  <p className="text-sm font-medium text-gray-700">Predicted Issue:</p>
                  <p className="text-sm text-gray-900 mt-1">{insight.predictedIssue}</p>
                  
                  <p className="text-sm font-medium text-gray-700 mt-2">Recommended Action:</p>
                  <p className="text-sm text-gray-900 mt-1">{insight.recommendedAction}</p>
                </div>

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Last Maintenance: {new Date(insight.lastMaintenance).toLocaleDateString()}</span>
                  <span>Cycles Remaining: {insight.cyclesRemaining.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue Predictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span>Revenue Predictions</span>
          </CardTitle>
          <CardDescription>
            AI-powered revenue forecasting based on historical data and market trends
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.isArray(revenueData) && revenueData.map((prediction: RevenuePredicton, index: number) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{prediction.period}</h3>
                    <p className="text-sm text-gray-600">Confidence: {prediction.confidence}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">
                      ${prediction.predictedRevenue.toLocaleString()}
                    </p>
                    {prediction.actualRevenue && (
                      <p className="text-sm text-gray-600">
                        Actual: ${prediction.actualRevenue.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>

                {prediction.variance !== 0 && (
                  <div className="flex items-center space-x-2 mb-3">
                    {prediction.variance > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${prediction.variance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {prediction.variance > 0 ? '+' : ''}{prediction.variance.toFixed(1)}% variance
                    </span>
                  </div>
                )}

                <div className="bg-blue-50 rounded p-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">Key Factors:</p>
                  <div className="flex flex-wrap gap-2">
                    {prediction.factors.map((factor, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}