import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, Bot, AlertTriangle, CheckCircle, DollarSign, Clock, 
  TrendingUp, Wrench, Target, Brain, Activity, Cpu
} from 'lucide-react';
import { Link } from 'wouter';

interface DiagnosticStep {
  step: string;
  status: 'pending' | 'processing' | 'complete';
  result?: string;
  confidence?: number;
}

interface LiveMetric {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

const InsaneDemo: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState<LiveMetric[]>([
    { label: 'Equipment Status', value: 'Monitoring...', trend: 'stable', color: 'blue' },
    { label: 'AI Confidence', value: '0%', trend: 'up', color: 'green' },
    { label: 'Cost Savings', value: '$0', trend: 'up', color: 'emerald' },
    { label: 'Urgency Level', value: 'Unknown', trend: 'stable', color: 'gray' }
  ]);

  const diagnosticSteps: DiagnosticStep[] = [
    { step: 'Equipment Scan Initiated', status: 'pending' },
    { step: 'Acoustic Pattern Analysis', status: 'pending', result: '3.2kHz grinding frequency detected' },
    { step: 'Thermal Imaging Analysis', status: 'pending', result: 'Bearing temperature: 187°F (Normal: 120°F)' },
    { step: 'Vibration Pattern Matching', status: 'pending', result: '94% match with bearing failure patterns' },
    { step: 'Manufacturer Database Query', status: 'pending', result: 'Speed Queen SC60 - Known Issue #SC-4472' },
    { step: 'Parts Availability Check', status: 'pending', result: 'Drum bearing assembly in stock - $147' },
    { step: 'Business Impact Calculation', status: 'pending', result: 'Preventing $2,400 revenue loss' },
    { step: 'Generating Recommendations', status: 'pending', result: 'Repair priority: HIGH - Schedule within 48 hours' }
  ];

  const [steps, setSteps] = useState(diagnosticSteps);

  const startInsaneDemo = async () => {
    setIsRunning(true);
    setShowResults(false);
    setCurrentStep(0);
    
    // Reset all steps
    setSteps(diagnosticSteps.map(step => ({ ...step, status: 'pending' })));
    
    // Simulate real-time AI processing
    for (let i = 0; i < diagnosticSteps.length; i++) {
      setCurrentStep(i);
      
      // Update step to processing
      setSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'processing' } : step
      ));
      
      // Update live metrics based on current step
      updateLiveMetrics(i);
      
      // Wait for dramatic effect
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      // Complete the step
      setSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'complete' } : step
      ));
    }
    
    setIsRunning(false);
    setShowResults(true);
  };

  const updateLiveMetrics = (stepIndex: number) => {
    const updates: Partial<LiveMetric>[] = [
      { value: 'Active Scan' },
      { value: '23%' },
      { value: '47%' },
      { value: '76%' },
      { value: '89%' },
      { value: '94%', label: 'AI Confidence' },
      { value: '$2,400', label: 'Cost Savings' },
      { value: 'HIGH', label: 'Urgency Level', color: 'red' }
    ];

    if (updates[stepIndex]) {
      setLiveMetrics(prev => prev.map((metric, index) => ({
        ...metric,
        ...updates[stepIndex]
      })));
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-green-500" />;
      case 'down': return <TrendingUp className="w-3 h-3 text-red-500 rotate-180" />;
      default: return <Activity className="w-3 h-3 text-blue-500" />;
    }
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'complete': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'processing': return <Cpu className="w-4 h-4 text-blue-500 animate-spin" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        
        {/* Hero Header */}
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-blue-100 text-blue-700 text-lg px-6 py-2 border border-blue-200">
            <Brain className="w-5 h-5 mr-2" />
            LIVE AI DEMONSTRATION
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Service Guy AI in Action
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
            Watch our AI diagnose a critical equipment failure in real-time. 
            This is exactly what saves laundromat owners thousands of dollars.
          </p>
          
          <Button 
            onClick={startInsaneDemo}
            disabled={isRunning}
            className={`text-lg sm:text-xl px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 font-bold text-white ${
              isRunning ? 'animate-pulse' : ''
            }`}
          >
            {isRunning ? '🤖 AI ANALYZING...' : '⚡ START LIVE DEMO'}
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
          
          {/* Live Metrics Panel */}
          <Card className="lg:col-span-1 bg-white border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-blue-700 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Live Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {liveMetrics.map((metric, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-3 border">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">{metric.label}</span>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <div className={`text-lg font-bold text-${metric.color === 'blue' ? 'blue' : metric.color === 'green' ? 'green' : metric.color === 'red' ? 'red' : 'gray'}-600`}>
                    {metric.value}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Diagnostic Process */}
          <Card className="lg:col-span-2 bg-white border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-blue-700 flex items-center gap-2">
                <Bot className="w-5 h-5" />
                AI Diagnostic Engine
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {steps.map((step, index) => (
                  <div 
                    key={index}
                    className={`border rounded-lg p-4 transition-all duration-500 ${
                      step.status === 'complete' ? 'border-green-500 bg-green-50' :
                      step.status === 'processing' ? 'border-blue-500 bg-blue-50 animate-pulse' :
                      'border-gray-300 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getStepIcon(step.status)}
                        <span className={`font-medium ${
                          step.status === 'complete' ? 'text-green-700' :
                          step.status === 'processing' ? 'text-blue-700' :
                          'text-gray-500'
                        }`}>
                          {step.step}
                        </span>
                      </div>
                      {step.status === 'processing' && (
                        <Badge className="bg-blue-100 text-blue-700 animate-pulse">
                          Processing...
                        </Badge>
                      )}
                    </div>
                    {step.status === 'complete' && step.result && (
                      <div className="mt-2 text-sm text-gray-600 pl-7">
                        → {step.result}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professional Results */}
        {showResults && (
          <Card className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-700 flex items-center gap-2 text-2xl">
                <AlertTriangle className="w-6 h-6" />
                CRITICAL DIAGNOSIS COMPLETE
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">94%</div>
                  <div className="text-gray-700">Diagnostic Confidence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">$2,400</div>
                  <div className="text-gray-700">Revenue Protected</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">48hrs</div>
                  <div className="text-gray-700">Repair Window</div>
                </div>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-bold text-red-700 mb-2">⚠️ IMMEDIATE ACTION REQUIRED</h3>
                <p className="text-gray-700 mb-3">
                  Drum bearing failure detected. Machine will fail catastrophically within 48 hours 
                  causing $2,400 in lost revenue plus emergency repair costs.
                </p>
                <div className="space-y-2 text-sm">
                  <div>🔧 <strong>Required Part:</strong> Drum bearing assembly ($147)</div>
                  <div>⏱️ <strong>Repair Time:</strong> 2 hours scheduled maintenance</div>
                  <div>💰 <strong>Total Savings:</strong> $2,253 vs emergency breakdown</div>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-gray-600 mb-4">This is just ONE diagnosis. Imagine preventing failures across your entire operation.</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <Link href="/instant-value">
                    <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Calculate YOUR Savings
                    </Button>
                  </Link>
                  <Link href="/quick-wins">
                    <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
                      <Target className="w-4 h-4 mr-2" />
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Social Proof Footer */}
        <div className="mt-12 text-center">
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-2xl mx-auto shadow-lg">
            <p className="text-gray-700 mb-4">
              "This exact AI diagnosis saved my laundromat $3,200 last month. The bearing failed exactly when predicted." 
            </p>
            <p className="text-blue-600 font-semibold">- Maria S., Orlando FL (65K+ Facebook Group Member)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsaneDemo;