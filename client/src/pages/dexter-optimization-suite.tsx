import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  Settings, 
  TrendingUp, 
  Wrench,
  DollarSign,
  Zap,
  Droplets,
  Clock,
  Target,
  ShoppingCart,
  CheckCircle,
  AlertTriangle,
  Brain,
  Shield,
  BarChart3,
  Activity
} from "lucide-react";

interface FleetAnalysis {
  fleetHealth: {
    totalMachines: number;
    avgEfficiency: number;
    totalCyclesDaily: number;
    upgradeOpportunities: number;
    predictiveMaintenanceActive: boolean;
  };
  costSavings: {
    monthly: number;
    annual: number;
    source: string;
  };
  equipmentSalesOpportunity: {
    immediateUpgrades: number;
    plannedUpgrades: number;
    estimatedRevenue: number;
    timeframe: string;
  };
  networkOptimization: {
    activeConnections: number;
    dataPoints: number;
    aiRecommendations: number;
    automationLevel: string;
  };
}

interface OptimizationRecommendation {
  machineId: string;
  type: string;
  title: string;
  description: string;
  impact: string;
  confidence: number;
  businessCase: string;
  roi: string;
  urgency: string;
  approvalNeeded: boolean;
}

interface SalesOpportunity {
  salesOpportunities: Array<{
    type: string;
    machines: number;
    estimatedValue: string;
    reason: string;
    timeline: string;
    dealerBenefit: string;
  }>;
  totalOpportunity: string;
  aiAdvantage: string;
  dealerPositioning: string;
}

