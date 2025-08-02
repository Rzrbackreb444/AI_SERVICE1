import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { PremiumCard } from '@/components/premium/PremiumCard';
import { PremiumButton } from '@/components/premium/PremiumButton';
import { PremiumMetric } from '@/components/premium/PremiumMetric';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Wrench, 
  Brain, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle, 
  Zap, 
  Activity,
  ShieldCheck,
  Clock,
  DollarSign,
  Settings,
  MonitorSpeaker,
  Bot,
  Star,
  Award,
  Target
} from 'lucide-react';

// Enterprise-grade Service Guy AI with premium UI/UX
interface ServiceGuySession {
  sessionId: string;
  equipment: {
    manufacturer: string;
    model: string;
    serialNumber?: string;
    location?: string;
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

interface DiagnosticResult {
  confidence: number;
  diagnosis: string;
  solution: string;
  estimatedTime: string;
  costAnalysis: {
    repairCost: number;
    replacementCost: number;
    recommendation: string;
  };
  riskAssessment: string;
  escalation?: {
    recommended: boolean;
    reason: string;
    nextSteps: string[];
  };
}

export default function PremiumServiceGuyAI() {
  const [step, setStep] = useState(1);
  const [currentSession, setCurrentSession] = useState<ServiceGuySession>({
    sessionId: `SG_${Date.now()}`,
    equipment: { manufacturer: '', model: '' },
    issue: { symptoms: [], errorCodes: [], customerDescription: '', urgencyLevel: 5 },
    context: { userFrustration: 5, previousAttempts: 0, skillLevel: 'intermediate', toolsAvailable: [], timeConstraints: '' },
    location: { businessType: '', customerImpact: 'medium' }
  });
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Premium branding configuration
  const { data: branding = {} } = useQuery({
    queryKey: ['/api/service-guy/branding/premium'],
    staleTime: 5 * 60 * 1000
  });

  // Equipment validation
  const { data: equipmentData = {} } = useQuery({
    queryKey: ['/api/service-guy/equipment', currentSession.equipment?.manufacturer, currentSession.equipment?.model],
    enabled: !!(currentSession.equipment?.manufacturer && currentSession.equipment?.model),
    staleTime: 10 * 60 * 1000
  });

  // AI Diagnostic Engine
  const diagnosticMutation = useMutation({
    mutationFn: async (session: ServiceGuySession) => {
      return apiRequest('POST', '/api/service-guy/diagnose', session);
    },
    onSuccess: (data: any) => {
      setDiagnosticResult(data.diagnostic);
      setStep(4);
      toast({
        title: "🎯 AI Diagnosis Complete",
        description: `${data.diagnostic.confidence}% confidence in solution`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/service-guy/sessions'] });
    },
    onError: (error: any) => {
      toast({
        title: "Diagnostic Engine Error",
        description: error.message || "AI analysis temporarily unavailable",
        variant: "destructive",
      });
    }
  });

  const manufacturers = [
    { value: 'dexter', label: 'Dexter Laundry', logo: '🏭' },
    { value: 'girbau', label: 'Continental Girbau', logo: '⚙️' },
    { value: 'speedqueen', label: 'Speed Queen', logo: '👑' },
    { value: 'alliance', label: 'Alliance Laundry', logo: '🤝' }
  ];

  const skillLevels = [
    { value: 'beginner', label: 'Beginner Technician' },
    { value: 'intermediate', label: 'Intermediate Technician' },
    { value: 'advanced', label: 'Advanced Technician' },
    { value: 'expert', label: 'Master Technician' }
  ];

  const businessTypes = [
    { value: 'laundromat', label: 'Coin Laundromat' },
    { value: 'ohl', label: 'On-Premise Laundry' },
    { value: 'healthcare', label: 'Healthcare Facility' },
    { value: 'hospitality', label: 'Hotel/Resort' },
    { value: 'multifamily', label: 'Apartment Complex' }
  ];

  const runDiagnostic = () => {
    if (!currentSession.equipment.manufacturer || !currentSession.equipment.model) {
      toast({
        title: "Equipment Required",
        description: "Please select manufacturer and model",
        variant: "destructive",
      });
      return;
    }
    diagnosticMutation.mutate(currentSession);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Premium Header */}
      <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Service Guy AI™
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Enterprise Diagnostic Intelligence Platform
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-green-500 text-green-400 font-semibold">
                <Award className="w-3 h-3 mr-1" />
                Premium
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400 font-semibold">
                <ShieldCheck className="w-3 h-3 mr-1" />
                Enterprise
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Diagnostic Workflow</h2>
            <span className="text-sm text-slate-400">Step {step} of 4</span>
          </div>
          <Progress value={(step / 4) * 100} className="h-2" />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span className={step >= 1 ? 'text-blue-400' : ''}>Equipment</span>
            <span className={step >= 2 ? 'text-blue-400' : ''}>Issue Details</span>
            <span className={step >= 3 ? 'text-blue-400' : ''}>Context</span>
            <span className={step >= 4 ? 'text-blue-400' : ''}>AI Analysis</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Diagnostic Panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Equipment Selection */}
            {step === 1 && (
              <PremiumCard 
                title="Equipment Identification" 
                description="Select your equipment for precision diagnostics"
                variant="premium"
                icon={<Settings className="w-5 h-5 text-blue-400" />}
              >
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Manufacturer</Label>
                      <Select 
                        value={currentSession.equipment.manufacturer}
                        onValueChange={(value) => setCurrentSession(prev => ({
                          ...prev,
                          equipment: { ...prev.equipment, manufacturer: value, model: '' }
                        }))}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                          <SelectValue placeholder="Select manufacturer" />
                        </SelectTrigger>
                        <SelectContent>
                          {manufacturers.map(mfg => (
                            <SelectItem key={mfg.value} value={mfg.value}>
                              <div className="flex items-center gap-2">
                                <span>{mfg.logo}</span>
                                {mfg.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Model Number</Label>
                      <Input 
                        value={currentSession.equipment.model}
                        onChange={(e) => setCurrentSession(prev => ({
                          ...prev,
                          equipment: { ...prev.equipment, model: e.target.value.toUpperCase() }
                        }))}
                        placeholder="e.g., T-600, HS-6008"
                        className="bg-slate-800 border-slate-600 text-white"
                      />
                    </div>
                  </div>

                  {(equipmentData as any)?.specifications && (
                    <Alert className="bg-green-900/20 border-green-700">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <AlertDescription className="text-green-300">
                        ✅ Equipment verified: {(equipmentData as any).specifications?.capacity} capacity, 
                        {(equipmentData as any).warrantyStatus}
                      </AlertDescription>
                    </Alert>
                  )}

                  <PremiumButton 
                    variant="premium"
                    onClick={() => setStep(2)}
                    disabled={!currentSession.equipment.manufacturer || !currentSession.equipment.model}
                    className="w-full"
                  >
                    Continue to Issue Details
                  </PremiumButton>
                </div>
              </PremiumCard>
            )}

            {/* Step 2: Issue Description */}
            {step === 2 && (
              <PremiumCard 
                title="Issue Description" 
                description="Describe the problem for accurate diagnosis"
                variant="premium"
                icon={<AlertTriangle className="w-5 h-5 text-yellow-400" />}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-slate-300 font-medium">Customer Description</Label>
                    <Textarea 
                      value={currentSession.issue.customerDescription}
                      onChange={(e) => setCurrentSession(prev => ({
                        ...prev,
                        issue: { ...prev.issue, customerDescription: e.target.value }
                      }))}
                      placeholder="Describe what's happening with the equipment..."
                      className="bg-slate-800 border-slate-600 text-white min-h-[100px]"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Error Codes (if any)</Label>
                      <Input 
                        value={currentSession.issue.errorCodes.join(', ')}
                        onChange={(e) => setCurrentSession(prev => ({
                          ...prev,
                          issue: { ...prev.issue, errorCodes: e.target.value.split(',').map(s => s.trim()) }
                        }))}
                        placeholder="e.g., E23, F42"
                        className="bg-slate-800 border-slate-600 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Urgency Level</Label>
                      <Select 
                        value={currentSession.issue.urgencyLevel.toString()}
                        onValueChange={(value) => setCurrentSession(prev => ({
                          ...prev,
                          issue: { ...prev.issue, urgencyLevel: parseInt(value) }
                        }))}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">🟢 Low - Routine maintenance</SelectItem>
                          <SelectItem value="3">🟡 Medium - Performance issue</SelectItem>
                          <SelectItem value="5">🟠 High - Equipment down</SelectItem>
                          <SelectItem value="7">🔴 Critical - Revenue impact</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <PremiumButton 
                      variant="default"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </PremiumButton>
                    <PremiumButton 
                      variant="premium"
                      onClick={() => setStep(3)}
                      disabled={!currentSession.issue.customerDescription}
                      className="flex-1"
                    >
                      Continue to Context
                    </PremiumButton>
                  </div>
                </div>
              </PremiumCard>
            )}

            {/* Step 3: Context & Environment */}
            {step === 3 && (
              <PremiumCard 
                title="Service Context" 
                description="Environmental factors for optimal recommendations"
                variant="premium"
                icon={<Target className="w-5 h-5 text-purple-400" />}
              >
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Technician Skill Level</Label>
                      <Select 
                        value={currentSession.context.skillLevel}
                        onValueChange={(value) => setCurrentSession(prev => ({
                          ...prev,
                          context: { ...prev.context, skillLevel: value }
                        }))}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {skillLevels.map(skill => (
                            <SelectItem key={skill.value} value={skill.value}>
                              {skill.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-300 font-medium">Business Type</Label>
                      <Select 
                        value={currentSession.location.businessType}
                        onValueChange={(value) => setCurrentSession(prev => ({
                          ...prev,
                          location: { ...prev.location, businessType: value }
                        }))}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {businessTypes.map(type => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300 font-medium">Time Constraints</Label>
                    <Input 
                      value={currentSession.context.timeConstraints}
                      onChange={(e) => setCurrentSession(prev => ({
                        ...prev,
                        context: { ...prev.context, timeConstraints: e.target.value }
                      }))}
                      placeholder="e.g., Need fixed within 2 hours, end of business day"
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>

                  <div className="flex gap-3">
                    <PremiumButton 
                      variant="default"
                      onClick={() => setStep(2)}
                    >
                      Back
                    </PremiumButton>
                    <PremiumButton 
                      variant="enterprise"
                      onClick={runDiagnostic}
                      loading={diagnosticMutation.isPending}
                      className="flex-1"
                      icon={<Brain className="w-4 h-4" />}
                    >
                      Run AI Diagnostic
                    </PremiumButton>
                  </div>
                </div>
              </PremiumCard>
            )}

            {/* Step 4: AI Analysis Results */}
            {step === 4 && diagnosticResult && (
              <div className="space-y-6">
                <PremiumCard 
                  title="AI Diagnostic Results" 
                  description="Enterprise-grade analysis and recommendations"
                  variant="enterprise"
                  badge={`${diagnosticResult.confidence}% Confidence`}
                  icon={<Brain className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-4">
                    <div className="p-4 bg-green-900/20 border border-green-700 rounded-lg">
                      <h4 className="font-semibold text-green-300 mb-2">Primary Diagnosis</h4>
                      <p className="text-white">{diagnosticResult.diagnosis}</p>
                    </div>

                    <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                      <h4 className="font-semibold text-blue-300 mb-2">Recommended Solution</h4>
                      <p className="text-white">{diagnosticResult.solution}</p>
                      <div className="flex items-center gap-2 mt-2 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        Estimated Time: {diagnosticResult.estimatedTime}
                      </div>
                    </div>

                    {diagnosticResult.escalation?.recommended && (
                      <Alert className="bg-yellow-900/20 border-yellow-700">
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                        <AlertDescription className="text-yellow-300">
                          <strong>Escalation Recommended:</strong> {diagnosticResult.escalation.reason}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Cost Analysis" 
                  description="Business impact and financial recommendations"
                  variant="premium"
                  icon={<DollarSign className="w-5 h-5 text-green-400" />}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <PremiumMetric 
                      title="Repair Cost"
                      value={`$${diagnosticResult.costAnalysis.repairCost}`}
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Replacement Cost"
                      value={`$${diagnosticResult.costAnalysis.replacementCost}`}
                      variant="warning"
                    />
                  </div>
                  <div className="mt-4 p-3 bg-slate-800 rounded-lg">
                    <p className="text-sm text-slate-300">
                      <strong>Recommendation:</strong> {diagnosticResult.costAnalysis.recommendation}
                    </p>
                  </div>
                </PremiumCard>

                <div className="flex gap-3">
                  <PremiumButton 
                    variant="default"
                    onClick={() => {
                      setStep(1);
                      setDiagnosticResult(null);
                      setCurrentSession({
                        sessionId: `SG_${Date.now()}`,
                        equipment: { manufacturer: '', model: '' },
                        issue: { symptoms: [], errorCodes: [], customerDescription: '', urgencyLevel: 5 },
                        context: { userFrustration: 5, previousAttempts: 0, skillLevel: 'intermediate', toolsAvailable: [], timeConstraints: '' },
                        location: { businessType: '', customerImpact: 'medium' }
                      });
                    }}
                  >
                    New Diagnostic
                  </PremiumButton>
                  <PremiumButton 
                    variant="enterprise"
                    className="flex-1"
                  >
                    Generate Service Report
                  </PremiumButton>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Premium Features */}
          <div className="space-y-6">
            <PremiumCard 
              title="AI Engine Status" 
              variant="enterprise"
              icon={<Activity className="w-5 h-5 text-green-400" />}
            >
              <div className="space-y-4">
                <PremiumMetric 
                  title="System Health"
                  value="98.7%"
                  trend="up"
                  trendValue="+2.3%"
                  variant="success"
                />
                <PremiumMetric 
                  title="Response Time"
                  value="1.2s"
                  subtitle="Average diagnostic time"
                  variant="info"
                />
                <PremiumMetric 
                  title="Accuracy Rate"
                  value="94.8%"
                  subtitle="Last 30 days"
                  variant="success"
                />
              </div>
            </PremiumCard>

            <PremiumCard 
              title="Today's Diagnostics" 
              variant="premium"
              icon={<TrendingUp className="w-5 h-5 text-blue-400" />}
            >
              <div className="space-y-4">
                <PremiumMetric 
                  title="Total Sessions"
                  value="47"
                  trend="up"
                  trendValue="+12"
                />
                <PremiumMetric 
                  title="Success Rate"
                  value="96%"
                  variant="success"
                />
                <PremiumMetric 
                  title="Avg Confidence"
                  value="91.3%"
                  variant="info"
                />
              </div>
            </PremiumCard>

            <PremiumCard 
              title="Enterprise Features" 
              variant="default"
              icon={<Star className="w-5 h-5 text-yellow-400" />}
            >
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  Real-time manufacturer APIs
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  Predictive maintenance
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  ROI cost analysis
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  24/7 expert escalation
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  White-label branding
                </div>
              </div>
            </PremiumCard>
          </div>
        </div>
      </div>
    </div>
  );
}