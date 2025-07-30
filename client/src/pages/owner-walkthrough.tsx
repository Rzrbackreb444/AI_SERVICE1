import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play,
  CheckCircle,
  Clock,
  DollarSign,
  AlertTriangle,
  Users,
  Wrench,
  Brain,
  Smartphone,
  Monitor,
  Tablet,
  ChevronRight,
  Star
} from "lucide-react";

interface WalkthroughStep {
  id: number;
  title: string;
  description: string;
  device: 'mobile' | 'desktop' | 'tablet';
  scenario: string;
  action: string;
  result: string;
  timesSaved: string;
  moneySaved: string;
}

const ownerScenarios: WalkthroughStep[] = [
  {
    id: 1,
    title: "Morning Check-In (Mobile)",
    description: "Owner arrives at 7 AM, checks status on phone in parking lot",
    device: 'mobile',
    scenario: "Sarah arrives to find customers waiting. She pulls out her phone while unlocking the door.",
    action: "Opens LaundryIQ mobile app → sees overnight alerts → 2 machines offline → calls repair immediately",
    result: "Avoided 50+ angry customers, $800 in lost revenue, and negative reviews",
    timesSaved: "15 minutes vs walking around checking each machine",
    moneySaved: "$800 prevented revenue loss + $200 service call savings"
  },
  {
    id: 2,
    title: "Equipment Diagnosis (Desktop)", 
    description: "Office computer for detailed AI diagnostics",
    device: 'desktop',
    scenario: "Washer #5 making strange noise. Customers complaining it's not cleaning properly.",
    action: "Uses Service Guy AI → uploads photo → describes symptoms → gets instant diagnosis",
    result: "Identifies worn belt tensioner. Orders $45 part instead of $300 service call",
    timesSaved: "2 hours waiting for technician diagnosis",
    moneySaved: "$255 avoided service call + $400 prevented breakdown"
  },
  {
    id: 3,
    title: "Customer Issue Resolution (Tablet)",
    description: "Front counter tablet for immediate customer service",
    device: 'tablet',
    scenario: "Customer claims machine ate quarters. Frustrated and demanding refund.",
    action: "Opens Customer Intelligence → finds customer history → sees loyal customer → instant refund",
    result: "Customer satisfied, loyalty maintained, positive review posted",
    timesSaved: "5 minutes vs manual log checking",
    moneySaved: "$200+ lifetime customer value retained"
  },
  {
    id: 4,
    title: "Revenue Optimization (Mobile)",
    description: "Real-time revenue alerts while away from business",
    device: 'mobile',
    scenario: "Getting WhatsApp alert: 'Peak usage detected - implement surge pricing now'",
    action: "Opens mobile app → activates dynamic pricing → 20% increase during 2-4 PM rush",
    result: "Extra $180 revenue captured during busy period",
    timesSaved: "Automatic vs missing opportunity entirely",
    moneySaved: "$180 additional daily revenue = $5,400/month"
  },
  {
    id: 5,
    title: "Maintenance Prevention (Desktop)",
    description: "Weekly predictive maintenance review",
    device: 'desktop',
    scenario: "Sunday evening, reviewing week's performance and upcoming maintenance needs",
    action: "Advanced Dashboard → Predictive Maintenance → 3 machines flagged for attention",
    result: "Schedules preventive maintenance, avoids 2 breakdowns next week",
    timesSaved: "30 minutes vs reactive repair calls",
    moneySaved: "$1,200 avoided emergency repairs + $400 prevented downtime"
  }
];

