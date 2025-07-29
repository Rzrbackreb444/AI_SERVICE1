import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Sparkles, 
  Zap, 
  Image as ImageIcon,
  Brain,
  Cpu,
  Building,
  ArrowRight,
  Star,
  Palette
} from "lucide-react";
import { Link } from "wouter";

export default function PremiumShowcase() {
  const [selectedFeature, setSelectedFeature] = useState("ai-graphics");

  const features = [
    {
      id: "ai-graphics",
      title: "DALL-E 3 AI Graphics",
      description: "Custom equipment diagrams, industrial cockpit visuals, and premium business graphics generated in real-time",
      icon: Sparkles,
      color: "from-purple-500 to-pink-500",
      image: "/api/placeholder/800/400"
    },
    {
      id: "industrial-cockpit",
      title: "Industrial Cockpit Interface",
      description: "Authentic commercial equipment diagnostics with real-time AI visualizations and professional control panels",
      icon: Cpu,
      color: "from-blue-500 to-cyan-400",
      image: "/api/placeholder/800/400"
    },
    {
      id: "visual-generator",
      title: "Premium Visual Generator",
      description: "Standalone DALL-E 3 graphics creator with multiple industrial styles and HD quality output",
      icon: Palette,
      color: "from-green-500 to-blue-500",
      image: "/api/placeholder/800/400"
    },
    {
      id: "business-dashboard",
      title: "AI Business Intelligence",
      description: "Professional analytics dashboard with AI-generated custom visuals and real-time equipment monitoring",
      icon: Building,
      color: "from-orange-500 to-red-500",
      image: "/api/placeholder/800/400"
    }
  ];

  const currentFeature = features.find(f => f.id === selectedFeature);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-white">LaundryIQ™</h1>
                <p className="text-blue-200 text-xl font-mono">Premium AI Graphics Platform</p>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-white leading-tight">
              Category-Defining Visual Experience
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              The most immersive commercial equipment management platform ever created, 
              featuring AI-generated premium graphics, industrial cockpit interfaces, 
              and professional-grade diagnostic visualizations.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-green-500 text-white px-4 py-2 text-lg">
                <Star className="h-4 w-4 mr-1" />
                DALL-E 3 Integration
              </Badge>
              <Badge className="bg-blue-500 text-white px-4 py-2 text-lg">
                <Zap className="h-4 w-4 mr-1" />
                Industrial UI
              </Badge>
              <Badge className="bg-purple-500 text-white px-4 py-2 text-lg">
                <Brain className="h-4 w-4 mr-1" />
                AI Diagnostics
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/premium-auth">
                <Button className="h-14 px-8 text-lg bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold shadow-2xl">
                  <Crown className="h-5 w-5 mr-2" />
                  Experience Premium Platform
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/premium-demo">
                <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-slate-900 font-semibold">
                  <ImageIcon className="h-5 w-5 mr-2" />
                  Try Visual Generator
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Showcase */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Feature Selection */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Premium Features</h3>
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.id}
                  className={`cursor-pointer transition-all duration-300 border-2 ${
                    selectedFeature === feature.id
                      ? 'border-cyan-400 bg-slate-800/80'
                      : 'border-slate-700 bg-slate-800/40 hover:bg-slate-800/60'
                  }`}
                  onClick={() => setSelectedFeature(feature.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Feature Preview */}
          <div className="lg:col-span-2">
            {currentFeature && (
              <Card className="bg-slate-800 border-slate-700 h-full">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    <div className={`w-8 h-8 rounded bg-gradient-to-r ${currentFeature.color} flex items-center justify-center`}>
                      <currentFeature.icon className="h-4 w-4 text-white" />
                    </div>
                    {currentFeature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg border border-slate-600 flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${currentFeature.color} flex items-center justify-center mx-auto`}>
                        <currentFeature.icon className="h-8 w-8 text-white" />
                      </div>
                      <p className="text-slate-300 font-medium">Premium {currentFeature.title} Preview</p>
                      <p className="text-slate-400 text-sm max-w-md">
                        {currentFeature.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link href="/premium-auth">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
                        <Crown className="h-4 w-4 mr-2" />
                        Access Full Platform
                      </Button>
                    </Link>
                    <Link href="/premium-demo">
                      <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Try Demo
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-900 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready for the Most Immersive Experience?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Join the elite tier of commercial operators using AI-powered premium graphics
          </p>
          <Link href="/premium-auth">
            <Button className="h-16 px-12 text-xl bg-gradient-to-r from-green-600 to-blue-500 hover:from-green-700 hover:to-blue-600 text-white font-bold shadow-2xl">
              <Crown className="h-6 w-6 mr-3" />
              Start Premium Experience
              <ArrowRight className="h-6 w-6 ml-3" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}