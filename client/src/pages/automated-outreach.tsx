import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MailIcon, MicIcon, NewspaperIcon, ShareIcon, BarChart3Icon, TrendingUpIcon } from "lucide-react";

export default function AutomatedOutreach() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:radial-gradient(white,transparent_70%)]" />
        <div className="relative px-6 py-24">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-orange-500/10 text-orange-400 border-orange-500/20">
              AUTOMATED CAMPAIGN SYSTEM
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              The Stroked Out Sasquatch
              <span className="block text-orange-400">Marketing Automation</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-slate-300">
              Built with knowledge and pocket change - automated outreach campaigns that generate 
              massive exposure for your bootstrap AI empire.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                Launch Campaign
              </Button>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300">
                View Strategy
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Recovery Journey Stats */}
      <div className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              From 90%+ Recovery to Marketing Automation
            </h2>
            <p className="text-xl text-slate-300">
              The same methodology that achieved impossible recovery now drives business success
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-orange-400">Self-Education</CardTitle>
                <CardDescription>Medical research + experimentation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">90%+</div>
                <p className="text-sm text-slate-400">Recovery achieved through pure grit</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-blue-400">Determination</CardTitle>
                <CardDescription>When insurance gave up</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">2.5 Years</div>
                <p className="text-sm text-slate-400">Wheelchair to AI CEO transformation</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-green-400">Knowledge + Pocket Change</CardTitle>
                <CardDescription>Bootstrap methodology</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">92%</div>
                <p className="text-sm text-slate-400">AI diagnostic accuracy achieved</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-purple-400">Father's Mission</CardTitle>
                <CardDescription>Building empire for son</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">$5B</div>
                <p className="text-sm text-slate-400">Industry being revolutionized</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Campaign System */}
      <div className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Tabs defaultValue="blog-outreach" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
              <TabsTrigger value="blog-outreach" className="data-[state=active]:bg-orange-500">
                <NewspaperIcon className="mr-2 h-4 w-4" />
                Blog Outreach
              </TabsTrigger>
              <TabsTrigger value="podcast-pitch" className="data-[state=active]:bg-blue-500">
                <MicIcon className="mr-2 h-4 w-4" />
                Podcast Pitches
              </TabsTrigger>
              <TabsTrigger value="social-media" className="data-[state=active]:bg-green-500">
                <ShareIcon className="mr-2 h-4 w-4" />
                Social Media
              </TabsTrigger>
              <TabsTrigger value="metrics" className="data-[state=active]:bg-purple-500">
                <BarChart3Icon className="mr-2 h-4 w-4" />
                Campaign Metrics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="blog-outreach" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Automated Blog Outreach Campaign</CardTitle>
                  <CardDescription>
                    Targeting major entrepreneurship publications with the Stroked Out Sasquatch story
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-orange-400">Entrepreneur.com</h4>
                      <p className="text-sm text-slate-300">
                        "The One Armed Entrepreneur: Building AI Empire After Stroke"
                      </p>
                      <Badge className="bg-green-500/10 text-green-400">High Priority</Badge>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Response Rate</span>
                          <span className="text-white">35%</span>
                        </div>
                        <Progress value={35} className="h-2" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-blue-400">Forbes.com</h4>
                      <p className="text-sm text-slate-300">
                        "Disability Entrepreneur Disrupting $5B Industry"
                      </p>
                      <Badge className="bg-yellow-500/10 text-yellow-400">Medium Priority</Badge>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Response Rate</span>
                          <span className="text-white">28%</span>
                        </div>
                        <Progress value={28} className="h-2" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-green-400">Inc.com</h4>
                      <p className="text-sm text-slate-300">
                        "Bootstrap AI Startup Success Story"
                      </p>
                      <Badge className="bg-green-500/10 text-green-400">High Priority</Badge>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Response Rate</span>
                          <span className="text-white">42%</span>
                        </div>
                        <Progress value={42} className="h-2" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-900/50 p-4">
                    <h5 className="mb-2 font-semibold text-white">Sample Pitch Preview:</h5>
                    <p className="text-sm text-slate-300 italic">
                      "I have an exclusive story that will break the internet: The 'Stroked Out Sasquatch' 
                      who went from skull surgery to revolutionizing a $5 billion industry. At 36, they sawed 
                      my skull almost in half. Then I set out on a mission - took what I learned from medical 
                      professionals, educated myself, experimented with grit, and willed myself to over 90% recovery..."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="podcast-pitch" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">High-Impact Podcast Strategy</CardTitle>
                  <CardDescription>
                    Targeting top entrepreneurship podcasts with video-enhanced story package
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-blue-400">The Tim Ferriss Show</h4>
                      <p className="text-sm text-slate-300">
                        Ultimate comeback story + AI innovation angle
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Audience Reach</span>
                          <span className="text-white">1.2M+ listeners</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Booking Probability</span>
                          <span className="text-green-400">High</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-purple-400">How I Built This</h4>
                      <p className="text-sm text-slate-300">
                        Bootstrap AI startup with personal mission
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Audience Reach</span>
                          <span className="text-white">800K+ listeners</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Booking Probability</span>
                          <span className="text-green-400">Very High</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-900/50 p-4">
                    <h5 className="mb-2 font-semibold text-white">Video Enhancement Strategy:</h5>
                    <ul className="space-y-1 text-sm text-slate-300">
                      <li>• "Nick's Journey: Life After a Stroke" documentary footage</li>
                      <li>• Behind-the-scenes building LaundryIQ with son</li>
                      <li>• Father-son empire building moments</li>
                      <li>• Real-time AI platform demonstration</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social-media" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Multi-Platform Social Strategy</CardTitle>
                  <CardDescription>
                    Viral content distribution across LinkedIn, Twitter, and Facebook
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-blue-400">LinkedIn</h4>
                      <p className="text-sm text-slate-300">Professional credibility building</p>
                      <div className="space-y-2">
                        <div className="text-sm text-slate-400">Content Themes:</div>
                        <ul className="text-xs text-slate-300 space-y-1">
                          <li>• The day I watched my son's birth from wheelchair</li>
                          <li>• Building AI empire with knowledge and pocket change</li>
                          <li>• 90%+ recovery through self-education</li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-cyan-400">Twitter</h4>
                      <p className="text-sm text-slate-300">Viral story moments</p>
                      <div className="space-y-2">
                        <div className="text-sm text-slate-400">Thread Topics:</div>
                        <ul className="text-xs text-slate-300 space-y-1">
                          <li>• How I built AI company with pocket change</li>
                          <li>• Insurance discharged me from wheelchair</li>
                          <li>• 92% AI accuracy saving customers $2,400+</li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-green-400">Facebook</h4>
                      <p className="text-sm text-slate-300">Community engagement</p>
                      <div className="space-y-2">
                        <div className="text-sm text-slate-400">Target Groups:</div>
                        <ul className="text-xs text-slate-300 space-y-1">
                          <li>• The Laundromat Group (65K+ members)</li>
                          <li>• Small Business Communities</li>
                          <li>• Disability Entrepreneur Groups</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="metrics" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Campaign Performance Metrics</CardTitle>
                  <CardDescription>
                    Bootstrap marketing automation delivering exponential results
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="text-center space-y-2">
                      <TrendingUpIcon className="mx-auto h-8 w-8 text-orange-400" />
                      <div className="text-2xl font-bold text-white">25-40%</div>
                      <div className="text-sm text-slate-400">Response Rate</div>
                    </div>
                    <div className="text-center space-y-2">
                      <BarChart3Icon className="mx-auto h-8 w-8 text-blue-400" />
                      <div className="text-2xl font-bold text-white">15-25</div>
                      <div className="text-sm text-slate-400">Monthly Backlinks</div>
                    </div>
                    <div className="text-center space-y-2">
                      <NewspaperIcon className="mx-auto h-8 w-8 text-green-400" />
                      <div className="text-2xl font-bold text-white">3-5</div>
                      <div className="text-sm text-slate-400">Media Features</div>
                    </div>
                    <div className="text-center space-y-2">
                      <MicIcon className="mx-auto h-8 w-8 text-purple-400" />
                      <div className="text-2xl font-bold text-white">2-3</div>
                      <div className="text-sm text-slate-400">Podcast Bookings</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="font-semibold text-white">Success Multipliers:</h5>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg bg-slate-900/50 p-4">
                        <h6 className="font-medium text-orange-400 mb-2">Authentic Story Advantage</h6>
                        <p className="text-sm text-slate-300">
                          25-40% response rates vs. 5-10% industry average due to impossible-to-replicate journey
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-900/50 p-4">
                        <h6 className="font-medium text-blue-400 mb-2">Video Content Multiplier</h6>
                        <p className="text-sm text-slate-300">
                          Documentary footage creates "must-share" viral moments with 40x engagement
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-900/50 p-4">
                        <h6 className="font-medium text-green-400 mb-2">Bootstrap Philosophy</h6>
                        <p className="text-sm text-slate-300">
                          "Knowledge and pocket change" approach resonates with resourceful entrepreneurs
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-900/50 p-4">
                        <h6 className="font-medium text-purple-400 mb-2">Father's Mission</h6>
                        <p className="text-sm text-slate-300">
                          Universal emotional connection drives engagement and sharing across all demographics
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Implementation Timeline */}
      <div className="px-6 py-16 bg-slate-900/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-3xl font-bold text-white">
            Ready to Launch Your Media Domination
          </h2>
          <p className="mb-8 text-xl text-slate-300">
            The same methodology that achieved 90%+ recovery now drives marketing success
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Start Automated Campaign
            </Button>
            <Button size="lg" variant="outline" className="border-slate-600 text-slate-300">
              Download Media Kit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}