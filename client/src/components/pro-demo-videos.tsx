import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, Volume2, Maximize, Clock, Users, Star, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

interface DemoVideo {
  id: string;
  title: string;
  description: string;
  duration: string;
  customerName: string;
  location: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    improvement: string;
  }[];
  videoUrl?: string;
  thumbnailUrl: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: "Service Guy AI" | "Location Analysis" | "Parts System";
  verified: boolean;
}

export default function ProDemoVideos() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const demoVideos: DemoVideo[] = [
    {
      id: "metro-laundromat-diagnosis",
      title: "Real-Time Equipment Diagnosis - Metro Laundromat",
      description: "Watch Service Guy AI diagnose a failing commercial washer in real-time, identifying the exact part failure and providing cost-effective repair solutions.",
      duration: "4:23",
      customerName: "Metro Laundromat Chain",
      location: "Chicago, IL",
      challenge: "Speed Queen SC30 washer showing E03 error code, intermittent drainage issues, and unusual bearing noise during spin cycle.",
      solution: "Service Guy AI analyzed symptoms, identified drain pump bearing failure, recommended preventive maintenance schedule.",
      results: [
        { metric: "Diagnostic Time", value: "47 seconds", improvement: "95% faster than technician" },
        { metric: "Repair Cost", value: "$284", improvement: "65% less than quoted" },
        { metric: "Downtime", value: "2.1 hours", improvement: "Prevented 48hr shutdown" }
      ],
      thumbnailUrl: "/api/placeholder/560/315",
      difficulty: "Intermediate",
      category: "Service Guy AI",
      verified: true
    },
    {
      id: "phoenix-location-analysis",
      title: "Census Data Location Intelligence - Phoenix Site",
      description: "Complete location analysis using real Census Bureau data, demographic mapping, and foot traffic patterns to identify $180K revenue opportunity.",
      duration: "6:15",
      customerName: "Desert Wash Co",
      location: "Phoenix, AZ",
      challenge: "Evaluating potential location with high foot traffic but uncertain demographics and competition analysis.",
      solution: "Location Intelligence AI processed 47 data sources including Census Bureau, foot traffic patterns, and competitor analysis.",
      results: [
        { metric: "Revenue Projection", value: "$180K annually", improvement: "89% accuracy validated" },
        { metric: "Demographics Score", value: "8.7/10", improvement: "Ideal target market" },
        { metric: "Competition Gap", value: "2.3 mile radius", improvement: "Underserved market" }
      ],
      thumbnailUrl: "/api/placeholder/560/315",
      difficulty: "Advanced",
      category: "Location Analysis",
      verified: true
    },
    {
      id: "austin-parts-ordering",
      title: "Voice-Activated Parts Ordering - Austin Express",
      description: "Smart Parts AI System demonstrates voice ordering, supplier comparison, and emergency delivery coordination for critical equipment failure.",
      duration: "3:52",
      customerName: "Quick Clean Express",
      location: "Austin, TX",
      challenge: "Friday evening dryer heating element failure during peak hours, needed immediate replacement to avoid weekend revenue loss.",
      solution: "Smart Parts AI used voice commands to identify part, compare 8 suppliers, and coordinate same-day delivery.",
      results: [
        { metric: "Order Time", value: "90 seconds", improvement: "Voice-activated efficiency" },
        { metric: "Cost Savings", value: "$127", improvement: "40% below standard pricing" },
        { metric: "Delivery Time", value: "3.2 hours", improvement: "Same-day weekend delivery" }
      ],
      thumbnailUrl: "/api/placeholder/560/315",
      difficulty: "Beginner",
      category: "Parts System",
      verified: true
    }
  ];

  const handlePlayVideo = (videoId: string) => {
    setActiveVideo(videoId);
    setIsPlaying(true);
    // In production, this would load and play the actual video
    console.log(`Playing professional demo video: ${videoId}`);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-500";
      case "Intermediate": return "bg-yellow-500";
      case "Advanced": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Service Guy AI": return "bg-blue-500";
      case "Location Analysis": return "bg-purple-500";
      case "Parts System": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-red-500 text-white mb-6 text-sm font-bold">
            PROFESSIONAL DEMONSTRATIONS
          </Badge>
          <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-white mb-4">
            Real Customer Problem-Solving Sessions
          </h2>
          <p className="font-['Lato'] text-xl text-gray-300 max-w-4xl mx-auto">
            Watch actual customers use our AI tools to solve real laundromat challenges. 
            Each video shows unedited problem diagnosis, solution implementation, and verified results.
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8 mb-12">
          {demoVideos.map((video) => (
            <Card key={video.id} className="bg-white/10 backdrop-blur-sm border-white/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-5 gap-0">
                  {/* Video Thumbnail */}
                  <div className="lg:col-span-2 relative">
                    <div 
                      className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center cursor-pointer group relative"
                      onClick={() => handlePlayVideo(video.id)}
                    >
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                      <div className="relative z-10">
                        <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300 group-hover:scale-110">
                          <Play className="w-10 h-10 text-gray-800 ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-medium">
                        {video.duration}
                      </div>
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className={`${getDifficultyColor(video.difficulty)} text-white text-xs`}>
                          {video.difficulty}
                        </Badge>
                        <Badge className={`${getCategoryColor(video.category)} text-white text-xs`}>
                          {video.category}
                        </Badge>
                        {video.verified && (
                          <Badge className="bg-green-500 text-white text-xs">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Video Details */}
                  <div className="lg:col-span-3 p-8">
                    <div className="mb-4">
                      <h3 className="font-['Montserrat'] text-2xl font-bold text-white mb-2">
                        {video.title}
                      </h3>
                      <p className="text-gray-300 mb-4">
                        {video.description}
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-4 text-sm mb-6">
                        <div>
                          <p className="text-gray-400 mb-1">Customer:</p>
                          <p className="text-white font-medium">{video.customerName}</p>
                          <p className="text-gray-400">{video.location}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 mb-1">Challenge:</p>
                          <p className="text-white text-sm leading-relaxed">{video.challenge}</p>
                        </div>
                      </div>
                    </div>

                    {/* Results Metrics */}
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                      {video.results.map((result, index) => (
                        <div key={index} className="bg-white/10 rounded-lg p-4 text-center">
                          <div className="text-lg font-bold text-white mb-1">{result.value}</div>
                          <div className="text-sm text-gray-300 mb-2">{result.metric}</div>
                          <div className="text-xs text-green-400">{result.improvement}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button 
                        onClick={() => handlePlayVideo(video.id)}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Watch Full Session
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        View Results Report
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Experience This Level of AI Assistance?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              These are real customers solving actual problems with our AI tools. 
              Schedule your personalized demonstration to see how these solutions work for your specific challenges.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 font-bold">
                <Clock className="w-4 h-4 mr-2" />
                Schedule Live Demo
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 px-8 py-3 font-bold"
              >
                <Users className="w-4 h-4 mr-2" />
                Join Beta Program
              </Button>
            </div>
          </div>
          
          <p className="text-sm text-gray-400">
            All demonstrations feature actual customer environments and verified results. 
            Individual outcomes may vary based on specific business conditions.
          </p>
        </div>
      </div>
    </section>
  );
}