export default function DexterOptimizationSuite() {
  const [fleetAnalysis, setFleetAnalysis] = useState<FleetAnalysis | null>(null);
  const [recommendations, setRecommendations] = useState<OptimizationRecommendation[]>([]);
  const [salesOpportunities, setSalesOpportunities] = useState<SalesOpportunity | null>(null);
  const [optimizationInProgress, setOptimizationInProgress] = useState<string | null>(null);
  const [ryanMode, setRyanMode] = useState(true);

  useEffect(() => {
    loadFleetAnalysis();
    loadRecommendations();
    loadSalesOpportunities();
  }, []);

  const loadFleetAnalysis = async () => {
    try {
      const response = await fetch('/api/dexter-fleet-analysis');
      const data = await response.json();
      setFleetAnalysis(data);
    } catch (error) {
      console.error('Fleet analysis loading failed:', error);
    }
  };

  const loadRecommendations = async () => {
    try {
      const response = await fetch('/api/dexter-recommendations');
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Recommendations loading failed:', error);
    }
  };

  const loadSalesOpportunities = async () => {
    try {
      const response = await fetch('/api/equipment-sales-opportunities');
      const data = await response.json();
      setSalesOpportunities(data);
    } catch (error) {
      console.error('Sales opportunities loading failed:', error);
    }
  };

  const handleOptimizeApproval = async (recommendation: OptimizationRecommendation, approved: boolean) => {
    if (recommendation.type === 'setting_adjustment') {
      setOptimizationInProgress(recommendation.machineId);
      
      try {
        const response = await fetch('/api/dexter-optimize-machine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            machineId: recommendation.machineId,
            ryanApproval: approved
          })
        });
        
        const result = await response.json();
        
        setTimeout(() => {
          setOptimizationInProgress(null);
          alert(`${approved ? 'Optimization approved and implemented' : 'Optimization declined'}. ${result.implementation?.ryanControl || 'You maintain full control.'}`);
          
          // Refresh data
          loadFleetAnalysis();
          loadRecommendations();
        }, 3000);
        
      } catch (error) {
        setOptimizationInProgress(null);
        console.error('Optimization failed:', error);
      }
    } else {
      alert(`${approved ? 'Equipment upgrade approved' : 'Equipment upgrade declined'}. Sales opportunity flagged for follow-up.`);
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-400 bg-red-950/30 border-red-600';
      case 'medium': return 'text-yellow-400 bg-yellow-950/30 border-yellow-600';
      case 'low': return 'text-green-400 bg-green-950/30 border-green-600';
      default: return 'text-slate-400 bg-slate-950/30 border-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Dexter Equipment Optimization Suite</h1>
          <p className="text-xl text-slate-300">
            AI-powered equipment analysis and sales opportunity engine
          </p>
          
          {ryanMode && (
            <Alert className="border-blue-600 bg-blue-950/30 max-w-4xl mx-auto">
              <Shield className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-blue-200">
                <strong>Ryan Control Mode:</strong> All optimizations require your approval. 
                AI recommends, you decide. Equipment sales opportunities identified automatically.
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Fleet Overview */}
        {fleetAnalysis && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Activity className="w-8 h-8 text-blue-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{fleetAnalysis.fleetHealth.totalMachines}</div>
                    <div className="text-slate-400 text-sm">Connected Machines</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{fleetAnalysis.fleetHealth.avgEfficiency}%</div>
                    <div className="text-slate-400 text-sm">Fleet Efficiency</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">${fleetAnalysis.costSavings.monthly.toLocaleString()}</div>
                    <div className="text-slate-400 text-sm">Monthly Savings</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <ShoppingCart className="w-8 h-8 text-purple-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">${fleetAnalysis.equipmentSalesOpportunity.estimatedRevenue.toLocaleString()}</div>
                    <div className="text-slate-400 text-sm">Sales Opportunity</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="optimization" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="optimization" className="data-[state=active]:bg-blue-600">
              <Settings className="w-4 h-4 mr-2" />
              Live Optimization
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-green-600">
              <Brain className="w-4 h-4 mr-2" />
              AI Recommendations
            </TabsTrigger>
            <TabsTrigger value="sales" className="data-[state=active]:bg-purple-600">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Equipment Sales
            </TabsTrigger>
            <TabsTrigger value="network" className="data-[state=active]:bg-red-600">
              <Activity className="w-4 h-4 mr-2" />
              Network Analytics
            </TabsTrigger>
          </TabsList>

          {/* Live Optimization Tab */}
          <TabsContent value="optimization" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span className="flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                    Real-Time Machine Optimization
                  </span>
                  <Badge variant="outline" className="text-green-400">
                    Ryan Control Active
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300">
                  LaundryIQ continuously monitors your Dexter equipment and suggests optimizations 
                  to maximize efficiency, reduce costs, and extend equipment life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-blue-600 bg-blue-950/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">Water Usage</h4>
                        <Droplets className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="text-2xl font-bold text-blue-400 mb-1">-12%</div>
                      <p className="text-blue-200 text-sm">Optimized across 3 machines</p>
                      <Button size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                        Review Settings
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-green-600 bg-green-950/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">Energy Efficiency</h4>
                        <Zap className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="text-2xl font-bold text-green-400 mb-1">+8%</div>
                      <p className="text-green-200 text-sm">Smart power management</p>
                      <Button size="sm" className="w-full mt-3 bg-green-600 hover:bg-green-700">
                        Apply Changes
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-purple-600 bg-purple-950/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">Cycle Time</h4>
                        <Clock className="w-5 h-5 text-purple-400" />
                      </div>
                      <div className="text-2xl font-bold text-purple-400 mb-1">-2 min</div>
                      <p className="text-purple-200 text-sm">Faster customer turnover</p>
                      <Button size="sm" className="w-full mt-3 bg-purple-600 hover:bg-purple-700">
                        Test Optimization
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {optimizationInProgress && (
                  <Alert className="border-blue-600 bg-blue-950/30">
                    <Brain className="h-4 w-4 text-blue-400 animate-pulse" />
                    <AlertDescription className="text-blue-200">
                      <strong>Optimization in progress:</strong> Applying approved settings to machine {optimizationInProgress}...
                      <Progress value={65} className="mt-2" />
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <Card key={index} className={`border-2 ${getUrgencyColor(rec.urgency)}`}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-white flex items-center">
                          {rec.urgency === 'high' && <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />}
                          {rec.urgency === 'medium' && <Target className="w-5 h-5 mr-2 text-yellow-400" />}
                          {rec.urgency === 'low' && <CheckCircle className="w-5 h-5 mr-2 text-green-400" />}
                          {rec.title}
                        </CardTitle>
                        <p className="text-slate-300 text-sm mt-1">{rec.description}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mb-2">
                          {rec.confidence}% confidence
                        </Badge>
                        <div className="text-sm text-slate-400">Machine: {rec.machineId}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="text-white font-medium mb-2">Business Impact:</h5>
                        <p className="text-green-400 text-sm font-medium">{rec.impact}</p>
                        <p className="text-slate-300 text-sm mt-1">{rec.businessCase}</p>
                      </div>
                      <div>
                        <h5 className="text-white font-medium mb-2">ROI Analysis:</h5>
                        <p className="text-blue-400 text-sm font-medium">{rec.roi}</p>
                        <p className="text-slate-400 text-sm mt-1">Type: {rec.type}</p>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleOptimizeApproval(rec, true)}
                        disabled={optimizationInProgress === rec.machineId}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve & Implement
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => handleOptimizeApproval(rec, false)}
                      >
                        Decline
                      </Button>
                      <Button variant="outline" className="border-blue-500 text-blue-400">
                        Show Impact Preview
                      </Button>
                    </div>

                    <Alert className="border-slate-600 bg-slate-800/30">
                      <Shield className="h-4 w-4 text-slate-400" />
                      <AlertDescription className="text-slate-300">
                        <strong>Override Authority:</strong> You have full control over all recommendations. 
                        All changes can be reversed instantly if needed.
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Equipment Sales Tab */}
          <TabsContent value="sales" className="space-y-6">
            {salesOpportunities && (
              <>
                <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-600">
                  <CardHeader>
                    <CardTitle className="text-purple-400">Equipment Sales Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-300">
                      <strong>Total Opportunity:</strong> {salesOpportunities.totalOpportunity}
                    </p>
                    <p className="text-blue-300 text-sm">
                      <strong>AI Advantage:</strong> {salesOpportunities.aiAdvantage}
                    </p>
                    <p className="text-green-300 text-sm">
                      <strong>Your Positioning:</strong> {salesOpportunities.dealerPositioning}
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {salesOpportunities.salesOpportunities.map((opp, index) => (
                    <Card key={index} className="bg-slate-800/50 border-slate-600">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">{opp.type}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-2xl font-bold text-green-400">{opp.estimatedValue}</div>
                        <div className="space-y-2">
                          <p className="text-slate-300 text-sm"><strong>Machines:</strong> {opp.machines}</p>
                          <p className="text-slate-300 text-sm"><strong>Timeline:</strong> {opp.timeline}</p>
                          <p className="text-slate-400 text-sm">{opp.reason}</p>
                        </div>
                        <Alert className="border-green-600 bg-green-950/30">
                          <AlertDescription className="text-green-200 text-sm">
                            <strong>Sales Angle:</strong> {opp.dealerBenefit}
                          </AlertDescription>
                        </Alert>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700">
                          Generate Sales Proposal
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          {/* Network Analytics Tab */}
          <TabsContent value="network" className="space-y-6">
            {fleetAnalysis && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white">Network Intelligence</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Active Connections:</span>
                      <span className="text-green-400 font-bold">{fleetAnalysis.networkOptimization.activeConnections}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Data Points (Weekly):</span>
                      <span className="text-blue-400 font-bold">{fleetAnalysis.networkOptimization.dataPoints.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">AI Recommendations:</span>
                      <span className="text-purple-400 font-bold">{fleetAnalysis.networkOptimization.aiRecommendations}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Automation Level:</span>
                      <span className="text-yellow-400 font-bold">{fleetAnalysis.networkOptimization.automationLevel}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white">Network Capabilities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300 text-sm">Real-time machine monitoring</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300 text-sm">Predictive maintenance alerts</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300 text-sm">Usage pattern optimization</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300 text-sm">Energy consumption tracking</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300 text-sm">Equipment sales opportunity identification</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              The Natural Equipment Sales Engine
            </h3>
            <p className="text-slate-300 mb-6 max-w-4xl mx-auto text-lg">
              LaundryIQ doesn't just optimize existing equipment - it identifies the perfect moments 
              for upgrades, replacements, and expansions. Ryan, this is your data-driven sales funnel 
              that positions you as the strategic advisor who prevents problems before they happen.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">Predictive</div>
                <div className="text-slate-300 text-sm">Identifies needs 6-9 months early</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">Data-Driven</div>
                <div className="text-slate-300 text-sm">ROI calculations for every recommendation</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">Ryan Controlled</div>
                <div className="text-slate-300 text-sm">You approve all optimizations</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-red-400 font-bold text-xl">Revenue Engine</div>
                <div className="text-slate-300 text-sm">Natural sales funnel integration</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}