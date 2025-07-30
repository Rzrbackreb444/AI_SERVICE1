import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Brain, Heart, Target, BookOpen, PawPrint, Shield, 
  Wrench, DollarSign, Zap, Trophy, Users, Phone,
  Building, TrendingUp, ArrowRight
} from "lucide-react";

export default function UnifiedHomepage() {
  const businessPortfolio = [
    {
      title: "AI Stroke Recovery Coach",
      description: "Revolutionary recovery platform achieving 90% success vs 16% medical average",
      market: "$817M Market",
      path: "/stroke-recovery-ai",
      icon: <Brain className="h-8 w-8 text-blue-400" />,
      color: "from-blue-600 to-purple-600",
      revenue: "$23.6M Potential",
      status: "Ready to Launch"
    },
    {
      title: "LaundryIQ Platform", 
      description: "Enterprise AI for commercial laundry operations with equipment diagnostics",
      market: "Ryan Smith Partnership",
      path: "/dashboard",
      icon: <Building className="h-8 w-8 text-green-400" />,
      color: "from-green-600 to-blue-600", 
      revenue: "EVI Industries Deal",
      status: "Active Demo"
    },
    {
      title: "AI Breed Optimizer",
      description: "Smart dog breeding with genetic analysis and buyer matching",
      market: "$2.1B + $136B Pet Industry",
      path: "/dog-breeding-ai",
      icon: <PawPrint className="h-8 w-8 text-red-400" />,
      color: "from-red-600 to-pink-600",
      revenue: "$5M+ Potential", 
      status: "Development Ready"
    },
    {
      title: "The Crisis Navigator",
      description: "AI-powered crisis management from someone who survived them all",
      market: "Universal Market",
      path: "/crisis-navigator",
      icon: <Shield className="h-8 w-8 text-yellow-400" />,
      color: "from-yellow-600 to-orange-600",
      revenue: "$3M+ Potential",
      status: "Concept Phase"
    },
    {
      title: "Content Empire",
      description: "6 targeted books funded by AI platform profits instead of burning cash",
      market: "Multiple Audiences",
      path: "/content-empire", 
      icon: <BookOpen className="h-8 w-8 text-purple-400" />,
      color: "from-purple-600 to-blue-600",
      revenue: "$1.3M+ Potential",
      status: "Revenue-Funded Strategy"
    },
    {
      title: "Business Empire Hub",
      description: "Unified management dashboard for all revenue streams and opportunities",
      market: "Fortune 500 Path",
      path: "/business-empire",
      icon: <Trophy className="h-8 w-8 text-gold-400" />,
      color: "from-gold-500 to-yellow-500",
      revenue: "$32M+ Combined",
      status: "Strategic Overview"
    }
  ];

  const totalRevenuePotential = 32000000; // $32M+ combined potential

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-gold-500 to-yellow-500 text-black px-8 py-3 text-xl mb-6 font-bold">
            The Complete Business Empire
          </Badge>
          <h1 className="text-6xl font-bold text-white mb-6">
            Nick's Revolutionary
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI-Powered Portfolio
            </span>
          </h1>
          <p className="text-2xl text-blue-300 mb-8 max-w-4xl mx-auto">
            From stroke survivor to Fortune 500 entrepreneur - one unified platform powering multiple revolutionary businesses, 
            all automated through AI to eliminate phone anxiety while scaling to massive success.
          </p>
          
          {/* Key Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-bold text-green-400 mb-2">
                ${(totalRevenuePotential / 1000000).toFixed(0)}M+
              </div>
              <div className="text-blue-300 text-sm">Combined Revenue Potential</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-bold text-blue-400 mb-2">6</div>
              <div className="text-blue-300 text-sm">Revenue Streams</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-blue-300 text-sm">AI Automated</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-bold text-red-400 mb-2">0</div>
              <div className="text-blue-300 text-sm">Phone Calls Required</div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Link href="/business-empire">
              <Button className="bg-gradient-to-r from-gold-500 to-yellow-500 text-black font-bold px-8 py-4 text-lg hover:from-gold-600 hover:to-yellow-600">
                <Trophy className="h-5 w-5 mr-2" />
                View Complete Empire
              </Button>
            </Link>
            <Link href="/stroke-recovery-ai">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 text-lg">
                <Brain className="h-5 w-5 mr-2" />
                Start With Stroke Recovery
              </Button>
            </Link>
          </div>
        </div>

        {/* Business Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {businessPortfolio.map((business, index) => (
            <Card key={index} className="bg-white/10 border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className={`bg-gradient-to-r ${business.color} rounded-xl p-3`}>
                    {business.icon}
                  </div>
                  <Badge className={`${business.status === 'Ready to Launch' ? 'bg-green-600' : 
                                          business.status === 'Active Demo' ? 'bg-blue-600' :
                                          business.status === 'Development Ready' ? 'bg-orange-600' : 
                                          'bg-gray-600'} text-white`}>
                    {business.status}
                  </Badge>
                </div>
                <CardTitle className="text-white text-xl group-hover:text-blue-300 transition-colors">
                  {business.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-blue-200 text-sm leading-relaxed">
                  {business.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-300 text-sm">Market:</span>
                    <span className="text-white text-sm font-semibold">{business.market}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-green-300 text-sm">Revenue:</span>
                    <span className="text-green-400 text-sm font-semibold">{business.revenue}</span>
                  </div>
                </div>

                <Link href={business.path}>
                  <Button className={`w-full bg-gradient-to-r ${business.color} text-white group-hover:scale-105 transition-transform`}>
                    Explore Platform
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* The Story Behind It All */}
        <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-500/30 mb-16">
          <CardContent className="p-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-6">The Impossible Journey</h2>
              <p className="text-xl text-purple-200 max-w-4xl mx-auto">
                From stroke victim given 16% chance of recovery to AI entrepreneur building a Fortune 500 empire. 
                Every business in this portfolio is powered by real experience, authentic credibility, and revolutionary AI automation.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-red-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-red-400" />
                </div>
                <h3 className="text-white font-bold mb-2">2018: Stroke at 36</h3>
                <p className="text-purple-200 text-sm">Doctors gave 16% chance of meaningful recovery</p>
              </div>
              <div className="text-center">
                <div className="bg-green-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-white font-bold mb-2">2019-2022: 90% Recovery</h3>
                <p className="text-purple-200 text-sm">Self-directed breakthrough methods</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-white font-bold mb-2">2023-2024: AI Mastery</h3>
                <p className="text-purple-200 text-sm">Dedicated years to AI technology</p>
              </div>
              <div className="text-center">
                <div className="bg-gold-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-8 w-8 text-gold-400" />
                </div>
                <h3 className="text-white font-bold mb-2">2025: Empire Launch</h3>
                <p className="text-purple-200 text-sm">Multiple AI-powered businesses</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Access Navigation */}
        <Card className="bg-white/10 border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-center text-2xl">Quick Access to All Platforms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/stroke-recovery-ai">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-blue-600/20">
                  <Brain className="h-4 w-4 mr-2" />
                  Stroke Recovery AI
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-green-600/20">
                  <Building className="h-4 w-4 mr-2" />
                  LaundryIQ Platform
                </Button>
              </Link>
              <Link href="/dog-breeding-ai">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-red-600/20">
                  <PawPrint className="h-4 w-4 mr-2" />
                  Dog Breeding AI
                </Button>
              </Link>
              <Link href="/crisis-navigator">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-yellow-600/20">
                  <Shield className="h-4 w-4 mr-2" />
                  Crisis Navigator
                </Button>
              </Link>
              <Link href="/content-empire">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-purple-600/20">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Content Empire
                </Button>
              </Link>
              <Link href="/business-empire">
                <Button variant="outline" className="w-full text-white border-white/20 hover:bg-gold-600/20">
                  <Trophy className="h-4 w-4 mr-2" />
                  Empire Overview
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}