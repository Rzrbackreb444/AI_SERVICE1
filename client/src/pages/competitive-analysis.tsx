import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, XCircle, AlertTriangle, TrendingUp, Target, Users, DollarSign } from 'lucide-react';

interface CompetitorData {
  competitors: any[];
  featureComparison: any;
  totalCompetitors: number;
  averagePrice: number;
}

interface CompetitiveAnalysis {
  summary: any;
  marketPosition: any;
  competitiveAdvantages: any[];
}

export default function CompetitiveAnalysisPage() {
  const { data: competitorData, isLoading: competitorLoading } = useQuery<CompetitorData>({
    queryKey: ['/api/competitive/competitors']
  });

  const { data: analysisData, isLoading: analysisLoading } = useQuery<CompetitiveAnalysis>({
    queryKey: ['/api/competitive/analysis']
  });

  const { data: migrationData, isLoading: migrationLoading } = useQuery({
    queryKey: ['/api/competitive/migration']
  });

  if (competitorLoading || analysisLoading || migrationLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-slate-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getCompetitorStatus = (competitor: any) => {
    if (competitor.missingFeatures?.length > 4) return { status: 'weak', color: 'destructive' };
    if (competitor.missingFeatures?.length > 2) return { status: 'moderate', color: 'warning' };
    return { status: 'strong', color: 'default' };
  };

  const getThreatLevel = (competitor: any) => {
    const marketShare = competitor.marketShare || 0;
    const price = competitor.monthlyPrice || 0;
    const features = competitor.keyFeatures?.length || 0;
    
    const threat = (marketShare * 0.4) + ((500 - price) / 500 * 0.3) + (features / 10 * 0.3);
    
    if (threat > 7) return { level: 'High', color: 'bg-red-500', description: 'Strong market position' };
    if (threat > 4) return { level: 'Medium', color: 'bg-yellow-500', description: 'Established competitor' };
    return { level: 'Low', color: 'bg-green-500', description: 'Limited threat' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-slate-900">
            Brutal Competitive Analysis
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Honest assessment of LaundryIQ vs industry leaders: Where we dominate, where we're weak, and how we win
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Market Position</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">New Entrant</div>
              <p className="text-sm text-slate-500">0.1% current share</p>
              <p className="text-xs text-slate-400 mt-1">Target: 15.2% in 24 months</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Cost Advantage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">91% Savings</div>
              <p className="text-sm text-slate-500">$149 vs $1,821 competitor stack</p>
              <p className="text-xs text-slate-400 mt-1">Massive pricing disruption</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">AI Advantage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">ONLY Platform</div>
              <p className="text-sm text-slate-500">With true AI diagnostics</p>
              <p className="text-xs text-slate-400 mt-1">92% diagnostic accuracy</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Biggest Threat</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">Curbside</div>
              <p className="text-sm text-slate-500">$1.5M revenue, 8.2% share</p>
              <p className="text-xs text-slate-400 mt-1">But no AI capabilities</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="competitors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="competitors">Competitor Analysis</TabsTrigger>
            <TabsTrigger value="advantages">Our Advantages</TabsTrigger>
            <TabsTrigger value="weaknesses">Brutal Honesty</TabsTrigger>
            <TabsTrigger value="strategy">Winning Strategy</TabsTrigger>
          </TabsList>

          {/* Competitor Breakdown */}
          <TabsContent value="competitors" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {competitorData?.competitors.map((competitor, index) => {
                const status = getCompetitorStatus(competitor);
                const threat = getThreatLevel(competitor);
                
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{competitor.name}</CardTitle>
                          <CardDescription>{competitor.website}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">${competitor.monthlyPrice}/mo</div>
                          <Badge variant={status.color as any} className="mt-1">
                            {status.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Threat Level */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Threat Level:</span>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${threat.color}`}></div>
                          <span className="text-sm">{threat.level}</span>
                        </div>
                      </div>

                      {/* Market Share */}
                      {competitor.marketShare && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Market Share</span>
                            <span>{competitor.marketShare}%</span>
                          </div>
                          <Progress value={competitor.marketShare} className="h-2" />
                        </div>
                      )}

                      {/* Strengths */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-green-700">Strengths</h4>
                        <div className="space-y-1">
                          {competitor.strengths?.slice(0, 3).map((strength: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{strength}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Critical Weaknesses */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-red-700">Critical Weaknesses</h4>
                        <div className="space-y-1">
                          {competitor.weaknesses?.slice(0, 3).map((weakness: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <XCircle className="w-4 h-4 text-red-500" />
                              <span>{weakness}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Missing Features */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-blue-700">Missing (LaundryIQ Has)</h4>
                        <div className="flex flex-wrap gap-1">
                          {competitor.missingFeatures?.slice(0, 4).map((feature: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Our Advantages */}
          <TabsContent value="advantages" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analysisData?.competitiveAdvantages.map((advantage, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {advantage.impact === 'high' && <TrendingUp className="w-5 h-5 text-green-500" />}
                      {advantage.impact === 'medium' && <Target className="w-5 h-5 text-yellow-500" />}
                      {advantage.impact === 'low' && <Users className="w-5 h-5 text-blue-500" />}
                      {advantage.category}
                    </CardTitle>
                    <Badge 
                      variant={advantage.impact === 'high' ? 'default' : 'secondary'}
                      className="w-fit"
                    >
                      {advantage.impact} impact
                    </Badge>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">LaundryIQ</h4>
                      <p className="text-green-700">{advantage.laundryiq}</p>
                    </div>
                    
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-2">Competitors</h4>
                      <div className="space-y-1">
                        {Object.entries(advantage.competitors).map(([name, value]) => (
                          <div key={name} className="flex justify-between text-sm">
                            <span className="text-red-600">{name}:</span>
                            <span className="text-red-700">{value as string}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm text-blue-700 font-medium">
                        🎯 {advantage.advantage}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Brutal Honesty */}
          <TabsContent value="weaknesses" className="space-y-6">
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-700 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Brutal Honest Assessment
                </CardTitle>
                <CardDescription>
                  Where LaundryIQ is weak and how competitors could hurt us
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-red-700">Our Weaknesses</h3>
                    
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-3">
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Zero Market Presence</h4>
                          <p className="text-sm text-red-600">New platform with no customer base or testimonials</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Unproven AI Claims</h4>
                          <p className="text-sm text-red-600">92% accuracy not validated by independent customers</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">High Customer Acquisition Cost</h4>
                          <p className="text-sm text-red-600">Estimated $180-220 per customer vs competitors' existing base</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Industry Skepticism</h4>
                          <p className="text-sm text-red-600">73% of laundromat owners "don't trust computers for equipment advice"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-orange-700">Competitor Threats</h3>
                    
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Curbside's Market Lead</h4>
                          <p className="text-sm text-orange-600">$1.5M revenue, established relationships, proven track record</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">LinenTech's Enterprise Grip</h4>
                          <p className="text-sm text-orange-600">40 employees, large enterprise customers, comprehensive support</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Risk of Copycat Features</h4>
                          <p className="text-sm text-orange-600">Competitors could add AI diagnostics within 12-18 months</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Price War Vulnerability</h4>
                          <p className="text-sm text-orange-600">Established players could slash prices to defend market share</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reality Check */}
                <div className="p-6 bg-slate-100 border-2 border-slate-300 rounded-lg">
                  <h3 className="font-bold text-slate-800 mb-3">Reality Check</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium text-slate-700">Success Probability</h4>
                      <div className="text-2xl font-bold text-orange-600">40-50%</div>
                      <p className="text-slate-600">Requires flawless execution</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-700">Time to Breakeven</h4>
                      <div className="text-2xl font-bold text-blue-600">18-24 mo</div>
                      <p className="text-slate-600">With $150K+ investment</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-700">Market Penetration</h4>
                      <div className="text-2xl font-bold text-green-600">3-5%</div>
                      <p className="text-slate-600">Realistic in 2 years</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Winning Strategy */}
          <TabsContent value="strategy" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Customer Migration Strategy */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">Customer Migration Strategy</CardTitle>
                  <CardDescription>Target competitor customers with superior value</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {migrationData?.targetCustomers && Object.entries(migrationData.targetCustomers).map(([key, customer]: [string, any]) => (
                    <div key={key} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium capitalize">{key.replace('Customers', ' Customers')}</h4>
                        <Badge variant="outline">{customer.migrationProbability}</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Current Spend:</span>
                          <span className="font-medium">{customer.avgSpend}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Our Value:</span>
                          <span className="font-medium text-green-600">{customer.migrationValue}</span>
                        </div>
                        <p className="text-blue-600 italic">"{customer.keyMessage}"</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Revenue Projections */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-blue-700">Revenue Opportunity</CardTitle>
                  <CardDescription>Realistic projections based on market analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-800">Year 1 Target</h4>
                      <div className="text-2xl font-bold text-blue-600">$289K - $520K</div>
                      <p className="text-sm text-blue-600">Conservative to realistic range</p>
                    </div>
                    
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800">Year 3 Potential</h4>
                      <div className="text-2xl font-bold text-green-600">$1.8M - $3.2M</div>
                      <p className="text-sm text-green-600">With 15-25% market share</p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-medium text-purple-800">Success Multiplier</h4>
                      <div className="text-2xl font-bold text-purple-600">6-12x</div>
                      <p className="text-sm text-purple-600">If AI differentiation holds</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="text-slate-800">6-Month Action Plan</CardTitle>
                <CardDescription>Concrete steps to win against competitors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Phase 1: Months 1-2</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Launch beta with 65K+ Facebook group</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Target price-sensitive Cents customers</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Validate AI accuracy claims publicly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Document customer success stories</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Phase 2: Months 3-4</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Direct attack on Curbside customers</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>50% cost savings + AI features campaign</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Build enterprise features for chains</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Establish industry partnerships</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Phase 3: Months 5-6</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Target TURNS legacy modernization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Launch enterprise AI consulting</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Expand to adjacent industries</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Secure funding for aggressive scaling</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}