import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Heart, Shield, CheckCircle, Star, Zap, Users, Trophy } from "lucide-react";

export default function StrokeRecoverySignup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    strokeDate: "",
    currentChallenges: "",
    recoveryGoals: "",
    insuranceStatus: "",
    caregiverInvolved: false
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#00D4FF] via-blue-600 to-[#A8E6CF]">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-[#FF6B6B] to-[#00D4FF] text-white px-6 py-2 text-lg mb-4 font-bold shadow-lg">
            Join the 90% Recovery Revolution
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Start Your Recovery Journey
          </h1>
          <h2 className="text-2xl text-[#F5E9D3] mb-6">
            Get personalized AI coaching from someone who achieved 90% recovery
          </h2>
          
          {/* Success Stats */}
          <div className="flex justify-center gap-8 text-white mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#A8E6CF]">90%</div>
              <div className="text-sm">Nick's Recovery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#FF6B6B]">16%</div>
              <div className="text-sm">Medical Average</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">24/7</div>
              <div className="text-sm">AI Support</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Signup Form */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#A8E6CF]/30 shadow-2xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center gap-2">
                <Brain className="h-8 w-8 text-[#00D4FF]" />
                Start Your Recovery Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Full Name</label>
                  <Input
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Phone Number</label>
                  <Input
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Stroke Date (if applicable)</label>
                  <Input
                    type="date"
                    value={formData.strokeDate}
                    onChange={(e) => setFormData({...formData, strokeDate: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Current Challenges</label>
                <Textarea
                  placeholder="Describe your biggest recovery challenges (mobility, speech, cognitive, emotional, etc.)"
                  value={formData.currentChallenges}
                  onChange={(e) => setFormData({...formData, currentChallenges: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  rows={3}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Recovery Goals</label>
                <Textarea
                  placeholder="What specific improvements do you want to achieve?"
                  value={formData.recoveryGoals}
                  onChange={(e) => setFormData({...formData, recoveryGoals: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  rows={3}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Insurance Status</label>
                <Select value={formData.insuranceStatus} onValueChange={(value) => setFormData({...formData, insuranceStatus: value})}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select insurance situation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private-insurance">Private Insurance</SelectItem>
                    <SelectItem value="medicare">Medicare</SelectItem>
                    <SelectItem value="medicaid">Medicaid</SelectItem>
                    <SelectItem value="no-insurance">No Insurance</SelectItem>
                    <SelectItem value="insurance-denied">Insurance Denied Coverage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="caregiver"
                  checked={formData.caregiverInvolved}
                  onCheckedChange={(checked) => setFormData({...formData, caregiverInvolved: !!checked})}
                  className="border-white/30 data-[state=checked]:bg-[#A8E6CF]"
                />
                <label htmlFor="caregiver" className="text-white text-sm">
                  I have a caregiver who will be involved in my recovery
                </label>
              </div>

              <Button className="w-full bg-gradient-to-r from-[#A8E6CF] to-[#00D4FF] text-white py-4 text-lg font-bold shadow-xl">
                <Brain className="h-5 w-5 mr-2" />
                Start My Recovery Journey
              </Button>

              <div className="text-center">
                <p className="text-[#F5E9D3] text-sm">
                  ✓ Free initial assessment ✓ Personalized recovery plan ✓ 24/7 AI support
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Why This Works */}
          <div className="space-y-8">
            
            {/* Nick's Story */}
            <Card className="bg-gradient-to-br from-[#FF6B6B]/20 to-[#FF6B6B]/10 border-[#FF6B6B]/30 shadow-xl backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Heart className="h-12 w-12 text-[#FF6B6B] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Nick's Impossible Recovery</h3>
                  <p className="text-[#F5E9D3]">
                    At 36, doctors gave Nick a 16% chance of meaningful recovery. Through self-directed methods, 
                    he achieved 90% recovery and now helps others do the same.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#FF6B6B]">2018</div>
                    <div className="text-[#F5E9D3] text-sm">Stroke at 36</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#A8E6CF]">90%</div>
                    <div className="text-[#F5E9D3] text-sm">Recovery Achieved</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Success Stories */}
            <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#A8E6CF]/30 shadow-xl backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-400" />
                  Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                    </div>
                    <span className="text-white font-semibold">Sarah M.</span>
                  </div>
                  <p className="text-[#F5E9D3] text-sm">
                    "Nick's methods helped me regain speech that doctors said I'd never get back. The AI coaching is like having him with me 24/7."
                  </p>
                </div>
                
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                    </div>
                    <span className="text-white font-semibold">Michael R.</span>
                  </div>
                  <p className="text-[#F5E9D3] text-sm">
                    "When insurance cut me off, Nick's program became my lifeline. I've recovered mobility I thought was gone forever."
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* What You Get */}
            <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#00D4FF]/30 shadow-xl backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-6 w-6 text-[#00D4FF]" />
                  What You Get
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-[#F5E9D3]">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    Personalized recovery assessment and plan
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    24/7 AI coaching based on Nick's methods
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    Daily exercises and progress tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    Insurance navigation support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    Family/caregiver guidance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#A8E6CF]" />
                    Access to recovery community
                  </li>
                </ul>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Trusted by Stroke Survivors Worldwide</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <Users className="h-8 w-8 text-[#A8E6CF] mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">2,500+</div>
              <div className="text-[#F5E9D3] text-sm">Recovery Plans Created</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <Brain className="h-8 w-8 text-[#00D4FF] mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">87%</div>
              <div className="text-[#F5E9D3] text-sm">Show Improvement</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <Shield className="h-8 w-8 text-[#FF6B6B] mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">HIPAA</div>
              <div className="text-[#F5E9D3] text-sm">Compliant & Secure</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">4.9/5</div>
              <div className="text-[#F5E9D3] text-sm">Average Rating</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}