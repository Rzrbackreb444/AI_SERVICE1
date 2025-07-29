import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DollarSign, TrendingDown, Target, Zap, BarChart3, Lightbulb } from 'lucide-react';

export default function CACAnalysisPage() {
  const { data: analysisData, isLoading: analysisLoading } = useQuery({
    queryKey: ['/api/customer-acquisition/analysis']
  });

  const { data: strategyData, isLoading: strategyLoading } = useQuery({
    queryKey: ['/api/blog-blitz/strategy']
  });

  const { data: breakdownData, isLoading: breakdownLoading } = useQuery({
    queryKey: ['/api/customer-acquisition/breakdown']
  });

  if (analysisLoading || strategyLoading || breakdownLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 rounded w-1/2"></div>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-slate-900">
            Customer Acquisition Cost Reality Check
          </h1>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Why your CAC is $180-220 when you're only paying OpenAI + Replit, plus your secret weapon: the Blog Blitz!
          </p>
        </div>

        {/* Cost Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Operational Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">$85/month</div>
              <p className="text-sm text-slate-500">OpenAI $50 + Replit $35</p>
              <p className="text-xs text-slate-400 mt-1">= $0.85 per customer (100 customers)</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Marketing Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">$220/month</div>
              <p className="text-sm text-slate-500">Facebook + Google ads</p>
              <p className="text-xs text-slate-400 mt-1">This is your real CAC source!</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Blog Blitz CAC
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">$65/customer</div>
              <p className="text-sm text-slate-500">After 6 months SEO content</p>
              <p className="text-xs text-slate-400 mt-1">70% reduction in acquisition cost</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Organic Ultimate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">$15/customer</div>
              <p className="text-sm text-slate-500">65K Facebook + blog traffic</p>
              <p className="text-xs text-slate-400 mt-1">93% cost reduction!</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="breakdown" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="breakdown">Cost Breakdown</TabsTrigger>
            <TabsTrigger value="blog-blitz">Blog Blitz Strategy</TabsTrigger>
            <TabsTrigger value="implementation">Implementation Plan</TabsTrigger>
          </TabsList>

          {/* Cost Breakdown */}
          <TabsContent value="breakdown" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Your Confusion vs Reality */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-red-700 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Your Confusion vs Reality
                  </CardTitle>
                  <CardDescription>Why the numbers seem off</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">What You're Thinking</h4>
                    <p className="text-red-700">{breakdownData?.confusion}</p>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>OpenAI:</span>
                        <span className="font-medium">$50/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Replit:</span>
                        <span className="font-medium">$35/month</span>
                      </div>
                      <div className="flex justify-between text-sm border-t pt-2">
                        <span>Total:</span>
                        <span className="font-bold">$85/month</span>
                      </div>
                      <div className="text-xs text-red-600 italic">
                        Per customer: $0.85 (if you have 100 customers)
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">The Reality</h4>
                    <p className="text-blue-700">{breakdownData?.reality}</p>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Facebook Ads:</span>
                        <span className="font-medium">$120/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Google Ads:</span>
                        <span className="font-medium">$60/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Content Marketing:</span>
                        <span className="font-medium">$40/month</span>
                      </div>
                      <div className="flex justify-between text-sm border-t pt-2">
                        <span>Marketing Total:</span>
                        <span className="font-bold">$220/month</span>
                      </div>
                      <div className="text-xs text-blue-600 italic">
                        To acquire 1 customer per month = $220 CAC
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Operational vs Marketing Costs */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-slate-800">Operational vs Marketing</CardTitle>
                  <CardDescription>The massive difference explained</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Operational Costs</span>
                        <span className="text-sm text-green-600">$0.85 per customer</span>
                      </div>
                      <Progress value={0.4} className="h-2" />
                      <p className="text-xs text-slate-500 mt-1">
                        OpenAI + Replit = almost nothing per customer
                      </p>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Marketing Costs</span>
                        <span className="text-sm text-red-600">$220 per customer</span>
                      </div>
                      <Progress value={100} className="h-2" />
                      <p className="text-xs text-slate-500 mt-1">
                        Facebook + Google ads = where your money goes
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-100 border rounded-lg">
                    <h4 className="font-medium text-slate-800 mb-2">Key Insight</h4>
                    <p className="text-sm text-slate-700">
                      Your platform costs almost nothing to run, but finding customers costs $180-220 each. 
                      That's why the Blog Blitz is your secret weapon!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Blog Blitz Strategy */}
          <TabsContent value="blog-blitz" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-blue-700 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  What is the "Blog Blitz"?
                </CardTitle>
                <CardDescription>Your secret weapon to slash customer acquisition costs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-bold text-blue-800 mb-3">Blog Blitz Definition</h3>
                  <p className="text-blue-700 mb-4">{analysisData?.blogBlitzStrategy?.definition}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-blue-700 mb-2">Strategy</h4>
                      <ul className="space-y-1 text-sm text-blue-600">
                        {analysisData?.blogBlitzStrategy?.implementation?.map((item: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-blue-700 mb-2">Expected Results</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Timeline:</span>
                          <span className="font-medium">{analysisData?.blogBlitzStrategy?.expectedResults?.timeframe}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Traffic Increase:</span>
                          <span className="font-medium text-green-600">{analysisData?.blogBlitzStrategy?.expectedResults?.organicTraffic}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Ad Reduction:</span>
                          <span className="font-medium text-green-600">{analysisData?.blogBlitzStrategy?.expectedResults?.leadGeneration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>CAC Reduction:</span>
                          <span className="font-medium text-green-600">{analysisData?.blogBlitzStrategy?.expectedResults?.costReduction}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* High-Value Keywords */}
                <div>
                  <h3 className="font-bold text-slate-800 mb-4">High-Value Keywords to Target</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {strategyData?.keywordTargets?.map((keyword: any, index: number) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-slate-800">"{keyword.keyword}"</h4>
                          <Badge variant={keyword.difficulty === 'low' ? 'default' : keyword.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                            {keyword.difficulty}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600">{keyword.volume} searches</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Implementation Plan */}
          <TabsContent value="implementation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Monthly Targets */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">6-Month Blog Blitz Plan</CardTitle>
                  <CardDescription>Progressive content generation strategy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {strategyData?.monthlyTargets && Object.entries(strategyData.monthlyTargets).map(([month, target]) => (
                    <div key={month} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold">
                        {month.replace('month', '')}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-700">{target as string}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Expected Outcomes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-purple-700">Expected Outcomes</CardTitle>
                  <CardDescription>What success looks like</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800">Organic Traffic</h4>
                      <div className="text-2xl font-bold text-green-600">{strategyData?.expectedOutcome?.organicTraffic}</div>
                      <p className="text-sm text-green-600">Monthly visitors by month 6</p>
                    </div>
                    
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-800">Lead Conversion</h4>
                      <div className="text-2xl font-bold text-blue-600">{strategyData?.expectedOutcome?.leadConversion}</div>
                      <p className="text-sm text-blue-600">Blog visitors to trial conversion</p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-medium text-purple-800">New Customers</h4>
                      <div className="text-2xl font-bold text-purple-600">{strategyData?.expectedOutcome?.newCustomers}</div>
                      <p className="text-sm text-purple-600">Organic customers annually</p>
                    </div>
                    
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h4 className="font-medium text-yellow-800">Reduced CAC</h4>
                      <div className="text-2xl font-bold text-yellow-600">{strategyData?.expectedOutcome?.reducedCAC}</div>
                      <p className="text-sm text-yellow-600">Through content marketing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="text-slate-800">Immediate Action Plan</CardTitle>
                <CardDescription>Start your Blog Blitz today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Week 1-2: Setup</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Activate automated blog system</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Generate first 10 equipment financing posts</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Set up SEO optimization workflows</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Month 1-3: Scale</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Publish 30-60 posts monthly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Target high-volume keywords</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Monitor organic traffic growth</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Month 4-6: Optimize</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Reduce paid ad spending</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Scale to 90-120 posts monthly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Achieve $65 CAC target</span>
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