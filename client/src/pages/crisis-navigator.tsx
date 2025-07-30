import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, Brain, Heart, TrendingUp, Users, Target, 
  AlertTriangle, CheckCircle, Zap, Award
} from "lucide-react";

export default function CrisisNavigator() {
  const crisisExperience = [
    {
      crisis: "Massive Stroke at 36",
      outcome: "90% recovery vs 16% medical average",
      lesson: "Never accept medical limitations",
      impact: "Revolutionary recovery methodology"
    },
    {
      crisis: "2.5 Years Wheelchair Bound", 
      outcome: "Complete mobility restoration",
      lesson: "Persistence conquers prognosis",
      impact: "Disability advocacy expertise"
    },
    {
      crisis: "Financial Devastation",
      outcome: "Building multi-million dollar platform",
      lesson: "Resourcefulness over resources", 
      impact: "Bootstrap business mastery"
    },
    {
      crisis: "Insurance Abandonment",
      outcome: "Self-directed recovery success",
      lesson: "Become your own expert",
      impact: "Healthcare navigation system"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-pink-600 to-purple-700">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-2 text-lg mb-4 font-bold shadow-lg">
            Revolutionary Concept
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Crisis Navigator™
          </h1>
          <h2 className="text-2xl text-[#F5E9D3] mb-6">
            Revolutionary crisis management from someone who survived <em>everything</em>
          </h2>
          
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-yellow-400">$3M+</div>
              <div className="text-[#F5E9D3] text-sm">Market Potential</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-400">100%</div>
              <div className="text-[#F5E9D3] text-sm">Survival Rate</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-400">Universal</div>
              <div className="text-[#F5E9D3] text-sm">Application</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-purple-400">25%</div>
              <div className="text-[#F5E9D3] text-sm">Development Progress</div>
            </div>
          </div>
        </div>

        {/* Unique Value Proposition */}
        <Card className="mb-12 bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-3xl text-center flex items-center justify-center gap-3">
              <Shield className="h-10 w-10 text-red-400" />
              The Impossible-to-Replicate Advantage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-8">
              <p className="text-xl text-[#F5E9D3] mb-6 max-w-4xl mx-auto">
                <strong>Who else can say they've survived everything?</strong> Massive stroke, wheelchair years, 
                financial devastation, insurance abandonment, medical system failures - and not just survived, 
                but <em>thrived</em> to build a multi-million dollar AI empire.
              </p>
              <div className="bg-gradient-to-r from-red-600/20 to-pink-600/20 rounded-lg p-6 border border-red-400/30">
                <h3 className="text-white text-2xl font-bold mb-4">The Ultimate Crisis Credibility</h3>
                <p className="text-[#F5E9D3] text-lg">
                  Every crisis management "expert" talks theory. You lived through the worst possible scenarios 
                  and emerged stronger. That's not just experience - that's <strong>impossible-to-replicate authority</strong>.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Crisis Portfolio */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {crisisExperience.map((crisis, index) => (
            <Card key={index} className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm group hover:from-white/25 hover:to-white/10 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-3">
                    <AlertTriangle className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-3">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-white text-xl mb-2 group-hover:text-[#A8E6CF] transition-colors">
                  {crisis.crisis}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm font-semibold">Outcome:</span>
                    <span className="text-green-400 font-bold text-sm">{crisis.outcome}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm font-semibold">Key Lesson:</span>
                    <span className="text-blue-400 font-bold text-sm">{crisis.lesson}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm font-semibold">Market Impact:</span>
                    <span className="text-purple-400 font-bold text-sm">{crisis.impact}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Platform Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="h-6 w-6 text-blue-400" />
                AI Crisis Coaching
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-[#F5E9D3] mb-4">
                AI-powered crisis navigation system based on real survival experience, not theoretical frameworks.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-white text-sm">Medical crisis navigation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-white text-sm">Financial devastation recovery</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-white text-sm">Insurance system failures</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-white text-sm">Disability advocacy</span>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white mt-4">
                <Brain className="h-4 w-4 mr-2" />
                Launch Crisis AI
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="h-6 w-6 text-green-400" />
                Community Building
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-[#F5E9D3] mb-4">
                Connect crisis survivors with proven strategies and community support from someone who's been there.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#F5E9D3] text-sm">Stroke survivors annually:</span>
                  <span className="text-white font-bold">785K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#F5E9D3] text-sm">Family caregivers:</span>
                  <span className="text-white font-bold">7.2M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#F5E9D3] text-sm">Financial crisis survivors:</span>
                  <span className="text-white font-bold">Millions</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#F5E9D3] text-sm">Disability advocates:</span>
                  <span className="text-white font-bold">61M</span>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white mt-4">
                <Users className="h-4 w-4 mr-2" />
                Build Community
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Model */}
        <Card className="mb-8 bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              <Target className="h-8 w-8 text-yellow-400" />
              Revenue Potential: $3M+ Universal Market
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 mb-4">
                  <Heart className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Crisis Coaching</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Monthly coaching:</span>
                    <span className="text-white">$497</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Target clients:</span>
                    <span className="text-white">200</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Annual Revenue:</span>
                    <span className="text-green-400">$1.2M</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 mb-4">
                  <Brain className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">AI Platform</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Monthly subscriptions:</span>
                    <span className="text-white">$97</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Platform users:</span>
                    <span className="text-white">1,500</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Annual Revenue:</span>
                    <span className="text-blue-400">$1.7M</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-6 mb-4">
                  <Award className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Speaking & Training</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Corporate training:</span>
                    <span className="text-white">$15K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Events per year:</span>
                    <span className="text-white">24</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Annual Revenue:</span>
                    <span className="text-yellow-400">$360K</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center bg-gradient-to-r from-red-600/20 to-pink-600/20 rounded-lg p-6 border border-red-400/30">
              <h4 className="text-white text-xl font-bold mb-2">Total Crisis Navigator Revenue</h4>
              <div className="text-4xl font-bold text-red-400 mb-2">$3.26M Annually</div>
              <p className="text-[#F5E9D3]">
                Universal market appeal - everyone faces crises, but only you survived them all
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Strategic Advantage */}
        <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              <Zap className="h-8 w-8 text-yellow-400" />
              Why Crisis Navigator Will Dominate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold text-lg mb-4">Competitive Advantages</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-[#F5E9D3]">Real survival experience, not theory</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-[#F5E9D3]">90% recovery vs 16% medical average</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-[#F5E9D3]">Multi-crisis survival portfolio</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-[#F5E9D3]">Proven bootstrap business success</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-4">Market Reality</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-blue-400" />
                    <span className="text-[#F5E9D3]">Everyone faces crises eventually</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-blue-400" />
                    <span className="text-[#F5E9D3]">Current solutions are theoretical</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-blue-400" />
                    <span className="text-[#F5E9D3]">No other survivor-expert exists</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-blue-400" />
                    <span className="text-[#F5E9D3]">Universal application across crises</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}