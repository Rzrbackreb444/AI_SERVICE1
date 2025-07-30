import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  DollarSign, 
  TrendingUp, 
  Target, 
  Users, 
  Clock,
  Zap,
  BarChart3,
  PieChart,
  Calculator,
  Lightbulb,
  Star,
  ArrowUpRight
} from "lucide-react";
import { IndustrialPanel, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";
import { useToast } from "@/hooks/use-toast";

interface OptimizationStrategy {
  strategy: string;
  impact: string;
  implementation: string;
  roi: string;
}

interface RevenueOptimization {
  pricingOptimization: OptimizationStrategy[];
  operationalImprovements: OptimizationStrategy[];
  customerRetention: OptimizationStrategy[];
  newRevenues: OptimizationStrategy[];
  summary: {
    totalPotentialIncrease: string;
    investmentRequired: string;
    expectedRoi: string;
  };
}

export default function RevenueOptimization() {
  const { toast } = useToast();
  const [currentRevenue, setCurrentRevenue] = useState('34580');
  const [goals, setGoals] = useState('Increase monthly revenue by 25% within 6 months');
  const [timeframe, setTimeframe] = useState('6 months');
  const [optimization, setOptimization] = useState<RevenueOptimization | null>(null);
  const [loading, setLoading] = useState(false);

  const generateOptimization = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/revenue-optimization', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentRevenue: currentRevenue,
          goals: goals,
          timeframe: timeframe
        })
      });

      if (response.ok) {
        const data = await response.json();
        setOptimization(data);
        toast({
          title: "Optimization Analysis Complete",
          description: "AI-powered revenue strategies generated successfully",
        });
      } else {
        throw new Error('Failed to generate optimization');
      }
    } catch (error) {
      console.error('Revenue optimization error:', error);
      toast({
        title: "Analysis Failed",
        description: "Unable to generate optimization strategies. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="REVENUE OPTIMIZATION ENGINE"
        subtitle="AI-POWERED BUSINESS GROWTH STRATEGIES"
        controls={
          <Badge className="bg-green-500 text-white font-mono">
            <DollarSign className="h-4 w-4 mr-1" />
            GROWTH ACCELERATOR
          </Badge>
        }
      />

      {/* Input Panel */}
      <IndustrialPanel title="BUSINESS PARAMETERS" status="operational">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label className="font-mono text-steel-700">CURRENT MONTHLY REVENUE</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-steel-500" />
              <Input 
                value={currentRevenue}
                onChange={(e) => setCurrentRevenue(e.target.value)}
                className="pl-10 font-mono"
                placeholder="34580"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label className="font-mono text-steel-700">TARGET TIMEFRAME</Label>
            <Input 
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="font-mono"
              placeholder="6 months"
            />
          </div>

          <div className="space-y-2">
            <Label className="font-mono text-steel-700">BUSINESS GOALS</Label>
            <Textarea 
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="font-mono min-h-[100px]"
              placeholder="Increase monthly revenue by 25% within 6 months"
            />
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Button 
            onClick={generateOptimization}
            disabled={loading}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 font-mono"
          >
            {loading ? (
              <>
                <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
                ANALYZING...
              </>
            ) : (
              <>
                <Calculator className="h-4 w-4 mr-2" />
                GENERATE OPTIMIZATION STRATEGY
              </>
            )}
          </Button>
        </div>
      </IndustrialPanel>

      {/* Results */}
      {optimization && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="border-green-300 bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-3 text-green-600" />
                <div className="text-2xl font-mono font-bold text-green-700">
                  {optimization.summary.totalPotentialIncrease}
                </div>
                <div className="text-sm text-green-600">Potential Revenue Increase</div>
              </CardContent>
            </Card>

            <Card className="border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                <div className="text-2xl font-mono font-bold text-blue-700">
                  {optimization.summary.investmentRequired}
                </div>
                <div className="text-sm text-blue-600">Investment Required</div>
              </CardContent>
            </Card>

            <Card className="border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 mx-auto mb-3 text-purple-600" />
                <div className="text-2xl font-mono font-bold text-purple-700">
                  {optimization.summary.expectedRoi}%
                </div>
                <div className="text-sm text-purple-600">Expected ROI</div>
              </CardContent>
            </Card>
          </div>

          {/* Strategy Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            
            {/* Pricing Optimization */}
            <IndustrialPanel title="PRICING OPTIMIZATION" status="operational">
              <div className="space-y-4">
                {optimization.pricingOptimization.map((strategy, index) => (
                  <Card key={index} className="border-orange-200 bg-orange-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-orange-500 text-white rounded-full p-2 flex-shrink-0">
                          <DollarSign className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-mono font-bold text-orange-900 mb-2">{strategy.strategy}</div>
                          <div className="text-sm text-orange-700 mb-2">{strategy.impact}</div>
                          <div className="text-xs text-orange-600 mb-2">
                            <strong>Implementation:</strong> {strategy.implementation}
                          </div>
                          <Badge className="bg-orange-600 text-white font-mono">
                            ROI: {strategy.roi}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>

            {/* Operational Improvements */}
            <IndustrialPanel title="OPERATIONAL IMPROVEMENTS" status="operational">
              <div className="space-y-4">
                {optimization.operationalImprovements.map((improvement, index) => (
                  <Card key={index} className="border-blue-200 bg-blue-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-500 text-white rounded-full p-2 flex-shrink-0">
                          <Zap className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-mono font-bold text-blue-900 mb-2">{improvement.strategy}</div>
                          <div className="text-sm text-blue-700 mb-2">{improvement.impact}</div>
                          <div className="text-xs text-blue-600 mb-2">
                            <strong>Implementation:</strong> {improvement.implementation}
                          </div>
                          <Badge className="bg-blue-600 text-white font-mono">
                            ROI: {improvement.roi}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>

            {/* Customer Retention */}
            <IndustrialPanel title="CUSTOMER RETENTION" status="operational">
              <div className="space-y-4">
                {optimization.customerRetention.map((retention, index) => (
                  <Card key={index} className="border-purple-200 bg-purple-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-purple-500 text-white rounded-full p-2 flex-shrink-0">
                          <Users className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-mono font-bold text-purple-900 mb-2">{retention.strategy}</div>
                          <div className="text-sm text-purple-700 mb-2">{retention.impact}</div>
                          <div className="text-xs text-purple-600 mb-2">
                            <strong>Implementation:</strong> {retention.implementation}
                          </div>
                          <Badge className="bg-purple-600 text-white font-mono">
                            ROI: {retention.roi}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>

            {/* New Revenue Streams */}
            <IndustrialPanel title="NEW REVENUE OPPORTUNITIES" status="operational">
              <div className="space-y-4">
                {optimization.newRevenues.map((revenue, index) => (
                  <Card key={index} className="border-green-200 bg-green-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-green-500 text-white rounded-full p-2 flex-shrink-0">
                          <Lightbulb className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-mono font-bold text-green-900 mb-2">{revenue.strategy}</div>
                          <div className="text-sm text-green-700 mb-2">{revenue.impact}</div>
                          <div className="text-xs text-green-600 mb-2">
                            <strong>Implementation:</strong> {revenue.implementation}
                          </div>
                          <Badge className="bg-green-600 text-white font-mono">
                            ROI: {revenue.roi}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </IndustrialPanel>

          </div>

          {/* Action Items */}
          <IndustrialPanel title="IMPLEMENTATION ROADMAP" status="operational" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-steel-300">
                <CardHeader>
                  <CardTitle className="font-mono text-steel-900 flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    IMMEDIATE (0-30 DAYS)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>• Implement pricing adjustments</div>
                    <div>• Launch loyalty program enhancements</div>
                    <div>• Optimize peak hour operations</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-steel-300">
                <CardHeader>
                  <CardTitle className="font-mono text-steel-900 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    SHORT-TERM (1-3 MONTHS)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>• Deploy operational improvements</div>
                    <div>• Launch new service offerings</div>
                    <div>• Implement customer retention programs</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-steel-300">
                <CardHeader>
                  <CardTitle className="font-mono text-steel-900 flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    LONG-TERM (3-6 MONTHS)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>• Scale successful initiatives</div>
                    <div>• Explore additional revenue streams</div>
                    <div>• Monitor and optimize performance</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </IndustrialPanel>

        </>
      )}

    </IndustrialGrid>
  );
}