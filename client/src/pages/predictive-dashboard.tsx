import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  Wrench, 
  Clock,
  Zap,
  Target,
  BarChart3,
  Calendar,
  Settings
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface MaintenanceAlert {
  machineId: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  predictedFailureDate: string;
  confidence: number;
  estimatedDowntime: number;
  revenueloss: number;
  recommendedAction: string;
  partsNeeded: string[];
  costToFix: number;
  costOfFailure: number;
}

interface BusinessInsights {
  maintenanceAlerts: MaintenanceAlert[];
  revenueOptimization: {
    currentMonthlyRevenue: number;
    potentialIncrease: number;
    recommendations: Array<{
      category: string;
      action: string;
      impact: string;
      implementationCost: number;
      monthlyGain: number;
    }>;
  };
  totalMonthlySavings: number;
  roiProjection: {
    softwareCost: number;
    totalBenefit: number;
    roi: number;
  };
}

export default function PredictiveDashboard() {
  const [selectedAlert, setSelectedAlert] = useState<MaintenanceAlert | null>(null);

  // Fetch comprehensive business insights
  const { data: insights, isLoading } = useQuery({
    queryKey: ['/api/ai/business-insights'],
    refetchInterval: 60000, // Refresh every minute
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium': return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <Settings className="h-4 w-4 text-green-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing your laundromat with AI...</p>
        </div>
      </div>
    );
  }

  const businessData = insights as BusinessInsights;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          LaundryIQ™ Predictive Intelligence
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          AI-powered business intelligence that predicts problems before they happen and 
          optimizes your revenue streams for maximum profitability.
        </p>
      </div>

      {/* ROI Overview */}
      {businessData?.roiProjection && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-green-800 mb-4">
                Your LaundryIQ™ ROI This Month
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {businessData.roiProjection.roi > 0 ? '+' : ''}
                    {businessData.roiProjection.roi.toFixed(0)}%
                  </div>
                  <div className="text-sm text-green-800">Return on Investment</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    ${businessData.roiProjection.totalBenefit.toLocaleString()}
                  </div>
                  <div className="text-sm text-blue-800">Monthly Benefit</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    ${businessData.roiProjection.softwareCost}
                  </div>
                  <div className="text-sm text-purple-800">Software Cost</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    ${(businessData.roiProjection.totalBenefit - businessData.roiProjection.softwareCost).toLocaleString()}
                  </div>
                  <div className="text-sm text-orange-800">Net Savings</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Predictive Maintenance Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Predictive Maintenance Alerts
            </CardTitle>
            <CardDescription>
              AI predictions of equipment failures and maintenance needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {businessData?.maintenanceAlerts?.map((alert) => (
                <div 
                  key={alert.machineId} 
                  className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-semibold text-lg">{alert.machineId}</div>
                      <div className="text-sm text-gray-600">
                        Predicted failure: {new Date(alert.predictedFailureDate).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge className={getPriorityColor(alert.priority)}>
                      {getPriorityIcon(alert.priority)}
                      <span className="ml-1">{alert.priority}</span>
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Confidence:</span>
                      <span className="font-medium">{alert.confidence}%</span>
                    </div>
                    <Progress value={alert.confidence} className="h-2" />
                    
                    <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                      <div>
                        <span className="text-gray-500">Fix Cost:</span>
                        <span className="ml-2 font-medium text-green-600">
                          ${alert.costToFix.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Failure Cost:</span>
                        <span className="ml-2 font-medium text-red-600">
                          ${alert.costOfFailure.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                      <div className="text-sm font-medium text-blue-800">
                        Recommended Action:
                      </div>
                      <div className="text-sm text-blue-700 mt-1">
                        {alert.recommendedAction}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Optimization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Revenue Optimization
            </CardTitle>
            <CardDescription>
              AI-identified opportunities to increase monthly revenue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="font-semibold text-green-800">Current Monthly Revenue</span>
                </div>
                <p className="text-2xl font-bold text-green-700">
                  ${businessData?.revenueOptimization?.currentMonthlyRevenue?.toLocaleString() || '0'}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  Potential increase: +${businessData?.revenueOptimization?.potentialIncrease?.toLocaleString() || '0'}
                </p>
              </div>

              <div className="space-y-3">
                {businessData?.revenueOptimization?.recommendations?.map((rec, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold">{rec.category}</div>
                        <div className="text-sm text-gray-600">{rec.action}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">
                          +${rec.monthlyGain}/month
                        </div>
                        <div className="text-xs text-gray-500">
                          Cost: ${rec.implementationCost}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                      {rec.impact}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Alert Modal */}
      {selectedAlert && (
        <Card className="fixed inset-4 z-50 bg-white shadow-2xl overflow-y-auto">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Detailed Analysis: {selectedAlert.machineId}
              </CardTitle>
              <Button 
                variant="outline" 
                onClick={() => setSelectedAlert(null)}
              >
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Prediction Details</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Failure Date:</span>
                      <span className="font-medium">
                        {new Date(selectedAlert.predictedFailureDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Confidence:</span>
                      <span className="font-medium">{selectedAlert.confidence}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Expected Downtime:</span>
                      <span className="font-medium">{selectedAlert.estimatedDowntime} hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Revenue Loss:</span>
                      <span className="font-medium text-red-600">
                        ${selectedAlert.revenueloss.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Financial Impact</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Preventive Fix Cost:</span>
                      <span className="font-medium text-green-600">
                        ${selectedAlert.costToFix.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Failure Cost:</span>
                      <span className="font-medium text-red-600">
                        ${selectedAlert.costOfFailure.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Potential Savings:</span>
                      <span className="text-green-600">
                        ${(selectedAlert.costOfFailure - selectedAlert.costToFix).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Recommended Action</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800">{selectedAlert.recommendedAction}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Parts Needed</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedAlert.partsNeeded.map((part, index) => (
                    <div key={index} className="bg-gray-50 p-2 rounded">
                      {part}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Value Proposition */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              This Is Why LaundryIQ™ Pays For Itself
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {businessData?.roiProjection?.roi?.toFixed(0) || '0'}%
                </div>
                <div className="text-sm text-blue-800">Monthly ROI</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  ${businessData?.totalMonthlySavings?.toLocaleString() || '0'}
                </div>
                <div className="text-sm text-green-800">Monthly Savings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-sm text-purple-800">AI Monitoring</div>
              </div>
            </div>
            <p className="text-blue-700 mt-4 max-w-2xl mx-auto">
              Stop losing money on unexpected breakdowns and missed opportunities. 
              LaundryIQ™ doesn't just monitor your equipment - it predicts, optimizes, and maximizes your profits.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}