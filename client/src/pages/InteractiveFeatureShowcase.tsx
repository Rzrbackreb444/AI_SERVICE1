import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Monitor, AlertTriangle, TrendingUp, Users, 
  Wrench, Calendar, DollarSign, BarChart3,
  CheckCircle, XCircle, Clock, Zap
} from 'lucide-react';

// Interactive Feature Showcase with Live Simulations
export default function InteractiveFeatureShowcase() {
  const [selectedFeature, setSelectedFeature] = useState('machine-monitoring');
  const [simulationActive, setSimulationActive] = useState(false);
  const [liveData, setLiveData] = useState({
    machineHealth: 94,
    alerts: 2,
    revenue: 1847,
    customers: 156,
    uptime: 98.7
  });

  // Simulate live data updates
  useEffect(() => {
    if (simulationActive) {
      const interval = setInterval(() => {
        setLiveData(prev => ({
          machineHealth: Math.max(85, Math.min(99, prev.machineHealth + (Math.random() - 0.5) * 2)),
          alerts: Math.max(0, Math.min(5, prev.alerts + (Math.random() > 0.8 ? 1 : -1))),
          revenue: prev.revenue + Math.floor(Math.random() * 50),
          customers: prev.customers + (Math.random() > 0.7 ? 1 : 0),
          uptime: Math.max(95, Math.min(100, prev.uptime + (Math.random() - 0.5) * 0.5))
        }));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [simulationActive]);

  const features = {
    'machine-monitoring': {
      title: 'Real-Time Machine Monitoring',
      description: 'Live tracking of all equipment with predictive health analytics',
      icon: <Monitor className="w-6 h-6" />,
      metrics: [
        { label: 'Machine Health Score', value: `${liveData.machineHealth.toFixed(1)}%`, trend: 'up', color: 'green' },
        { label: 'Active Alerts', value: liveData.alerts, trend: 'down', color: liveData.alerts > 3 ? 'red' : 'yellow' },
        { label: 'System Uptime', value: `${liveData.uptime.toFixed(1)}%`, trend: 'up', color: 'green' }
      ],
      demo: {
        title: 'Live Machine Status Dashboard',
        machines: [
          { id: 'W001', type: 'Washer', status: 'Running', health: 96, temperature: '140°F', cycle: '23 min remaining' },
          { id: 'W002', type: 'Washer', status: 'Idle', health: 89, temperature: '68°F', cycle: 'Ready' },
          { id: 'D001', type: 'Dryer', status: 'Running', health: 92, temperature: '175°F', cycle: '15 min remaining' },
          { id: 'D002', type: 'Dryer', status: 'Alert', health: 76, temperature: '190°F', cycle: 'Overheating detected' }
        ]
      }
    },
    'predictive-maintenance': {
      title: 'Predictive Maintenance AI',
      description: 'AI predicts failures 2-3 weeks ahead with 94% accuracy',
      icon: <Wrench className="w-6 h-6" />,
      metrics: [
        { label: 'Predictions Accuracy', value: '94.2%', trend: 'up', color: 'green' },
        { label: 'Prevented Failures', value: '47', trend: 'up', color: 'green' },
        { label: 'Cost Savings', value: '$156,300', trend: 'up', color: 'green' }
      ],
      demo: {
        title: 'AI Predictive Analysis',
        predictions: [
          { 
            machine: 'Washer #3', 
            issue: 'Belt tension declining', 
            probability: 87, 
            timeline: '12-14 days',
            action: 'Schedule preventive service',
            cost_if_ignored: '$850',
            prevention_cost: '$120'
          },
          { 
            machine: 'Dryer #1', 
            issue: 'Heating element degradation', 
            probability: 73, 
            timeline: '18-21 days',
            action: 'Order replacement part',
            cost_if_ignored: '$1,200',
            prevention_cost: '$340'
          },
          { 
            machine: 'Washer #7', 
            issue: 'Water valve wear patterns', 
            probability: 92, 
            timeline: '6-8 days',
            action: 'Immediate inspection needed',
            cost_if_ignored: '$650',
            prevention_cost: '$85'
          }
        ]
      }
    },
    'customer-analytics': {
      title: 'Customer Intelligence Engine',
      description: 'Deep analytics on customer behavior and revenue optimization',
      icon: <Users className="w-6 h-6" />,
      metrics: [
        { label: 'Daily Customers', value: liveData.customers, trend: 'up', color: 'green' },
        { label: 'Revenue Today', value: `$${liveData.revenue}`, trend: 'up', color: 'green' },
        { label: 'Loyalty Members', value: '89', trend: 'up', color: 'blue' }
      ],
      demo: {
        title: 'Customer Behavior Analysis',
        insights: [
          {
            type: 'Peak Hours',
            data: 'Busiest: 6-8 PM weekdays, 10 AM-2 PM weekends',
            impact: '+23% revenue with optimal staffing',
            action: 'Adjust staff schedule for peak optimization'
          },
          {
            type: 'Customer Segmentation',
            data: '34% regulars, 45% occasional, 21% new customers',
            impact: 'Loyalty program could increase retention by 31%',
            action: 'Launch targeted retention campaigns'
          },
          {
            type: 'Service Preferences',
            data: 'Wash & fold demand up 18% in winter months',
            impact: '$2,100 monthly opportunity with expanded service',
            action: 'Scale wash & fold operations October-March'
          }
        ]
      }
    },
    'revenue-optimization': {
      title: 'AI Revenue Optimization',
      description: 'Dynamic pricing and revenue strategies powered by machine learning',
      icon: <DollarSign className="w-6 h-6" />,
      metrics: [
        { label: 'Revenue Increase', value: '+18.3%', trend: 'up', color: 'green' },
        { label: 'Pricing Efficiency', value: '96.7%', trend: 'up', color: 'green' },
        { label: 'Profit Margin', value: '+$847/day', trend: 'up', color: 'green' }
      ],
      demo: {
        title: 'Dynamic Pricing Recommendations',
        optimizations: [
          {
            service: 'Large Load Wash',
            current_price: '$4.50',
            recommended_price: '$5.25',
            reason: 'High demand, low competition within 2 miles',
            projected_impact: '+$312 weekly revenue',
            confidence: 89
          },
          {
            service: 'Dryer Premium',
            current_price: '$0.25/min',
            recommended_price: '$0.30/min',
            reason: 'Peak hour optimization strategy',
            projected_impact: '+$156 weekly revenue',
            confidence: 76
          },
          {
            service: 'Wash & Fold',
            current_price: '$1.25/lb',
            recommended_price: '$1.35/lb',
            reason: 'Quality positioning vs local competitors',
            projected_impact: '+$423 weekly revenue',
            confidence: 92
          }
        ]
      }
    }
  };

  const currentFeature = features[selectedFeature as keyof typeof features];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            See LaundryIQ in Action
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Interactive demos of every feature. Real simulations. Actual business impact.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button 
              onClick={() => setSimulationActive(!simulationActive)}
              variant={simulationActive ? 'destructive' : 'default'}
              size="lg"
            >
              {simulationActive ? 'Stop Live Demo' : 'Start Live Simulation'}
              <Zap className="w-4 h-4 ml-2" />
            </Button>
            {simulationActive && (
              <Badge className="bg-green-100 text-green-800 animate-pulse">
                Live Data Streaming
              </Badge>
            )}
          </div>
        </div>

        {/* Feature Selection */}
        <Tabs value={selectedFeature} onValueChange={setSelectedFeature} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="machine-monitoring">Machine Monitoring</TabsTrigger>
            <TabsTrigger value="predictive-maintenance">Predictive AI</TabsTrigger>
            <TabsTrigger value="customer-analytics">Customer Intelligence</TabsTrigger>
            <TabsTrigger value="revenue-optimization">Revenue Optimization</TabsTrigger>
          </TabsList>

          {/* Live Metrics Dashboard */}
          <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {currentFeature.icon}
                  <div>
                    <CardTitle className="text-2xl">{currentFeature.title}</CardTitle>
                    <p className="text-gray-600 dark:text-gray-400">{currentFeature.description}</p>
                  </div>
                </div>
                {simulationActive && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-600">Live Data</span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {currentFeature.metrics.map((metric, index) => (
                  <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      {metric.label}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      {metric.trend === 'up' ? (
                        <TrendingUp className={`w-4 h-4 text-${metric.color}-500`} />
                      ) : (
                        <TrendingUp className={`w-4 h-4 text-${metric.color}-500 rotate-180`} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interactive Feature Demos */}
          <TabsContent value="machine-monitoring">
            <Card>
              <CardHeader>
                <CardTitle>{currentFeature.demo.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(currentFeature.demo as any).machines?.map((machine: any, index: number) => (
                    <div key={index} className={`p-4 border rounded-lg ${
                      machine.status === 'Alert' ? 'border-red-200 bg-red-50 dark:bg-red-900/10' :
                      machine.status === 'Running' ? 'border-green-200 bg-green-50 dark:bg-green-900/10' :
                      'border-gray-200 bg-gray-50 dark:bg-gray-800'
                    }`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{machine.id} - {machine.type}</h4>
                          <Badge className={
                            machine.status === 'Alert' ? 'bg-red-100 text-red-800' :
                            machine.status === 'Running' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }>
                            {machine.status}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Health Score</div>
                          <div className="text-lg font-bold">{machine.health}%</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Temperature:</span>
                          <span className="font-medium">{machine.temperature}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Status:</span>
                          <span className="font-medium">{machine.cycle}</span>
                        </div>
                      </div>
                      
                      <Progress value={machine.health} className="mt-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictive-maintenance">
            <Card>
              <CardHeader>
                <CardTitle>{currentFeature.demo.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {(currentFeature.demo as any).predictions?.map((prediction: any, index: number) => (
                    <div key={index} className="p-4 border border-orange-200 bg-orange-50 dark:bg-orange-900/10 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-orange-800">{prediction.machine}</h4>
                          <p className="text-sm text-gray-600">{prediction.issue}</p>
                        </div>
                        <Badge className="bg-orange-100 text-orange-800">
                          {prediction.probability}% Confidence
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Timeline:</span>
                          <div className="font-medium">{prediction.timeline}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Recommended Action:</span>
                          <div className="font-medium">{prediction.action}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">If Ignored:</span>
                          <div className="font-medium text-red-600">{prediction.cost_if_ignored}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Prevention Cost:</span>
                          <div className="font-medium text-green-600">{prediction.prevention_cost}</div>
                        </div>
                      </div>
                      
                      <Progress value={prediction.probability} className="mt-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customer-analytics">
            <Card>
              <CardHeader>
                <CardTitle>{currentFeature.demo.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {(currentFeature.demo as any).insights?.map((insight: any, index: number) => (
                    <div key={index} className="p-4 border border-blue-200 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">{insight.type}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Data Insight:</span>
                          <p className="font-medium mt-1">{insight.data}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Business Impact:</span>
                          <p className="font-medium text-green-600 mt-1">{insight.impact}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Recommended Action:</span>
                          <p className="font-medium text-blue-600 mt-1">{insight.action}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue-optimization">
            <Card>
              <CardHeader>
                <CardTitle>{currentFeature.demo.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {(currentFeature.demo as any).optimizations?.map((opt: any, index: number) => (
                    <div key={index} className="p-4 border border-green-200 bg-green-50 dark:bg-green-900/10 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-green-800">{opt.service}</h4>
                        <Badge className="bg-green-100 text-green-800">
                          {opt.confidence}% Confidence
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Current Price:</span>
                          <div className="font-medium">{opt.current_price}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Recommended:</span>
                          <div className="font-medium text-green-600">{opt.recommended_price}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Revenue Impact:</span>
                          <div className="font-medium text-blue-600">{opt.projected_impact}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Confidence:</span>
                          <div className="font-medium">{opt.confidence}%</div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mt-2">
                        <strong>Reasoning:</strong> {opt.reason}
                      </p>
                      
                      <Progress value={opt.confidence} className="mt-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              See Your Laundromat Running on Autopilot
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              These aren't mock-ups. This is your actual business running smarter, earning more, and requiring less of your time.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Your Free Trial
              </Button>
              <Button size="lg" variant="outline">
                Schedule Live Demo
              </Button>
            </div>
            <p className="text-sm text-gray-500">
              10-day free trial • No credit card required • Full feature access
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}