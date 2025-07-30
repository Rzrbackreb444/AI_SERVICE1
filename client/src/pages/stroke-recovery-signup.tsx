import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Brain, Trophy, CheckCircle, Star, DollarSign, Users, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function StrokeRecoverySignup() {
  const [signupData, setSignupData] = useState({
    email: "",
    phone: "",
    name: "",
    strokeDate: "",
    currentChallenges: "",
    goals: "",
    plan: "recovery-pro"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/start-recovery-program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData)
      });

      if (response.ok) {
        toast({
          title: "Welcome to Your Recovery Journey!",
          description: "Check your email for next steps. Your AI coach is ready.",
        });
      } else {
        throw new Error('Signup failed');
      }
    } catch (error) {
      toast({
        title: "Signup Error",
        description: "Please try again or contact Nick directly at 479-883-4314",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-green-600 text-white px-6 py-2 text-lg mb-4">
            Ready to Start Your Recovery Revolution?
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Join The One-Armed Recovery Coach
          </h1>
          <h2 className="text-2xl text-blue-300 mb-6">
            Built by the stroke survivor who achieved 90% recovery
          </h2>
          <div className="flex justify-center gap-8 text-white mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">90%</div>
              <div className="text-sm">Nick's Recovery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-400">16%</div>
              <div className="text-sm">Medical Average</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-sm">AI Coaching</div>
            </div>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 border-white/20 relative">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-xl">Recovery Starter</CardTitle>
              <div className="text-3xl font-bold text-blue-400">$97<span className="text-base">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Basic AI coaching</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Weekly recovery plans</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Community access</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Progress tracking</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-blue-600 border-purple-400 relative transform scale-105">
            <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-1">
              MOST POPULAR
            </Badge>
            <CardHeader className="text-center">
              <CardTitle className="text-white text-xl">Recovery Pro</CardTitle>
              <div className="text-3xl font-bold text-white">$197<span className="text-base">/month</span></div>
              <p className="text-blue-100 text-sm">Everything in Starter, plus:</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Full AI coaching with Nick's methods</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Daily personalized plans</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Family communication tools</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Video content library</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Direct message access to Nick</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 relative">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-xl">Recovery Premium</CardTitle>
              <div className="text-3xl font-bold text-yellow-400">$397<span className="text-base">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Everything in Pro</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Monthly video calls with Nick</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Custom recovery protocols</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Priority AI support</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-sm">Family coaching sessions</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Signup Form */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-white text-center flex items-center justify-center gap-2">
                <Heart className="h-6 w-6 text-red-400" />
                Start Your Recovery Revolution Today
              </CardTitle>
              <p className="text-blue-200 text-center">
                Join the hundreds of stroke survivors already transforming their lives with Nick's proven methods
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Full Name *</label>
                    <Input
                      required
                      value={signupData.name}
                      onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Email Address *</label>
                    <Input
                      type="email"
                      required
                      value={signupData.email}
                      onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Phone Number *</label>
                    <Input
                      type="tel"
                      required
                      value={signupData.phone}
                      onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Stroke Date</label>
                    <Input
                      type="date"
                      value={signupData.strokeDate}
                      onChange={(e) => setSignupData({...signupData, strokeDate: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Current Challenges</label>
                  <Textarea
                    value={signupData.currentChallenges}
                    onChange={(e) => setSignupData({...signupData, currentChallenges: e.target.value})}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    placeholder="What are your biggest recovery challenges right now?"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Recovery Goals</label>
                  <Textarea
                    value={signupData.goals}
                    onChange={(e) => setSignupData({...signupData, goals: e.target.value})}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    placeholder="What would success look like for you?"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Choose Your Plan</label>
                  <Select value={signupData.plan} onValueChange={(value) => setSignupData({...signupData, plan: value})}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recovery-starter">Recovery Starter - $97/month</SelectItem>
                      <SelectItem value="recovery-pro">Recovery Pro - $197/month (Recommended)</SelectItem>
                      <SelectItem value="recovery-premium">Recovery Premium - $397/month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-blue-200 text-sm mb-2">
                    ✓ 30-day money-back guarantee
                  </p>
                  <p className="text-blue-200 text-sm mb-2">
                    ✓ Cancel anytime, no questions asked
                  </p>
                  <p className="text-blue-200 text-sm">
                    ✓ Your AI coach starts working immediately
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-4 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="h-5 w-5 mr-2 animate-spin" />
                      Setting Up Your Recovery Program...
                    </>
                  ) : (
                    <>
                      <Trophy className="h-5 w-5 mr-2" />
                      Start My Recovery Revolution - ${signupData.plan === 'recovery-starter' ? '97' : signupData.plan === 'recovery-pro' ? '197' : '397'}/month
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Success Stories */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Real Recovery Stories from Nick's Program
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-200 text-sm mb-4">
                  "I was wheelchair-bound for 8 months. Nick's AI coach gave me hope and a real plan. Now I'm walking again and back to work!"
                </p>
                <div className="text-white font-semibold">Maria S.</div>
                <div className="text-blue-300 text-sm">85% Recovery in 10 months</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-200 text-sm mb-4">
                  "The AI knew exactly what I needed when I needed it. Like having Nick as my personal coach 24/7."
                </p>
                <div className="text-white font-semibold">David R.</div>
                <div className="text-blue-300 text-sm">90% Recovery, returned to work</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-200 text-sm mb-4">
                  "I actually feel sharper than before my stroke. This program is revolutionary."
                </p>
                <div className="text-white font-semibold">Jennifer L.</div>
                <div className="text-blue-300 text-sm">95% Recovery, full cognitive function</div>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </div>
  );
}