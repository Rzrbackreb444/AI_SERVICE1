import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Heart, Brain, Target, AlertTriangle, CheckCircle, Zap, Users } from "lucide-react";

export default function CrisisNavigator() {
  const crisisTypes = [
    {
      title: "Medical Crisis",
      description: "Stroke, heart attack, cancer, chronic illness",
      icon: <Heart className="h-8 w-8 text-red-400" />,
      expertise: "Survived stroke at 36, navigated complex medical system"
    },
    {
      title: "Financial Crisis", 
      description: "Job loss, bankruptcy, overwhelming debt",
      icon: <Target className="h-8 w-8 text-yellow-400" />,
      expertise: "Built business from nothing, resourcefulness over capital"
    },
    {
      title: "Addiction Crisis",
      description: "Substance abuse, gambling, behavioral addictions",
      icon: <Shield className="h-8 w-8 text-green-400" />,
      expertise: "Survived opioid epidemic, weight fluctuations, addiction patterns"
    },
    {
      title: "Violence/Trauma",
      description: "Physical violence, PTSD, life-threatening situations", 
      icon: <AlertTriangle className="h-8 w-8 text-orange-400" />,
      expertise: "Survived gun violence, multiple life-threatening situations"
    },
    {
      title: "Family Crisis",
      description: "Divorce, custody battles, family breakdown",
      icon: <Users className="h-8 w-8 text-blue-400" />,
      expertise: "Building empire while raising son, father's mission focus"
    },
    {
      title: "Identity Crisis",
      description: "Career change, life purpose, major transitions",
      icon: <Brain className="h-8 w-8 text-purple-400" />,
      expertise: "Reinvented self post-stroke, massive life transformation"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-red-600 text-white px-6 py-2 text-lg mb-4">
            Revolutionary Crisis Management AI
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            The Crisis Navigator
          </h1>
          <h2 className="text-2xl text-red-300 mb-6">
            AI-powered crisis guidance from someone who survived them all
          </h2>
          <div className="flex justify-center gap-8 text-white mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-400">6</div>
              <div className="text-sm">Major Crisis Types</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">100%</div>
              <div className="text-sm">Survival Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">24/7</div>
              <div className="text-sm">AI Support</div>
            </div>
          </div>
        </div>

        {/* Personal Story */}
        <Card className="mb-12 bg-white/10 border-white/20">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Built by Someone Who Survived Everything</h3>
              <p className="text-red-200 text-lg">
                I've faced crisis after crisis and came out stronger. Now I use AI to share those survival strategies with you.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-red-600/20 rounded-lg p-4 text-center">
                <Heart className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Stroke at 36</div>
                <div className="text-red-300 text-sm">90% recovery achieved</div>
              </div>
              <div className="bg-yellow-600/20 rounded-lg p-4 text-center">
                <AlertTriangle className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Gun Violence</div>
                <div className="text-yellow-300 text-sm">Survived & thrived</div>
              </div>
              <div className="bg-green-600/20 rounded-lg p-4 text-center">
                <Shield className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Opioid Epidemic</div>
                <div className="text-green-300 text-sm">Overcame addiction</div>
              </div>
              <div className="bg-blue-600/20 rounded-lg p-4 text-center">
                <Target className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Weight Crisis</div>
                <div className="text-blue-300 text-sm">175-325 lbs journey</div>
              </div>
              <div className="bg-purple-600/20 rounded-lg p-4 text-center">
                <Brain className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Career Rebuild</div>
                <div className="text-purple-300 text-sm">AI entrepreneur</div>
              </div>
              <div className="bg-pink-600/20 rounded-lg p-4 text-center">
                <Users className="h-8 w-8 text-pink-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Father's Mission</div>
                <div className="text-pink-300 text-sm">Building for son</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Crisis Types */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/10">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-red-600">Crisis Types</TabsTrigger>
            <TabsTrigger value="how-it-works" className="text-white data-[state=active]:bg-red-600">How It Works</TabsTrigger>
            <TabsTrigger value="pricing" className="text-white data-[state=active]:bg-red-600">Get Help Now</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crisisTypes.map((crisis, index) => (
                <Card key={index} className="bg-white/10 border-white/20 hover:bg-white/15 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {crisis.icon}
                      <h3 className="text-white font-bold text-lg">{crisis.title}</h3>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">{crisis.description}</p>
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-red-200 text-sm">
                        <strong>My Experience:</strong> {crisis.expertise}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="how-it-works">
            <div className="space-y-8">
              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">How The Crisis Navigator Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="bg-red-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <h4 className="text-white font-semibold mb-2">Crisis Assessment</h4>
                      <p className="text-gray-300 text-sm">AI analyzes your specific crisis situation and immediate needs</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-yellow-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <h4 className="text-white font-semibold mb-2">Survival Strategy</h4>
                      <p className="text-gray-300 text-sm">Get personalized action plan based on proven survival methods</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-green-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <h4 className="text-white font-semibold mb-2">24/7 Guidance</h4>
                      <p className="text-gray-300 text-sm">AI coach provides ongoing support through the crisis</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-blue-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <h4 className="text-white font-semibold mb-2">Recovery Path</h4>
                      <p className="text-gray-300 text-sm">Long-term rebuilding strategy for life after crisis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pricing">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white/10 border-white/20 text-center">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                  <h3 className="text-white font-semibold mb-2">Crisis Support</h3>
                  <div className="text-3xl font-bold text-yellow-400 mb-2">$97</div>
                  <div className="text-yellow-300 text-sm mb-4">/month</div>
                  <ul className="text-gray-300 text-sm space-y-2 text-left">
                    <li>• 24/7 AI crisis coaching</li>
                    <li>• Personalized survival strategies</li>
                    <li>• Emergency action plans</li>
                    <li>• Recovery resource library</li>
                  </ul>
                  <Button className="w-full mt-6 bg-yellow-600 hover:bg-yellow-700 text-white">
                    Get Crisis Support
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-600 to-orange-600 text-center transform scale-105">
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white text-red-600 px-4 py-1">
                  MOST NEEDED
                </Badge>
                <CardContent className="p-6">
                  <AlertTriangle className="h-12 w-12 text-white mx-auto mb-4" />
                  <h3 className="text-white font-semibold mb-2">Crisis Navigator</h3>
                  <div className="text-3xl font-bold text-white mb-2">$297</div>
                  <div className="text-red-100 text-sm mb-4">/month</div>
                  <ul className="text-white text-sm space-y-2 text-left">
                    <li>• Everything in Crisis Support</li>
                    <li>• Direct message access to Nick</li>
                    <li>• Family crisis coaching</li>
                    <li>• Emergency response protocols</li>
                    <li>• Weekly progress check-ins</li>
                  </ul>
                  <Button className="w-full mt-6 bg-white text-red-600 font-bold hover:bg-gray-100">
                    Navigate Your Crisis
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 text-center">
                <CardContent className="p-6">
                  <Zap className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-white font-semibold mb-2">Crisis Master</h3>
                  <div className="text-3xl font-bold text-green-400 mb-2">$597</div>
                  <div className="text-green-300 text-sm mb-4">/month</div>
                  <ul className="text-gray-300 text-sm space-y-2 text-left">
                    <li>• Everything in Navigator</li>
                    <li>• Monthly video calls with Nick</li>
                    <li>• Custom crisis protocols</li>
                    <li>• Priority emergency support</li>
                    <li>• Recovery success guarantee</li>
                  </ul>
                  <Button className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white">
                    Master Any Crisis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Emergency Contact */}
        <Card className="mt-12 bg-red-600/20 border-red-500/30">
          <CardContent className="p-8 text-center">
            <AlertTriangle className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">In Immediate Crisis?</h3>
            <p className="text-red-200 mb-6">
              If you're in immediate danger or considering self-harm, please contact emergency services or call 988 (Suicide & Crisis Lifeline) immediately.
            </p>
            <p className="text-red-200">
              For non-emergency crisis support, the AI Navigator is available 24/7 to help guide you through whatever you're facing.
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}