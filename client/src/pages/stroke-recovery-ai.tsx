import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Heart, Target, Trophy, AlertCircle, CheckCircle, Timer, TrendingUp } from "lucide-react";

export default function StrokeRecoveryAI() {
  const [assessment, setAssessment] = useState({
    strokeType: "",
    timeFrame: "",
    affectedAreas: "",
    currentMobility: "",
    goals: "",
    support: ""
  });
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis - in real app, this would call OpenAI
    setTimeout(() => {
      const mockAnalysis = {
        recoveryPlan: {
          phase1: "Foundation Building (Weeks 1-4)",
          phase2: "Active Recovery (Weeks 5-12)", 
          phase3: "Independence Mastery (Weeks 13-24)"
        },
        personalizedInsights: [
          "Based on your left-side weakness, focus on cross-lateral exercises",
          "Your high motivation score indicates accelerated recovery potential",
          "Family support system will increase success rate by 40%"
        ],
        weeklyTasks: [
          "Daily mirror therapy sessions (15 minutes)",
          "Cognitive exercises using affected hand",
          "Balance training with progressive difficulty"
        ],
        recoveryProbability: 87,
        timeEstimate: "8-12 months to functional independence"
      };
      setAiAnalysis(mockAnalysis);
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-green-600 text-white px-6 py-2 text-lg mb-4">
            Revolutionary AI Recovery Technology
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            The One-Armed Recovery Coach
          </h1>
          <h2 className="text-2xl text-blue-300 mb-6">
            AI-Powered Stroke Recovery Based on 90% Self-Directed Success
          </h2>
          <div className="flex justify-center gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">90%</div>
              <div className="text-sm">Recovery Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">795K</div>
              <div className="text-sm">New Strokes/Year</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">$817M</div>
              <div className="text-sm">Market by 2034</div>
            </div>
          </div>
        </div>

        {/* Personal Story Section */}
        <Card className="mb-12 bg-white/10 border-white/20">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Built by Someone Who Beat the Odds
                </h3>
                <p className="text-blue-200 mb-4">
                  After my stroke at 36, doctors gave me a 16% chance of meaningful recovery. 
                  Instead of accepting that, I developed my own methods and achieved 90% recovery.
                </p>
                <p className="text-blue-200 mb-4">
                  Now I've combined those breakthrough techniques with cutting-edge AI to create 
                  the first personalized stroke recovery system that adapts to YOUR specific situation.
                </p>
                <div className="flex gap-4">
                  <Badge className="bg-red-600 text-white">Stroke Survivor</Badge>
                  <Badge className="bg-green-600 text-white">AI Expert</Badge>
                  <Badge className="bg-purple-600 text-white">Recovery Coach</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-red-900/30 border-red-500">
                  <CardContent className="p-4 text-center">
                    <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">16%</div>
                    <div className="text-red-300 text-sm">Average Recovery</div>
                  </CardContent>
                </Card>
                <Card className="bg-green-900/30 border-green-500">
                  <CardContent className="p-4 text-center">
                    <Trophy className="h-8 w-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">90%</div>
                    <div className="text-green-300 text-sm">My Recovery</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assessment Form */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="h-6 w-6 text-blue-400" />
                Personalized Recovery Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Stroke Type</label>
                <Select value={assessment.strokeType} onValueChange={(value) => setAssessment({...assessment, strokeType: value})}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select stroke type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ischemic">Ischemic Stroke</SelectItem>
                    <SelectItem value="hemorrhagic">Hemorrhagic Stroke</SelectItem>
                    <SelectItem value="tia">TIA (Mini Stroke)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Time Since Stroke</label>
                <Select value={assessment.timeFrame} onValueChange={(value) => setAssessment({...assessment, timeFrame: value})}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select timeframe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="acute">Less than 3 months</SelectItem>
                    <SelectItem value="subacute">3-6 months</SelectItem>
                    <SelectItem value="chronic">6+ months</SelectItem>
                    <SelectItem value="years">Multiple years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Affected Areas</label>
                <Textarea
                  placeholder="Describe what parts of your body/mind were affected..."
                  value={assessment.affectedAreas}
                  onChange={(e) => setAssessment({...assessment, affectedAreas: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Current Mobility Level</label>
                <Select value={assessment.currentMobility} onValueChange={(value) => setAssessment({...assessment, currentMobility: value})}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select current mobility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wheelchair">Wheelchair dependent</SelectItem>
                    <SelectItem value="walker">Walker/cane assisted</SelectItem>
                    <SelectItem value="limited">Limited walking</SelectItem>
                    <SelectItem value="independent">Independent walking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Recovery Goals</label>
                <Textarea
                  placeholder="What specific goals do you want to achieve?"
                  value={assessment.goals}
                  onChange={(e) => setAssessment({...assessment, goals: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <Button 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !assessment.strokeType || !assessment.timeFrame}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                {isAnalyzing ? (
                  <>
                    <Timer className="h-4 w-4 mr-2 animate-spin" />
                    AI Analyzing Your Recovery Potential...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Generate Your Personal Recovery Plan
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* AI Analysis Results */}
          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="h-6 w-6 text-purple-400" />
                AI Recovery Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!aiAnalysis && !isAnalyzing && (
                <div className="text-center py-12">
                  <Brain className="h-16 w-16 text-white/30 mx-auto mb-4" />
                  <p className="text-white/60">Complete the assessment to receive your personalized recovery plan</p>
                </div>
              )}

              {isAnalyzing && (
                <div className="text-center py-12">
                  <Timer className="h-16 w-16 text-blue-400 mx-auto mb-4 animate-spin" />
                  <p className="text-white mb-4">AI analyzing your recovery potential...</p>
                  <Progress value={75} className="w-full max-w-sm mx-auto" />
                </div>
              )}

              {aiAnalysis && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-400 mb-2">
                      {aiAnalysis.recoveryProbability}%
                    </div>
                    <p className="text-white">Recovery Probability</p>
                    <p className="text-blue-300 text-sm">{aiAnalysis.timeEstimate}</p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      Personalized Insights
                    </h4>
                    <div className="space-y-2">
                      {aiAnalysis.personalizedInsights.map((insight, index) => (
                        <div key={index} className="bg-white/5 rounded-lg p-3">
                          <p className="text-blue-200 text-sm">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-400" />
                      Weekly Action Plan
                    </h4>
                    <div className="space-y-2">
                      {aiAnalysis.weeklyTasks.map((task, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-white text-sm">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Start My Recovery Program - $197/month
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Value Proposition */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Heart className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Authentic Experience</h3>
              <p className="text-blue-200 text-sm">
                Created by someone who lived through stroke recovery and achieved extraordinary results
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Brain className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">AI-Powered Personalization</h3>
              <p className="text-blue-200 text-sm">
                Advanced AI analyzes your specific situation and creates a recovery plan just for you
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Trophy className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Proven Results</h3>
              <p className="text-blue-200 text-sm">
                90% recovery rate vs 16% industry average - results that speak for themselves
              </p>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}