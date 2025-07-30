import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Building2, Users, TrendingUp, Award, Heart, Brain,
  Target, Lightbulb, Shield, Zap, Star, CheckCircle,
  ArrowRight, MessageCircle, Facebook, Mail
} from 'lucide-react';
import nickKremersPhoto from "@assets/460672100_531600456183583_4302237929172513944_n_1753613127753.jpg";

export default function About() {
  const stats = [
    { icon: <Building2 className="w-6 h-6" />, label: "Locations Served", value: "800+" },
    { icon: <Users className="w-6 h-6" />, label: "Business Owners", value: "65,000+" },
    { icon: <TrendingUp className="w-6 h-6" />, label: "Revenue Generated", value: "$127M+" },
    { icon: <Award className="w-6 h-6" />, label: "Years Industry Focus", value: "30+" }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Breaking Stereotypes",
      description: "Challenging the 'grandfather's floppy disc attitude' and proving that modern technology transforms traditional businesses."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation Leadership", 
      description: "Pioneering AI solutions that make laundromat ownership profitable, predictable, and automated."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Industry Trust",
      description: "Building on 30 years of credibility and authentic relationships with laundromat owners nationwide."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Next Generation",
      description: "Ushering in a new era of tech-savvy owners who embrace AI for competitive advantage and freedom."
    }
  ];

  const journey = [
    {
      phase: "Foundation",
      years: "1995-2018", 
      title: "Industry Immersion",
      description: "Built deep relationships across the commercial laundry industry, understanding every pain point and opportunity from the ground up."
    },
    {
      phase: "Catalyst",
      years: "2018",
      title: "Life-Changing Perspective", 
      description: "A stroke at 36 provided unexpected clarity - leveraging enhanced pattern recognition to identify what the industry truly needed."
    },
    {
      phase: "Innovation",
      years: "2019-2022",
      title: "AI Development",
      description: "Dedicated years to mastering artificial intelligence applications, developing proprietary solutions addressing real operational challenges."
    },
    {
      phase: "Revolution", 
      years: "2023-2025",
      title: "LaundryIQ Platform",
      description: "Launched the Alpha & Omega of commercial laundry software - proving AI can transform this traditional industry."
    }
  ];

  const missionPoints = [
    "Challenge the stereotype that laundromats don't need modern technology",
    "Demonstrate that AI gives traditional businesses competitive advantages",
    "Empower the next generation of owners with predictive intelligence", 
    "Transform equipment maintenance from reactive to predictive",
    "Prove that automation creates freedom, not complexity",
    "Show that data-driven decisions outperform gut instincts"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Professional Header */}
      <section className="relative py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto text-center space-y-8">
          <Badge className="bg-white/20 text-white border-white/30 px-6 py-2">
            Introducing LaundryIQ™
          </Badge>
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            Breaking Industry Stereotypes
            <span className="block text-blue-100">One AI Solution at a Time</span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Meet the founder challenging the commercial laundry industry to embrace technology 
            and ushering in the next generation of optimally-equipped owners.
          </p>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Photo and Basic Info */}
            <div className="space-y-6">
              <div className="relative">
                <img 
                  src={nickKremersPhoto} 
                  alt="Nick Kremers - LaundryIQ Founder" 
                  className="rounded-2xl shadow-2xl w-full max-w-md mx-auto lg:mx-0"
                />
                <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">65K+</div>
                    <div className="text-sm">Community Members</div>
                  </div>
                </div>
              </div>
              
              <div className="text-center lg:text-left space-y-4">
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  <Badge className="bg-blue-100 text-blue-800">Industry Expert</Badge>
                  <Badge className="bg-green-100 text-green-800">AI Innovator</Badge>
                  <Badge className="bg-purple-100 text-purple-800">Stroke Survivor</Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <Heart className="w-5 h-5 text-red-500" />
                    <span className="text-gray-600">Father & Family Man</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <Brain className="w-5 h-5 text-purple-500" />
                    <span className="text-gray-600">Enhanced Pattern Recognition</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story and Mission */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  Meet Nick Kremers
                  <span className="block text-2xl font-normal text-gray-600 mt-2">
                    Transforming an Industry Through Technology
                  </span>
                </h2>
                
                <div className="prose prose-lg text-gray-700 space-y-4">
                  <p>
                    For over 30 years, I've been deeply embedded in the commercial laundry service industry. 
                    From my grandfather's Speed Queen distributorship to my father's successful equipment 
                    service company, I've seen every aspect of this business from the inside.
                  </p>
                  
                  <p>
                    But what I also witnessed was an industry stuck in the past - owners who believed 
                    technology was unnecessary, that "grandfather's floppy disc attitude" that kept 
                    businesses reactive instead of predictive.
                  </p>
                  
                  <p>
                    In 2018, a stroke at 36 changed everything. Instead of slowing me down, it enhanced 
                    my pattern recognition abilities and gave me crystal-clear focus on what this 
                    industry truly needed: AI-powered solutions that would finally drag commercial 
                    laundry into the modern era.
                  </p>
                </div>
              </div>

              <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    The LaundryIQ Mission
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {missionPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Impact Stats */}
      <section className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industry Impact & Credibility</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Three decades of service expertise meets cutting-edge AI innovation
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-gray-200 hover:border-blue-300 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Journey */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">From Service Expert to AI Pioneer</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A three-decade journey culminating in the creation of LaundryIQ - the platform 
              that's finally bringing the commercial laundry industry into the AI age.
            </p>
          </div>

          <div className="space-y-12">
            {journey.map((phase, index) => (
              <Card key={index} className="border-purple-200 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="text-center md:text-left">
                      <Badge className="bg-purple-100 text-purple-800 mb-2">
                        {phase.phase}
                      </Badge>
                      <div className="text-sm font-medium text-gray-600">{phase.years}</div>
                    </div>
                    <div className="md:col-span-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {phase.title}
                      </h3>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why LaundryIQ Exists</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Four pillars driving our mission to transform the commercial laundry industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 flex-shrink-0">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">
            Ready to Break the Stereotypes?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join the next generation of tech-enabled laundromat owners who use AI for 
            competitive advantage, predictive maintenance, and true business freedom.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <MessageCircle className="w-5 h-5 mr-2" />
              Experience LaundryIQ Demo
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Facebook className="w-5 h-5 mr-2" />
              Join 65K+ Community
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 text-sm opacity-75">
            <div>✓ 10-day free trial</div>
            <div>✓ No credit card required</div>
            <div>✓ Industry transformation starts here</div>
          </div>
        </div>
      </section>
    </div>
  );
}
