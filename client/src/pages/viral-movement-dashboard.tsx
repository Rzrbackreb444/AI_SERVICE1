import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Flame, 
  Share2, 
  Users, 
  TrendingUp,
  MessageCircle,
  Video,
  Zap,
  Crown,
  Target,
  Rocket,
  Star,
  Trophy
} from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export default function ViralMovementDashboard() {
  const [viralContent, setViralContent] = useState<any>(null);
  const [movementMetrics, setMovementMetrics] = useState<any>(null);

  // Generate viral content for Facebook group launch
  const generateViralContentMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/generate-viral-content', {
        platform: 'facebook_group',
        audience: 'laundromat_owners',
        message: 'platform_launch',
        tone: 'revolutionary'
      });
      return response;
    },
    onSuccess: (data) => {
      setViralContent(data);
    }
  });

  // Track movement spread metrics
  const { data: metrics } = useQuery({
    queryKey: ['/api/movement-metrics'],
    refetchInterval: 60000 // Update every minute
  });

  useEffect(() => {
    if (metrics) {
      setMovementMetrics(metrics);
    }
  }, [metrics]);

  const handleGenerateViralContent = () => {
    generateViralContentMutation.mutate();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header - The Movement */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Flame className="w-12 h-12 text-orange-400 animate-pulse" />
            <h1 className="text-6xl font-bold text-white">
              THE MOVEMENT
            </h1>
            <Flame className="w-12 h-12 text-orange-400 animate-pulse" />
          </div>
          <p className="text-2xl text-orange-200 mb-4">
            Igniting the Commercial Laundry Revolution
          </p>
          <div className="flex items-center justify-center gap-4">
            <Badge className="bg-orange-600 text-white px-6 py-3 text-xl">
              65K+ Facebook Group Ready
            </Badge>
            <Badge className="bg-red-600 text-white px-6 py-3 text-xl">
              Industry Transformation
            </Badge>
          </div>
        </div>

        {/* Movement Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-md border-orange-500/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-400" />
                Potential Reach
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">65,000+</div>
              <p className="text-sm text-gray-300">Facebook group members</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-red-500/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Flame className="w-4 h-4 text-red-400" />
                Viral Potential
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">EXTREME</div>
              <p className="text-sm text-gray-300">Revolutionary platform</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-purple-500/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400" />
                Market Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">$5.2B</div>
              <p className="text-sm text-gray-300">Industry transformation</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-green-500/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Trophy className="w-4 h-4 text-green-400" />
                Competitive Edge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">3-5 Years</div>
              <p className="text-sm text-gray-300">Technology advantage</p>
            </CardContent>
          </Card>
        </div>

        {/* Viral Content Generator */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Rocket className="w-6 h-6 text-orange-400" />
              Facebook Group Launch Content
            </CardTitle>
            <CardDescription className="text-white/80">
              Generate viral content for the 65K+ member Facebook group launch
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button 
              onClick={handleGenerateViralContent}
              disabled={generateViralContentMutation.isPending}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white h-16 text-lg"
            >
              {generateViralContentMutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Viral Content...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Flame className="w-6 h-6" />
                  Generate Facebook Group Launch Post
                </div>
              )}
            </Button>

            {viralContent && (
              <div className="space-y-4">
                <Alert className="bg-green-900/50 border-green-500">
                  <AlertDescription className="text-green-200">
                    <strong>VIRAL CONTENT GENERATED:</strong> Ready for Facebook group launch
                  </AlertDescription>
                </Alert>

                <Card className="bg-black/30 border-orange-500/50">
                  <CardHeader>
                    <CardTitle className="text-orange-400 text-lg">Facebook Group Post</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-900 p-4 rounded-lg">
                      <p className="text-white whitespace-pre-wrap font-mono text-sm">
                        {viralContent.facebookPost}
                      </p>
                    </div>
                    <Button 
                      onClick={() => copyToClipboard(viralContent.facebookPost)}
                      className="mt-4 bg-blue-600 hover:bg-blue-700"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Copy to Clipboard
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-black/30 border-red-500/50">
                  <CardHeader>
                    <CardTitle className="text-red-400 text-lg">Follow-up Strategy</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {viralContent.followUpPosts?.map((post: string, index: number) => (
                        <div key={index} className="bg-gray-900 p-3 rounded-lg">
                          <p className="text-white text-sm">{post}</p>
                          <Button 
                            onClick={() => copyToClipboard(post)}
                            size="sm"
                            className="mt-2 bg-red-600 hover:bg-red-700"
                          >
                            Copy Post {index + 1}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black/30 border-purple-500/50">
                  <CardHeader>
                    <CardTitle className="text-purple-400 text-lg">Engagement Boosters</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {viralContent.engagementTactics?.map((tactic: string, index: number) => (
                        <div key={index} className="bg-gray-900 p-3 rounded-lg">
                          <p className="text-white text-sm">{tactic}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Movement Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Flame className="w-6 h-6 text-orange-400" />
                Viral Spread Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Phase 1: Group Launch</h4>
                    <p className="text-gray-300 text-sm">65K+ member Facebook group announcement with demo</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Phase 2: Industry Buzz</h4>
                    <p className="text-gray-300 text-sm">Trade publications, podcasts, conference speaking</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Phase 3: Market Domination</h4>
                    <p className="text-gray-300 text-sm">Rapid customer acquisition and competitor displacement</p>
                  </div>
                </div>
              </div>

              <Alert className="bg-orange-900/50 border-orange-500">
                <AlertDescription className="text-orange-200">
                  <strong>THE SPARK:</strong> Revolutionary AI platform that solves real problems spreads organically
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="w-6 h-6 text-yellow-400" />
                Success Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">$1M+</div>
                  <p className="text-sm text-gray-300">Year 1 Revenue Target</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">1,000+</div>
                  <p className="text-sm text-gray-300">Customers Year 1</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">15%</div>
                  <p className="text-sm text-gray-300">Market Share Goal</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">$50M+</div>
                  <p className="text-sm text-gray-300">5-Year Revenue</p>
                </div>
              </div>

              <Alert className="bg-green-900/50 border-green-500">
                <AlertDescription className="text-green-200">
                  <strong>MOVEMENT IMPACT:</strong> Transform entire commercial laundry industry
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-orange-900 to-red-900 border-orange-500">
          <CardContent className="p-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">THE MOVEMENT STARTS NOW</h2>
            <p className="text-xl text-orange-200 mb-6">
              Revolutionary AI platform meets 65K+ hungry laundromat owners
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-4">
                <Flame className="w-5 h-5 mr-2" />
                Launch Facebook Campaign
              </Button>
              <Button className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-4">
                <Video className="w-5 h-5 mr-2" />
                Create Demo Video
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}