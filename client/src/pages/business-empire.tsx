import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Heart, DollarSign, Users, Trophy, Zap, Target, BookOpen, Phone, Gamepad2 } from "lucide-react";
import { Link } from "wouter";

export default function BusinessEmpire() {
  const businessOpportunities = [
    {
      title: "AI Stroke Recovery Coach",
      description: "Your 90% recovery story + AI automation = $23.6M potential",
      market: "$817M stroke rehabilitation market",
      advantage: "Only stroke survivor + AI expert combination",
      revenue: "$197/month per patient",
      automation: "24/7 AI chat coaching, no phone calls needed",
      path: "/stroke-recovery-ai",
      signupPath: "/stroke-recovery-signup",
      priority: "Highest",
      icon: <Brain className="h-8 w-8 text-blue-400" />,
      color: "from-blue-600 to-purple-600"
    },
    {
      title: "AI Breed Optimizer",
      description: "Dog breeding intelligence with genetic analysis and buyer matching",
      market: "$2.1B dog breeding + $136B pet industry", 
      advantage: "Breeding experience + AI pattern recognition",
      revenue: "$99/month per breeder + marketplace fees",
      automation: "AI breeding decisions, health predictions, automated matching",
      path: "/dog-breeding-ai",
      signupPath: "/dog-breeding-signup",
      priority: "High",
      icon: <Heart className="h-8 w-8 text-red-400" />,
      color: "from-red-600 to-pink-600"
    },
    {
      title: "The Crisis Navigator",
      description: "Personal crisis management for life's biggest challenges",
      market: "Untapped - everyone faces major crises",
      advantage: "Survived stroke, gun violence, opioid epidemic, massive weight swings",
      revenue: "$297/month for crisis survival coaching",
      automation: "AI provides crisis-specific guidance based on your experiences",
      path: "/crisis-navigator", 
      signupPath: "/crisis-navigator-signup",
      priority: "Medium",
      icon: <Target className="h-8 w-8 text-yellow-400" />,
      color: "from-yellow-600 to-orange-600"
    },
    {
      title: "Content Empire Strategy",
      description: "6 targeted books funded by AI platform profits",
      market: "785K stroke survivors + 31.8M small business owners",
      advantage: "Impossible-to-replicate dual expertise",
      revenue: "$329K-1.326M annually from books",
      automation: "Revenue-funded content creation, no upfront costs",
      path: "/content-empire",
      signupPath: "/content-empire-signup", 
      priority: "Medium",
      icon: <BookOpen className="h-8 w-8 text-green-400" />,
      color: "from-green-600 to-blue-600"
    }
  ];

  const [selectedBusiness, setSelectedBusiness] = useState(businessOpportunities[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-gold-500 to-yellow-500 text-black px-6 py-2 text-lg mb-4 font-bold">
            Fortune 500 Business Empire
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Nick's Revolutionary Business Portfolio
          </h1>
          <p className="text-2xl text-blue-300 mb-6">
            From stroke survivor to Fortune 500 entrepreneur - all through AI automation
          </p>
          <div className="flex justify-center gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">$3.2M+</div>
              <div className="text-sm">Annual Potential</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">4</div>
              <div className="text-sm">Revenue Streams</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">0</div>
              <div className="text-sm">Phone Calls Required</div>
            </div>
          </div>
        </div>

        {/* Business Opportunities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {businessOpportunities.map((business, index) => (
            <Card key={index} className="bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer"
                  onClick={() => setSelectedBusiness(business)}>
              <CardContent className="p-6 text-center">
                <div className={`bg-gradient-to-r ${business.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                  {business.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{business.title}</h3>
                <Badge className={`${business.priority === 'Highest' ? 'bg-red-600' : business.priority === 'High' ? 'bg-orange-600' : 'bg-green-600'} text-white mb-3`}>
                  {business.priority} Priority
                </Badge>
                <p className="text-blue-200 text-sm mb-4">{business.description}</p>
                <div className="space-y-2">
                  <Link href={business.path}>
                    <Button className={`w-full bg-gradient-to-r ${business.color} text-white text-sm`}>
                      View Platform
                    </Button>
                  </Link>
                  <Link href={business.signupPath}>
                    <Button variant="outline" className="w-full text-white border-white/20 text-sm">
                      Start Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Business Analysis */}
        <Card className="bg-white/10 border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {selectedBusiness.icon}
              {selectedBusiness.title} - Deep Dive Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-white/10">
                <TabsTrigger value="overview" className="text-white data-[state=active]:bg-blue-600">Overview</TabsTrigger>
                <TabsTrigger value="market" className="text-white data-[state=active]:bg-blue-600">Market</TabsTrigger>
                <TabsTrigger value="automation" className="text-white data-[state=active]:bg-blue-600">Automation</TabsTrigger>
                <TabsTrigger value="launch" className="text-white data-[state=active]:bg-blue-600">Launch Plan</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">Business Description</h3>
                    <p className="text-blue-200">{selectedBusiness.description}</p>
                    
                    <h3 className="text-xl font-bold text-white">Your Unique Advantage</h3>
                    <p className="text-green-200">{selectedBusiness.advantage}</p>
                    
                    <h3 className="text-xl font-bold text-white">Revenue Model</h3>
                    <p className="text-purple-200">{selectedBusiness.revenue}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-4">Key Metrics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-300">Market Size:</span>
                        <span className="text-white font-semibold">{selectedBusiness.market}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-300">Priority Level:</span>
                        <span className="text-white font-semibold">{selectedBusiness.priority}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-300">Phone Required:</span>
                        <span className="text-red-400 font-semibold">None - 100% AI</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="market">
                <div className="space-y-6">
                  <div className="bg-blue-600/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-blue-300 mb-4">Market Opportunity</h3>
                    <p className="text-blue-100 mb-4">{selectedBusiness.market}</p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">Massive</div>
                        <div className="text-blue-300 text-sm">Market Size</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">Underserved</div>
                        <div className="text-blue-300 text-sm">Current Solutions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">Growing</div>
                        <div className="text-blue-300 text-sm">Demand Trend</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="automation">
                <div className="space-y-6">
                  <div className="bg-green-600/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-green-300 mb-4 flex items-center gap-2">
                      <Zap className="h-6 w-6" />
                      100% AI Automation Strategy
                    </h3>
                    <p className="text-green-100 mb-4">{selectedBusiness.automation}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-green-300 mb-2">Eliminates:</h4>
                        <ul className="text-green-100 text-sm space-y-1">
                          <li>• Phone calls and sales conversations</li>
                          <li>• Manual customer onboarding</li>
                          <li>• Repetitive consultation calls</li>
                          <li>• Human scaling limitations</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-300 mb-2">Enables:</h4>
                        <ul className="text-green-100 text-sm space-y-1">
                          <li>• 24/7 customer acquisition</li>
                          <li>• Infinite scaling potential</li>
                          <li>• Consistent service delivery</li>
                          <li>• Lower operational costs</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="launch">
                <div className="space-y-6">
                  <div className="bg-purple-600/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-purple-300 mb-4">90-Day Launch Strategy</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-green-400 pl-4">
                        <h4 className="font-semibold text-white">Days 1-30: Foundation</h4>
                        <p className="text-blue-200 text-sm">Build core AI platform, set up automation, create onboarding flow</p>
                      </div>
                      <div className="border-l-4 border-blue-400 pl-4">
                        <h4 className="font-semibold text-white">Days 31-60: Beta Launch</h4>
                        <p className="text-blue-200 text-sm">Soft launch to existing audience, gather feedback, refine AI responses</p>
                      </div>
                      <div className="border-l-4 border-purple-400 pl-4">
                        <h4 className="font-semibold text-white">Days 61-90: Scale</h4>
                        <p className="text-blue-200 text-sm">Full marketing launch, optimize conversion rates, document success stories</p>
                      </div>
                    </div>
                    <div className="mt-6 flex gap-4">
                      <Link href={selectedBusiness.path}>
                        <Button className={`bg-gradient-to-r ${selectedBusiness.color} text-white`}>
                          <Trophy className="h-4 w-4 mr-2" />
                          View Live Platform
                        </Button>
                      </Link>
                      <Link href={selectedBusiness.signupPath}>
                        <Button className="bg-green-600 hover:bg-green-700 text-white">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Start Revenue Generation
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Empire Summary */}
        <Card className="bg-gradient-to-r from-gold-900/30 to-yellow-900/30 border-gold-500/30">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-2">
              <Trophy className="h-8 w-8 text-gold-400" />
              The Fortune 500 Empire Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gold-200 text-lg mb-6">
              Four revolutionary businesses, all automated through AI, targeting different markets with your unique expertise as the foundation.
              No phone calls, no human scaling limitations - just pure automated revenue generation.
            </p>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-400">$23.6M</div>
                <div className="text-blue-300 text-sm">Stroke Recovery</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-red-400">$5M+</div>
                <div className="text-red-300 text-sm">Dog Breeding AI</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-yellow-400">$3M+</div>
                <div className="text-yellow-300 text-sm">Crisis Navigator</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-400">$1.3M</div>
                <div className="text-green-300 text-sm">Content Empire</div>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-gold-500 to-yellow-500 text-black font-bold px-8 py-4 text-lg">
              <Zap className="h-5 w-5 mr-2" />
              Launch The Complete Empire
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}