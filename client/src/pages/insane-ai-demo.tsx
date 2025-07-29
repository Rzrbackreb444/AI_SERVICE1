import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Zap, TrendingUp, AlertTriangle, CheckCircle, Activity, Wrench, DollarSign, BarChart3, Target, Clock } from 'lucide-react';

interface DiagnosisResult {
  equipment: string;
  issue: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: string;
  timeToFailure: string;
  recommendation: string;
  parts: string[];
  preventiveMaintenance: string[];
  aiInsight: string;
}

interface LocationAnalysis {
  address: string;
  footTraffic: number;
  demographics: {
    averageIncome: number;
    population: number;
    targetMatch: number;
  };
  competition: {
    nearby: number;
    avgPricing: number;
    marketGap: number;
  };
  profitability: {
    monthly: number;
    roi: number;
    breakeven: string;
  };
  aiRecommendation: string;
}

export default function InsaneAIDemo() {
  const [activeDemo, setActiveDemo] = useState<'diagnosis' | 'location' | 'optimization'>('diagnosis');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisResult | null>(null);
  const [locationData, setLocationData] = useState<LocationAnalysis | null>(null);
  const [liveMetrics, setLiveMetrics] = useState({
    activeMachines: 15,
    efficiency: 92,
    revenue: 2847,
    alerts: 3,
    predictions: 7
  });

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        activeMachines: prev.activeMachines + Math.floor(Math.random() * 3) - 1,
        efficiency: Math.max(85, Math.min(98, prev.efficiency + Math.floor(Math.random() * 6) - 3)),
        revenue: prev.revenue + Math.floor(Math.random() * 50) - 25,
        alerts: Math.max(0, prev.alerts + Math.floor(Math.random() * 3) - 1),
        predictions: Math.max(0, prev.predictions + Math.floor(Math.random() * 3) - 1)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const runEquipmentDiagnosis = async () => {
    setIsAnalyzing(true);
    setProgress(0);

    // Simulate AI analysis progress
    const steps = [
      'Connecting to equipment sensors...',
      'Analyzing vibration patterns...',
      'Processing temperature data...',
      'Cross-referencing with 50K+ equipment profiles...',
      'Running predictive algorithms...',
      'Generating diagnosis and recommendations...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProgress((i + 1) * 16.67);
    }

    // Generate realistic diagnosis
    const diagnoses: DiagnosisResult[] = [
      {
        equipment: 'Washer #7 (Dexter DX3-27)',
        issue: 'Bearing wear detected - 83% confidence of failure within 2-3 weeks',
        confidence: 94,
        severity: 'high',
        estimatedCost: '$485',
        timeToFailure: '14-21 days',
        recommendation: 'Schedule immediate bearing replacement to prevent catastrophic failure',
        parts: ['Main bearing assembly (#DX327-BEAR)', 'Shaft seal (#DX327-SEAL)'],
        preventiveMaintenance: ['Weekly vibration monitoring', 'Monthly lubrication check', 'Quarterly alignment inspection'],
        aiInsight: 'Historical data shows 92% of similar vibration patterns lead to complete bearing failure. Current vibration at 8.7mm/s exceeds normal range of 2.5mm/s.'
      },
      {
        equipment: 'Dryer #12 (Speed Queen SG)',
        issue: 'Heating element efficiency declining - 76% performance',
        confidence: 88,
        severity: 'medium',
        estimatedCost: '$320',
        timeToFailure: '6-8 weeks',
        recommendation: 'Plan heating element replacement during next maintenance window',
        parts: ['Heating element assembly (#SG442-HEAT)', 'Thermal fuse (#SG442-FUSE)'],
        preventiveMaintenance: ['Bi-weekly lint cleaning', 'Monthly vent inspection', 'Quarterly temperature calibration'],
        aiInsight: 'Temperature rise time increased 23% over past 30 days. Energy consumption up 15% while heat output declining.'
      },
      {
        equipment: 'Change Machine #2 (Hamilton)',
        issue: 'Bill validator jam probability increasing',
        confidence: 76,
        severity: 'low',
        estimatedCost: '$125',
        timeToFailure: '8-12 weeks',
        recommendation: 'Clean validator sensors and update firmware',
        parts: ['Validator cleaning kit (#HAM-CLEAN)', 'Sensor replacement (#HAM-SENS)'],
        preventiveMaintenance: ['Weekly sensor cleaning', 'Monthly firmware updates', 'Quarterly full service'],
        aiInsight: 'Rejection rate increased from 2% to 7% over past month. Pattern matches pre-failure signatures in similar units.'
      }
    ];

    const randomDiagnosis = diagnoses[Math.floor(Math.random() * diagnoses.length)];
    setCurrentDiagnosis(randomDiagnosis);
    setIsAnalyzing(false);
    setProgress(100);
  };

  const runLocationAnalysis = async () => {
    setIsAnalyzing(true);
    setProgress(0);

    const steps = [
      'Analyzing demographic data...',
      'Processing foot traffic patterns...',
      'Evaluating competition landscape...',
      'Calculating market opportunities...',
      'Running profitability models...',
      'Generating investment recommendations...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 900));
      setProgress((i + 1) * 16.67);
    }

    const locations: LocationAnalysis[] = [
      {
        address: '2847 University Blvd, College Park, MD',
        footTraffic: 8400,
        demographics: {
          averageIncome: 45200,
          population: 12800,
          targetMatch: 87
        },
        competition: {
          nearby: 2,
          avgPricing: 3.25,
          marketGap: 34
        },
        profitability: {
          monthly: 18400,
          roi: 156,
          breakeven: '18 months'
        },
        aiRecommendation: 'STRONG BUY - High student population with limited competition. Recommended pricing: $3.75/wash. Expected 340+ customers/day.'
      },
      {
        address: '5521 Industrial Ave, Springfield, IL',
        footTraffic: 5200,
        demographics: {
          averageIncome: 52800,
          population: 8600,
          targetMatch: 92
        },
        competition: {
          nearby: 1,
          avgPricing: 4.00,
          marketGap: 67
        },
        profitability: {
          monthly: 22100,
          roi: 189,
          breakeven: '14 months'
        },
        aiRecommendation: 'EXCELLENT OPPORTUNITY - Working-class neighborhood with high laundry demand. Single aging competitor. Recommended premium positioning at $4.25/wash.'
      }
    ];

    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    setLocationData(randomLocation);
    setIsAnalyzing(false);
    setProgress(100);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              LaundryIQ™ AI Intelligence Demo
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience THE Alpha and Omega of Laundry Software - where artificial intelligence meets commercial laundry operations
          </p>
        </div>

        {/* Live Metrics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">{liveMetrics.activeMachines}</div>
                  <div className="text-sm opacity-90">Active Machines</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">{liveMetrics.efficiency}%</div>
                  <div className="text-sm opacity-90">Efficiency</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">${liveMetrics.revenue}</div>
                  <div className="text-sm opacity-90">Today's Revenue</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">{liveMetrics.alerts}</div>
                  <div className="text-sm opacity-90">Active Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                <div>
                  <div className="text-2xl font-bold">{liveMetrics.predictions}</div>
                  <div className="text-sm opacity-90">AI Predictions</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Demo Interface */}
        <Tabs value={activeDemo} onValueChange={(value: any) => setActiveDemo(value)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="diagnosis" className="flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              AI Equipment Diagnosis
            </TabsTrigger>
            <TabsTrigger value="location" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Location Intelligence
            </TabsTrigger>
            <TabsTrigger value="optimization" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Business Optimization
            </TabsTrigger>
          </TabsList>

          {/* Equipment Diagnosis Demo */}
          <TabsContent value="diagnosis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-6 h-6 text-blue-600" />
                  Predictive Equipment Diagnosis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Our AI analyzes real-time sensor data from your equipment to predict failures 2-3 weeks before they happen, 
                    saving you thousands in emergency repairs and lost revenue.
                  </p>
                  
                  <Button onClick={runEquipmentDiagnosis} disabled={isAnalyzing} className="w-full" size="lg">
                    {isAnalyzing ? (
                      <>
                        <Zap className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing Equipment...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4 mr-2" />
                        Run AI Equipment Analysis
                      </>
                    )}
                  </Button>

                  {isAnalyzing && (
                    <div className="space-y-2">
                      <Progress value={progress} className="w-full" />
                      <p className="text-sm text-gray-500 text-center">
                        Processing equipment data with AI...
                      </p>
                    </div>
                  )}

                  {currentDiagnosis && (
                    <Card className="border-l-4 border-l-orange-500">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{currentDiagnosis.equipment}</CardTitle>
                          <Badge className={`${getSeverityColor(currentDiagnosis.severity)} text-white`}>
                            {currentDiagnosis.severity.toUpperCase()}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Alert>
                          <AlertTriangle className="w-4 h-4" />
                          <AlertDescription>
                            <strong>{currentDiagnosis.issue}</strong>
                          </AlertDescription>
                        </Alert>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{currentDiagnosis.confidence}%</div>
                            <div className="text-sm text-gray-600">AI Confidence</div>
                          </div>
                          <div className="text-center p-3 bg-red-50 rounded-lg">
                            <div className="text-2xl font-bold text-red-600">{currentDiagnosis.timeToFailure}</div>
                            <div className="text-sm text-gray-600">Time to Failure</div>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">{currentDiagnosis.estimatedCost}</div>
                            <div className="text-sm text-gray-600">Repair Cost</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-gray-900">AI Recommendation:</h4>
                            <p className="text-gray-700">{currentDiagnosis.recommendation}</p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900">Required Parts:</h4>
                            <ul className="list-disc list-inside text-gray-700">
                              {currentDiagnosis.parts.map((part, idx) => (
                                <li key={idx}>{part}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-900">AI Insight:</h4>
                            <p className="text-gray-700 italic bg-blue-50 p-3 rounded-lg">
                              {currentDiagnosis.aiInsight}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Location Analysis Demo */}
          <TabsContent value="location" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-purple-600" />
                  AI-Powered Location Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Our AI analyzes demographic data, foot traffic patterns, competition, and market opportunities 
                    to predict the profitability of any location with 89% accuracy.
                  </p>
                  
                  <Button onClick={runLocationAnalysis} disabled={isAnalyzing} className="w-full" size="lg">
                    {isAnalyzing ? (
                      <>
                        <Zap className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing Location...
                      </>
                    ) : (
                      <>
                        <Target className="w-4 h-4 mr-2" />
                        Analyze Random Location
                      </>
                    )}
                  </Button>

                  {isAnalyzing && (
                    <div className="space-y-2">
                      <Progress value={progress} className="w-full" />
                      <p className="text-sm text-gray-500 text-center">
                        Processing location data with AI...
                      </p>
                    </div>
                  )}

                  {locationData && (
                    <Card className="border-l-4 border-l-green-500">
                      <CardHeader>
                        <CardTitle className="text-lg">{locationData.address}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{locationData.footTraffic.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">Monthly Foot Traffic</div>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">{locationData.demographics.targetMatch}%</div>
                            <div className="text-sm text-gray-600">Target Match</div>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">${locationData.profitability.monthly.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">Monthly Profit</div>
                          </div>
                          <div className="text-center p-3 bg-orange-50 rounded-lg">
                            <div className="text-2xl font-bold text-orange-600">{locationData.profitability.roi}%</div>
                            <div className="text-sm text-gray-600">ROI</div>
                          </div>
                        </div>

                        <Alert className="bg-green-50 border-green-200">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <AlertDescription className="text-green-800">
                            <strong>AI Recommendation:</strong> {locationData.aiRecommendation}
                          </AlertDescription>
                        </Alert>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Demographics</h4>
                            <ul className="space-y-1 text-gray-700">
                              <li>Population: {locationData.demographics.population.toLocaleString()}</li>
                              <li>Avg Income: ${locationData.demographics.averageIncome.toLocaleString()}</li>
                              <li>Target Match: {locationData.demographics.targetMatch}%</li>
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Competition Analysis</h4>
                            <ul className="space-y-1 text-gray-700">
                              <li>Nearby Competitors: {locationData.competition.nearby}</li>
                              <li>Avg Pricing: ${locationData.competition.avgPricing}</li>
                              <li>Market Gap: {locationData.competition.marketGap}%</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Optimization Demo */}
          <TabsContent value="optimization" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                  Real-Time Business Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
                    <CardHeader>
                      <CardTitle className="text-lg">Revenue Optimization</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Peak Hours Pricing</span>
                          <Badge className="bg-green-500 text-white">+23% Revenue</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Customer Loyalty Program</span>
                          <Badge className="bg-blue-500 text-white">+15% Retention</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Energy Optimization</span>
                          <Badge className="bg-purple-500 text-white">-18% Costs</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-teal-50">
                    <CardHeader>
                      <CardTitle className="text-lg">Predictive Insights</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-orange-500" />
                          <span className="text-sm">3 machines need service this week</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-sm">Revenue up 12% vs last month</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                          <span className="text-sm">Peak demand expected tomorrow 2-4 PM</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Alert className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                  <Brain className="w-4 h-4 text-blue-600" />
                  <AlertDescription>
                    <strong>AI is continuously learning from your business data to provide increasingly accurate predictions and recommendations.</strong>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-12 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience THE Alpha and Omega?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Join the AI revolution in commercial laundry operations. Start saving thousands with predictive maintenance and intelligent business optimization.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            Start Free Trial - $149/month
          </Button>
          <p className="text-sm mt-3 text-blue-200">
            Compare to competitors: $1,821/month for fragmented solutions
          </p>
        </div>
      </div>
    </div>
  );
}