import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Settings,
  Target,
  AlertTriangle,
  DollarSign,
  Clock,
  BarChart3
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function IndustryIntelligence() {
  const [selectedInsight, setSelectedInsight] = useState<any>(null);

  // Fetch comprehensive industry intelligence
  const { data: intelligence, isLoading } = useQuery({
    queryKey: ['/api/ai/industry-intelligence'],
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing industry intelligence...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Brain className="h-12 w-12 text-purple-600" />
          <h1 className="text-4xl font-bold text-gray-900">
            Industry Intelligence
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          AI-powered industry analysis that gives you the competitive edge. 
          Strategic insights that transform laundromat operations.
        </p>
      </div>

      {/* Summary Overview */}
      {intelligence?.summary && (
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {intelligence.summary.totalRecommendations}
                </div>
                <div className="text-sm text-purple-800">Strategic Insights</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  ${intelligence.summary.totalPotentialIncrease?.toLocaleString() || '0'}
                </div>
                <div className="text-sm text-green-800">Revenue Potential</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">
                  {intelligence.summary.criticalActions}
                </div>
                <div className="text-sm text-red-800">Critical Actions</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">90</div>
                <div className="text-sm text-blue-800">Days to Deploy</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="insights" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="insights">Industry Insights</TabsTrigger>
          <TabsTrigger value="competitive">Competition</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
        </TabsList>

        {/* Industry Insights */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {intelligence?.industryInsights?.map((insight: any, index: number) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedInsight(insight)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{insight.category}</CardTitle>
                      <CardDescription className="mt-1">
                        {insight.insight?.substring(0, 100)}...
                      </CardDescription>
                    </div>
                    <Badge className={getUrgencyColor(insight.urgency)}>
                      {insight.urgency}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Investment:</span>
                      <span className="ml-2 font-bold text-red-600">
                        ${insight.implementationCost?.toLocaleString() || '0'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Return:</span>
                      <span className="ml-2 font-bold text-green-600">
                        ${insight.expectedReturn?.toLocaleString() || '0'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Timeline:</span>
                      <span className="ml-2 font-medium">{insight.timeframe}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">ROI:</span>
                      <span className="ml-2 font-bold text-purple-600">
                        {insight.expectedReturn && insight.implementationCost 
                          ? `${Math.round((insight.expectedReturn / insight.implementationCost) * 100)}%`
                          : 'N/A'
                        }
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Competitive Intelligence */}
        <TabsContent value="competitive" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Competitors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Local Competitors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {intelligence?.competitiveIntelligence?.localCompetitors?.map((competitor: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold">{competitor.name}</div>
                          <div className="text-sm text-gray-600">{competitor.distance}</div>
                        </div>
                        <Badge className={
                          competitor.threatLevel === 'high' ? 'bg-red-100 text-red-800' :
                          competitor.threatLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }>
                          {competitor.threatLevel} threat
                        </Badge>
                      </div>
                      <div className="text-sm">
                        <div className="font-medium">Pricing: {competitor.pricing}</div>
                        <div className="mt-2">
                          <span className="text-green-600">Strengths:</span> {competitor.strengths?.join(', ')}
                        </div>
                        <div className="mt-1">
                          <span className="text-red-600">Weaknesses:</span> {competitor.weaknesses?.join(', ')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Market Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Market Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {intelligence?.competitiveIntelligence?.marketOpportunities?.map((opportunity: string, index: number) => (
                    <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                      <div className="text-sm text-gray-700">{opportunity}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing Recommendations */}
          {intelligence?.competitiveIntelligence?.pricingRecommendations && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Pricing Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="font-semibold text-blue-800">Wash Pricing</div>
                    <div className="text-2xl font-bold text-blue-600 mt-1">
                      {intelligence.competitiveIntelligence.pricingRecommendations.washPricing}
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="font-semibold text-green-800">Dry Pricing</div>
                    <div className="text-2xl font-bold text-green-600 mt-1">
                      {intelligence.competitiveIntelligence.pricingRecommendations.dryPricing}
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="font-semibold text-purple-800">Services</div>
                    <div className="text-2xl font-bold text-purple-600 mt-1">
                      {intelligence.competitiveIntelligence.pricingRecommendations.servicesPricing}
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-700">
                    <strong>Reasoning:</strong> {intelligence.competitiveIntelligence.pricingRecommendations.reasoning}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Customer Analysis */}
        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Customer Segments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {intelligence?.customerBehavior?.customerSegments?.map((segment: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-semibold">{segment.segment}</div>
                        <div className="text-sm text-gray-600">{segment.percentage}%</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Avg Spend:</span>
                          <span className="ml-2 font-bold">${segment.avgSpend}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Frequency:</span>
                          <span className="ml-2">{segment.frequency}</span>
                        </div>
                      </div>
                      <div className="mt-2 text-sm">
                        <div><strong>Preferences:</strong> {segment.preferences?.join(', ')}</div>
                        <div className="mt-1"><strong>Retention Strategy:</strong> {segment.retentionStrategy}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Peak Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Peak Hours Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {intelligence?.customerBehavior?.peakHours?.map((hour: string, index: number) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium">{hour}</span>
                      <Badge variant="secondary">High Traffic</Badge>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Loyalty Opportunities</h4>
                  <div className="space-y-2">
                    {intelligence?.customerBehavior?.loyaltyOpportunities?.map((opportunity: string, index: number) => (
                      <div key={index} className="text-sm text-gray-700 border-l-4 border-blue-500 pl-3">
                        {opportunity}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Operations */}
        <TabsContent value="operations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Staffing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Staffing Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Peak Hours Staffing</h4>
                    <div className="space-y-1">
                      {intelligence?.operationalOptimization?.staffingRecommendations?.peakHours?.map((hour: string, index: number) => (
                        <div key={index} className="text-sm bg-yellow-50 p-2 rounded">{hour}</div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Cross-Training Needs</h4>
                    <div className="space-y-1">
                      {intelligence?.operationalOptimization?.staffingRecommendations?.crossTrainingNeeds?.map((need: string, index: number) => (
                        <div key={index} className="text-sm text-gray-700">• {need}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Utility Optimization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Utility Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="font-semibold text-green-800">Potential Savings</div>
                    <div className="text-2xl font-bold text-green-600 mt-1">
                      ${intelligence?.operationalOptimization?.utilityOptimization?.potentialSavings?.toLocaleString() || '0'}
                    </div>
                    <div className="text-sm text-green-700 mt-1">Monthly</div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Recommendations</h4>
                    <div className="space-y-1">
                      {intelligence?.operationalOptimization?.utilityOptimization?.recommendations?.map((rec: string, index: number) => (
                        <div key={index} className="text-sm text-gray-700">• {rec}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Detailed Insight Modal */}
      {selectedInsight && (
        <Card className="fixed inset-4 z-50 bg-white shadow-2xl overflow-y-auto">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{selectedInsight.category}</CardTitle>
              <Button variant="outline" onClick={() => setSelectedInsight(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Strategic Insight</h4>
                <p className="text-gray-700">{selectedInsight.insight}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Actionable Steps</h4>
                <p className="text-gray-700">{selectedInsight.actionable}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Expected Impact</h4>
                <p className="text-gray-700">{selectedInsight.impact}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Investment Required</h4>
                  <div className="text-2xl font-bold text-red-600">
                    ${selectedInsight.implementationCost?.toLocaleString() || '0'}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Expected Return</h4>
                  <div className="text-2xl font-bold text-green-600">
                    ${selectedInsight.expectedReturn?.toLocaleString() || '0'}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Implementation Timeline</h4>
                <p className="text-gray-700">{selectedInsight.timeframe}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}