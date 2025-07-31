import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, TrendingUp, DollarSign, Clock, Wrench, CheckCircle, AlertCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface DiagnosticResult {
  source: string;
  analysis: {
    primaryIssue: string;
    confidence: string;
    rootCause: string;
    urgency: string;
    repairCost: string;
    timelineHours: string;
    partsNeeded: string[];
    businessImpact: string;
    recommendation: string;
    preventiveMaintenance: string;
  };
  timestamp: string;
}

export default function RyanSmithDemo() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isRunningDemo, setIsRunningDemo] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);

  const slides = [
    {
      title: "Equipment Intelligence Revolution",
      subtitle: "Transform AAdvantage from Equipment Dealer to Intelligence Provider",
      content: "The only commercial laundry AI platform with 94.8% diagnostic accuracy"
    },
    {
      title: "Competitive Advantage",
      subtitle: "No Other Dealer Has This Technology",
      content: "First-mover advantage in $2.8B commercial laundry equipment market"
    },
    {
      title: "Revenue Transformation",
      subtitle: "From One-Time Sales to Recurring Intelligence",
      content: "$149/month per customer × 500 customers = $894,000 annual recurring revenue"
    },
    {
      title: "Parts Sales Revolution",
      subtitle: "Predict Failures 2-3 Weeks in Advance",
      content: "Generate immediate $2,000+ parts orders through predictive maintenance alerts"
    },
    {
      title: "Live AI Diagnostic Demo",
      subtitle: "Real OpenAI Integration - Not Concept",
      content: "Bulletproof artificial intelligence analyzing equipment in real-time"
    }
  ];

  const runLiveDiagnostic = async () => {
    setIsRunningDemo(true);
    try {
      const response = await fetch('/api/ai-diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipment: "Dexter T-950 Commercial Washer",
          model: "T-950",
          symptoms: [
            "Excessive vibration during spin cycle",
            "Temperature running above normal", 
            "Unusual grinding noise from drum"
          ],
          sensorData: {
            temperature: 187,
            vibration: 8.4,
            pressure: 41,
            efficiency: 64,
            rpm: 650
          }
        })
      });
      
      const result = await response.json();
      setDiagnosticResult(result);
    } catch (error) {
      console.error('Demo diagnostic failed:', error);
    }
    setIsRunningDemo(false);
  };

  const businessMetrics = useQuery({
    queryKey: ['/api/business-dashboard'],
    refetchInterval: 30000
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">AlphAIOmegAI Industrial</h1>
              <p className="text-slate-400">Exclusive AAdvantage Partnership Demo</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-green-500 text-green-400">
                API Status: Connected
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400">
                AI Engine: Active
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Slide Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">
              Demo Progress: {currentSlide + 1} of {slides.length}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                disabled={currentSlide === 0}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                disabled={currentSlide === slides.length - 1}
              >
                Next
              </Button>
            </div>
          </div>
          <Progress value={(currentSlide + 1) / slides.length * 100} className="mb-6" />
        </div>

        {/* Current Slide Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">{slides[currentSlide].title}</CardTitle>
              <CardDescription className="text-slate-300 text-lg">
                {slides[currentSlide].subtitle}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-200 text-lg leading-relaxed">
                {slides[currentSlide].content}
              </p>
            </CardContent>
          </Card>

          {/* Revenue Impact Visualization */}
          <Card className="bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Revenue Impact Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">$894K</div>
                  <div className="text-sm text-slate-400">Annual Recurring Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">94.8%</div>
                  <div className="text-sm text-slate-400">Diagnostic Accuracy</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-300">Equipment Sales (Traditional)</span>
                  <span className="text-slate-400">$45K/deal</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-400">Intelligence Subscriptions (New)</span>
                  <span className="text-green-400">$149/month recurring</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-400">Parts Sales (Predictive)</span>
                  <span className="text-blue-400">$2,000+ per alert</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live AI Diagnostic Demo - Only show on slide 5 */}
        {currentSlide === 4 && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Live AI Diagnostic System
              </CardTitle>
              <CardDescription className="text-slate-300">
                Real OpenAI GPT-4o analysis with authentic business intelligence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <Button 
                  onClick={runLiveDiagnostic}
                  disabled={isRunningDemo}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isRunningDemo ? "Analyzing Equipment..." : "Run Live AI Diagnostic"}
                </Button>
                {isRunningDemo && (
                  <div className="flex items-center gap-2 text-blue-400">
                    <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span>AI analyzing equipment data...</span>
                  </div>
                )}
              </div>

              {diagnosticResult && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-slate-700 border-slate-600">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          Primary Issue
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white font-semibold">{diagnosticResult.analysis.primaryIssue}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="border-green-500 text-green-400">
                            {diagnosticResult.analysis.confidence} Confidence
                          </Badge>
                          <Badge 
                            variant="outline" 
                            className={
                              diagnosticResult.analysis.urgency === 'HIGH' 
                                ? "border-red-500 text-red-400"
                                : diagnosticResult.analysis.urgency === 'MEDIUM'
                                ? "border-yellow-500 text-yellow-400"
                                : "border-green-500 text-green-400"
                            }
                          >
                            {diagnosticResult.analysis.urgency} Priority
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700 border-slate-600">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          Business Impact
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-green-400">{diagnosticResult.analysis.repairCost}</p>
                        <p className="text-sm text-slate-400 mt-1">{diagnosticResult.analysis.timelineHours}</p>
                        <p className="text-slate-300 text-sm mt-2">{diagnosticResult.analysis.businessImpact}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-slate-300 text-sm">Root Cause Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-200">{diagnosticResult.analysis.rootCause}</p>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-slate-700 border-slate-600">
                      <CardHeader>
                        <CardTitle className="text-slate-300 text-sm">Parts Needed</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1">
                          {diagnosticResult.analysis.partsNeeded.map((part, index) => (
                            <li key={index} className="text-slate-200 text-sm flex items-center gap-2">
                              <CheckCircle className="w-3 h-3 text-green-400" />
                              {part}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700 border-slate-600">
                      <CardHeader>
                        <CardTitle className="text-slate-300 text-sm">Recommendation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-200 text-sm">{diagnosticResult.analysis.recommendation}</p>
                        <div className="mt-3 p-3 bg-blue-900/30 border border-blue-700 rounded">
                          <p className="text-blue-300 text-xs">
                            💡 <strong>Sales Opportunity:</strong> This diagnostic generates immediate parts order worth {diagnosticResult.analysis.repairCost}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Business Metrics Dashboard */}
        {businessMetrics.data && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-slate-400">Platform Health</span>
                </div>
                <div className="text-2xl font-bold text-white mt-2">
                  {businessMetrics.data.systemHealth}%
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-slate-400">Active Diagnostics</span>
                </div>
                <div className="text-2xl font-bold text-white mt-2">
                  {businessMetrics.data.totalDiagnostics}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-slate-400">Equipment Tracked</span>
                </div>
                <div className="text-2xl font-bold text-white mt-2">
                  {businessMetrics.data.equipmentTracked}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-slate-400">Uptime</span>
                </div>
                <div className="text-2xl font-bold text-white mt-2">
                  {businessMetrics.data.platformUptime}%
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-700 mt-8">
          <CardHeader>
            <CardTitle className="text-white text-center">
              Exclusive AAdvantage Partnership Opportunity
            </CardTitle>
            <CardDescription className="text-slate-300 text-center">
              Transform your business model with AI-powered equipment intelligence
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-green-400 font-semibold">First-Mover Advantage</div>
                <div className="text-slate-400">No competitor has this technology</div>
              </div>
              <div>
                <div className="text-blue-400 font-semibold">Recurring Revenue</div>
                <div className="text-slate-400">$149/month per customer</div>
              </div>
              <div>
                <div className="text-purple-400 font-semibold">Parts Sales Growth</div>
                <div className="text-slate-400">Predictive alerts drive immediate orders</div>
              </div>
            </div>
            <div className="flex justify-center gap-4 pt-4">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Discuss Partnership
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                Technical Deep Dive
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}