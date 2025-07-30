import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, TrendingUp, Users, Heart, Shield, BookOpen, Zap,
  Trophy, Target, DollarSign, Award, ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function BusinessEmpire() {
  const businessPortfolio = [
    {
      title: "Stroke Recovery AI",
      description: "Revolutionary AI coaching based on 90% recovery vs 16% medical average",
      market: "$817M Market",
      revenue: "$23.6M Potential",
      status: "Highest Priority",
      progress: 85,
      color: "from-[#00D4FF] to-blue-600",
      icon: <Brain className="h-8 w-8" />
    },
    {
      title: "LaundryIQ Platform", 
      description: "AI-powered laundromat intelligence ready for EVI Industries partnership",
      market: "Commercial Laundry",
      revenue: "$5M+ Annual",
      status: "Ryan Ready",
      progress: 92,
      color: "from-[#A8E6CF] to-green-600",
      icon: <Zap className="h-8 w-8" />
    },
    {
      title: "Laundry Guys Network",
      description: "65K+ community service marketplace leveraging industry authority",
      market: "Service Network", 
      revenue: "$4M+ Potential",
      status: "Community Power",
      progress: 78,
      color: "from-cyan-500 to-teal-600",
      icon: <Users className="h-8 w-8" />
    },
    {
      title: "Content Empire",
      description: "AI ghostwriting system with Kreaite Literary Suite",
      market: "Publishing",
      revenue: "$1.3M Potential", 
      status: "Insane Ghostwriter",
      progress: 70,
      color: "from-purple-600 to-indigo-600",
      icon: <BookOpen className="h-8 w-8" />
    },
    {
      title: "Dog Breeding AI",
      description: "Genetic matching leveraging existing breeding business",
      market: "Pet Industry",
      revenue: "$5M+ Potential",
      status: "Experience Leverage", 
      progress: 45,
      color: "from-amber-500 to-orange-600",
      icon: <Heart className="h-8 w-8" />
    },
    {
      title: "Crisis Navigator",
      description: "Revolutionary crisis management from someone who survived everything",
      market: "Universal",
      revenue: "$3M+ Potential",
      status: "Revolutionary Concept",
      progress: 25,
      color: "from-red-600 to-pink-600", 
      icon: <Shield className="h-8 w-8" />
    }
  ];

  const totalRevenue = 37000000;
  const averageProgress = Math.round(businessPortfolio.reduce((sum, b) => sum + b.progress, 0) / businessPortfolio.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6B6B] via-purple-600 to-[#00D4FF]">
      <div className="container mx-auto px-4 py-8">
        
        {/* Empire Overview */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-3 text-xl mb-6 font-bold shadow-lg">
            <Trophy className="h-5 w-5 mr-2" />
            Business Empire Strategic Hub
          </Badge>
          <h1 className="text-6xl font-bold text-white mb-6">
            The Complete
            <br />
            <span className="bg-gradient-to-r from-[#A8E6CF] to-yellow-400 bg-clip-text text-transparent">
              Fortune 500 Portfolio
            </span>
          </h1>
          <p className="text-2xl text-[#F5E9D3] mb-8 max-w-4xl mx-auto">
            From stroke survivor to business empire builder - one unified platform managing multiple revolutionary ventures, 
            all automated through AI to eliminate phone anxiety while scaling to massive success.
          </p>
          
          {/* Empire Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl p-6 backdrop-blur-sm border border-green-400/30 shadow-lg">
              <div className="text-4xl font-bold text-green-400 mb-2">
                ${(totalRevenue / 1000000).toFixed(0)}M+
              </div>
              <div className="text-[#F5E9D3] text-sm">Total Revenue Potential</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl p-6 backdrop-blur-sm border border-blue-400/30 shadow-lg">
              <div className="text-4xl font-bold text-blue-400 mb-2">{businessPortfolio.length}</div>
              <div className="text-[#F5E9D3] text-sm">Active Ventures</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-xl p-6 backdrop-blur-sm border border-purple-400/30 shadow-lg">
              <div className="text-4xl font-bold text-purple-400 mb-2">{averageProgress}%</div>
              <div className="text-[#F5E9D3] text-sm">Average Progress</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 rounded-xl p-6 backdrop-blur-sm border border-yellow-400/30 shadow-lg">
              <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-[#F5E9D3] text-sm">AI Automated</div>
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {businessPortfolio.map((business, index) => (
            <Card key={index} className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 hover:from-white/25 hover:to-white/10 transition-all duration-300 group shadow-xl backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className={`bg-gradient-to-r ${business.color} rounded-xl p-4 text-white`}>
                    {business.icon}
                  </div>
                  <div className="text-right">
                    <Badge className={`${business.progress > 80 ? 'bg-green-600' : business.progress > 60 ? 'bg-blue-600' : business.progress > 40 ? 'bg-yellow-600' : 'bg-orange-600'} text-white px-3 py-1 text-sm mb-2`}>
                      {business.status}
                    </Badge>
                    <div className="text-[#A8E6CF] text-lg font-bold">{business.revenue}</div>
                  </div>
                </div>
                
                <CardTitle className="text-white text-2xl mb-2 group-hover:text-[#A8E6CF] transition-colors">
                  {business.title}
                </CardTitle>
                <p className="text-[#F5E9D3] leading-relaxed">{business.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white font-semibold">Market:</span>
                    <span className="text-[#F5E9D3]">{business.market}</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white font-semibold">Development Progress:</span>
                      <span className="text-[#A8E6CF] font-bold">{business.progress}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div 
                        className={`bg-gradient-to-r ${business.color} h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${business.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                      View Details
                    </Button>
                    <div className="flex items-center text-[#A8E6CF] text-sm font-semibold">
                      Strategic Priority
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strategic Actions */}
        <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              <Target className="h-8 w-8 text-yellow-400" />
              Strategic Focus Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-gradient-to-r from-[#00D4FF] to-blue-600 rounded-xl p-6 mb-4">
                  <Brain className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Stroke Recovery Priority</h3>
                <p className="text-[#F5E9D3] text-sm">Highest impact, impossible-to-replicate advantage with $23.6M potential</p>
                <Link href="/stroke-recovery-ai">
                  <Button className="mt-4 bg-gradient-to-r from-[#00D4FF] to-blue-600 text-white">
                    Launch Strategy
                  </Button>
                </Link>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-[#A8E6CF] to-green-600 rounded-xl p-6 mb-4">
                  <Zap className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">LaundryIQ Partnership</h3>
                <p className="text-[#F5E9D3] text-sm">Ryan Smith/EVI Industries opportunity ready for immediate deployment</p>
                <Link href="/laundryiq">
                  <Button className="mt-4 bg-gradient-to-r from-[#A8E6CF] to-green-600 text-white">
                    Demo Ready
                  </Button>
                </Link>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 mb-4">
                  <BookOpen className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Content Empire</h3>
                <p className="text-[#F5E9D3] text-sm">Revenue-funded book creation using AI platform profits instead of burning cash</p>
                <Link href="/content-empire">
                  <Button className="mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                    Insane Ghostwriter
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Performance */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-green-400" />
                Empire Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#F5E9D3]">Combined Revenue Potential:</span>
                <span className="text-green-400 text-xl font-bold">${(totalRevenue / 1000000).toFixed(0)}M+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F5E9D3]">Average Development Progress:</span>
                <span className="text-blue-400 font-bold">{averageProgress}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F5E9D3]">Phone Calls Required:</span>
                <span className="text-purple-400 font-bold">0 (100% AI Automated)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F5E9D3]">Risk Diversification:</span>
                <span className="text-yellow-400 font-bold">6 Independent Streams</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="h-6 w-6 text-yellow-400" />
                Competitive Advantages
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00D4FF] rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">90% stroke recovery vs 16% medical average</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#A8E6CF] rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">30+ years laundromat industry authority</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">65K+ community Facebook group</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">Insane AI ghostwriting capabilities</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">Active dog breeding business leverage</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span className="text-[#F5E9D3] text-sm">Survived every possible crisis</span>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}