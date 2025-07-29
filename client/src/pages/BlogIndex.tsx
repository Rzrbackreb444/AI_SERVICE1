import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, TrendingUp } from "lucide-react";

export default function BlogIndex() {
  const blogPosts = [
    {
      title: "The Stroked Out Sasquatch: From Stroke Survivor Entrepreneur to AI Platform Founder",
      description: "Explore how stroke survivor entrepreneur Nick Kremers built LaundryIQ, revolutionizing the AI commercial laundry industry.",
      category: "Founder Story",
      publishDate: "2025-01-29",
      seoScore: 94,
      keywords: ["stroke survivor entrepreneur", "disability business success", "AI platform founder"],
      readTime: "8 min read",
      url: "/blog/the-stroked-out-sasquatch-from-stroke-survivor-entrepreneur-to-ai-platform-founder"
    },
    {
      title: "How AI Equipment Diagnostics Save Laundromat Owners $8,000+ Annually",
      description: "Discover how LaundryIQ's AI diagnostics prevent costly equipment failures and optimize maintenance schedules.",
      category: "Technology",
      publishDate: "2025-01-29",
      seoScore: 96,
      keywords: ["laundromat AI", "equipment diagnostics", "predictive maintenance"],
      readTime: "6 min read",
      url: "/blog/how-ai-equipment-diagnostics-can-save-laundromat-owners-over-8000-annually"
    },
    {
      title: "90% Recovery When Insurance Gave Up: A Self-Directed Stroke Rehabilitation Story",
      description: "The inspiring journey of achieving 90% recovery after craniotomy when insurance providers abandoned care.",
      category: "Recovery",
      publishDate: "2025-01-29",
      seoScore: 92,
      keywords: ["stroke recovery", "self-directed rehabilitation", "neuroplasticity"],
      readTime: "7 min read",
      url: "/blog/90-recovery-when-insurance-gave-up-a-self-directed-journey-to-stroke-recovery"
    },
    {
      title: "Building a $5B Industry AI Platform with Knowledge and Pocket Change",
      description: "Learn the bootstrap methodology behind creating LaundryIQ without external funding or venture capital.",
      category: "Business",
      publishDate: "2025-01-29",
      seoScore: 93,
      keywords: ["bootstrap startup", "AI company no funding", "self-funded entrepreneur"],
      readTime: "9 min read",
      url: "/blog/building-a-5b-industry-ai-platform-with-knowledge-and-pocket-change-the-inspiring-journey-of-laundryiq"
    },
    {
      title: "Complete Guide to Starting a Profitable Laundromat in 2025",
      description: "Everything you need to know about entering the commercial laundry industry and building sustainable profits.",
      category: "Industry Guide",
      publishDate: "2025-01-29",
      seoScore: 95,
      keywords: ["laundromat business", "commercial laundry startup", "profitable laundromat"],
      readTime: "12 min read",
      url: "/blog/complete-guide-to-starting-a-profitable-laundromat-in-2025"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              LaundryIQ Blog
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Insights from "The Stroked Out Sasquatch" - Stroke Recovery, AI Innovation, and Commercial Laundry Excellence
            </p>
            
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">34</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Published Posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">186K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Monthly Searches</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">94%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg SEO Score</div>
              </div>
            </div>
          </div>

          {/* Featured Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {blogPosts.map((post, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={
                      post.category === "Founder Story" ? "default" :
                      post.category === "Technology" ? "secondary" :
                      post.category === "Recovery" ? "destructive" :
                      post.category === "Business" ? "outline" : "default"
                    }>
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {post.seoScore}%
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg leading-tight">
                    {post.title}
                  </CardTitle>
                  
                  <CardDescription className="text-sm">
                    {post.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.publishDate}
                    </div>
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.keywords.slice(0, 2).map((keyword, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => window.location.href = post.url}
                  >
                    Read Full Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Content Empire Statistics
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">34</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Blog Posts Generated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">186K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Monthly Search Volume</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">6</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Social Platforms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">11</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Podcast Pitches</div>
              </div>
            </div>
          </div>

          {/* All Posts Link */}
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Showing 5 featured posts out of 34 total articles
            </p>
            <Button variant="outline" size="lg">
              View All 34 Blog Posts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}