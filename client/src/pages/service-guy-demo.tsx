import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { DiagnosticCockpitPremium } from "@/components/diagnostic-cockpit-premium";
import { ArrowLeft, Zap, Settings, AlertTriangle } from "lucide-react";

export default function ServiceGuyDemo() {
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [equipmentType, setEquipmentType] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [customDescription, setCustomDescription] = useState("");

  const equipmentTypes = [
    "Commercial Washer",
    "Commercial Dryer", 
    "Card Reader System",
    "Change Machine",
    "Water Heater",
    "HVAC System"
  ];

  const commonSymptoms = [
    "Won't start",
    "Strange noises",
    "Not heating",
    "Water leaking",
    "Vibrating excessively",
    "Display errors",
    "Door won't close",
    "Overheating",
    "Poor cleaning performance",
    "Electrical issues"
  ];

  const handleSymptomChange = (symptom: string, checked: boolean) => {
    setSymptoms(prev => 
      checked 
        ? [...prev, symptom]
        : prev.filter(s => s !== symptom)
    );
  };

  const startDiagnosis = () => {
    if (!equipmentType || (symptoms.length === 0 && !customDescription.trim())) {
      return;
    }
    setShowDiagnostic(true);
  };

  if (showDiagnostic) {
    const allSymptoms = [...symptoms];
    if (customDescription.trim()) {
      allSymptoms.push(`Custom: ${customDescription.trim()}`);
    }
    
    return (
      <DiagnosticCockpitPremium
        equipmentType={equipmentType}
        symptoms={allSymptoms}
        onDiagnosisComplete={(result) => {
          console.log("Diagnosis complete:", result);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="text-blue-400 hover:text-blue-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Service Guy AI
          </Button>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Service Guy AI™ Demo</h1>
                <p className="text-blue-300 text-lg">Experience Premium Equipment Diagnostics</p>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
                <Zap className="w-3 h-3 mr-1" />
                AI-Powered
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Settings className="w-3 h-3 mr-1" />
                Real-Time Analysis
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Parts Ordering
              </Badge>
            </div>
          </div>
        </div>

        {/* Setup Form */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6 text-center">Equipment Setup</h2>
              
              {/* Equipment Type Selection */}
              <div className="mb-6">
                <Label htmlFor="equipment" className="text-lg font-medium mb-3 block">
                  What equipment needs diagnosis?
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {equipmentTypes.map((type) => (
                    <Button
                      key={type}
                      variant={equipmentType === type ? "default" : "outline"}
                      onClick={() => setEquipmentType(type)}
                      className={`text-left justify-start h-auto p-4 ${
                        equipmentType === type
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-slate-600 text-gray-300 hover:border-slate-500"
                      }`}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Symptom Selection */}
              <div className="mb-8">
                <Label className="text-lg font-medium mb-3 block">
                  What symptoms are you experiencing? (Select all that apply)
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {commonSymptoms.map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-2 p-3 rounded-lg border border-slate-600 hover:border-slate-500">
                      <Checkbox
                        id={symptom}
                        checked={symptoms.includes(symptom)}
                        onCheckedChange={(checked) => handleSymptomChange(symptom, checked as boolean)}
                        className="border-slate-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                      />
                      <Label 
                        htmlFor={symptom} 
                        className="text-gray-300 cursor-pointer flex-1"
                      >
                        {symptom}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Text Input */}
              <div className="mb-8">
                <Label htmlFor="customDescription" className="text-lg font-medium mb-3 block text-amber-400">
                  Describe Your Problem in Detail
                </Label>
                <p className="text-slate-400 mb-3 text-sm">
                  The more specific you are, the better our AI diagnosis will be. Include sounds, error codes, timing, and what you were doing when the problem occurred.
                </p>
                <Textarea
                  id="customDescription"
                  placeholder="Example: 'My commercial washer started making a loud grinding noise during the spin cycle yesterday. It completes the wash but clothes come out very wet. The display shows E3 error code intermittently. This happens on all load sizes.'"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400 min-h-[100px]"
                />
                <div className="text-sm text-gray-400 mt-2">
                  AI will analyze your description and adjust the diagnosis accordingly
                </div>
              </div>

              {/* Start Button */}
              <div className="text-center">
                <Button
                  onClick={startDiagnosis}
                  disabled={!equipmentType || (symptoms.length === 0 && !customDescription.trim())}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-12 py-4 text-lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Start AI Diagnosis
                </Button>
                
                {(!equipmentType || (symptoms.length === 0 && !customDescription.trim())) && (
                  <p className="text-gray-400 text-sm mt-2">
                    Please select equipment type and either check symptoms or describe the issue
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Demo Notice */}
          <div className="mt-6 text-center">
            <Card className="bg-yellow-500/10 border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-center text-yellow-300">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  <span className="font-medium">Demo Mode</span>
                </div>
                <p className="text-yellow-200 text-sm mt-1">
                  This is a demonstration of our AI diagnostic capabilities. 
                  Results are simulated for demo purposes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}