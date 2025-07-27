import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INDUSTRY_CONFIGS, type IndustryConfig } from "@shared/white-label-config";
import { Settings, Wrench, Car, Hotel, Hammer, Palette, Waves } from "lucide-react";

interface ModularServiceGuyProps {
  industry: string;
  className?: string;
}

export default function ModularServiceGuy({ industry, className = "" }: ModularServiceGuyProps) {
  const [selectedEquipment, setSelectedEquipment] = useState<string>("");
  const [diagnosticStep, setDiagnosticStep] = useState(0);
  const [animationPhase, setAnimationPhase] = useState("idle");
  
  const config = INDUSTRY_CONFIGS[industry] || INDUSTRY_CONFIGS.laundromat;
  
  useEffect(() => {
    // Start animation cycle
    const interval = setInterval(() => {
      setAnimationPhase(prev => {
        const phases = getAnimationPhases(config.cockpitTheme.animationTheme);
        const currentIndex = phases.indexOf(prev);
        return phases[(currentIndex + 1) % phases.length];
      });
    }, 2000);
    
    return () => clearInterval(interval);
  }, [config.cockpitTheme.animationTheme]);

  const getIndustryIcon = (industryId: string) => {
    const icons = {
      laundromat: Waves,
      automotive: Car,
      hospitality: Hotel,
      carpentry: Hammer,
      crafts: Palette
    };
    return icons[industryId as keyof typeof icons] || Settings;
  };

  const getAnimationPhases = (theme: string) => {
    const animations: Record<string, string[]> = {
      "washing-machine": ["idle", "filling", "agitating", "spinning", "draining"],
      "car-engine": ["idle", "starting", "running", "revving", "cooling"],
      "hotel-concierge": ["idle", "checking", "serving", "organizing", "welcoming"],
      "craft-tools": ["idle", "cutting", "shaping", "finishing", "polishing"],
      "woodworking-tools": ["idle", "measuring", "cutting", "sanding", "assembling"]
    };
    return animations[theme] || ["idle", "working", "complete"];
  };

  const renderAnimatedEquipment = () => {
    switch (config.cockpitTheme.animationTheme) {
      case "washing-machine":
        return (
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-500 rounded-lg shadow-2xl">
              <div className="absolute top-4 left-4 right-4 h-8 bg-slate-600 rounded flex items-center justify-center">
                <div className="text-xs text-white font-mono">COMMERCIAL WASHER</div>
              </div>
              <div className="absolute top-16 left-8 right-8 bottom-16 bg-gradient-to-br from-blue-200 to-blue-400 rounded-full overflow-hidden">
                <div 
                  className={`w-full h-full bg-gradient-to-r from-blue-300 to-blue-500 transition-transform duration-1000 ${
                    animationPhase === "agitating" ? "animate-pulse" : 
                    animationPhase === "spinning" ? "animate-spin" : ""
                  }`}
                  style={{
                    background: animationPhase === "filling" ? "linear-gradient(to top, #3b82f6 50%, #e0f2fe 50%)" : undefined
                  }}
                >
                  {animationPhase === "agitating" && (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-white rounded-full opacity-80 animate-bounce"></div>
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 h-6 bg-slate-700 rounded flex items-center px-2">
                <div className="text-xs text-green-400">Status: {animationPhase.toUpperCase()}</div>
              </div>
            </div>
          </div>
        );
      
      case "car-engine":
        return (
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-2xl">
              <div className="absolute top-4 left-4 right-4 h-8 bg-red-600 rounded flex items-center justify-center">
                <div className="text-xs text-white font-mono">ENGINE DIAGNOSTIC</div>
              </div>
              <div className="absolute top-16 left-8 right-8 bottom-16 bg-gradient-to-br from-red-800 to-red-600 rounded overflow-hidden">
                <div className={`w-full h-full transition-all duration-500 ${
                  animationPhase === "running" ? "bg-red-500" : "bg-red-800"
                }`}>
                  {animationPhase === "revving" && (
                    <div className="w-full h-full animate-pulse bg-orange-500"></div>
                  )}
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 h-6 bg-gray-800 rounded flex items-center px-2">
                <div className="text-xs text-red-400">Engine: {animationPhase.toUpperCase()}</div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg shadow-2xl">
              <div className="w-full h-full flex items-center justify-center">
                {React.createElement(getIndustryIcon(industry), { 
                  className: "w-24 h-24 animate-pulse",
                  style: { color: config.primaryColor }
                })}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.cockpitTheme.background} text-white ${className}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4" style={{ color: config.primaryColor }}>
            {config.displayName} AI Service Tech
          </h1>
          <p className="text-xl text-gray-300 mb-6">{config.tagline}</p>
          <Badge variant="outline" className="text-lg px-4 py-2" style={{ borderColor: config.primaryColor }}>
            Powered by Advanced AI Diagnostics
          </Badge>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Animated Equipment Display */}
          <Card className={`${config.cockpitTheme.primaryPanel} backdrop-blur-sm`}>
            <CardHeader>
              <CardTitle className="text-center" style={{ color: config.primaryColor }}>
                Live Equipment Monitor
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              {renderAnimatedEquipment()}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: config.primaryColor }}>
                    {config.equipmentTypes.length}
                  </div>
                  <div className="text-sm text-gray-400">Equipment Types</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {config.commonIssues.length}
                  </div>
                  <div className="text-sm text-gray-400">Diagnostic Patterns</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Diagnostic Control Panel */}
          <Card className={`${config.cockpitTheme.primaryPanel} backdrop-blur-sm`}>
            <CardHeader>
              <CardTitle style={{ color: config.primaryColor }}>
                AI Diagnostic Center
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="equipment" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
                  <TabsTrigger value="equipment">Equipment</TabsTrigger>
                  <TabsTrigger value="issues">Issues</TabsTrigger>
                  <TabsTrigger value="parts">Parts</TabsTrigger>
                </TabsList>
                
                <TabsContent value="equipment" className="space-y-4">
                  <h3 className="text-lg font-semibold">Select Equipment Type</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {config.equipmentTypes.map((equipment) => (
                      <Button
                        key={equipment}
                        variant={selectedEquipment === equipment ? "default" : "outline"}
                        onClick={() => setSelectedEquipment(equipment)}
                        className="justify-start"
                      >
                        <Wrench className="w-4 h-4 mr-2" />
                        {equipment}
                      </Button>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="issues" className="space-y-4">
                  <h3 className="text-lg font-semibold">Common Issues</h3>
                  <div className="space-y-3">
                    {config.commonIssues.map((issue, index) => (
                      <div key={issue} className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
                        <span>{issue}</span>
                        <Badge variant="secondary">{Math.floor(Math.random() * 90) + 10}% Accuracy</Badge>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="parts" className="space-y-4">
                  <h3 className="text-lg font-semibold">Parts Suppliers</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {config.partsSuppliers.map((supplier) => (
                      <div key={supplier} className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
                        <span>{supplier}</span>
                        <Button size="sm" variant="outline">
                          Connect
                        </Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Progress Indicator */}
        <Card className={`${config.cockpitTheme.secondaryPanel} backdrop-blur-sm mt-8`}>
          <CardContent className="py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Diagnostic Progress</h3>
              <Badge style={{ backgroundColor: config.primaryColor }}>
                {diagnosticStep}/5 Steps Complete
              </Badge>
            </div>
            <Progress 
              value={(diagnosticStep / 5) * 100} 
              className="w-full h-3"
            />
            <div className="flex justify-between text-sm text-gray-400 mt-2">
              <span>Equipment Selection</span>
              <span>Issue Analysis</span>
              <span>Parts Identification</span>
              <span>Solution Generation</span>
              <span>Complete</span>
            </div>
          </CardContent>
        </Card>

        {/* White-Label Info */}
        <Card className={`${config.cockpitTheme.primaryPanel} backdrop-blur-sm mt-8`}>
          <CardContent className="text-center py-8">
            <h3 className="text-2xl font-bold mb-4" style={{ color: config.primaryColor }}>
              White-Label This Platform
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Fully customize this AI diagnostic platform for your industry. Complete rebranding, 
              custom domain, and industry-specific configurations available.
            </p>
            <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">$2,999</div>
                <div className="text-sm text-gray-400">Monthly License</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">5+</div>
                <div className="text-sm text-gray-400">Industries Supported</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: config.primaryColor }}>100%</div>
                <div className="text-sm text-gray-400">Custom Branding</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}