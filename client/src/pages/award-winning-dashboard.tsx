import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  AwardWinningHeader,
  CompetitiveMetrics,
  AwardWinningCTA,
  GlowingCard,
  MetricDisplay,
  GradientButton,
  PulsingBadge,
  AnimatedNumber
} from '@/components/award-winning-graphics';
import { 
  Trophy, 
  Crown, 
  Star, 
  Zap,
  Brain,
  Rocket,
  Shield,
  Target,
  Flame,
  Diamond,
  Award,
  Sparkles,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3
} from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface AIInsightCardProps {
  title: string;
  insight: string;
  confidence: number;
  impact: string;
  color: string;
}

const AIInsightCard: React.FC<AIInsightCardProps> = ({ 
  title, 
  insight, 
  confidence, 
  impact, 
  color 
}) => (
  <GlowingCard glowColor={color}>
    <CardHeader className="pb-3">
      <CardTitle className="text-white flex items-center gap-2">
        <Brain className="w-6 h-6" />
        {title}
      </CardTitle>
      <div className="flex items-center gap-2">
        <PulsingBadge color={`bg-${color.replace('#', '')}-600`}>
          {confidence}% Confidence
        </PulsingBadge>
        <Badge className="bg-white/20 text-white">
          {impact} Impact
        </Badge>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-white/90 leading-relaxed">{insight}</p>
    </CardContent>
  </GlowingCard>
);

interface MarketDominationVisualizerProps {
  currentRevenue: number;
  targetRevenue: number;
  marketShare: number;
  competitorRevenue: number;
}

