import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Phone, 
  Video, 
  MapPin,
  Star,
  TrendingUp,
  Shield,
  Zap,
  Brain,
  Settings
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface ServiceGuySession {
  sessionId: string;
  equipment: {
    manufacturer: string;
    model: string;
    serialNumber?: string;
  };
  issue: {
    symptoms: string[];
    errorCodes: string[];
    customerDescription: string;
    urgencyLevel: number;
  };
  context: {
    userFrustration: number;
    previousAttempts: number;
    skillLevel: string;
    toolsAvailable: string[];
    timeConstraints: string;
  };
  location: {
    businessType: string;
    customerImpact: string;
  };
}

interface DiagnosticResponse {
  confidence: number;
  diagnosis: string;
  repairPlan: {
    immediate: string[];
    detailed: string[];
    tools: string[];
    parts: Array<{
      name: string;
      partNumber: string;
      supplier: string;
      cost: number;
      urgent: boolean;
    }>;
    timeEstimate: string;
    difficultyLevel: number;
  };
  emotional: {
    tone: string;
    message: string;
    escalationSuggested: boolean;
  };
  businessImpact: {
    downtimeCost: number;
    repairCost: number;
    replacementCost: number;
    recommendation: string;
  };
}

export default function ServiceGuyAI() {
  const [currentSession, setCurrentSession] = useState<Partial<ServiceGuySession>>({
    sessionId: `SG_${Date.now()}`,
    equipment: { manufacturer: '', model: '' },
    issue: { symptoms: [], errorCodes: [], customerDescription: '', urgencyLevel: 3 },
    context: { userFrustration: 5, previousAttempts: 0, skillLevel: 'intermediate', toolsAvailable: [], timeConstraints: '' },
    location: { businessType: '', customerImpact: 'medium' }
  });
  
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResponse | null>(null);
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Branding configuration
  const { data: branding = {} } = useQuery({
    queryKey: ['/api/service-guy/branding/default'],
    staleTime: 5 * 60 * 1000
  });

  // Equipment lookup
  const { data: equipmentData = {} } = useQuery({
    queryKey: ['/api/service-guy/equipment', currentSession.equipment?.manufacturer, currentSession.equipment?.model],
    enabled: !!(currentSession.equipment?.manufacturer && currentSession.equipment?.model),
    staleTime: 10 * 60 * 1000
  });

  // Main diagnostic mutation
  const diagnosticMutation = useMutation({
    mutationFn: async (session: ServiceGuySession) => {
      return apiRequest('POST', '/api/service-guy/diagnose', session);
    },
    onSuccess: (data: any) => {
      setDiagnosticResult(data.diagnostic);
      setStep(4);
      toast({
        title: "Diagnostic Complete",
        description: `${data.diagnostic.confidence}% confidence in diagnosis`,
      });
    },
    onError: (error) => {
      toast({
        title: "Diagnostic Failed",
        description: "Please try again or contact support",
        variant: "destructive",
      });
    }
  });

  // Escalation mutation
  const escalationMutation = useMutation({
    mutationFn: async (data: { sessionId: string; reason: string; contactMethod: string }) => {
      return apiRequest('POST', '/api/service-guy/escalate', data);
    },
    onSuccess: () => {
      toast({
        title: "Escalation Initiated",
        description: "A technician will contact you within 15-30 minutes",
      });
    }
  });

  const runDiagnostic = () => {
    if (!currentSession.equipment?.manufacturer || !currentSession.issue?.symptoms?.length) {
      toast({
        title: "Missing Information",
        description: "Please provide equipment details and symptoms",
        variant: "destructive",
      });
      return;
    }

    diagnosticMutation.mutate(currentSession as ServiceGuySession);
  };

  const addSymptom = (symptom: string) => {
    if (symptom.trim()) {
      setCurrentSession(prev => ({
        ...prev,
        issue: {
          ...prev.issue!,
          symptoms: [...(prev.issue?.symptoms || []), symptom.trim()]
        }
      }));
    }
  };

  const addErrorCode = (code: string) => {
    if (code.trim()) {
      setCurrentSession(prev => ({
        ...prev,
        issue: {
          ...prev.issue!,
          errorCodes: [...(prev.issue?.errorCodes || []), code.trim()]
        }
      }));
    }
  };

  const getEmotionalIcon = (tone: string) => {
    switch (tone) {
      case 'supportive': return <Shield className="w-5 h-5 text-blue-400" />;
      case 'encouraging': return <Star className="w-5 h-5 text-yellow-400" />;
      case 'professional': return <Settings className="w-5 h-5 text-green-400" />;
      default: return <Brain className="w-5 h-5 text-purple-400" />;
    }
  };

  const getDifficultyColor = (level: number) => {
    if (level <= 2) return 'text-green-400';
    if (level <= 3) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <Wrench className="w-8 h-8 text-green-400" />
                {branding?.name || 'Service Guy AI'}
              </h1>
              <p className="text-slate-400">{branding?.tagline || 'Your Intelligent Repair Assistant'}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Zap className="w-3 h-3 mr-1" />
                Enterprise v2.0
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400">
                Dual AI Powered
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={step.toString()} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-700">
            <TabsTrigger value="1" className="data-[state=active]:bg-slate-700">
              Equipment Info
            </TabsTrigger>
            <TabsTrigger value="2" className="data-[state=active]:bg-slate-700">
              Issue Details
            </TabsTrigger>
            <TabsTrigger value="3" className="data-[state=active]:bg-slate-700">
              Context & Skills
            </TabsTrigger>
            <TabsTrigger value="4" className="data-[state=active]:bg-slate-700">
              Diagnostic Results
            </TabsTrigger>
          </TabsList>

          {/* Step 1: Equipment Information */}
          <TabsContent value="1" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-green-400" />
                  Equipment Information
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Provide details about the equipment you're working on
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Manufacturer
                    </label>
                    <Select 
                      value={currentSession.equipment?.manufacturer}
                      onValueChange={(value) => setCurrentSession(prev => ({
                        ...prev,
                        equipment: { ...prev.equipment!, manufacturer: value }
                      }))}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select manufacturer" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dexter">Dexter Laundry</SelectItem>
                        <SelectItem value="girbau">Continental Girbau</SelectItem>
                        <SelectItem value="speedQueen">Speed Queen</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Model
                    </label>
                    <Input
                      placeholder="Enter model number"
                      value={currentSession.equipment?.model}
                      onChange={(e) => setCurrentSession(prev => ({
                        ...prev,
                        equipment: { ...prev.equipment!, model: e.target.value }
                      }))}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Serial Number (Optional)
                    </label>
                    <Input
                      placeholder="Enter serial number"
                      value={currentSession.equipment?.serialNumber || ''}
                      onChange={(e) => setCurrentSession(prev => ({
                        ...prev,
                        equipment: { ...prev.equipment!, serialNumber: e.target.value }
                      }))}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                {(equipmentData as any)?.specifications && (
                  <Alert className="bg-green-900/20 border-green-700">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <AlertDescription className="text-green-300">
                      Equipment found: {(equipmentData as any).specifications?.capacity} capacity, 
                      {(equipmentData as any).warrantyStatus}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex justify-end">
                  <Button 
                    onClick={() => setStep(2)}
                    disabled={!currentSession.equipment?.manufacturer || !currentSession.equipment?.model}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Next: Issue Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 2: Issue Details */}
          <TabsContent value="2" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  Issue Details
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Describe the problem you're experiencing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Customer Description
                  </label>
                  <Textarea
                    placeholder="Describe the issue in detail..."
                    value={currentSession.issue?.customerDescription}
                    onChange={(e) => setCurrentSession(prev => ({
                      ...prev,
                      issue: { ...prev.issue!, customerDescription: e.target.value }
                    }))}
                    className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Symptoms Observed
                    </label>
                    <div className="space-y-2">
                      {currentSession.issue?.symptoms?.map((symptom, index) => (
                        <Badge key={index} variant="outline" className="border-blue-500 text-blue-400">
                          {symptom}
                        </Badge>
                      ))}
                      <Input
                        placeholder="Add symptom and press Enter"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addSymptom((e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Error Codes
                    </label>
                    <div className="space-y-2">
                      {currentSession.issue?.errorCodes?.map((code, index) => (
                        <Badge key={index} variant="outline" className="border-red-500 text-red-400">
                          {code}
                        </Badge>
                      ))}
                      <Input
                        placeholder="Add error code and press Enter"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addErrorCode((e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Urgency Level: {currentSession.issue?.urgencyLevel}/5
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={currentSession.issue?.urgencyLevel}
                    onChange={(e) => setCurrentSession(prev => ({
                      ...prev,
                      issue: { ...prev.issue!, urgencyLevel: parseInt(e.target.value) }
                    }))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Routine</span>
                    <span>Urgent</span>
                    <span>Emergency</span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button 
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="border-slate-600"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={() => setStep(3)}
                    disabled={!currentSession.issue?.customerDescription}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Next: Context
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 3: Context & Skills */}
          <TabsContent value="3" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Context & Skill Assessment
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Help us customize the repair guidance for your situation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Your Skill Level
                    </label>
                    <Select 
                      value={currentSession.context?.skillLevel}
                      onValueChange={(value) => setCurrentSession(prev => ({
                        ...prev,
                        context: { ...prev.context!, skillLevel: value }
                      }))}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="novice">Novice - Basic understanding</SelectItem>
                        <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
                        <SelectItem value="experienced">Experienced - Comfortable with repairs</SelectItem>
                        <SelectItem value="professional">Professional - Licensed technician</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Business Type
                    </label>
                    <Input
                      placeholder="e.g., Laundromat, Hotel, Apartment Complex"
                      value={currentSession.location?.businessType}
                      onChange={(e) => setCurrentSession(prev => ({
                        ...prev,
                        location: { ...prev.location!, businessType: e.target.value }
                      }))}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Frustration Level: {currentSession.context?.userFrustration}/10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={currentSession.context?.userFrustration}
                    onChange={(e) => setCurrentSession(prev => ({
                      ...prev,
                      context: { ...prev.context!, userFrustration: parseInt(e.target.value) }
                    }))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Calm</span>
                    <span>Moderate</span>
                    <span>Very Frustrated</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Previous Repair Attempts: {currentSession.context?.previousAttempts}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={currentSession.context?.previousAttempts}
                    onChange={(e) => setCurrentSession(prev => ({
                      ...prev,
                      context: { ...prev.context!, previousAttempts: parseInt(e.target.value) }
                    }))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="flex justify-between">
                  <Button 
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="border-slate-600"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={runDiagnostic}
                    disabled={diagnosticMutation.isPending}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {diagnosticMutation.isPending ? 'Running Diagnostic...' : 'Run AI Diagnostic'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {diagnosticMutation.isPending && (
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="animate-spin w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full mx-auto" />
                    <h3 className="text-white font-medium">AI Diagnostic in Progress</h3>
                    <p className="text-slate-400">Analyzing equipment data with dual AI engines...</p>
                    <Progress value={85} className="max-w-md mx-auto" />
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Step 4: Diagnostic Results */}
          <TabsContent value="4" className="space-y-6">
            {diagnosticResult && (
              <>
                {/* Emotional AI Response */}
                <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {getEmotionalIcon(diagnosticResult.emotional.tone)}
                      <div>
                        <h3 className="text-white font-medium">AI Assistant Message</h3>
                        <Badge variant="outline" className="border-blue-500 text-blue-400 text-xs">
                          {diagnosticResult.emotional.tone} tone
                        </Badge>
                      </div>
                    </div>
                    <p className="text-slate-200">{diagnosticResult.emotional.message}</p>
                  </CardContent>
                </Card>

                {/* Main Diagnostic */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        Diagnostic Results
                      </CardTitle>
                      <Badge variant="outline" className="border-green-500 text-green-400">
                        {diagnosticResult.confidence}% Confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="text-white font-medium mb-2">Diagnosis</h4>
                      <p className="text-slate-300">{diagnosticResult.diagnosis}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Immediate Steps */}
                      <div>
                        <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          Immediate Steps
                        </h4>
                        <ol className="space-y-2">
                          {diagnosticResult.repairPlan.immediate.map((step, index) => (
                            <li key={index} className="flex items-start gap-2 text-slate-300">
                              <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">
                                {index + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Tools Required */}
                      <div>
                        <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                          <Wrench className="w-4 h-4 text-blue-400" />
                          Tools Required
                        </h4>
                        <div className="space-y-2">
                          {diagnosticResult.repairPlan.tools.map((tool, index) => (
                            <Badge key={index} variant="outline" className="border-blue-500 text-blue-400 block w-fit">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Parts Needed */}
                    {diagnosticResult.repairPlan.parts.length > 0 && (
                      <div>
                        <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                          <Settings className="w-4 h-4 text-orange-400" />
                          Parts Needed
                        </h4>
                        <div className="space-y-3">
                          {diagnosticResult.repairPlan.parts.map((part, index) => (
                            <div key={index} className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="text-white font-medium">{part.name}</h5>
                                <Badge variant="outline" className={part.urgent ? "border-red-500 text-red-400" : "border-green-500 text-green-400"}>
                                  {part.urgent ? 'Urgent' : 'Standard'}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-slate-400">Part #:</span>
                                  <span className="text-white ml-2">{part.partNumber}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400">Cost:</span>
                                  <span className="text-green-400 ml-2">${part.cost}</span>
                                </div>
                                <div className="col-span-2">
                                  <span className="text-slate-400">Supplier:</span>
                                  <span className="text-white ml-2">{part.supplier}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Time & Difficulty */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span className="text-white font-medium">Time Estimate</span>
                        </div>
                        <p className="text-blue-400">{diagnosticResult.repairPlan.timeEstimate}</p>
                      </div>

                      <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-orange-400" />
                          <span className="text-white font-medium">Difficulty</span>
                        </div>
                        <p className={getDifficultyColor(diagnosticResult.repairPlan.difficultyLevel)}>
                          Level {diagnosticResult.repairPlan.difficultyLevel}/5
                        </p>
                      </div>
                    </div>

                    {/* Business Impact */}
                    <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-700 rounded-lg p-4">
                      <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        Business Impact Analysis
                      </h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-slate-400 text-sm">Repair Cost</p>
                          <p className="text-green-400 font-semibold">${diagnosticResult.businessImpact.repairCost}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">Downtime Cost</p>
                          <p className="text-yellow-400 font-semibold">${diagnosticResult.businessImpact.downtimeCost}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">Replacement Cost</p>
                          <p className="text-red-400 font-semibold">${diagnosticResult.businessImpact.replacementCost}</p>
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          Recommendation: {diagnosticResult.businessImpact.recommendation}
                        </Badge>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      {diagnosticResult.emotional.escalationSuggested && (
                        <Button 
                          onClick={() => escalationMutation.mutate({
                            sessionId: currentSession.sessionId!,
                            reason: "High frustration level detected",
                            contactMethod: "video"
                          })}
                          className="bg-red-600 hover:bg-red-700"
                          disabled={escalationMutation.isPending}
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Get Live Support
                        </Button>
                      )}
                      
                      <Button 
                        onClick={() => {
                          setStep(1);
                          setDiagnosticResult(null);
                          setCurrentSession({
                            sessionId: `SG_${Date.now()}`,
                            equipment: { manufacturer: '', model: '' },
                            issue: { symptoms: [], errorCodes: [], customerDescription: '', urgencyLevel: 3 },
                            context: { userFrustration: 5, previousAttempts: 0, skillLevel: 'intermediate', toolsAvailable: [], timeConstraints: '' },
                            location: { businessType: '', customerImpact: 'medium' }
                          });
                        }}
                        variant="outline"
                        className="border-slate-600"
                      >
                        New Diagnostic
                      </Button>
                      
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Phone className="w-4 h-4 mr-2" />
                        Call for Parts
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}