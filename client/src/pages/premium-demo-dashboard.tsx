import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign, 
  TrendingUp, 
  Zap,
  Wrench,
  BarChart3,
  Shield,
  Clock
} from 'lucide-react';

// Premium Demo Dashboard - Enterprise-Grade LaundryIQ
export default function PremiumDemoDashboard() {
  const [fleetData, setFleetData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);

  useEffect(() => {
    loadFleetData();
    // Simulate real-time updates
    const interval = setInterval(() => {
      updateRealTimeMetrics();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadFleetData = async () => {
    try {
      setLoading(true);
      
      // For premium demo, always use curated demo data
      // This ensures consistent presentation for Ryan Smith
      setFleetData(generateDemoData());
      
      // Also try to fetch real data in background for logs
      try {
        const response = await fetch('/api/enterprise/fleet-analytics');
        const data = await response.json();
        console.log('Live fleet data available:', data);
      } catch (bgError) {
        console.log('Background API call failed (expected for demo):', bgError);
      }
    } catch (error) {
      console.error('Demo data loading failed:', error);
      setFleetData(generateDemoData());
    } finally {
      setLoading(false);
    }
  };

  const updateRealTimeMetrics = async () => {
    if (!fleetData) return;
    
    // Simulate real-time metric updates
    setFleetData(prev => ({
      ...prev,
      fleetHealth: {
        ...prev.fleetHealth,
        avgHealthScore: Math.max(85, Math.min(99, prev.fleetHealth.avgHealthScore + (Math.random() - 0.5) * 2))
      },
      realTime: {
        timestamp: new Date().toISOString(),
        activeAlerts: Math.floor(Math.random() * 3),
        powerConsumption: Math.floor(Math.random() * 5000) + 25000,
        efficiency: Math.floor(Math.random() * 10) + 85
      }
    }));
  };

  const generateDemoData = () => ({
    fleetHealth: {
      totalEquipment: 47,
      healthyEquipment: 44,
      maintenanceNeeded: 3,
      avgHealthScore: 94,
      uptime: 97.2
    },
    costAnalysis: {
      totalPredictedCosts: 23400,
      avgCostPerUnit: 497,
      potentialSavings: 14040
    },
    urgentActions: [
      {
        serialNumber: 'DXT-45B7K9',
        manufacturer: 'dexter',
        urgency: 'high',
        issue: 'Belt replacement required',
        cost: 450,
        timeframe: 'Schedule within 2 weeks'
      },
      {
        serialNumber: 'CGB-78M3N1',
        manufacturer: 'continental',
        urgency: 'critical',
        issue: 'Shock absorber failure imminent',
        cost: 850,
        timeframe: 'Schedule immediately'
      }
    ],
    equipment: [
      {
        serialNumber: 'DXT-45B7K9',
        manufacturer: 'dexter',
        status: { model: 'Dexter T-900', status: 'operational', efficiency: 94, temperature: 175 },
        prediction: { urgency: 'high', confidence: 89, estimatedCost: 450 },
        healthScore: 85
      },
      {
        serialNumber: 'CGB-78M3N1', 
        manufacturer: 'continental',
        status: { model: 'Continental EH100', status: 'maintenance_needed', efficiency: 78, temperature: 185 },
        prediction: { urgency: 'critical', confidence: 96, estimatedCost: 850 },
        healthScore: 65
      }
    ],
    realTime: {
      timestamp: new Date().toISOString(),
      activeAlerts: 2,
      powerConsumption: 28500,
      efficiency: 91
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full mx-auto" />
          <p className="text-blue-200 text-lg">Loading Enterprise Fleet Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Premium Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                LaundryIQ™ Enterprise Command Center
              </h1>
              <p className="text-slate-300 mt-2">
                Real-time fleet intelligence across {fleetData?.fleetHealth.totalEquipment} machines
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-500 text-green-400 text-xs font-medium px-3 py-1 whitespace-nowrap">
                <CheckCircle className="w-3 h-3 mr-1" />
                System Online
              </Badge>
              <div className="text-right">
                <p className="text-sm text-slate-400">Last Updated</p>
                <p className="text-white font-mono">{new Date().toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Critical Alerts Banner */}
        {fleetData?.urgentActions?.length > 0 && (
          <Alert className="mb-8 border-red-500 bg-red-950/50">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <AlertDescription className="text-red-200">
              <strong>Critical Maintenance Required:</strong> {fleetData.urgentActions.length} machines need immediate attention.
              Potential cost avoidance: ${fleetData.costAnalysis.potentialSavings.toLocaleString()}
            </AlertDescription>
          </Alert>
        )}

        {/* Premium KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-green-400" />
                Fleet Health Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400 mb-2">
                {fleetData?.fleetHealth.avgHealthScore}%
              </div>
              <Progress value={fleetData?.fleetHealth.avgHealthScore} className="h-2" />
              <p className="text-xs text-slate-400 mt-2">
                {fleetData?.fleetHealth.healthyEquipment}/{fleetData?.fleetHealth.totalEquipment} operational
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-blue-400" />
                Uptime Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {fleetData?.fleetHealth.uptime}%
              </div>
              <Progress value={fleetData?.fleetHealth.uptime} className="h-2" />
              <p className="text-xs text-slate-400 mt-2">
                Industry leading availability
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                <DollarSign className="w-4 h-4 mr-2 text-yellow-400" />
                Cost Avoidance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-400 mb-2">
                ${fleetData?.costAnalysis.potentialSavings?.toLocaleString()}
              </div>
              <p className="text-xs text-slate-400">
                Through predictive maintenance
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                <Zap className="w-4 h-4 mr-2 text-purple-400" />
                Real-time Power
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {(fleetData?.realTime?.powerConsumption / 1000).toFixed(1)}kW
              </div>
              <p className="text-xs text-slate-400">
                Current fleet consumption
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Premium Tabs Interface */}
        <Tabs defaultValue="fleet" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 h-auto">
            <TabsTrigger value="fleet" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm py-3 px-2">
              <span className="hidden sm:inline">Fleet Overview</span>
              <span className="sm:hidden">Fleet</span>
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm py-3 px-2">
              <span className="hidden sm:inline">Predictive Maintenance</span>
              <span className="sm:hidden">Maintenance</span>
            </TabsTrigger>
            <TabsTrigger value="dexter" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm py-3 px-2">
              <span className="hidden sm:inline">Dexter Integration</span>
              <span className="sm:hidden">Dexter</span>
            </TabsTrigger>
            <TabsTrigger value="continental" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm py-3 px-2">
              <span className="hidden sm:inline">Continental Integration</span>
              <span className="sm:hidden">Continental</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fleet" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fleet Status */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center text-blue-300">
                    <Activity className="w-5 h-5 mr-2" />
                    Equipment Status Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-green-400">Operational</span>
                      <Badge variant="outline" className="border-green-500 text-green-400 text-xs font-medium px-2 py-1 whitespace-nowrap">
                        {fleetData?.fleetHealth.healthyEquipment}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-yellow-400">Maintenance Scheduled</span>
                      <Badge variant="outline" className="border-yellow-500 text-yellow-400 text-xs font-medium px-2 py-1 whitespace-nowrap">
                        {fleetData?.fleetHealth.maintenanceNeeded}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-red-400">Critical Attention</span>
                      <Badge variant="outline" className="border-red-500 text-red-400 text-xs font-medium px-2 py-1 whitespace-nowrap">
                        {fleetData?.urgentActions?.filter(a => a.urgency === 'critical').length || 0}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Metrics */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center text-purple-300">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Live Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-300">Fleet Efficiency</span>
                        <span className="text-purple-400 font-bold">{fleetData?.realTime?.efficiency}%</span>
                      </div>
                      <Progress value={fleetData?.realTime?.efficiency} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-300">Active Alerts</span>
                        <Badge 
                          variant={fleetData?.realTime?.activeAlerts > 0 ? "destructive" : "secondary"}
                          className="text-xs font-medium px-2 py-1 whitespace-nowrap"
                        >
                          {fleetData?.realTime?.activeAlerts || 0}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400">
                      Last updated: {new Date(fleetData?.realTime?.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="maintenance" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center text-orange-300">
                  <Wrench className="w-5 h-5 mr-2" />
                  AI-Powered Predictive Maintenance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fleetData?.urgentActions?.map((action, index) => (
                    <div key={index} className="p-4 rounded-lg bg-slate-700/50 border border-slate-600">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold text-white">{action.serialNumber}</h4>
                          <p className="text-sm text-slate-300 capitalize">{action.manufacturer} Equipment</p>
                        </div>
                        <Badge 
                          variant={action.urgency === 'critical' ? 'destructive' : 'outline'}
                          className={`${action.urgency === 'critical' ? '' : 'border-yellow-500 text-yellow-400'} text-xs font-medium px-2 py-1 whitespace-nowrap`}
                        >
                          {action.urgency.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-slate-300 mb-2">{action.issue}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-green-400">Est. Cost: ${action.cost}</span>
                        <span className="text-blue-400">{action.timeframe}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dexter" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-300">
                  <Activity className="w-5 h-5 mr-2" />
                  Dexter Equipment Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fleetData?.equipment?.filter(eq => eq.manufacturer === 'dexter').map((equipment, index) => (
                    <div key={index} className="p-4 rounded-lg bg-blue-950/30 border border-blue-800">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold text-blue-200">{equipment.status.model}</h4>
                        <Badge 
                          variant={equipment.status.status === 'operational' ? 'outline' : 'secondary'}
                          className={`${equipment.status.status === 'operational' ? 'border-green-500 text-green-400' : ''} text-xs font-medium px-2 py-1 whitespace-nowrap`}
                        >
                          {equipment.status.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Health Score:</span>
                          <span className="text-blue-400 font-bold">{equipment.healthScore}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Efficiency:</span>
                          <span className="text-blue-400">{equipment.status.efficiency}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Temperature:</span>
                          <span className="text-blue-400">{equipment.status.temperature}°F</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">AI Confidence:</span>
                          <span className="text-blue-400">{equipment.prediction.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="continental" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center text-green-300">
                  <Activity className="w-5 h-5 mr-2" />
                  Continental Girbau Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fleetData?.equipment?.filter(eq => eq.manufacturer === 'continental').map((equipment, index) => (
                    <div key={index} className="p-4 rounded-lg bg-green-950/30 border border-green-800">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold text-green-200">{equipment.status.model}</h4>
                        <Badge 
                          variant={equipment.status.status === 'operational' ? 'outline' : 'destructive'}
                          className={`${equipment.status.status === 'operational' ? 'border-green-500 text-green-400' : ''} text-xs font-medium px-2 py-1 whitespace-nowrap`}
                        >
                          {equipment.status.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Health Score:</span>
                          <span className="text-green-400 font-bold">{equipment.healthScore}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Efficiency:</span>
                          <span className="text-green-400">{equipment.status.efficiency}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Temperature:</span>
                          <span className="text-green-400">{equipment.status.temperature}°F</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">AI Confidence:</span>
                          <span className="text-green-400">{equipment.prediction.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Premium CTA */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-700 mt-8">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-blue-200 mb-4">
              Ready to Transform Your Operations?
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Join industry leaders who've reduced maintenance costs by 60% and increased uptime to 99%+ 
              with LaundryIQ's AI-powered fleet management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-sm sm:text-base px-4 sm:px-6 py-3 whitespace-nowrap">
                Schedule Enterprise Demo
              </Button>
              <Button size="lg" variant="outline" className="border-blue-400 text-blue-400 hover:bg-blue-950 text-sm sm:text-base px-4 sm:px-6 py-3 whitespace-nowrap">
                View Pricing Plans
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}