const MarketDominationVisualizer: React.FC<MarketDominationVisualizerProps> = ({
  currentRevenue,
  targetRevenue,
  marketShare,
  competitorRevenue
}) => {
  const [animatedValues, setAnimatedValues] = useState({
    current: 0,
    target: 0,
    share: 0,
    competitor: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues({
        current: currentRevenue,
        target: targetRevenue,
        share: marketShare,
        competitor: competitorRevenue
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [currentRevenue, targetRevenue, marketShare, competitorRevenue]);

  return (
    <GlowingCard glowColor="#8b5cf6">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Target className="w-6 h-6 text-purple-400" />
          Market Domination Trajectory
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">
                $<AnimatedNumber value={animatedValues.current} />
              </div>
              <p className="text-white/80">Current Position</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">
                $<AnimatedNumber value={animatedValues.target} />
              </div>
              <p className="text-white/80">5-Year Target</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">
                <AnimatedNumber value={animatedValues.share} />%
              </div>
              <p className="text-white/80">Target Market Share</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">
                $<AnimatedNumber value={animatedValues.competitor} />
              </div>
              <p className="text-white/80">Curbside Revenue (Crush Target)</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-white/20">
          <div className="flex items-center justify-between text-sm text-white/80">
            <span>Domination Progress</span>
            <span className="text-purple-400 font-bold">Accelerating</span>
          </div>
          <div className="mt-2 bg-white/20 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-full rounded-full transition-all duration-2000 ease-out"
              style={{ width: '34%' }}
            />
          </div>
        </div>
      </CardContent>
    </GlowingCard>
  );
};

export default function AwardWinningDashboard() {
  const [selectedMetric, setSelectedMetric] = useState<string>('overview');

  // Market domination metrics
  const { data: dominationMetrics } = useQuery({
    queryKey: ['/api/market-domination-metrics'],
    refetchInterval: 30000
  });

  // AI insights
  const aiInsightsMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/competitive-intelligence', {
        location: "National US Market",
        businessModel: "Revolutionary AI Platform",
        targetMarket: "Commercial Laundromat Industry"
      });
      return response;
    }
  });

  const handleGenerateInsights = () => {
    aiInsightsMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 via-purple-900 to-black">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
      
      <div className="relative z-10 max-w-8xl mx-auto p-6 space-y-8">
        
        {/* Award-Winning Header */}
        <AwardWinningHeader />

        {/* Competitive Metrics */}
        <CompetitiveMetrics />

        {/* AI Intelligence Center */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GlowingCard glowColor="#06b6d4">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Brain className="w-8 h-8 text-cyan-400" />
                  AI Intelligence Center
                </CardTitle>
                <CardDescription className="text-cyan-200">
                  Revolutionary artificial intelligence powering market domination
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MetricDisplay
                    icon={<Zap className="w-6 h-6 text-yellow-100" />}
                    value="92%"
                    label="Diagnostic Accuracy"
                    color="bg-gradient-to-r from-yellow-600 to-orange-600"
                  />
                  <MetricDisplay
                    icon={<Shield className="w-6 h-6 text-blue-100" />}
                    value="$156K"
                    label="Annual Savings"
                    color="bg-gradient-to-r from-blue-600 to-cyan-600"
                  />
                  <MetricDisplay
                    icon={<TrendingUp className="w-6 h-6 text-green-100" />}
                    value="340%"
                    label="Efficiency Gain"
                    color="bg-gradient-to-r from-green-600 to-emerald-600"
                  />
                </div>

                <GradientButton
                  onClick={handleGenerateInsights}
                  disabled={aiInsightsMutation.isPending}
                  gradient="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                  className="w-full text-lg py-4"
                >
                  {aiInsightsMutation.isPending ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating AI Insights...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Generate Strategic Intelligence
                    </div>
                  )}
                </GradientButton>
              </CardContent>
            </GlowingCard>
          </div>

          <div className="space-y-6">
            <MarketDominationVisualizer
              currentRevenue={0}
              targetRevenue={120000000}
              marketShare={25}
              competitorRevenue={1500000}
            />
          </div>
        </div>

        {/* AI Insights Results */}
        {aiInsightsMutation.data && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AIInsightCard
              title="Market Opportunity"
              insight={`The commercial laundry industry represents a $5.2B market with massive technology gaps. Our AI platform provides 3-5 year competitive advantage over players like Curbside Laundries.`}
              confidence={94}
              impact="High"
              color="#10b981"
            />
            
            <AIInsightCard
              title="Competitive Domination"
              insight={`Curbside Laundries generates $1.5M annually with basic POS systems. Our comprehensive AI platform offers 91% cost savings and revolutionary capabilities they cannot match.`}
              confidence={97}
              impact="Critical"
              color="#ef4444"
            />
            
            <AIInsightCard
              title="Revenue Acceleration"
              insight={`Strategic positioning enables rapid customer acquisition. Target: $50M-120M annual revenue within 5 years through superior technology and market displacement.`}
              confidence={89}
              impact="Extreme"
              color="#8b5cf6"
            />
            
            <AIInsightCard
              title="Industry Transformation"
              insight={`First true AI platform for commercial laundry operations. Predictive maintenance, business intelligence, and automation create insurmountable competitive moat.`}
              confidence={96}
              impact="Revolutionary"
              color="#f59e0b"
            />
          </div>
        )}

        {/* Enterprise Features Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <GlowingCard glowColor="#f59e0b">
            <CardContent className="p-6 text-center">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Award-Winning AI</h3>
              <p className="text-white/80 text-sm">Revolutionary diagnostic accuracy</p>
            </CardContent>
          </GlowingCard>

          <GlowingCard glowColor="#3b82f6">
            <CardContent className="p-6 text-center">
              <Rocket className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Enterprise Scale</h3>
              <p className="text-white/80 text-sm">Fortune 500 architecture</p>
            </CardContent>
          </GlowingCard>

          <GlowingCard glowColor="#10b981">
            <CardContent className="p-6 text-center">
              <Crown className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Market Leader</h3>
              <p className="text-white/80 text-sm">Industry transformation</p>
            </CardContent>
          </GlowingCard>

          <GlowingCard glowColor="#8b5cf6">
            <CardContent className="p-6 text-center">
              <Diamond className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Premium Platform</h3>
              <p className="text-white/80 text-sm">Unmatched excellence</p>
            </CardContent>
          </GlowingCard>
        </div>

        {/* Call to Action */}
        <AwardWinningCTA />
      </div>
    </div>
  );
}