export default function OwnerWalkthrough() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playScenario = (stepIndex: number) => {
    setCurrentStep(stepIndex);
    setIsPlaying(true);
    
    // Simulate walkthrough progress
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case 'mobile': return <Smartphone className="h-5 w-5" />;
      case 'desktop': return <Monitor className="h-5 w-5" />;
      case 'tablet': return <Tablet className="h-5 w-5" />;
      default: return <Monitor className="h-5 w-5" />;
    }
  };

  const getDeviceColor = (device: string) => {
    switch (device) {
      case 'mobile': return 'bg-green-100 text-green-800';
      case 'desktop': return 'bg-blue-100 text-blue-800';
      case 'tablet': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            How Real Owners Use LaundryIQ
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See exactly how LaundryIQ saves time and money in real daily scenarios across all devices
          </p>
          
          {/* Total Savings Summary */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-900">$2,835</div>
              <div className="text-sm text-green-700">Daily Savings Potential</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-900">52 min</div>
              <div className="text-sm text-blue-700">Time Saved Daily</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-900">100%</div>
              <div className="text-sm text-purple-700">Issue Prevention</div>
            </div>
          </div>
        </div>

        {/* Scenario Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {ownerScenarios.map((scenario, index) => (
            <Card 
              key={scenario.id} 
              className={`transition-all duration-300 hover:shadow-lg ${
                currentStep === index && isPlaying ? 'ring-2 ring-blue-500 bg-blue-50' : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {scenario.id}
                    </span>
                    {scenario.title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={getDeviceColor(scenario.device)}>
                      {getDeviceIcon(scenario.device)}
                      <span className="ml-1 capitalize">{scenario.device}</span>
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{scenario.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {/* Scenario */}
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="font-medium text-gray-900 mb-1">Situation:</div>
                    <div className="text-sm text-gray-700">{scenario.scenario}</div>
                  </div>
                  
                  {/* Action */}
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="font-medium text-blue-900 mb-1">LaundryIQ Action:</div>
                    <div className="text-sm text-blue-800">{scenario.action}</div>
                  </div>
                  
                  {/* Result */}
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="font-medium text-green-900 mb-1">Result:</div>
                    <div className="text-sm text-green-800">{scenario.result}</div>
                  </div>
                  
                  {/* Savings */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-orange-50 p-2 rounded border border-orange-200">
                      <div className="flex items-center gap-1 mb-1">
                        <Clock className="h-4 w-4 text-orange-600" />
                        <span className="text-xs font-medium text-orange-900">Time Saved</span>
                      </div>
                      <div className="text-sm font-bold text-orange-800">{scenario.timesSaved}</div>
                    </div>
                    <div className="bg-green-50 p-2 rounded border border-green-200">
                      <div className="flex items-center gap-1 mb-1">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span className="text-xs font-medium text-green-900">Money Saved</span>
                      </div>
                      <div className="text-sm font-bold text-green-800">{scenario.moneySaved}</div>
                    </div>
                  </div>
                  
                  {/* Play Button */}
                  <Button 
                    className="w-full mt-4"
                    onClick={() => playScenario(index)}
                    disabled={isPlaying}
                  >
                    {isPlaying && currentStep === index ? (
                      <>
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Simulating Scenario...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Try This Scenario
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Device Optimization Benefits */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Multi-Device Optimization Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Mobile (On-the-Go)</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Instant alerts & notifications</li>
                  <li>• Quick status checks</li>
                  <li>• Customer service on floor</li>
                  <li>• Emergency response</li>
                </ul>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Monitor className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Desktop (Office Work)</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Detailed analytics & reports</li>
                  <li>• AI diagnostics with images</li>
                  <li>• Financial planning</li>
                  <li>• Strategic decision making</li>
                </ul>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Tablet className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Tablet (Counter Service)</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Customer service interface</li>
                  <li>• POS transactions</li>
                  <li>• Employee training</li>
                  <li>• Inventory management</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Laundromat?</h2>
              <p className="text-lg mb-6 opacity-90">
                Join hundreds of owners saving thousands monthly with LaundryIQ
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3"
                  onClick={() => window.location.href = '/advanced-dashboard'}
                >
                  <Brain className="h-5 w-5 mr-2" />
                  Try Command Center Now
                </Button>
                <Button 
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
                  onClick={() => window.location.href = '/pos-system'}
                >
                  <DollarSign className="h-5 w-5 mr-2" />
                  Start with POS System
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}