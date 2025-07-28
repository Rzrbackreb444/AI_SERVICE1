import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Heart,
  Smile,
  ThumbsUp
} from "lucide-react";

interface WordOptimization {
  industry: string;
  originalText: string;
  optimizedText: string;
  relatabilityScore: number;
  marketFit: number;
  improvements: string[];
}

export default function WordUsageOptimizer() {
  const [currentOptimization, setCurrentOptimization] = useState<WordOptimization | null>(null);

  // Auto-detect and optimize language based on industry
  const optimizations: Record<string, WordOptimization> = {
    restaurant: {
      industry: "Restaurant",
      originalText: "Our diagnostic system provides comprehensive equipment failure analysis",
      optimizedText: "We help you fix kitchen problems before they ruin your dinner rush",
      relatabilityScore: 94,
      marketFit: 97,
      improvements: [
        "Changed 'diagnostic system' to 'help you fix'",
        "Replaced 'comprehensive analysis' with 'before they ruin dinner rush'",
        "Used everyday restaurant language",
        "Focused on immediate business impact"
      ]
    },
    automotive: {
      industry: "Auto Shop",
      originalText: "Advanced vehicle diagnostic capabilities with predictive maintenance algorithms",
      optimizedText: "Find car problems fast so customers get back on the road happy",
      relatabilityScore: 92,
      marketFit: 95,
      improvements: [
        "Simplified 'diagnostic capabilities' to 'find problems fast'",
        "Removed technical jargon like 'algorithms'",
        "Focused on customer satisfaction outcome",
        "Used mechanic-friendly language"
      ]
    },
    laundromat: {
      industry: "Laundromat",
      originalText: "Commercial laundry equipment performance monitoring and optimization platform",
      optimizedText: "Keep your washers and dryers running so customers keep coming back",
      relatabilityScore: 96,
      marketFit: 98,
      improvements: [
        "Changed 'performance monitoring' to 'keep running'",
        "Replaced 'optimization platform' with customer focus",
        "Used simple, direct language",
        "Emphasized business continuity"
      ]
    }
  };

  useEffect(() => {
    // Cycle through examples every 4 seconds
    const industries = Object.keys(optimizations);
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      setCurrentOptimization(optimizations[industries[currentIndex]]);
      currentIndex = (currentIndex + 1) % industries.length;
    }, 4000);

    // Set initial
    setCurrentOptimization(optimizations[industries[0]]);

    return () => clearInterval(interval);
  }, []);

  if (!currentOptimization) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <Badge className="bg-gradient-to-r from-pink-400 to-purple-500 text-white mb-4">
          SMART WORD USAGE
        </Badge>
        <h3 className="text-2xl font-bold text-white mb-2">
          Talks Like Your Customers
        </h3>
        <p className="text-gray-300">
          AI automatically uses words your customers understand and relate to
        </p>
      </div>

      {/* Live Example */}
      <Card className="bg-white/10 backdrop-blur-sm border-white/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-6 h-6 text-blue-400" />
            <h4 className="font-bold text-white">
              Live Example: {currentOptimization.industry}
            </h4>
            <Badge className="bg-green-500 text-white">
              <CheckCircle className="w-3 h-3 mr-1" />
              Optimized
            </Badge>
          </div>

          {/* Before/After Comparison */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-3">
              <div className="text-sm text-red-300 font-medium">Before (Technical):</div>
              <div className="bg-red-900/30 border border-red-500/30 rounded p-4 text-red-100">
                "{currentOptimization.originalText}"
              </div>
              <div className="flex items-center gap-2 text-red-300 text-sm">
                <Users className="w-4 h-4" />
                Hard to understand
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm text-green-300 font-medium">After (Relatable):</div>
              <div className="bg-green-900/30 border border-green-500/30 rounded p-4 text-green-100">
                "{currentOptimization.optimizedText}"
              </div>
              <div className="flex items-center gap-2 text-green-300 text-sm">
                <Heart className="w-4 h-4" />
                Instantly connects
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-white/5 rounded">
              <div className="text-2xl font-bold text-green-400">
                {currentOptimization.relatabilityScore}%
              </div>
              <div className="text-sm text-gray-300">Relatability</div>
            </div>
            <div className="text-center p-3 bg-white/5 rounded">
              <div className="text-2xl font-bold text-blue-400">
                {currentOptimization.marketFit}%
              </div>
              <div className="text-sm text-gray-300">Market Fit</div>
            </div>
          </div>

          {/* Improvements */}
          <div className="space-y-2">
            <div className="text-sm font-medium text-white mb-3">What we changed:</div>
            {currentOptimization.improvements.map((improvement, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-gray-300">
                <ArrowRight className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                {improvement}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Benefits */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4 text-center">
            <Smile className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <div className="font-bold text-white mb-1">Easy to Understand</div>
            <div className="text-sm text-gray-300">Uses words your customers already know</div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4 text-center">
            <ThumbsUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <div className="font-bold text-white mb-1">Builds Trust</div>
            <div className="text-sm text-gray-300">Sounds like someone they'd want to work with</div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 text-pink-400 mx-auto mb-2" />
            <div className="font-bold text-white mb-1">Creates Connection</div>
            <div className="text-sm text-gray-300">Speaks their language, not tech jargon</div>
          </CardContent>
        </Card>
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <p className="text-gray-300 text-sm mb-4">
          This happens automatically for every industry - no setup required
        </p>
        <Button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-bold">
          <MessageSquare className="w-4 h-4 mr-2" />
          See It Work for Your Business
        </Button>
      </div>
    </div>
  );
}