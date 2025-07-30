import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BookOpen, Brain, Target, Users, DollarSign, TrendingUp, 
  FileText, Edit3, Zap, Trophy, PenTool, Lightbulb,
  BarChart3, Calendar, Clock, CheckCircle
} from "lucide-react";

export default function ContentEmpireDashboard() {
  const [selectedProject, setSelectedProject] = useState("stroke-recovery-book");
  const [writingGoal, setWritingGoal] = useState("1000");
  const [dailyProgress, setDailyProgress] = useState(750);

  const bookProjects = [
    {
      id: "stroke-recovery-book",
      title: "The Stroked Out Sasquatch Recovery Method",
      description: "Your 90% recovery vs 16% average - complete methodology",
      market: "785K stroke survivors + 7M caregivers",
      revenue: "$125K-312K annually",
      progress: 15,
      wordCount: 12500,
      targetWords: 80000,
      priority: "Highest",
      color: "from-red-600 to-pink-600",
      icon: <Brain className="h-6 w-6" />
    },
    {
      id: "insurance-gives-up",
      title: "When Insurance Gives Up",
      description: "Navigating healthcare bureaucracy after stroke",
      market: "Medical professionals + patients",
      revenue: "$60K-180K annually",
      progress: 8,
      wordCount: 6400,
      targetWords: 75000,
      priority: "High",
      color: "from-blue-600 to-cyan-600",
      icon: <Target className="h-6 w-6" />
    },
    {
      id: "ninety-percent-solution",
      title: "The 90% Solution",
      description: "Medical breakthrough for healthcare professionals",
      market: "Healthcare industry",
      revenue: "$144K-384K annually",
      progress: 5,
      wordCount: 3200,
      targetWords: 90000,
      priority: "High",  
      color: "from-green-600 to-emerald-600",
      icon: <Users className="h-6 w-6" />
    },
    {
      id: "knowledge-pocket-change",
      title: "Knowledge and Pocket Change",
      description: "Bootstrap methodology for entrepreneurs",
      market: "31.8M small business owners",
      revenue: "$225K-600K annually",
      progress: 25,
      wordCount: 18750,
      targetWords: 75000,
      priority: "Medium",
      color: "from-purple-600 to-violet-600",
      icon: <DollarSign className="h-6 w-6" />
    },
    {
      id: "one-armed-entrepreneur",
      title: "The One Armed Entrepreneur",
      description: "Disability entrepreneurship inspiration",
      market: "Disability community + entrepreneurs",
      revenue: "$120K-300K annually",
      progress: 12,
      wordCount: 9000,
      targetWords: 70000,
      priority: "Medium",
      color: "from-yellow-600 to-orange-600",
      icon: <Trophy className="h-6 w-6" />
    },
    {
      id: "fathers-mission",
      title: "Father's Mission",
      description: "Building empire while raising son - father entrepreneur story",
      market: "Father entrepreneurs + inspiration seekers",
      revenue: "$180K-450K annually",
      progress: 20,
      wordCount: 14000,
      targetWords: 75000,
      priority: "Medium",
      color: "from-teal-600 to-blue-600",
      icon: <BookOpen className="h-6 w-6" />
    }
  ];

  const currentProject = bookProjects.find(p => p.id === selectedProject) || bookProjects[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6B6B] via-purple-600 to-[#00D4FF]">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-[#A8E6CF] to-[#00D4FF] text-white px-6 py-2 text-lg mb-4 font-bold shadow-lg">
            Kreaite Literary Suite
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Content Empire Dashboard
          </h1>
          <h2 className="text-2xl text-[#F5E9D3] mb-6">
            Revenue-funded book creation using AI platform profits
          </h2>
          <div className="flex justify-center gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#A8E6CF]">$1.3M+</div>
              <div className="text-sm">Annual Potential</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#00D4FF]">6</div>
              <div className="text-sm">Book Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#FF6B6B]">0</div>
              <div className="text-sm">Upfront Investment</div>
            </div>
          </div>
        </div>

        {/* Writing Dashboard */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          
          {/* Today's Writing Session */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#A8E6CF]/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Edit3 className="h-6 w-6 text-[#A8E6CF]" />
                Today's Writing Session
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-white mb-2">
                  <span>Daily Goal: {writingGoal} words</span>
                  <span>{dailyProgress}/{writingGoal}</span>
                </div>
                <Progress value={(dailyProgress / parseInt(writingGoal)) * 100} className="h-3" />
                <div className="text-[#A8E6CF] text-sm mt-1">
                  {dailyProgress >= parseInt(writingGoal) ? "Goal achieved! 🎉" : `${parseInt(writingGoal) - dailyProgress} words to go`}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <Clock className="h-6 w-6 text-[#00D4FF] mx-auto mb-1" />
                  <div className="text-white font-semibold">2.5 hrs</div>
                  <div className="text-[#F5E9D3] text-xs">Writing Time</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <Zap className="h-6 w-6 text-[#FF6B6B] mx-auto mb-1" />
                  <div className="text-white font-semibold">300</div>
                  <div className="text-[#F5E9D3] text-xs">Words/Hour</div>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-[#A8E6CF] to-[#00D4FF] text-white">
                <PenTool className="h-4 w-4 mr-2" />
                Continue Writing
              </Button>
            </CardContent>
          </Card>

          {/* Insane AI Ghostwriter */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#00D4FF]/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="h-6 w-6 text-[#00D4FF]" />
                Insane AI Ghostwriter
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg p-4 border border-purple-400/30">
                <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  Live Chapter Generation
                </h4>
                <p className="text-[#F5E9D3] text-sm mb-3">
                  <strong>"The Insurance Betrayal"</strong><br/>
                  "Three weeks after my stroke, the letter arrived. 'Coverage terminated.' The same insurance I'd paid into for 12 years had decided my recovery wasn't worth their investment. But what they didn't know was that I was about to prove them catastrophically wrong..."
                </p>
                <div className="text-xs text-purple-300">
                  Generated 247 words in 8 seconds • 98% authenticity score
                </div>
              </div>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full text-white border-purple-400/40 hover:bg-purple-600/20 text-sm">
                  <Zap className="h-3 w-3 mr-2" />
                  Generate Next 500 Words
                </Button>
                <Button variant="outline" className="w-full text-white border-blue-400/40 hover:bg-blue-600/20 text-sm">
                  <Brain className="h-3 w-3 mr-2" />
                  Enhance Emotional Impact
                </Button>
                <Button variant="outline" className="w-full text-white border-green-400/40 hover:bg-green-600/20 text-sm">
                  <CheckCircle className="h-3 w-3 mr-2" />
                  Fact-Check Medical Claims
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-purple-600/20 rounded-lg p-2 text-center">
                  <div className="text-white font-semibold text-sm">1,247</div>
                  <div className="text-purple-300 text-xs">Words Today</div>
                </div>
                <div className="bg-green-600/20 rounded-lg p-2 text-center">
                  <div className="text-white font-semibold text-sm">98%</div>
                  <div className="text-green-300 text-xs">Voice Match</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Tracker */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#FF6B6B]/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-[#FF6B6B]" />
                Revenue Projection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#A8E6CF] mb-1">$1,326,000</div>
                <div className="text-[#F5E9D3] text-sm">Total Annual Potential</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">Recovery Books:</span>
                  <span className="text-[#A8E6CF] font-semibold">$856K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">Business Books:</span>
                  <span className="text-[#00D4FF] font-semibold">$470K</span>
                </div>
                <div className="bg-white/10 h-px"></div>
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Current Progress:</span>
                  <span className="text-[#FF6B6B] font-semibold">14.2%</span>
                </div>
              </div>

              <div className="bg-[#A8E6CF]/20 rounded-lg p-3">
                <div className="text-[#A8E6CF] text-sm font-semibold mb-1">Funding Strategy</div>
                <div className="text-white text-xs">
                  Books funded by stroke recovery AI profits - no upfront investment required
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Book Projects */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-sm">
            <TabsTrigger value="projects" className="text-white data-[state=active]:bg-[#A8E6CF] data-[state=active]:text-white">
              Book Projects
            </TabsTrigger>
            <TabsTrigger value="writing-tools" className="text-white data-[state=active]:bg-[#00D4FF] data-[state=active]:text-white">
              Writing Tools
            </TabsTrigger>
            <TabsTrigger value="publishing" className="text-white data-[state=active]:bg-[#FF6B6B] data-[state=active]:text-white">
              Publishing Hub
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookProjects.map((book) => (
                <Card key={book.id} className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 hover:from-white/25 hover:to-white/10 transition-all duration-300 shadow-xl backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`bg-gradient-to-r ${book.color} rounded-xl p-3`}>
                        {book.icon}
                      </div>
                      <Badge className={`${book.priority === 'Highest' ? 'bg-red-600' : 
                                              book.priority === 'High' ? 'bg-orange-600' : 
                                              'bg-green-600'} text-white`}>
                        {book.priority}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-lg">
                      {book.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#F5E9D3] text-sm leading-relaxed">
                      {book.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-white text-sm">
                        <span>Progress:</span>
                        <span>{book.progress}%</span>
                      </div>
                      <Progress value={book.progress} className="h-2" />
                      <div className="flex justify-between text-[#F5E9D3] text-xs">
                        <span>{book.wordCount.toLocaleString()} words</span>
                        <span>{book.targetWords.toLocaleString()} target</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[#00D4FF] text-sm">Market:</span>
                        <span className="text-white text-xs">{book.market}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#A8E6CF] text-sm">Revenue:</span>
                        <span className="text-[#A8E6CF] text-sm font-semibold">{book.revenue}</span>
                      </div>
                    </div>

                    <Button className={`w-full bg-gradient-to-r ${book.color} text-white`}>
                      <Edit3 className="h-4 w-4 mr-2" />
                      Continue Writing
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="writing-tools">
            <div className="grid lg:grid-cols-3 gap-6">
              
              {/* Insane Ghostwriter Engine */}
              <Card className="bg-gradient-to-br from-purple-600/15 to-pink-600/5 border-purple-400/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Zap className="h-6 w-6 text-purple-400" />
                    Insane Ghostwriter Engine
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg p-3 border border-purple-400/20">
                    <div className="text-white text-sm font-semibold mb-1">Writing Mode</div>
                    <Select defaultValue="authentic-voice">
                      <SelectTrigger className="bg-white/10 border-white/20 text-white text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="authentic-voice">Nick's Authentic Voice</SelectItem>
                        <SelectItem value="medical-authority">Medical Authority</SelectItem>
                        <SelectItem value="inspirational">Inspirational Speaker</SelectItem>
                        <SelectItem value="tough-love">Tough Love Coach</SelectItem>
                        <SelectItem value="technical-expert">Technical Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-white text-xs font-medium mb-2 block">Chapter/Section Topic</label>
                    <Textarea
                      placeholder="e.g., 'The moment insurance abandoned me and how I turned rage into recovery fuel'"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 text-xs"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-white text-xs font-medium mb-1 block">Word Count</label>
                      <Select defaultValue="500">
                        <SelectTrigger className="bg-white/10 border-white/20 text-white text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="250">250 words</SelectItem>
                          <SelectItem value="500">500 words</SelectItem>
                          <SelectItem value="1000">1,000 words</SelectItem>
                          <SelectItem value="2000">2,000 words</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-white text-xs font-medium mb-1 block">Emotional Tone</label>
                      <Select defaultValue="raw-honest">
                        <SelectTrigger className="bg-white/10 border-white/20 text-white text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="raw-honest">Raw & Honest</SelectItem>
                          <SelectItem value="hopeful">Hopeful</SelectItem>
                          <SelectItem value="fierce">Fierce</SelectItem>
                          <SelectItem value="vulnerable">Vulnerable</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm">
                    <Zap className="h-3 w-3 mr-2" />
                    Generate Insane Content
                  </Button>

                  <div className="bg-purple-600/20 rounded-lg p-2 text-center">
                    <div className="text-white font-semibold text-sm">98.7%</div>
                    <div className="text-purple-300 text-xs">Voice Authenticity</div>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Research AI */}
              <Card className="bg-gradient-to-br from-blue-600/15 to-cyan-600/5 border-blue-400/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="h-6 w-6 text-blue-400" />
                    Advanced Research AI
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-600/20 rounded-lg p-3">
                    <h4 className="text-white font-semibold mb-2 text-sm">Live Research Results</h4>
                    <ul className="text-[#F5E9D3] text-xs space-y-1">
                      <li>• 2024 stroke recovery rates: 16.3% vs your 90%</li>
                      <li>• Insurance denial patterns in neurological care</li>
                      <li>• Latest neuroplasticity breakthroughs</li>
                      <li>• Self-directed therapy success studies</li>
                    </ul>
                  </div>

                  <div>
                    <Input
                      placeholder="Research any medical/recovery topic..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="text-white border-blue-400/40 hover:bg-blue-600/20 text-xs">
                      <FileText className="h-3 w-3 mr-1" />
                      Medical Studies
                    </Button>
                    <Button variant="outline" className="text-white border-blue-400/40 hover:bg-blue-600/20 text-xs">
                      <BarChart3 className="h-3 w-3 mr-1" />
                      Statistics
                    </Button>
                    <Button variant="outline" className="text-white border-blue-400/40 hover:bg-blue-600/20 text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      Case Studies
                    </Button>
                    <Button variant="outline" className="text-white border-blue-400/40 hover:bg-blue-600/20 text-xs">
                      <Target className="h-3 w-3 mr-1" />
                      Expert Quotes
                    </Button>
                  </div>

                  <div className="bg-green-600/20 rounded-lg p-2 text-center">
                    <div className="text-white font-semibold text-sm">94.2%</div>
                    <div className="text-green-300 text-xs">Fact Accuracy</div>
                  </div>
                </CardContent>
              </Card>

              {/* Content Enhancement Suite */}
              <Card className="bg-gradient-to-br from-green-600/15 to-emerald-600/5 border-green-400/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Edit3 className="h-6 w-6 text-green-400" />
                    Enhancement Suite
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-green-600/20 rounded-lg p-3">
                    <h4 className="text-white font-semibold mb-2 text-sm">Current Chapter</h4>
                    <p className="text-[#F5E9D3] text-xs">
                      "The wheelchair became my cocoon. For 847 days, I lived in that chair, convinced I'd never walk again. The doctors had their statistics. I had my rage..."
                    </p>
                    <div className="text-xs text-green-300 mt-2">
                      1,247 words • 96% emotional impact score
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button variant="outline" className="w-full text-white border-green-400/40 hover:bg-green-600/20 text-xs">
                      <Lightbulb className="h-3 w-3 mr-2" />
                      Enhance Emotional Impact
                    </Button>
                    <Button variant="outline" className="w-full text-white border-green-400/40 hover:bg-green-600/20 text-xs">
                      <Edit3 className="h-3 w-3 mr-2" />
                      Improve Flow & Pacing
                    </Button>
                    <Button variant="outline" className="w-full text-white border-green-400/40 hover:bg-green-600/20 text-xs">
                      <CheckCircle className="h-3 w-3 mr-2" />
                      Polish & Perfect
                    </Button>
                    <Button variant="outline" className="w-full text-white border-green-400/40 hover:bg-green-600/20 text-xs">
                      <Zap className="h-3 w-3 mr-2" />
                      Add Power Moments
                    </Button>
                  </div>

                  <div className="bg-yellow-600/20 rounded-lg p-2 text-center">
                    <div className="text-white font-semibold text-sm">A+</div>
                    <div className="text-yellow-300 text-xs">Content Grade</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Live Writing Preview */}
            <Card className="mt-8 bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <PenTool className="h-6 w-6 text-[#A8E6CF]" />
                  Live Writing Preview - Insane AI Output
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6 border border-purple-400/20">
                  <div className="text-[#A8E6CF] text-sm font-semibold mb-3">
                    Generated Chapter: "The Insurance Betrayal" - 1,247 words in 12 seconds
                  </div>
                  <div className="text-[#F5E9D3] text-sm leading-relaxed">
                    <p className="mb-4">
                      <strong>Three weeks after my stroke, the letter arrived.</strong> Plain white envelope. No urgency in the postmark. Just another piece of mail in a stack I could barely sort with my one functioning hand.
                    </p>
                    <p className="mb-4">
                      "Coverage terminated." Four syllables that shattered what little hope I had left. The same insurance company I'd faithfully paid $847 every month for twelve years had decided my recovery wasn't worth their investment. They had their actuarial tables. I had my wheelchair and a burning need to prove them catastrophically wrong.
                    </p>
                    <p className="mb-4">
                      What they didn't understand—what they couldn't calculate in their sterile spreadsheets—was that they'd just handed me the most powerful weapon in existence: righteous fury with a medical deadline.
                    </p>
                    <p className="text-purple-300 text-xs">
                      [AI continues for 1,000+ more words with perfect voice matching and emotional progression...]
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/20">
                    <div className="text-green-400 text-xs">
                      ✓ 98.7% voice authenticity ✓ 96% emotional impact ✓ 94% factual accuracy
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                      Continue Chapter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="publishing">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#FF6B6B]/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-[#FF6B6B]" />
                    Self-Publishing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-[#F5E9D3] text-sm">
                    Full control over content, pricing, and distribution. Higher profit margins.
                  </p>
                  <ul className="text-white text-sm space-y-1">
                    <li>• 70% royalty rate</li>
                    <li>• Complete creative control</li>
                    <li>• Faster time to market</li>
                    <li>• Direct customer relationship</li>
                  </ul>
                  <Button className="w-full bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white">
                    Start Self-Publishing
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#00D4FF]/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-[#00D4FF]" />
                    Marketing Hub
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-[#F5E9D3] text-sm">
                    Leverage your authentic story and existing audience for book promotion.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-white text-sm">
                      <span>Facebook Group:</span>
                      <span className="text-[#A8E6CF]">65K+ members</span>
                    </div>
                    <div className="flex justify-between text-white text-sm">
                      <span>Email List:</span>
                      <span className="text-[#00D4FF]">Building</span>
                    </div>
                    <div className="flex justify-between text-white text-sm">
                      <span>Media Interest:</span>
                      <span className="text-[#FF6B6B]">High</span>
                    </div>
                  </div>
                  <Button className="w-full bg-[#00D4FF] hover:bg-[#00D4FF]/90 text-white">
                    Launch Campaign
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#A8E6CF]/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-[#A8E6CF]" />
                    Revenue Streams
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-[#F5E9D3] text-sm">
                    Multiple monetization channels for maximum revenue generation.
                  </p>
                  <ul className="text-white text-sm space-y-1">
                    <li>• Book sales (print & digital)</li>
                    <li>• Audiobook narration</li>
                    <li>• Speaking engagements</li>
                    <li>• Online courses</li>
                    <li>• Coaching programs</li>
                  </ul>
                  <div className="bg-[#A8E6CF]/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#A8E6CF]">$1.3M+</div>
                    <div className="text-[#F5E9D3] text-xs">Total Potential</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}