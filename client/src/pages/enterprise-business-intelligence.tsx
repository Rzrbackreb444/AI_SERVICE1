import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Brain, 
  Zap,
  BarChart3,
  PieChart,
  LineChart,
  Activity
} from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface BusinessData {
  revenue: number;
  customerCount: number;
  operatingHours: number;
  utilityData: { monthly: number };
  equipmentData: { totalMachines: number };
  competitorData: { nearby: number };
}

export default function EnterpriseBusinessIntelligence() {
  const [businessData, setBusinessData] = useState<BusinessData>({
    revenue: 0,
    customerCount: 0,
    operatingHours: 168,
    utilityData: { monthly: 0 },
    equipmentData: { totalMachines: 0 },
    competitorData: { nearby: 0 }
  });
  
  const [analysis, setAnalysis] = useState<any>(null);

  // Business analysis mutation
  const analyzeBusinessMutation = useMutation({
    mutationFn: (data: BusinessData) =>
      apiRequest('POST', '/api/business-analysis', data),
    onSuccess: (result) => {
      setAnalysis(result.analysis);
    }
  });

  // Revenue forecast mutation
  const forecastRevenueMutation = useMutation({
    mutationFn: (data: any) =>
      apiRequest('POST', '/api/revenue-forecast', data),
    onSuccess: (result) => {
      console.log('Revenue forecast:', result);
    }
  });

  const handleAnalyze = () => {
    analyzeBusinessMutation.mutate(businessData);
  };

  const handleInputChange = (field: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setBusinessData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof BusinessData] as any,
          [child]: numValue
        }
      }));
    } else {
      setBusinessData(prev => ({
        ...prev,
        [field]: numValue
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Enterprise Business Intelligence
          </h1>
          <p className="text-xl text-blue-200">
            AI-Powered Strategic Analysis for Commercial Laundromat Operations
          </p>
        </div>

        {/* Data Input Section */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              Business Data Input
            </CardTitle>
            <CardDescription className="text-blue-200">
              Enter your business metrics for comprehensive AI analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label className="text-white">Monthly Revenue ($)</Label>
                <Input
                  type="number"
                  placeholder="18500"
                  value={businessData.revenue || ''}
                  onChange={(e) => handleInputChange('revenue', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Monthly Customers</Label>
                <Input
                  type="number"
                  placeholder="850"
                  value={businessData.customerCount || ''}
                  onChange={(e) => handleInputChange('customerCount', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Weekly Operating Hours</Label>
                <Input
                  type="number"
                  placeholder="168"
                  value={businessData.operatingHours || ''}
                  onChange={(e) => handleInputChange('operatingHours', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Monthly Utility Costs ($)</Label>
                <Input
                  type="number"
                  placeholder="2400"
                  value={businessData.utilityData.monthly || ''}
                  onChange={(e) => handleInputChange('utilityData.monthly', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Total Machines</Label>
                <Input
                  type="number"
                  placeholder="24"
                  value={businessData.equipmentData.totalMachines || ''}
                  onChange={(e) => handleInputChange('equipmentData.totalMachines', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Nearby Competitors</Label>
                <Input
                  type="number"
                  placeholder="3"
                  value={businessData.competitorData.nearby || ''}
                  onChange={(e) => handleInputChange('competitorData.nearby', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
            </div>
            
            <div className="flex justify-center">
              <Button 
                onClick={handleAnalyze}
                disabled={analyzeBusinessMutation.isPending}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg"
              >
                {analyzeBusinessMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing with AI...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    Generate AI Analysis
                  </div>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysis && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Performance Overview */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="w-6 h-6 text-green-400" />
                  Performance Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-6xl font-bold text-green-400 mb-2">
                    {analysis.performanceScore}
                  </div>
                  <p className="text-blue-200">Overall Business Performance</p>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Optimization */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                  Revenue Optimization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-blue-200">Current Efficiency:</span>
                  <Badge className="bg-blue-600 text-white">
                    {analysis.revenueOptimization?.currentEfficiency}%
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Potential Increase:</span>
                  <span className="text-green-400 font-semibold">
                    {analysis.revenueOptimization?.potentialIncrease}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-white font-medium">Top Recommendations:</p>
                  <ul className="space-y-1">
                    {analysis.revenueOptimization?.recommendations?.map((rec: string, index: number) => (
                      <li key={index} className="text-blue-200 text-sm">• {rec}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Operational Insights */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-400" />
                  Operational Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Peak Utilization:</span>
                    <span className="text-white">
                      {analysis.operationalInsights?.peakUtilization}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Equipment Efficiency:</span>
                    <Badge className="bg-yellow-600 text-white">
                      {analysis.operationalInsights?.equipmentEfficiency}%
                    </Badge>
                  </div>
                </div>
                
                {analysis.operationalInsights?.maintenanceAlerts?.length > 0 && (
                  <Alert className="bg-red-900/50 border-red-500">
                    <AlertDescription className="text-red-200">
                      {analysis.operationalInsights.maintenanceAlerts[0]}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Customer Intelligence */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="w-6 h-6 text-purple-400" />
                  Customer Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-blue-200">Retention Rate:</span>
                  <Badge className="bg-purple-600 text-white">
                    {analysis.customerIntelligence?.retentionRate}%
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Lifetime Value:</span>
                  <span className="text-green-400 font-semibold">
                    ${analysis.customerIntelligence?.customerLifetimeValue}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-white font-medium">Loyalty Opportunities:</p>
                  <ul className="space-y-1">
                    {analysis.customerIntelligence?.loyaltyOpportunities?.map((opp: string, index: number) => (
                      <li key={index} className="text-blue-200 text-sm">• {opp}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Action Plan */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-6 h-6 text-orange-400" />
                  Strategic Action Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h3 className="text-orange-400 font-semibold">Immediate Actions</h3>
                    <ul className="space-y-2">
                      {analysis.actionPlan?.immediate?.map((action: string, index: number) => (
                        <li key={index} className="text-blue-200 text-sm flex items-start gap-2">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-blue-400 font-semibold">Short Term (1-3 months)</h3>
                    <ul className="space-y-2">
                      {analysis.actionPlan?.shortTerm?.map((action: string, index: number) => (
                        <li key={index} className="text-blue-200 text-sm flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-purple-400 font-semibold">Long Term (6+ months)</h3>
                    <ul className="space-y-2">
                      {analysis.actionPlan?.longTerm?.map((action: string, index: number) => (
                        <li key={index} className="text-blue-200 text-sm flex items-start gap-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Error Display */}
        {analyzeBusinessMutation.error && (
          <Alert className="bg-red-900/50 border-red-500">
            <AlertDescription className="text-red-200">
              Analysis failed: {(analyzeBusinessMutation.error as any)?.message || 'Unknown error'}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}