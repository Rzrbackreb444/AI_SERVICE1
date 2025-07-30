import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  TrendingUp, 
  Target, 
  Brain, 
  Zap,
  Crown,
  Rocket,
  Shield,
  DollarSign,
  Users,
  BarChart3,
  Trophy,
  Swords
} from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export default function MarketDominationDashboard() {
  const [selectedAnalysis, setSelectedAnalysis] = useState<string>('overview');

  // Market domination metrics
  const { data: dominationMetrics } = useQuery({
    queryKey: ['/api/market-domination-metrics'],
    refetchInterval: 30000 // Update every 30 seconds
  });

  // Competitive intelligence
  const competitiveIntelligenceMutation = useMutation({
    mutationFn: (data: any) =>
      apiRequest('POST', '/api/competitive-intelligence', data)
  });

  // Complete automation
  const completeAutomationMutation = useMutation({
    mutationFn: (data: any) =>
      apiRequest('POST', '/api/complete-automation', data)
  });

  // Revenue optimization
  const revenueOptimizationMutation = useMutation({
    mutationFn: (data: any) =>
      apiRequest('POST', '/api/revenue-optimization', data)
  });

  const handleAnalyzeCompetition = () => {
    competitiveIntelligenceMutation.mutate({
      location: "National US Market",
      businessModel: "AI-Powered Commercial Laundry Platform",
      targetMarket: "Commercial Laundromat Operators"
    });
  };

  const handleAutomationAnalysis = () => {
    completeAutomationMutation.mutate({
      businessData: {
        currentRevenue: 18500,
        equipmentCount: 24,
        customerBase: 850,
        operatingHours: 168
      },
      goals: "Market domination and industry transformation",
      timeline: "12-18 months"
    });
  };

  const handleRevenueOptimization = () => {
    revenueOptimizationMutation.mutate({
      currentRevenue: 18500,
      operatingCosts: 12200,
      customerData: { count: 850, retention: 67 },
      marketData: { competitors: 3, marketSize: "Regional" }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header - Market Domination */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl font-bold text-white">
              MARKET DOMINATION
            </h1>
            <Crown className="w-12 h-12 text-yellow-400" />
          </div>
          <p className="text-xl text-red-200">
            Crushing Curbside Laundries and All Competitors
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge className="bg-red-600 text-white px-4 py-2 text-lg">
              VS Curbside: $1.5M Annual Revenue
            </Badge>
            <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
              LaundryIQ Target: $50M-120M
            </Badge>
          </div>
        </div>

        {/* Real-Time Market Position */}
        {dominationMetrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-sm">Current MRR</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-400">
                  ${dominationMetrics.platform.monthlyRecurringRevenue.toLocaleString()}
                </div>
                <p className="text-sm text-gray-300">vs Curbside: $125K/month</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-sm">Active Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-400">
                  {dominationMetrics.platform.activeCustomers}
                </div>
                <p className="text-sm text-gray-300">Growing rapidly</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-sm">Market Penetration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-400">
                  {dominationMetrics.marketDomination.currentMarketPenetration}
                </div>
                <p className="text-sm text-gray-300">Target: 15-25%</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-sm">Technology Gap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-400">
                  3-5 Years
                </div>
                <p className="text-sm text-gray-300">Ahead of competitors</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Competitive Analysis Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Curbside Laundries Analysis */}
          <Card className="bg-white/10 backdrop-blur-md border-red-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Swords className="w-6 h-6 text-red-400" />
                Curbside Laundries
              </CardTitle>
              <CardDescription className="text-red-200">
                Current Market Leader - $1.5M Annual Revenue
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-white font-semibold">Their Strengths:</h4>
                <ul className="text-red-200 text-sm space-y-1">
                  <li>• Basic POS system</li>
                  <li>• Pickup & delivery</li>
                  <li>• Multi-location support</li>
                  <li>• $149-260/month pricing</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-white font-semibold">Their Weaknesses:</h4>
                <ul className="text-yellow-200 text-sm space-y-1">
                  <li>• No AI capabilities</li>
                  <li>• Basic analytics only</li>
                  <li>• Limited automation</li>
                  <li>• No predictive maintenance</li>
                  <li>• Expensive setup costs</li>
                </ul>
              </div>

              <Alert className="bg-red-900/50 border-red-500">
                <AlertDescription className="text-red-200">
                  <strong>DOMINATION OPPORTUNITY:</strong> Our AI platform is 3-5 years ahead with 91% cost savings
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* LaundryIQ Advantages */}
          <Card className="bg-white/10 backdrop-blur-md border-green-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="w-6 h-6 text-yellow-400" />
                LaundryIQ Dominance
              </CardTitle>
              <CardDescription className="text-green-200">
                Revolutionary AI-Powered Platform
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-white font-semibold">Crushing Advantages:</h4>
                <ul className="text-green-200 text-sm space-y-1">
                  <li>• Real AI diagnostics (92% accuracy)</li>
                  <li>• Predictive maintenance saves $156K/year</li>
                  <li>• Complete business intelligence</li>
                  <li>• Advanced automation suite</li>
                  <li>• Real-time location intelligence</li>
                  <li>• 91% cost savings vs competitors</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-white font-semibold">Revenue Potential:</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-green-400">Target MRR: $4.2M</div>
                  <div className="text-green-400">Annual: $50M-120M</div>
                  <div className="text-green-400">Market Share: 15-25%</div>
                  <div className="text-green-400">Timeline: 3-5 years</div>
                </div>
              </div>

              <Alert className="bg-green-900/50 border-green-500">
                <AlertDescription className="text-green-200">
                  <strong>INDUSTRY TRANSFORMATION:</strong> First true AI platform for commercial laundry
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Speed Queen & Others */}
          <Card className="bg-white/10 backdrop-blur-md border-blue-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="w-6 h-6 text-blue-400" />
                Other Competitors
              </CardTitle>
              <CardDescription className="text-blue-200">
                Hardware-Focused, Weak Software
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h4 className="text-white font-semibold text-sm">Speed Queen:</h4>
                  <p className="text-blue-200 text-xs">Hardware focus, minimal software platform</p>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold text-sm">Regional Players:</h4>
                  <p className="text-blue-200 text-xs">Outdated technology, poor customer experience</p>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold text-sm">Traditional POS:</h4>
                  <p className="text-blue-200 text-xs">Legacy systems, no intelligence</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-semibold">Market Opportunity:</h4>
                <ul className="text-blue-200 text-sm space-y-1">
                  <li>• 22,000 US laundromats</li>
                  <li>• $5.2B total market</li>
                  <li>• 4.2% annual growth</li>
                  <li>• Massive technology gap</li>
                </ul>
              </div>

              <Alert className="bg-blue-900/50 border-blue-500">
                <AlertDescription className="text-blue-200">
                  <strong>DISRUPTION READY:</strong> Entire industry using outdated solutions
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        {/* Action Center */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Rocket className="w-6 h-6 text-orange-400" />
              Market Domination Action Center
            </CardTitle>
            <CardDescription className="text-white/80">
              Strategic analysis and competitive intelligence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                onClick={handleAnalyzeCompetition}
                disabled={competitiveIntelligenceMutation.isPending}
                className="bg-red-600 hover:bg-red-700 text-white h-16"
              >
                {competitiveIntelligenceMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Shield className="w-5 h-5" />
                    Competitive Intelligence
                  </div>
                )}
              </Button>

              <Button 
                onClick={handleAutomationAnalysis}
                disabled={completeAutomationMutation.isPending}
                className="bg-blue-600 hover:bg-blue-700 text-white h-16"
              >
                {completeAutomationMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Zap className="w-5 h-5" />
                    Complete Automation
                  </div>
                )}
              </Button>

              <Button 
                onClick={handleRevenueOptimization}
                disabled={revenueOptimizationMutation.isPending}
                className="bg-green-600 hover:bg-green-700 text-white h-16"
              >
                {revenueOptimizationMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Optimizing...
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <DollarSign className="w-5 h-5" />
                    Revenue Optimization
                  </div>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {competitiveIntelligenceMutation.data && (
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Competitive Intelligence Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-green-400 font-semibold">Market Domination Strategy</h3>
                  <div className="space-y-2">
                    <p className="text-white text-sm">
                      <strong>Timeline:</strong> {competitiveIntelligenceMutation.data.intelligence.marketDomination.timeline}
                    </p>
                    <p className="text-white text-sm">
                      <strong>Investment:</strong> {competitiveIntelligenceMutation.data.intelligence.marketDomination.investmentRequired}
                    </p>
                    <p className="text-white text-sm">
                      <strong>Projected ROI:</strong> {competitiveIntelligenceMutation.data.intelligence.marketDomination.projectedROI}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-yellow-400 font-semibold">Immediate Actions</h3>
                  <ul className="space-y-1">
                    {competitiveIntelligenceMutation.data.intelligence.actionPlan.immediate.map((action: string, index: number) => (
                      <li key={index} className="text-white text-sm flex items-start gap-2">
                        <Trophy className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}