import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Crown, 
  Sparkles, 
  TrendingUp, 
  Zap, 
  Target, 
  Loader2,
  CheckCircle,
  ArrowRight,
  Star,
  DollarSign,
  Clock,
  Shield
} from "lucide-react";

export default function IndustryTransformation() {
  const { toast } = useToast();
  const [currentDemo, setCurrentDemo] = useState(0);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const demoScenarios = [
    {
      title: "AI Equipment Diagnostics",
      description: "Instantly diagnose equipment issues with 94% accuracy",
      type: "equipment-diagram",
      equipmentType: "washer",
      valueProposition: "Saves $3,200 per avoided service call",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Industrial Command Center",
      description: "Professional cockpit interface for real-time monitoring",
      type: "industrial-cockpit",
      valueProposition: "Monitor 50+ machines from single dashboard",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Business Intelligence",
      description: "Executive-grade analytics and revenue optimization",
      type: "business-dashboard",
      valueProposition: "Average 23% revenue increase in 90 days",
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "Premium Environment",
      description: "Modern commercial laundromat visualization",
      type: "hero-background",
      valueProposition: "Elevate brand perception and customer experience",
      color: "from-orange-600 to-red-600"
    }
  ];

  // Auto-generate premium visuals
  const generatePremiumVisual = useMutation({
    mutationFn: async (scenario: typeof demoScenarios[0]) => {
      const response = await apiRequest("POST", "/api/graphics/generate", {
        type: scenario.type,
        equipmentType: scenario.equipmentType,
        style: "professional"
      });
      return response.json();
    },
    onSuccess: (data: any, variables) => {
      setGeneratedImages(prev => [...prev, data.imageUrl]);
      toast({
        title: "Premium Visual Generated!",
        description: `${variables.title} - Real DALL-E 3 image created`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Generation Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Auto-cycle through demos
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentDemo(prev => (prev + 1) % demoScenarios.length);
    }, 8000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Auto-generate on demo change
  useEffect(() => {
    if (isAutoPlaying && generatedImages.length < demoScenarios.length) {
      const scenario = demoScenarios[currentDemo];
      if (!generatedImages[currentDemo]) {
        generatePremiumVisual.mutate(scenario);
      }
    }
  }, [currentDemo, isAutoPlaying]);

  const currentScenario = demoScenarios[currentDemo];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center">
              <Crown className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white">Define the New Era</h1>
              <p className="text-xl text-blue-200">Revolutionary AI-Powered Laundry Intelligence</p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-green-700">
              <CardContent className="p-4 text-center">
                <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">$149</div>
                <div className="text-sm text-green-300">vs $1,821 competitors</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border-blue-700">
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">94%</div>
                <div className="text-sm text-blue-300">Diagnostic Accuracy</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-purple-700">
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">23%</div>
                <div className="text-sm text-purple-300">Revenue Increase</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-900/50 to-red-900/50 border-orange-700">
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">30s</div>
                <div className="text-sm text-orange-300">Response Time</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Live Demonstration */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-yellow-400" />
              Live Industry Transformation Demo
              <Button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                variant="outline"
                size="sm"
                className="ml-auto"
              >
                {isAutoPlaying ? "Pause" : "Play"} Auto-Demo
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Current Scenario */}
              <div className="space-y-4">
                <div className={`p-6 rounded-xl bg-gradient-to-r ${currentScenario.color} text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{currentScenario.title}</h3>
                  <p className="text-lg opacity-90 mb-4">{currentScenario.description}</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    <span className="font-semibold">{currentScenario.valueProposition}</span>
                  </div>
                </div>

                <Button
                  onClick={() => generatePremiumVisual.mutate(currentScenario)}
                  disabled={generatePremiumVisual.isPending}
                  className={`w-full bg-gradient-to-r ${currentScenario.color} hover:opacity-90 text-white py-4 text-lg`}
                >
                  {generatePremiumVisual.isPending ? (
                    <>
                      <Loader2 className="h-6 w-6 mr-2 animate-spin" />
                      Generating Premium Visual...
                    </>
                  ) : (
                    <>
                      <Zap className="h-6 w-6 mr-2" />
                      Generate {currentScenario.title}
                    </>
                  )}
                </Button>

                {/* Scenario Navigation */}
                <div className="flex gap-2 justify-center">
                  {demoScenarios.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentDemo(index);
                        setIsAutoPlaying(false);
                      }}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentDemo ? 'bg-white scale-125' : 'bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Generated Visual */}
              <div className="space-y-4">
                {generatedImages[currentDemo] ? (
                  <div className="space-y-4">
                    <div className="rounded-xl overflow-hidden border-2 border-green-500/30">
                      <img
                        src={generatedImages[currentDemo]}
                        alt={currentScenario.title}
                        className="w-full h-auto"
                        style={{ maxHeight: '400px', objectFit: 'contain' }}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-semibold">Premium Visual Generated - Real DALL-E 3</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-96 border-2 border-dashed border-slate-600 rounded-xl flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Premium visual will appear here</p>
                      <p className="text-sm">Click generate to create with DALL-E 3</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Transformation Strategy */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue-400" />
                Lead the Market
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-3">
              <p>Don't follow the industry - transform it. Premium visuals and AI capabilities create new standards.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-blue-400" />
                  <span className="text-sm">Set new visual standards</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-blue-400" />
                  <span className="text-sm">Justify premium pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-blue-400" />
                  <span className="text-sm">Force competitors to catch up</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="h-6 w-6 text-purple-400" />
                Premium Positioning
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-3">
              <p>When your product is demonstrably superior, premium pricing becomes justified and expected.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-purple-400" />
                  <span className="text-sm">Visual quality justifies cost</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-purple-400" />
                  <span className="text-sm">AI capabilities save thousands</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-purple-400" />
                  <span className="text-sm">Comprehensive solution value</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-green-400" />
                Market Evolution
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-3">
              <p>Revolutionary products create their own demand and educate the market on new possibilities.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-green-400" />
                  <span className="text-sm">Demonstrate clear ROI</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-green-400" />
                  <span className="text-sm">Build industry trust</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-green-400" />
                  <span className="text-sm">Establish market leadership</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-700">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Transform Your Industry, Command Premium Prices
            </h2>
            <p className="text-xl text-blue-200 mb-6">
              Revolutionary visuals + AI intelligence = Market leadership
            </p>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
              <Crown className="h-6 w-6 mr-2" />
              Start Your Premium Experience
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}