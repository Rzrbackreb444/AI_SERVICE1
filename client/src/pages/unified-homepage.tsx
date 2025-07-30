import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  BookOpen, 
  DollarSign, 
  Heart, 
  ArrowRight, 
  Sparkles, 
  TrendingUp,
  Users,
  Target,
  Brain
} from 'lucide-react';

export default function UnifiedHomepage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const platforms = [
    {
      id: 'laundry',
      name: 'AlphAIOmegAI Industrial',
      tagline: 'Enterprise AI for Commercial Laundry Operations',
      description: 'Revolutionary AI-powered business intelligence that transforms laundry operations with predictive maintenance, revenue optimization, and real-time insights.',
      icon: Zap,
      color: 'from-blue-600 to-cyan-600',
      route: '/laundry-intelligence',
      revenue: '$149-599/month',
      market: '$2.8B Commercial Laundry Market',
      opportunity: 'Ryan Smith/EVI Industries Partnership',
      features: [
        'AI Equipment Diagnostics (94-98% accuracy)',
        'Predictive Maintenance Alerts',
        'Revenue Optimization Engine',
        'Real-time Business Intelligence',
        'Universal Equipment Integration'
      ]
    },
    {
      id: 'kreaitorverse',
      name: 'AlphAIOmegAI Publishing',
      tagline: 'AI-Powered Literary Marketplace & Publishing',
      description: 'Complete Kindle Direct Publishing integration with dual AI ghostwriting, automated marketing, and real-time sales optimization.',
      icon: BookOpen,
      color: 'from-purple-600 to-pink-600',
      route: '/kreaitorverse',
      revenue: '$5-50/book + royalties',
      market: '$26B Global Publishing Market',
      opportunity: 'Unlimited AI Book Generation',
      features: [
        'Dual AI Ghostwriting (Claude + GPT-4o)',
        'Complete Kindle Direct Publishing',
        'Automated Marketing Campaigns',
        'Real-time Sales Analytics',
        'Genre-Specific Optimization'
      ]
    },
    {
      id: 'loans',
      name: 'AlphAIOmegAI Capital',
      tagline: 'Comprehensive Funding & Loan Referral Platform',
      description: 'AI-powered loan matching with enterprise referral commissions, SBA partnerships, and automated application processing.',
      icon: DollarSign,
      color: 'from-green-600 to-emerald-600',
      route: '/loan-engine',
      revenue: '1-5% referral commissions',
      market: '$50B+ Business Lending Market',
      opportunity: 'High-Volume Referral Revenue',
      features: [
        'AI Loan Matching & Scoring',
        'SBA Partnership Integration',
        'Automated Application Processing',
        'Real-time Approval Tracking',
        'Multi-Lender Network Access'
      ]
    },
    {
      id: 'recovery',
      name: 'AlphAIOmegAI Recovery',
      tagline: 'Specialized Stroke Recovery Coaching Platform',
      description: 'AI-powered stroke recovery platform leveraging your 90% recovery success vs 16% average, targeting massive underserved market.',
      icon: Heart,
      color: 'from-red-600 to-rose-600',
      route: '/recovery-ai',
      revenue: '$97-297/month',
      market: '$817M Stroke Recovery Market',
      opportunity: 'Unique Personal Authority',
      features: [
        'Personalized Recovery Plans',
        'AI Progress Tracking',
        'Insurance Navigation',
        'Family Support Integration',
        'Medical Professional Network'
      ]
    }
  ];

  const totalMarketSize = '$79.6B+';
  const projectedRevenue = '$2.5M - $15M annually';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Brain className="h-16 w-16 text-blue-400 mr-4" />
              <div>
                <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-wide antialiased" style={{ fontKerning: 'normal', textRendering: 'optimizeLegibility' }}>
                  AlphAIOmegAI
                </h1>
                <p className="text-xl text-slate-300 mt-2">From Alpha to Omega - Complete AI Spectrum</p>
              </div>
            </div>
            
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto mb-8">
              Unified enterprise AI platform with <span className="text-blue-400 font-semibold">multiple revenue streams</span> targeting 
              <span className="text-green-400 font-semibold"> {totalMarketSize} combined market opportunity</span>
            </p>
            
            <div className="flex items-center justify-center space-x-8 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">4</div>
                <div className="text-slate-400">Revenue Streams</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">{totalMarketSize}</div>
                <div className="text-slate-400">Market Opportunity</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">{projectedRevenue}</div>
                <div className="text-slate-400">Projected Revenue</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <Badge variant="secondary" className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                <Sparkles className="h-4 w-4 mr-1" />
                Dual AI Architecture
              </Badge>
              <Badge variant="secondary" className="bg-green-600/20 text-green-300 border-green-500/30">
                <TrendingUp className="h-4 w-4 mr-1" />
                Billion-Dollar Trajectory
              </Badge>
              <Badge variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                <Target className="h-4 w-4 mr-1" />
                Enterprise Scale
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Revenue Platform Portfolio</h2>
          <p className="text-xl text-slate-300">Enterprise-scale AI solutions across multiple high-value markets</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatform === platform.id;
            
            return (
              <Card 
                key={platform.id}
                className={`relative overflow-hidden transition-all duration-300 cursor-pointer border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:scale-105 ${
                  isSelected ? 'ring-2 ring-blue-400 shadow-2xl shadow-blue-400/20' : 'hover:border-slate-600'
                }`}
                onClick={() => setSelectedPlatform(selectedPlatform === platform.id ? null : platform.id)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-5`} />
                
                <CardHeader className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${platform.color} mr-4`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-white mb-2">{platform.name}</CardTitle>
                        <CardDescription className="text-slate-300 text-lg">
                          {platform.tagline}
                        </CardDescription>
                      </div>
                    </div>
                    <ArrowRight className={`h-6 w-6 text-slate-400 transition-transform duration-300 ${
                      isSelected ? 'rotate-90' : ''
                    }`} />
                  </div>
                </CardHeader>

                <CardContent className="relative">
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {platform.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg">
                      <div className="text-lg font-semibold text-green-400">{platform.revenue}</div>
                      <div className="text-sm text-slate-400">Revenue Model</div>
                    </div>
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg">
                      <div className="text-lg font-semibold text-blue-400">{platform.market}</div>
                      <div className="text-sm text-slate-400">Market Size</div>
                    </div>
                    <div className="text-center p-4 bg-slate-700/30 rounded-lg">
                      <div className="text-lg font-semibold text-purple-400">Ready</div>
                      <div className="text-sm text-slate-400">Status</div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                      <div className="bg-slate-700/50 rounded-lg p-4">
                        <h4 className="font-semibold text-yellow-400 mb-2">Strategic Opportunity</h4>
                        <p className="text-slate-300">{platform.opportunity}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-white mb-3">Key Features</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {platform.features.map((feature, index) => (
                            <div key={index} className="flex items-center text-slate-300">
                              <div className="h-2 w-2 bg-blue-400 rounded-full mr-3" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-6">
                    <Link href={platform.route}>
                      <Button 
                        className={`bg-gradient-to-r ${platform.color} hover:opacity-90 text-white px-6`}
                      >
                        Launch Platform
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                    
                    <Badge variant="outline" className="border-slate-600 text-slate-300">
                      <Users className="h-3 w-3 mr-1" />
                      Enterprise Ready
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Strategic Advantages */}
      <div className="bg-slate-800/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Strategic Competitive Advantages</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Dual AI Architecture</h3>
              <p className="text-slate-300">OpenAI GPT-4o + Claude 4.0 Sonnet providing superior intelligence and insights</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Multiple Revenue Streams</h3>
              <p className="text-slate-300">Diversified income across high-value markets reducing risk and maximizing opportunity</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Unique Personal Authority</h3>
              <p className="text-slate-300">Impossible-to-replicate stroke recovery story and industry expertise</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Industries?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Each platform targets billion-dollar markets with enterprise-scale AI solutions.
            Your path to building a technology empire starts here.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="/laundry-intelligence">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 text-white px-8">
                Start with Ryan Smith Demo
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            
            <Link href="/kreaitorverse">
              <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">
                Explore AlphAIOmegAI Publishing
                <BookOpen className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}