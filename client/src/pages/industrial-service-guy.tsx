import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Upload, 
  Camera, 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  Zap,
  Settings,
  Monitor,
  Activity,
  TrendingUp,
  Power,
  Thermometer,
  Gauge
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid, MachineDisplay } from "@/components/IndustrialLayout";

export default function IndustrialServiceGuy() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<any>(null);
  const [equipmentType, setEquipmentType] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [urgency, setUrgency] = useState('');

  // Demo Data for Industrial Display
  const [machineStatus] = useState({
    washer1: { id: 'W-001', status: 'online' as const, temp: 165, pressure: 45, rpm: 850, efficiency: 94 },
    washer2: { id: 'W-002', status: 'maintenance' as const, temp: 0, pressure: 0, rpm: 0, efficiency: 0 },
    dryer1: { id: 'D-001', status: 'online' as const, temp: 285, pressure: 28, rpm: 450, efficiency: 89 },
    dryer2: { id: 'D-002', status: 'error' as const, temp: 95, pressure: 12, rpm: 0, efficiency: 0 }
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast({
        title: "Photo Uploaded",
        description: `${file.name} ready for AI analysis`,
      });
    }
  };

  const handleDiagnosis = async () => {
    if (!selectedFile && !symptoms) {
      toast({
        title: "Input Required",
        description: "Please upload a photo or describe symptoms",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append('image', selectedFile);
      }
      formData.append('equipmentType', equipmentType);
      formData.append('symptoms', symptoms);
      formData.append('urgency', urgency);

      const response = await apiRequest('POST', '/api/ai-diagnosis', formData);
      const result = await response.json();
      
      setDiagnosis(result);
      
      toast({
        title: "Analysis Complete",
        description: "Your maintenance buddy has analyzed the equipment",
      });
    } catch (error) {
      console.error('Diagnosis error:', error);
      
      // Demo diagnosis for user testing
      const demoDiagnosis = {
        equipment: equipmentType || 'Commercial Washer',
        confidence: 92,
        primaryIssue: 'Belt tensioner wear detected',
        severity: urgency === 'emergency' ? 'Critical' : urgency === 'high' ? 'High' : 'Medium',
        estimatedCost: '$245 - $380',
        timeToRepair: '45-90 minutes',
        recommendations: [
          'Replace drive belt tensioner assembly',
          'Inspect drive motor bearings',
          'Check belt alignment and tension',
          'Lubricate motor mounting points'
        ],
        partsNeeded: [
          { name: 'Belt Tensioner Assembly', partNumber: 'BTA-4500', cost: '$125' },
          { name: 'Drive Belt', partNumber: 'DB-COMM-48', cost: '$45' },
          { name: 'Bearing Grease', partNumber: 'LUB-HI-TEMP', cost: '$18' }
        ],
        preventiveMaintenance: [
          'Check belt tension every 30 days',
          'Lubricate bearings quarterly',
          'Inspect for unusual vibration weekly'
        ]
      };
      
      setDiagnosis(demoDiagnosis);
      
      toast({
        title: "Demo Analysis Complete",
        description: "Showing example diagnostic results",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      {/* Industrial Header */}
      <IndustrialHeader 
        title="EQUIPMENT DIAGNOSTIC CENTER"
        subtitle="AI-POWERED MAINTENANCE ASSISTANT"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <Power className="w-3 h-3 mr-1" />
              SYSTEM ONLINE
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              AI CONFIDENCE: 92%
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Diagnostic Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Input Controls Panel */}
          <IndustrialPanel title="DIAGNOSTIC INPUT CONTROLS" status="operational">
            <div className="space-y-6">
              
              {/* Equipment Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                    EQUIPMENT TYPE
                  </Label>
                  <Select value={equipmentType} onValueChange={setEquipmentType}>
                    <SelectTrigger className="font-mono bg-white border-2 border-steel-300">
                      <SelectValue placeholder="SELECT EQUIPMENT" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="commercial-washer">COMMERCIAL WASHER</SelectItem>
                      <SelectItem value="commercial-dryer">COMMERCIAL DRYER</SelectItem>
                      <SelectItem value="coin-changer">COIN CHANGER</SelectItem>
                      <SelectItem value="water-heater">WATER HEATER</SelectItem>
                      <SelectItem value="payment-system">PAYMENT SYSTEM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                    URGENCY LEVEL
                  </Label>
                  <Select value={urgency} onValueChange={setUrgency}>
                    <SelectTrigger className="font-mono bg-white border-2 border-steel-300">
                      <SelectValue placeholder="SELECT PRIORITY" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">LOW - ROUTINE CHECK</SelectItem>
                      <SelectItem value="medium">MEDIUM - SCHEDULE REPAIR</SelectItem>
                      <SelectItem value="high">HIGH - NEEDS ATTENTION</SelectItem>
                      <SelectItem value="emergency">EMERGENCY - DOWN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <Label className="font-mono text-sm font-bold tracking-wider text-steel-700 mb-3 block">
                  EQUIPMENT PHOTO UPLOAD
                </Label>
                <div className="border-2 border-dashed border-steel-400 rounded p-6 text-center bg-white">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  {selectedFile ? (
                    <div className="flex items-center justify-center gap-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      <span className="font-mono font-bold text-steel-700">{selectedFile.name}</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Camera className="h-12 w-12 text-steel-500 mx-auto" />
                      <p className="font-mono text-steel-600">CLICK TO UPLOAD EQUIPMENT PHOTO</p>
                    </div>
                  )}
                  <IndustrialButton 
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-4"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    SELECT IMAGE
                  </IndustrialButton>
                </div>
              </div>

              {/* Symptoms Input */}
              <div>
                <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                  PROBLEM DESCRIPTION
                </Label>
                <Textarea
                  placeholder="Describe what you're observing: strange noises, error codes, performance issues..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="font-mono bg-white border-2 border-steel-300 min-h-[100px]"
                />
              </div>

              {/* Analyze Button */}
              <IndustrialButton
                size="lg"
                onClick={handleDiagnosis}
                disabled={loading}
                className="w-full py-4"
                variant={urgency === 'emergency' ? 'emergency' : 'steel'}
              >
                {loading ? (
                  <>
                    <Activity className="w-5 h-5 mr-2 animate-spin" />
                    ANALYZING...
                  </>
                ) : (
                  <>
                    <Wrench className="w-5 h-5 mr-2" />
                    RUN AI DIAGNOSIS
                  </>
                )}
              </IndustrialButton>
            </div>
          </IndustrialPanel>

          {/* Diagnosis Results */}
          {diagnosis && (
            <IndustrialPanel title="AI DIAGNOSTIC RESULTS" status="operational">
              <div className="space-y-6">
                
                {/* Main Diagnosis */}
                <div className="bg-black/10 rounded p-4 border-l-4 border-orange-500">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-mono font-bold text-lg tracking-wider text-steel-800">
                      PRIMARY ISSUE DETECTED
                    </h4>
                    <Badge className="bg-orange-500 text-white font-mono">
                      {diagnosis.confidence}% CONFIDENCE
                    </Badge>
                  </div>
                  <p className="font-mono text-steel-700 text-lg">{diagnosis.primaryIssue}</p>
                </div>

                {/* Cost & Time Estimates */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <span className="font-mono font-bold text-steel-700">ESTIMATED COST</span>
                    </div>
                    <p className="font-mono text-xl font-bold text-green-700">{diagnosis.estimatedCost}</p>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-mono font-bold text-steel-700">REPAIR TIME</span>
                    </div>
                    <p className="font-mono text-xl font-bold text-blue-700">{diagnosis.timeToRepair}</p>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h5 className="font-mono font-bold text-steel-700 mb-3 tracking-wider">
                    REPAIR RECOMMENDATIONS:
                  </h5>
                  <ul className="space-y-2">
                    {diagnosis.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="font-mono text-steel-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Parts List */}
                <div>
                  <h5 className="font-mono font-bold text-steel-700 mb-3 tracking-wider">
                    REQUIRED PARTS:
                  </h5>
                  <div className="space-y-2">
                    {diagnosis.partsNeeded.map((part: any, index: number) => (
                      <div key={index} className="flex items-center justify-between bg-white p-3 rounded border border-steel-300">
                        <div>
                          <span className="font-mono font-bold text-steel-800">{part.name}</span>
                          <span className="font-mono text-sm text-steel-600 ml-2">({part.partNumber})</span>
                        </div>
                        <span className="font-mono font-bold text-green-700">{part.cost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </IndustrialPanel>
          )}
        </div>

        {/* Machine Status Sidebar */}
        <div className="space-y-6">
          
          {/* Real-time Machine Monitors */}
          <IndustrialPanel title="FACILITY STATUS MONITOR" status="operational">
            <div className="space-y-4">
              <MachineDisplay {...machineStatus.washer1} />
              <MachineDisplay {...machineStatus.washer2} />
              <MachineDisplay {...machineStatus.dryer1} />
              <MachineDisplay {...machineStatus.dryer2} />
            </div>
          </IndustrialPanel>

          {/* System Health */}
          <IndustrialPanel title="SYSTEM DIAGNOSTICS" status="operational">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                <span className="font-mono text-sm font-bold text-steel-700">AI ENGINE</span>
                <Badge className="bg-green-500 text-white font-mono text-xs">ONLINE</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                <span className="font-mono text-sm font-bold text-steel-700">DATABASE</span>
                <Badge className="bg-green-500 text-white font-mono text-xs">CONNECTED</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded border border-yellow-200">
                <span className="font-mono text-sm font-bold text-steel-700">PARTS LOOKUP</span>
                <Badge className="bg-yellow-500 text-white font-mono text-xs">UPDATING</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                <span className="font-mono text-sm font-bold text-steel-700">COST CALCULATOR</span>
                <Badge className="bg-green-500 text-white font-mono text-xs">READY</Badge>
              </div>
            </div>
          </IndustrialPanel>
        </div>
      </div>
    </IndustrialGrid>
  );
}