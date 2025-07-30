import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { 
  Settings, 
  Power, 
  Shield, 
  Eye, 
  Volume2, 
  Brain,
  User,
  CheckCircle,
  XCircle
} from "lucide-react";

interface AIControlPanelProps {
  aiEnabled: boolean;
  onAIToggle: (enabled: boolean) => void;
  complexity: number[];
  onComplexityChange: (value: number[]) => void;
  emotionalMode: boolean;
  onEmotionalToggle: (enabled: boolean) => void;
  voiceEnabled: boolean;
  onVoiceToggle: (enabled: boolean) => void;
}

export function AIControlPanel({
  aiEnabled,
  onAIToggle,
  complexity,
  onComplexityChange,
  emotionalMode,
  onEmotionalToggle,
  voiceEnabled,
  onVoiceToggle
}: AIControlPanelProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const getComplexityLabel = (level: number) => {
    switch (level) {
      case 1: return "Basic - Numbers only, no AI suggestions";
      case 2: return "Standard - Simple insights, owner decides";
      case 3: return "Smart - AI recommendations, owner approves";
      case 4: return "Advanced - Predictive analysis, owner controls";
      case 5: return "Full Intelligence - Complete AI suite, owner oversight";
      default: return "Smart Analytics";
    }
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          <div className="flex items-center">
            <User className="w-5 h-5 mr-2 text-green-400" />
            Owner Control Center
          </div>
          <Badge variant={aiEnabled ? "default" : "secondary"}>
            {aiEnabled ? "AI Active" : "Manual Mode"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Master AI Control */}
        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Power className={`w-5 h-5 ${aiEnabled ? 'text-green-400' : 'text-gray-400'}`} />
            <div>
              <h4 className="text-white font-medium">AI Assistant</h4>
              <p className="text-xs text-slate-400">Master control - you're always in charge</p>
            </div>
          </div>
          <Switch 
            checked={aiEnabled}
            onCheckedChange={onAIToggle}
          />
        </div>

        {aiEnabled && (
          <>
            {/* Complexity Control */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-white font-medium flex items-center">
                  <Settings className="w-4 h-4 mr-2 text-blue-400" />
                  AI Complexity Level
                </h4>
                <Badge variant="outline">{complexity[0]}/5</Badge>
              </div>
              
              <Slider
                value={complexity}
                onValueChange={onComplexityChange}
                max={5}
                min={1}
                step={1}
                className="mb-2"
              />
              
              <div className="bg-slate-700/30 p-3 rounded text-xs">
                <p className="text-slate-300">{getComplexityLabel(complexity[0])}</p>
                <div className="flex items-center mt-2 space-x-4">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <span className="text-green-300">Owner decides</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Shield className="w-3 h-3 text-blue-400" />
                    <span className="text-blue-300">Full transparency</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Toggles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded">
                <div className="flex items-center space-x-2">
                  <Brain className="w-4 h-4 text-pink-400" />
                  <span className="text-sm text-white">Emotional Intelligence</span>
                </div>
                <Switch 
                  checked={emotionalMode}
                  onCheckedChange={onEmotionalToggle}
                />
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded">
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-white">Voice Assistant</span>
                </div>
                <Switch 
                  checked={voiceEnabled}
                  onCheckedChange={onVoiceToggle}
                />
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="border-t border-slate-600 pt-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-slate-400 hover:text-white"
              >
                <Eye className="w-4 h-4 mr-2" />
                {showAdvanced ? 'Hide' : 'Show'} Advanced Controls
              </Button>
              
              {showAdvanced && (
                <div className="mt-4 space-y-3 p-4 bg-slate-700/20 rounded-lg">
                  <h5 className="text-white font-medium text-sm">AI Behavior Settings</h5>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Auto-suggestions</span>
                      <Switch defaultChecked size="sm" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Predictive alerts</span>
                      <Switch defaultChecked size="sm" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Learning mode</span>
                      <Switch defaultChecked size="sm" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Data collection</span>
                      <Switch defaultChecked size="sm" />
                    </div>
                  </div>
                  
                  <div className="mt-3 p-2 bg-green-950/30 border border-green-600 rounded text-xs">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-3 h-3 text-green-400" />
                      <span className="text-green-300 font-medium">Privacy Guarantee:</span>
                    </div>
                    <p className="text-green-200 mt-1">
                      Your business data stays secure. AI learns patterns, not secrets. 
                      You can export or delete your data anytime.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {!aiEnabled && (
          <div className="text-center p-6 bg-slate-700/20 rounded-lg">
            <XCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <h4 className="text-white font-medium">Manual Mode Active</h4>
            <p className="text-sm text-slate-400 mt-1">
              You're running the business your way. Enable AI when you're ready for assistance.
            </p>
          </div>
        )}

        {/* Owner Assurance */}
        <div className="bg-green-950/20 border border-green-600 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <User className="w-4 h-4 text-green-400" />
            <span className="text-green-400 font-medium text-sm">Owner Authority</span>
          </div>
          <ul className="text-xs text-green-200 space-y-1">
            <li>• You approve all major decisions</li>
            <li>• AI makes suggestions, you make choices</li>
            <li>• Turn off any feature anytime</li>
            <li>• Your business rules override AI recommendations</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}