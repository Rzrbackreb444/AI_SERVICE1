import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, Zap, CheckCircle, AlertTriangle } from "lucide-react";

interface WallaceScrumpyProps {
  isAnalyzing?: boolean;
  diagnosticResults?: any[];
  selectedEquipment?: { brand: string; model: string; type: string };
  problemDescription?: string;
}

export default function WallaceScrumpy({ 
  isAnalyzing = false, 
  diagnosticResults = [], 
  selectedEquipment,
  problemDescription 
}: WallaceScrumpyProps) {
  const [mood, setMood] = useState<'idle' | 'analyzing' | 'confident' | 'concerned' | 'explaining'>('idle');
  const [isBlinking, setIsBlinking] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showingResults, setShowingResults] = useState(false);
  const messageRef = useRef<NodeJS.Timeout>();

  // Wallace's diagnostic responses based on context
  const getContextualMessage = () => {
    if (isAnalyzing) {
      const analyzingMessages = [
        `Scanning ${selectedEquipment?.brand || 'equipment'} database...`,
        "Cross-referencing 50,000+ repair cases...",
        "Analyzing error patterns and symptoms...",
        "Checking manufacturer bulletins...",
        "Processing diagnostic algorithms..."
      ];
      return analyzingMessages[Math.floor(Math.random() * analyzingMessages.length)];
    }

    if (diagnosticResults.length > 0) {
      const severity = diagnosticResults[0]?.severity;
      if (severity === 'critical') {
        return "Critical issue detected! This needs immediate attention.";
      } else if (severity === 'warning') {
        return "Found the problem. I'll walk you through the fix.";
      } else {
        return "Minor issue identified. Easy repair ahead.";
      }
    }

    if (selectedEquipment?.brand) {
      return `Ah, ${selectedEquipment.brand} ${selectedEquipment.model}. I know this model well.`;
    }

    if (problemDescription && problemDescription.length > 10) {
      return "Interesting symptoms. Let me analyze this...";
    }

    const idleMessages = [
      "Ready for diagnostic analysis...",
      "30+ years of field experience at your service.",
      "What equipment issue can I solve today?",
      "I've diagnosed thousands of similar problems."
    ];
    return idleMessages[Math.floor(Math.random() * idleMessages.length)];
  };

  // Update Wallace's mood and message based on diagnostic process
  useEffect(() => {
    if (isAnalyzing) {
      setMood('analyzing');
      setShowingResults(false);
      
      // Cycle through analyzing messages
      messageRef.current = setInterval(() => {
        setCurrentMessage(getContextualMessage());
      }, 2000);
      
    } else if (diagnosticResults.length > 0) {
      const severity = diagnosticResults[0]?.severity;
      setMood(severity === 'critical' ? 'concerned' : 'confident');
      setShowingResults(true);
      clearInterval(messageRef.current);
    } else {
      setMood('idle');
      setShowingResults(false);
      clearInterval(messageRef.current);
    }

    setCurrentMessage(getContextualMessage());

    return () => {
      if (messageRef.current) clearInterval(messageRef.current);
    };
  }, [isAnalyzing, diagnosticResults.length, selectedEquipment, problemDescription]);

  // Natural blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, Math.random() * 4000 + 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-teal-500/30 shadow-2xl">
      <CardContent className="p-6 text-center">
        {/* Header */}
        <div className="flex items-center justify-center mb-4">
          <Wrench className="h-6 w-6 text-teal-400 mr-3" />
          <h3 className="text-xl font-bold text-white">Wallace Scrumpy</h3>
          <Badge className="ml-3 bg-teal-500/20 text-teal-300 border-teal-500/30">
            AI Technician
          </Badge>
        </div>

        {/* Speech Bubble */}
        {currentMessage && (
          <div className="relative mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-sm text-gray-300 border border-white/20 min-h-12">
              {currentMessage}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/10"></div>
            </div>
          </div>
        )}

        {/* Wallace Avatar */}
        <div 
          className="relative mx-auto mb-4 cursor-pointer group"
          onClick={handleWallaceClick}
          style={{ width: '120px', height: '120px' }}
        >
          {/* Face Base */}
          <div className={`w-full h-full rounded-full bg-gradient-to-br from-blue-900 to-gray-700 border-4 transition-all duration-300 ${
            emotion === 'thinking' || eyeGlow ? 'border-teal-400 shadow-lg shadow-teal-400/30' : 'border-gray-600'
          } group-hover:scale-105`}>
            
            {/* Eyes */}
            <div className="absolute top-8 left-6 right-6 flex justify-between">
              <div className={`relative transition-all duration-200 ${isBlinking ? 'h-1' : 'h-4'}`}>
                {isBlinking ? (
                  <div className="w-6 h-1 bg-gray-800 rounded-full"></div>
                ) : (
                  <div className={`w-6 h-4 rounded-full transition-all duration-300 ${
                    eyeGlow ? 'bg-teal-400 shadow-lg shadow-teal-400/50' : 'bg-white'
                  }`}>
                    <div className={`w-3 h-3 rounded-full mt-0.5 ml-1.5 transition-all duration-300 ${
                      emotion === 'surprised' ? 'bg-yellow-400' : 
                      emotion === 'confident' ? 'bg-green-400' : 
                      emotion === 'thinking' ? 'bg-blue-400 animate-pulse' : 'bg-gray-800'
                    }`}></div>
                  </div>
                )}
              </div>
              
              <div className={`relative transition-all duration-200 ${isBlinking ? 'h-1' : 'h-4'}`}>
                {isBlinking ? (
                  <div className="w-6 h-1 bg-gray-800 rounded-full"></div>
                ) : (
                  <div className={`w-6 h-4 rounded-full transition-all duration-300 ${
                    eyeGlow ? 'bg-teal-400 shadow-lg shadow-teal-400/50' : 'bg-white'
                  }`}>
                    <div className={`w-3 h-3 rounded-full mt-0.5 ml-1.5 transition-all duration-300 ${
                      emotion === 'surprised' ? 'bg-yellow-400' : 
                      emotion === 'confident' ? 'bg-green-400' : 
                      emotion === 'thinking' ? 'bg-blue-400 animate-pulse' : 'bg-gray-800'
                    }`}></div>
                  </div>
                )}
              </div>
            </div>

            {/* Mouth */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
              <div className={`transition-all duration-300 ${
                emotion === 'confident' ? 'w-8 h-4 border-b-4 border-green-400 rounded-b-full' :
                emotion === 'surprised' ? 'w-2 h-6 bg-yellow-400 rounded-full' :
                emotion === 'thinking' ? 'w-6 h-1 bg-gray-400 rounded-full' :
                'w-6 h-2 border-b-2 border-gray-400 rounded-b-lg'
              }`}></div>
            </div>

            {/* Thinking Particles */}
            {(emotion === 'thinking' || emotion === 'focused') && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex justify-center space-x-4 mb-4">
          <div className="flex items-center text-xs text-gray-400">
            {isAnalyzing ? (
              <>
                <Zap className="h-3 w-3 mr-1 text-teal-400 animate-pulse" />
                <span>Analyzing</span>
              </>
            ) : diagnosticResults.length > 0 ? (
              <>
                <Eye className="h-3 w-3 mr-1 text-green-400" />
                <span>Diagnosis Complete</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3 w-3 mr-1 text-gray-400" />
                <span>Standby</span>
              </>
            )}
          </div>
        </div>

        {/* Interactive Button */}
        <Button
          onClick={handleWallaceClick}
          variant="outline"
          size="sm"
          className="border-teal-500/50 text-teal-300 hover:bg-teal-500/10 hover:border-teal-400"
        >
          Interact with Wallace
        </Button>

        {/* Experience Badge */}
        <div className="mt-3 text-xs text-gray-500">
          AI Technician • 30+ Years Experience • 98.7% Accuracy
        </div>
      </CardContent>
    </Card>
  );
}