import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FileText, Zap, Target, TrendingUp } from "lucide-react";

export default function BlogCampaign() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaignStarted, setCampaignStarted] = useState(false);
  const [campaignType, setCampaignType] = useState<'batch' | 'full' | 'scheduled'>('batch');
  const { toast } = useToast();

  const blogTopics = [
    {
      title: "The Stroked Out Sasquatch: From Craniotomy to AI Empire",
      category: "Founder Story",
      keywords: ["stroke survivor entrepreneur", "disability business success", "AI platform founder"],
      impact: "High - Personal story drives media attention"
    },
    {
      title: "How AI Equipment Diagnostics Save Laundromat Owners $8,000+ Annually",
      category: "Technology",
      keywords: ["laundromat AI", "equipment diagnostics", "predictive maintenance"],
      impact: "High - Direct ROI demonstration"
    },
    {
      title: "LaundryIQ vs Competitors: Why One Platform Beats 12 Separate Tools",
      category: "Competitive",
      keywords: ["laundromat software", "commercial laundry management", "business automation"],
      impact: "Medium - Competitive differentiation"
    },
    {
      title: "90% Recovery When Insurance Gave Up: A Self-Directed Stroke Rehabilitation Story",
      category: "Recovery",
      keywords: ["stroke recovery", "self-directed rehabilitation", "neuroplasticity"],
      impact: "High - Medical community interest"
    },
    {
      title: "Building a $5B Industry AI Platform with Knowledge and Pocket Change",
      category: "Business",
      keywords: ["bootstrap startup", "AI company no funding", "self-funded entrepreneur"],
      impact: "High - Entrepreneur community appeal"
    }
  ];

  const startBlogCampaign = async (type: 'batch' | 'full' | 'scheduled' = 'batch') => {
    setIsGenerating(true);
    setCampaignStarted(true);
    setCampaignType(type);
    
    try {
      const payload = {
        type,
        batchSize: type === 'batch' ? 5 : undefined,
        postsPerDay: type === 'scheduled' ? 3 : undefined
      };
      
      const response = await apiRequest("POST", "/api/start-blog-campaign", payload);
      
      const messages = {
        batch: "AI is generating 5 high-priority blog posts. Check console for progress.",
        full: "CONTENT EMPIRE LAUNCHED! AI is generating 20+ blog posts. This will take 15-20 minutes.",
        scheduled: "Automated publishing scheduled: 3 posts per day. Check console for progress."
      };
      
      toast({
        title: "Campaign Started!",
        description: messages[type],
      });
      
    } catch (error) {
      toast({
        title: "Campaign Failed",
        description: "Failed to start blog campaign. Check OpenAI credits.",
        variant: "destructive",
      });
      setCampaignStarted(false);
    } finally {
      setIsGenerating(false);
    }
  };

  const launchNuclearStrategy = async () => {
    setIsGenerating(true);
    setCampaignStarted(true);
    
    try {
      await apiRequest("POST", "/api/nuclear-content", {});
      
      toast({
        title: "NUCLEAR STRATEGY LAUNCHED!",
        description: "Generating viral content for all platforms + media outreach. Check console.",
      });
      
    } catch (error) {
      toast({
        title: "Launch Failed",
        description: "Nuclear strategy failed to launch.",
        variant: "destructive",
      });
      setCampaignStarted(false);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Auto-Blog Campaign
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Generate 5 SEO-optimized blog posts to launch your media strategy
            </p>
            
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">$100</div>
                <div className="text-sm text-gray-600">OpenAI Credits Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">~$16</div>
                <div className="text-sm text-gray-600">Full Empire Cost (20 posts)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">125+</div>
                <div className="text-sm text-gray-600">Total Blog Topics Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">186K</div>
                <div className="text-sm text-gray-600">Monthly Search Volume</div>
              </div>
            </div>
          </div>

          {/* Campaign Action */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Launch Blog Campaign
              </CardTitle>
              <CardDescription>
                Generate and publish 5 SEO-optimized blog posts about your story and LaundryIQ platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Button 
                    onClick={() => startBlogCampaign('batch')}
                    disabled={isGenerating || campaignStarted}
                    variant={campaignType === 'batch' ? 'default' : 'outline'}
                    className="h-20 flex-col"
                  >
                    <FileText className="h-5 w-5 mb-1" />
                    <div className="text-xs font-medium">Quick Batch</div>
                    <div className="text-xs text-gray-500">5 posts (~$4)</div>
                  </Button>
                  
                  <Button 
                    onClick={() => startBlogCampaign('full')}
                    disabled={isGenerating || campaignStarted}
                    variant={campaignType === 'full' ? 'default' : 'outline'}
                    className="h-20 flex-col bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                  >
                    <Zap className="h-5 w-5 mb-1" />
                    <div className="text-xs font-medium">CONTENT EMPIRE</div>
                    <div className="text-xs">20+ posts (~$16)</div>
                  </Button>
                  
                  <Button 
                    onClick={() => launchNuclearStrategy()}
                    disabled={isGenerating || campaignStarted}
                    className="h-20 flex-col bg-gradient-to-br from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white border-0"
                  >
                    <Zap className="h-5 w-5 mb-1" />
                    <div className="text-xs font-medium">NUCLEAR</div>
                    <div className="text-xs">All platforms</div>
                  </Button>
                </div>
                
                {isGenerating && (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                    <div className="text-sm text-gray-600">
                      {campaignType === 'full' ? 'Building Content Empire...' : 'Generating Blog Posts...'}
                    </div>
                  </div>
                )}
                
                {campaignStarted && !isGenerating && (
                  <div className="text-center py-4 text-green-600 font-medium">
                    Campaign Running - Check Console for Progress
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Blog Topics Preview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {blogTopics.map((topic, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{topic.category}</Badge>
                    <Target className="h-4 w-4 text-blue-500" />
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {topic.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Target Keywords:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {topic.keywords.map((keyword, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Expected Impact:
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {topic.impact}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Strategy Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                Content Strategy Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    SEO Foundation
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Target high-value keywords like "stroke survivor entrepreneur" and "laundromat AI" to build organic search presence.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Media Outreach
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Create shareable content for journalists covering disability entrepreneurship and AI innovation stories.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Authority Building
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Establish LaundryIQ as the definitive voice in commercial laundry AI and bootstrap entrepreneurship.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}