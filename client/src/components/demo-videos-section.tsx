import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users, Star } from "lucide-react";

export default function DemoVideosSection() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const demos = [
    {
      id: "service-guy-ai",
      title: "Service Guy AI Live Diagnosis",
      description: "Watch real-time equipment diagnosis in action",
      duration: "3:42",
      thumbnail: "/api/placeholder/400/225", 
      views: "12.3K",
      rating: 4.9,
      highlights: [
        "Real washer diagnosis in 30 seconds",
        "Part identification and ordering",
        "Cost savings calculation"
      ]
    },
    {
      id: "location-analysis",
      title: "Location Intelligence Deep Dive", 
      description: "Complete location analysis from address to profit projection",
      duration: "5:18",
      thumbnail: "/api/placeholder/400/225",
      views: "8.7K", 
      rating: 4.8,
      highlights: [
        "Census data integration",
        "Foot traffic analysis",
        "ROI calculations"
      ]
    },
    {
      id: "parts-system",
      title: "Smart Parts System Walkthrough",
      description: "Automated parts ordering and inventory management",
      duration: "4:05",
      thumbnail: "/api/placeholder/400/225",
      views: "9.2K",
      rating: 4.9,
      highlights: [
        "Voice-activated ordering",
        "Supplier comparison",
        "Emergency delivery"
      ]
    }
  ];

  const handlePlayDemo = (demoId: string) => {
    setActiveDemo(demoId);
    // In a real implementation, this would open a video player modal
    console.log(`Playing demo: ${demoId}`);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#1A2F54]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-[#00D4FF] text-[#0A1F44] mb-6 text-sm font-bold">
            INTERACTIVE DEMOS
          </Badge>
          <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-white mb-4">
            See AI Tools in Action
          </h2>
          <p className="font-['Lato'] text-xl text-gray-300 max-w-3xl mx-auto">
            Watch real customers use our AI tools to solve actual laundromat challenges. No scripts, no actors.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {demos.map((demo) => (
            <Card key={demo.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <CardContent className="p-0">
                <div className="relative">
                  <div 
                    className="aspect-video bg-gradient-to-br from-[#00D4FF]/20 to-[#A8E6CF]/20 rounded-t-lg flex items-center justify-center cursor-pointer group"
                    onClick={() => handlePlayDemo(demo.id)}
                  >
                    <div className="absolute inset-0 bg-black/30 rounded-t-lg group-hover:bg-black/20 transition-all duration-300"></div>
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300 group-hover:scale-110">
                        <Play className="w-8 h-8 text-[#0A1F44] ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {demo.duration}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4 text-sm text-gray-300">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {demo.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400" />
                          {demo.rating}
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="font-['Montserrat'] text-xl font-bold text-white mb-2">
                      {demo.title}
                    </h3>
                    <p className="text-gray-300 mb-4 text-sm">
                      {demo.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {demo.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                          <div className="w-1.5 h-1.5 bg-[#00D4FF] rounded-full"></div>
                          {highlight}
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => handlePlayDemo(demo.id)}
                      className="w-full bg-[#00D4FF] text-[#0A1F44] hover:bg-[#00D4FF]/90 font-bold"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Watch Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm mb-4">
            All demos feature real customer environments and actual problem-solving scenarios
          </p>
          <Button 
            variant="outline" 
            className="border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10"
          >
            <Clock className="w-4 h-4 mr-2" />
            Schedule Live Demo
          </Button>
        </div>
      </div>
    </section>
  );
}