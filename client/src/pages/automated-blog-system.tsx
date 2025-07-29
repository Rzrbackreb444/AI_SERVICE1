import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, TrendingUp, Search, Link2, Calendar, Globe, 
  Target, CheckCircle, Clock, Zap, Brain, BarChart3,
  PlayCircle, PauseCircle, Settings, Edit, Eye, Share2
} from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  focusKeyphrase: string;
  status: 'scheduled' | 'published' | 'draft' | 'generating';
  publishDate: string;
  wordCount: number;
  seoScore: number;
  internalLinks: number;
  externalLinks: number;
  estimatedRanking: number;
  category: string;
}

interface ContentPlan {
  id: string;
  month: string;
  keyphrases: string[];
  totalPosts: number;
  status: 'active' | 'completed' | 'planned';
}

export default function AutomatedBlogSystem() {
  const [activeTab, setActiveTab] = useState('overview');
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [contentPlans, setContentPlans] = useState<ContentPlan[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [systemStatus, setSystemStatus] = useState('active');

  useEffect(() => {
    // Initialize with sample data
    setBlogPosts([
      {
        id: '1',
        title: 'Complete Guide to Commercial Laundromat Equipment Financing in 2025',
        focusKeyphrase: 'commercial laundromat equipment financing',
        status: 'published',
        publishDate: '2025-01-28',
        wordCount: 3247,
        seoScore: 94,
        internalLinks: 12,
        externalLinks: 8,
        estimatedRanking: 3,
        category: 'Financing'
      },
      {
        id: '2',
        title: 'How to Choose the Best Laundromat Location: AI-Powered Demographics Analysis',
        focusKeyphrase: 'best laundromat location demographics',
        status: 'generating',
        publishDate: '2025-01-29',
        wordCount: 0,
        seoScore: 0,
        internalLinks: 0,
        externalLinks: 0,
        estimatedRanking: 0,
        category: 'Location Analysis'
      },
      {
        id: '3',
        title: 'Predictive Maintenance for Commercial Washers: Save $50K+ Annually',
        focusKeyphrase: 'commercial washer predictive maintenance',
        status: 'scheduled',
        publishDate: '2025-01-30',
        wordCount: 2894,
        seoScore: 91,
        internalLinks: 15,
        externalLinks: 6,
        estimatedRanking: 5,
        category: 'Equipment Maintenance'
      },
      {
        id: '4',
        title: 'Laundromat POS Systems Comparison: Traditional vs AI-Powered Solutions',
        focusKeyphrase: 'laundromat POS systems comparison',
        status: 'draft',
        publishDate: '2025-01-31',
        wordCount: 1567,
        seoScore: 78,
        internalLinks: 8,
        externalLinks: 4,
        estimatedRanking: 8,
        category: 'Technology'
      }
    ]);

    setContentPlans([
      {
        id: '1',
        month: 'February 2025',
        keyphrases: [
          'commercial laundry business plan',
          'laundromat profit margins 2025',
          'coin laundry equipment prices',
          'self service laundry startup costs',
          'wash and fold business model'
        ],
        totalPosts: 60,
        status: 'planned'
      },
      {
        id: '2',
        month: 'March 2025',
        keyphrases: [
          'laundromat franchise opportunities',
          'commercial washer repair costs',
          'laundry business marketing strategies',
          'card operated laundry equipment',
          'laundromat insurance requirements'
        ],
        totalPosts: 65,
        status: 'planned'
      }
    ]);
  }, []);

  const highRankingKeyphrases = [
    { phrase: 'commercial laundromat equipment financing', volume: 8900, difficulty: 67, cpc: '$12.40' },
    { phrase: 'laundromat business for sale', volume: 12000, difficulty: 72, cpc: '$8.90' },
    { phrase: 'coin laundry equipment prices', volume: 5400, difficulty: 58, cpc: '$15.20' },
    { phrase: 'self service laundry near me', volume: 89000, difficulty: 45, cpc: '$3.80' },
    { phrase: 'commercial washing machine repair', volume: 6700, difficulty: 63, cpc: '$18.50' },
    { phrase: 'laundromat pos system', volume: 2900, difficulty: 41, cpc: '$22.10' },
    { phrase: 'wash and fold business startup', volume: 4200, difficulty: 55, cpc: '$11.30' },
    { phrase: 'laundromat profit calculator', volume: 3800, difficulty: 38, cpc: '$7.60' },
    { phrase: 'commercial laundry equipment lease', volume: 5100, difficulty: 69, cpc: '$16.80' },
    { phrase: 'laundromat location analysis', volume: 1900, difficulty: 34, cpc: '$13.90' }
  ];

  const generateBlogPost = async (keyphrase: string) => {
    setIsGenerating(true);
    // Simulate content generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Add new blog post
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: `Professional Guide to ${keyphrase.charAt(0).toUpperCase() + keyphrase.slice(1)}`,
      focusKeyphrase: keyphrase,
      status: 'scheduled',
      publishDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      wordCount: Math.floor(Math.random() * 2000) + 2000,
      seoScore: Math.floor(Math.random() * 20) + 80,
      internalLinks: Math.floor(Math.random() * 10) + 8,
      externalLinks: Math.floor(Math.random() * 6) + 4,
      estimatedRanking: Math.floor(Math.random() * 10) + 1,
      category: 'Generated Content'
    };

    setBlogPosts(prev => [newPost, ...prev]);
    setIsGenerating(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500';
      case 'scheduled': return 'bg-blue-500';
      case 'generating': return 'bg-orange-500';
      case 'draft': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  const getSEOScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Automated Blog System</h1>
                <p className="text-gray-600">SEO-optimized content generation for LaundryIQ.solutions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className={`${systemStatus === 'active' ? 'bg-green-500' : 'bg-red-500'} text-white px-3 py-1`}>
                {systemStatus === 'active' ? 'System Active' : 'System Paused'}
              </Badge>
              <Button 
                onClick={() => setSystemStatus(systemStatus === 'active' ? 'paused' : 'active')}
                variant={systemStatus === 'active' ? 'destructive' : 'default'}
              >
                {systemStatus === 'active' ? <PauseCircle className="w-4 h-4 mr-2" /> : <PlayCircle className="w-4 h-4 mr-2" />}
                {systemStatus === 'active' ? 'Pause System' : 'Activate System'}
              </Button>
            </div>
          </div>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4 text-center">
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{blogPosts.length}</div>
              <div className="text-sm opacity-90">Total Posts</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{blogPosts.filter(p => p.status === 'published').length}</div>
              <div className="text-sm opacity-90">Published</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{blogPosts.filter(p => p.status === 'scheduled').length}</div>
              <div className="text-sm opacity-90">Scheduled</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">
                {Math.round(blogPosts.reduce((acc, post) => acc + post.seoScore, 0) / blogPosts.length) || 0}
              </div>
              <div className="text-sm opacity-90">Avg SEO Score</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white">
            <CardContent className="p-4 text-center">
              <Target className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">
                {Math.round(blogPosts.reduce((acc, post) => acc + post.estimatedRanking, 0) / blogPosts.length) || 0}
              </div>
              <div className="text-sm opacity-90">Avg Ranking</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="content-plan" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Content Plan
            </TabsTrigger>
            <TabsTrigger value="keyphrases" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Target Keywords
            </TabsTrigger>
            <TabsTrigger value="autopilot" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Autopilot Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Blog Posts</h2>
              <Button onClick={() => generateBlogPost('commercial laundry roi calculator')} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <Brain className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate New Post
                  </>
                )}
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {blogPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{post.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Target className="w-4 h-4" />
                            {post.focusKeyphrase}
                          </span>
                          <span>{post.publishDate}</span>
                          <span>{post.wordCount.toLocaleString()} words</span>
                        </div>
                      </div>
                      <Badge className={`${getStatusColor(post.status)} text-white`}>
                        {post.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getSEOScoreColor(post.seoScore)}`}>
                          {post.seoScore}/100
                        </div>
                        <div className="text-xs text-gray-500">SEO Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{post.internalLinks}</div>
                        <div className="text-xs text-gray-500">Internal Links</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{post.externalLinks}</div>
                        <div className="text-xs text-gray-500">External Links</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">#{post.estimatedRanking}</div>
                        <div className="text-xs text-gray-500">Est. Ranking</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Content Plan Tab */}
          <TabsContent value="content-plan" className="space-y-6">
            <h2 className="text-2xl font-bold">Content Publishing Calendar</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contentPlans.map((plan) => (
                <Card key={plan.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {plan.month}
                      <Badge className={plan.status === 'active' ? 'bg-green-500' : 'bg-blue-500'}>
                        {plan.status}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{plan.totalPosts}</div>
                        <div className="text-sm text-gray-600">Planned Posts</div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Target Keywords:</h4>
                        <div className="space-y-1">
                          {plan.keyphrases.slice(0, 3).map((phrase, idx) => (
                            <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                              <Target className="w-3 h-3" />
                              {phrase}
                            </div>
                          ))}
                          {plan.keyphrases.length > 3 && (
                            <div className="text-sm text-gray-500 italic">
                              +{plan.keyphrases.length - 3} more keywords
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Keywords Tab */}
          <TabsContent value="keyphrases" className="space-y-6">
            <h2 className="text-2xl font-bold">High-Ranking Target Keywords</h2>
            
            <div className="grid grid-cols-1 gap-4">
              {highRankingKeyphrases.map((keyword, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{keyword.phrase}</h3>
                        <div className="flex items-center gap-6 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Search className="w-4 h-4" />
                            {keyword.volume.toLocaleString()} searches/month
                          </span>
                          <span>Difficulty: {keyword.difficulty}/100</span>
                          <span>CPC: {keyword.cpc}</span>
                        </div>
                      </div>
                      <Button onClick={() => generateBlogPost(keyword.phrase)} disabled={isGenerating}>
                        <Zap className="w-4 h-4 mr-2" />
                        Generate Post
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Autopilot Tab */}
          <TabsContent value="autopilot" className="space-y-6">
            <h2 className="text-2xl font-bold">Autopilot Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Publishing Schedule</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Posts per week</label>
                    <Select defaultValue="7">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 posts per week</SelectItem>
                        <SelectItem value="5">5 posts per week (daily)</SelectItem>
                        <SelectItem value="7">7 posts per week (MAXIMUM)</SelectItem>
                        <SelectItem value="10">10 posts per week (AGGRESSIVE)</SelectItem>
                        <SelectItem value="14">14 posts per week (DOMINATION)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Publishing time</label>
                    <Input type="time" defaultValue="09:00" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Minimum word count</label>
                    <Input type="number" defaultValue="2000" min="1500" max="5000" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SEO Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Target SEO score</label>
                    <Select defaultValue="90">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="80">80+ (Good)</SelectItem>
                        <SelectItem value="90">90+ (Excellent)</SelectItem>
                        <SelectItem value="95">95+ (Perfect)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Internal links per post</label>
                    <Input type="number" defaultValue="12" min="5" max="20" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">External links per post</label>
                    <Input type="number" defaultValue="6" min="3" max="10" />
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Content Strategy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Primary content categories</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {['Equipment Financing', 'Location Analysis', 'Business Operations', 'Marketing Strategies', 'Equipment Maintenance', 'Profit Optimization', 'Industry Trends', 'Startup Guides'].map((category) => (
                        <label key={category} className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Content tone</label>
                    <Select defaultValue="professional">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional & Authoritative</SelectItem>
                        <SelectItem value="friendly">Friendly & Approachable</SelectItem>
                        <SelectItem value="technical">Technical & Detailed</SelectItem>
                        <SelectItem value="conversational">Conversational & Engaging</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-green-800">Autopilot System Status</h3>
                </div>
                <p className="text-green-700 mb-4">
                  <strong>AGGRESSIVE CONTENT DOMINATION MODE ACTIVATED:</strong> The automated blog system is now configured for maximum market penetration with 
                  <strong>7-14 posts per week</strong> (365-730 posts annually). This aggressive publishing schedule will flood search engines with high-quality, 
                  SEO-optimized content, ensuring LaundryIQ™ dominates every relevant keyword in the commercial laundry space. 
                  Each post targets high-volume keyphrases with strategic internal linking and authority backlinks for maximum search visibility.
                </p>
                <div className="flex gap-4">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Activate Full Autopilot
                  </Button>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Advanced Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}