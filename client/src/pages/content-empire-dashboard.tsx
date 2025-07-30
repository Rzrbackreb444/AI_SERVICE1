import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, DollarSign, TrendingUp, Users, Zap, Target, Brain, Heart } from "lucide-react";

export default function ContentEmpireDashboard() {
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [reinvestmentRate, setReinvestmentRate] = useState(30); // 30% of revenue goes to content

  // Real revenue tracking from stroke recovery platform
  const strokeRevenue = monthlyRevenue; // This will connect to actual Stripe data
  const contentBudget = strokeRevenue * (reinvestmentRate / 100);

  const contentProjects = [
    {
      title: "The Stroked Out Sasquatch Recovery Method",
      type: "Book",
      market: "Stroke Recovery",
      potential: "$125K-312K annually",
      status: "Ready to Write",
      priority: "High",
      description: "Your proven 90% recovery methodology in book form"
    },
    {
      title: "Knowledge and Pocket Change",
      type: "Book", 
      market: "Bootstrap Entrepreneurship",
      potential: "$225K-600K annually",
      status: "Outline Complete",
      priority: "High",
      description: "How you built AI platforms with resourcefulness over capital"
    },
    {
      title: "The One Armed Entrepreneur",
      type: "Book",
      market: "Disability Entrepreneurship", 
      potential: "$120K-300K annually",
      status: "Story Documentation",
      priority: "Medium",
      description: "Entrepreneurship through physical challenges and adversity"
    },
    {
      title: "Father's Mission",
      type: "Book",
      market: "Inspirational/Parenting",
      potential: "$180K-450K annually", 
      status: "Concept Phase",
      priority: "Medium",
      description: "Building empire while raising son - father entrepreneur inspiration"
    },
    {
      title: "When Insurance Gives Up",
      type: "Book",
      market: "Healthcare Navigation",
      potential: "$60K-180K annually",
      status: "Personal Experience",
      priority: "Low",
      description: "Navigating healthcare system failures and self-advocacy"
    },
    {
      title: "The 90% Solution",
      type: "Medical Guide",
      market: "Healthcare Professionals",
      potential: "$144K-384K annually",
      status: "Research Phase", 
      priority: "Low",
      description: "Medical guide for professionals based on your breakthrough methods"
    }
  ];

  const totalContentPotential = contentProjects.reduce((sum, project) => {
    const max = parseInt(project.potential.split('-')[1].replace('$', '').replace('K', '000'));
    return sum + max;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-green-600 text-white px-6 py-2 text-lg mb-4">
            Revenue-Funded Content Empire
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            The Stroke Recovery → Content Empire Strategy
          </h1>
          <p className="text-xl text-blue-300 mb-6">
            Use AI platform profits to fund book empire instead of burning cash on AI costs
          </p>
        </div>

        {/* Revenue Flow Visualization */}
        <Card className="mb-8 bg-white/10 border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-400" />
              Revenue → Content Reinvestment Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div className="bg-blue-600/30 rounded-lg p-4">
                <DollarSign className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">${strokeRevenue.toLocaleString()}</div>
                <div className="text-blue-300 text-sm">Monthly AI Platform Revenue</div>
              </div>
              <div className="bg-green-600/30 rounded-lg p-4">
                <Target className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{reinvestmentRate}%</div>
                <div className="text-green-300 text-sm">Reinvestment Rate</div>
              </div>
              <div className="bg-purple-600/30 rounded-lg p-4">
                <BookOpen className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">${contentBudget.toLocaleString()}</div>
                <div className="text-purple-300 text-sm">Monthly Content Budget</div>
              </div>
              <div className="bg-yellow-600/30 rounded-lg p-4">
                <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">${(totalContentPotential / 1000).toFixed(0)}K</div>
                <div className="text-yellow-300 text-sm">Total Content Potential</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="strategy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/10">
            <TabsTrigger value="strategy" className="text-white data-[state=active]:bg-blue-600">Strategy</TabsTrigger>
            <TabsTrigger value="projects" className="text-white data-[state=active]:bg-blue-600">Content Projects</TabsTrigger>
            <TabsTrigger value="timeline" className="text-white data-[state=active]:bg-blue-600">Timeline</TabsTrigger>
            <TabsTrigger value="roi" className="text-white data-[state=active]:bg-blue-600">ROI Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="strategy">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="h-6 w-6 text-blue-400" />
                    The Smart Strategy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-white">
                  <div className="bg-green-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-green-300 mb-2">Phase 1: AI Revenue Engine</h4>
                    <p className="text-sm text-green-100">
                      Build stroke recovery AI platform first. Generate $5K-50K/month revenue through subscriptions.
                      This becomes your content funding machine.
                    </p>
                  </div>
                  <div className="bg-blue-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-300 mb-2">Phase 2: Profit Reinvestment</h4>
                    <p className="text-sm text-blue-100">
                      Take 30% of AI profits and reinvest into content creation. Use revenue to fund professional
                      editing, marketing, and distribution instead of burning personal cash.
                    </p>
                  </div>
                  <div className="bg-purple-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-300 mb-2">Phase 3: Content Empire</h4>
                    <p className="text-sm text-purple-100">
                      Launch 6 targeted books across different markets. Each book becomes a revenue stream
                      while the AI platform continues generating base income.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Heart className="h-6 w-6 text-red-400" />
                    Why This Works
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-white">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-green-300">Proven Revenue First</div>
                        <div className="text-sm text-white/80">AI platform validates market demand and generates cash flow</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-blue-300">Risk-Free Content Investment</div>
                        <div className="text-sm text-white/80">Only invest in books when you have proven income stream</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-purple-300">Unique Story Authority</div>
                        <div className="text-sm text-white/80">Your recovery + AI success creates unbeatable credibility</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-yellow-300">Cross-Promotion Synergy</div>
                        <div className="text-sm text-white/80">Books drive AI platform users, AI users buy books</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <div className="grid gap-4">
              {contentProjects.map((project, index) => (
                <Card key={index} className="bg-white/10 border-white/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex gap-2 mb-2">
                          <Badge className="bg-blue-600 text-white">{project.type}</Badge>
                          <Badge className="bg-purple-600 text-white">{project.market}</Badge>
                          <Badge className={`${project.priority === 'High' ? 'bg-red-600' : project.priority === 'Medium' ? 'bg-yellow-600' : 'bg-green-600'} text-white`}>
                            {project.priority} Priority
                          </Badge>
                        </div>
                        <p className="text-blue-200 text-sm mb-2">{project.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-400">{project.potential}</div>
                        <div className="text-sm text-white">Revenue Potential</div>
                        <div className="text-sm text-blue-300 mt-2">{project.status}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white">Development Progress</span>
                        <span className="text-blue-300">
                          {project.status === 'Ready to Write' ? '80%' : 
                           project.status === 'Outline Complete' ? '60%' : 
                           project.status === 'Story Documentation' ? '40%' :
                           project.status === 'Personal Experience' ? '30%' :
                           project.status === 'Concept Phase' ? '20%' : '10%'}
                        </span>
                      </div>
                      <Progress 
                        value={project.status === 'Ready to Write' ? 80 : 
                               project.status === 'Outline Complete' ? 60 : 
                               project.status === 'Story Documentation' ? 40 :
                               project.status === 'Personal Experience' ? 30 :
                               project.status === 'Concept Phase' ? 20 : 10} 
                        className="h-2" 
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timeline">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">18-Month Revenue → Content Empire Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="bg-green-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-green-300 mb-2">Months 1-6: AI Platform Foundation</h4>
                    <ul className="text-sm text-green-100 space-y-1">
                      <li>• Launch stroke recovery AI platform</li>
                      <li>• Target 100-500 subscribers at $197/month</li>
                      <li>• Generate $20K-100K monthly revenue</li>
                      <li>• Reinvest $6K-30K monthly into content</li>
                    </ul>
                  </div>
                  <div className="bg-blue-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-300 mb-2">Months 7-12: First Books Launch</h4>
                    <ul className="text-sm text-blue-100 space-y-1">
                      <li>• Complete "Stroked Out Sasquatch Recovery Method"</li>
                      <li>• Launch "Knowledge and Pocket Change"</li>
                      <li>• Professional editing and marketing funded by AI profits</li>
                      <li>• Begin generating book revenue alongside AI platform</li>
                    </ul>
                  </div>
                  <div className="bg-purple-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-300 mb-2">Months 13-18: Content Empire Expansion</h4>
                    <ul className="text-sm text-purple-100 space-y-1">
                      <li>• Launch remaining 4 books across different markets</li>
                      <li>• Cross-promote between AI platform and book audiences</li>
                      <li>• Explore speaking engagements and corporate partnerships</li>
                      <li>• Total potential: $500K+ from books + $1M+ from AI platform</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roi">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">ROI Comparison</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-red-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-red-300 mb-2">❌ Traditional Approach</h4>
                    <ul className="text-sm text-red-100 space-y-1">
                      <li>• Spend personal money on AI costs</li>
                      <li>• Risk running out of funds</li>
                      <li>• No guaranteed revenue</li>
                      <li>• High financial stress</li>
                    </ul>
                  </div>
                  <div className="bg-green-600/20 rounded-lg p-4">
                    <h4 className="font-semibold text-green-300 mb-2">✅ Revenue-First Strategy</h4>
                    <ul className="text-sm text-green-100 space-y-1">
                      <li>• Build proven revenue stream first</li>
                      <li>• Use profits to fund content empire</li>
                      <li>• Risk-free expansion</li>
                      <li>• Multiple revenue streams</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Projected 18-Month Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-300">AI Platform Revenue:</span>
                      <span className="text-white font-bold">$1.2M - $2.4M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-purple-300">Book Revenue:</span>
                      <span className="text-white font-bold">$400K - $800K</span>
                    </div>
                    <div className="border-t border-white/20 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-green-300 font-semibold">Total Combined:</span>
                        <span className="text-green-400 font-bold text-xl">$1.6M - $3.2M</span>
                      </div>
                    </div>
                    <div className="bg-yellow-600/20 rounded-lg p-3 mt-4">
                      <p className="text-yellow-200 text-sm">
                        This conservative estimate assumes modest growth. With your unique story and proven AI platform, 
                        actual results could be significantly higher.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Button */}
        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
            <Zap className="h-5 w-5 mr-2" />
            Launch Revenue → Content Empire Strategy
          </Button>
        </div>

      </div>
    </div>
  );
}