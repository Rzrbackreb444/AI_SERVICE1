import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  Cpu,
  TrendingUp, 
  Target,
  DollarSign,
  Zap,
  Droplets,
  Network,
  ShoppingCart,
  CheckCircle,
  AlertTriangle,
  Settings,
  Activity,
  BarChart3,
  Shield,
  Brain,
  Wrench,
  Trophy
} from "lucide-react";

export default function UnifiedEquipmentDashboard() {
  const [dexterData, setDexterData] = useState<any>(null);
  const [continentalData, setContinentalData] = useState<any>(null);
  const [salesStrategy, setSalesStrategy] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUnifiedData();
  }, []);

  const loadUnifiedData = async () => {
    try {
      setLoading(true);
      
      // Load all equipment data simultaneously 
      const [dexterResponse, continentalResponse, strategyResponse] = await Promise.all([
        fetch('/api/dexter-fleet-analysis'),
        fetch('/api/continental-fleet-comparison'), 
        fetch('/api/unified-sales-strategy')
      ]);

      const [dexterResults, continentalResults, strategyResults] = await Promise.all([
        dexterResponse.json(),
        continentalResponse.json(),
        strategyResponse.json()
      ]);

      setDexterData(dexterResults);
      setContinentalData(continentalResults);
      setSalesStrategy(strategyResults);
      
    } catch (error) {
      console.error('Unified dashboard loading failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading unified equipment intelligence...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Unified Equipment Intelligence Platform</h1>
          <p className="text-xl text-slate-300">
            Complete analysis and optimization across Dexter and Continental Girbau equipment
          </p>
          
          <Alert className="border-blue-600 bg-blue-950/30 max-w-4xl mx-auto">
            <Network className="h-4 w-4 text-blue-400" />
            <AlertDescription className="text-blue-200">
              <strong>Ryan's Advantage:</strong> The only platform that provides unified intelligence 
              across all equipment brands, creating natural sales funnels and optimization opportunities.
            </AlertDescription>
          </Alert>
        </div>

        {/* Fleet Status Overview */}
        {dexterData && salesStrategy && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Activity className="w-8 h-8 text-blue-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{dexterData.fleetHealth.totalMachines}</div>
                    <div className="text-slate-400 text-sm">Dexter Machines</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Cpu className="w-8 h-8 text-purple-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{salesStrategy.fleetStatus.totalContinentalMachines}</div>
                    <div className="text-slate-400 text-sm">Continental Machines</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{dexterData.fleetHealth.avgEfficiency}%</div>
                    <div className="text-slate-400 text-sm">Avg Fleet Efficiency</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">${dexterData.costSavings.monthly.toLocaleString()}</div>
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
                    <div className="text-2xl font-bold text-white">{salesStrategy.salesOpportunity.totalOpportunity}</div>
                    <div className="text-slate-400 text-sm">Sales Pipeline</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="unified-overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="unified-overview" className="data-[state=active]:bg-blue-600">
              <BarChart3 className="w-4 h-4 mr-2" />
              Unified Overview
            </TabsTrigger>
            <TabsTrigger value="dexter-analysis" className="data-[state=active]:bg-green-600">
              <Zap className="w-4 h-4 mr-2" />
              Dexter Analytics
            </TabsTrigger>
            <TabsTrigger value="continental-analysis" className="data-[state=active]:bg-purple-600">
              <Cpu className="w-4 h-4 mr-2" />
              Continental Analytics
            </TabsTrigger>
            <TabsTrigger value="sales-opportunities" className="data-[state=active]:bg-red-600">
              <Trophy className="w-4 h-4 mr-2" />
              Sales Engine
            </TabsTrigger>
          </TabsList>

          {/* Unified Overview Tab */}
          <TabsContent value="unified-overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-blue-900/30 to-green-900/30 border-blue-600">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center">
                    <Network className="w-5 h-5 mr-2" />
                    Network Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-300">
                    LaundryIQ creates a unified intelligence layer across all equipment brands, 
                    providing unprecedented visibility into fleet performance and opportunities.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-blue-400">
                        {dexterData && salesStrategy ? 
                          dexterData.fleetHealth.totalMachines + salesStrategy.fleetStatus.totalContinentalMachines : 0}
                      </div>
                      <div className="text-slate-400 text-sm">Total Connected Machines</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">24/7</div>
                      <div className="text-slate-400 text-sm">Real-time Monitoring</div>
                    </div>
                  </div>

                  <Alert className="border-green-600 bg-green-950/30">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <AlertDescription className="text-green-200">
                      <strong>Unified Platform Advantage:</strong> Only solution that provides 
                      brand-agnostic equipment intelligence and optimization.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900/30 to-red-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Optimization Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Immediate Replacements:</span>
                      <Badge variant="outline" className="text-red-400">
                        {salesStrategy ? salesStrategy.fleetStatus.replaceImmediately : 0} machines
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Planned Upgrades:</span>
                      <Badge variant="outline" className="text-yellow-400">
                        {salesStrategy ? salesStrategy.fleetStatus.optimizeThenUpgrade : 0} machines
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Optimize & Monitor:</span>
                      <Badge variant="outline" className="text-green-400">
                        {salesStrategy ? salesStrategy.fleetStatus.optimizeAndMonitor : 0} machines
                      </Badge>
                    </div>
                  </div>

                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Generate Complete Sales Strategy
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Unified Network Capabilities */}
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white">Unified Network Capabilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <Brain className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                    <h4 className="text-white font-medium mb-2">AI Analytics</h4>
                    <p className="text-slate-400 text-sm">
                      Unified AI analysis across all equipment brands with 96-98% accuracy
                    </p>
                  </div>
                  <div className="text-center">
                    <Wrench className="w-12 h-12 text-green-400 mx-auto mb-3" />
                    <h4 className="text-white font-medium mb-2">Predictive Maintenance</h4>
                    <p className="text-slate-400 text-sm">
                      Equipment-agnostic failure prediction 2-3 weeks in advance
                    </p>
                  </div>
                  <div className="text-center">
                    <Settings className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                    <h4 className="text-white font-medium mb-2">Performance Optimization</h4>
                    <p className="text-slate-400 text-sm">
                      Real-time optimization recommendations for any machine type
                    </p>
                  </div>
                  <div className="text-center">
                    <ShoppingCart className="w-12 h-12 text-red-400 mx-auto mb-3" />
                    <h4 className="text-white font-medium mb-2">Sales Intelligence</h4>
                    <p className="text-slate-400 text-sm">
                      Automated opportunity identification and ROI calculations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dexter Analysis Tab */}
          <TabsContent value="dexter-analysis" className="space-y-6">
            {dexterData && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-green-900/30 border-green-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-green-400 font-medium">Fleet Efficiency</h4>
                        <Zap className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="text-3xl font-bold text-green-400 mb-2">
                        {dexterData.fleetHealth.avgEfficiency}%
                      </div>
                      <p className="text-green-200 text-sm">
                        Average across {dexterData.fleetHealth.totalMachines} machines
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-900/30 border-blue-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-blue-400 font-medium">Cost Savings</h4>
                        <DollarSign className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="text-3xl font-bold text-blue-400 mb-2">
                        ${dexterData.costSavings.monthly.toLocaleString()}/mo
                      </div>
                      <p className="text-blue-200 text-sm">
                        ${dexterData.costSavings.annual.toLocaleString()} annually
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-900/30 border-purple-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-purple-400 font-medium">Sales Opportunity</h4>
                        <ShoppingCart className="w-6 h-6 text-purple-400" />
                      </div>
                      <div className="text-3xl font-bold text-purple-400 mb-2">
                        ${dexterData.equipmentSalesOpportunity.estimatedRevenue.toLocaleString()}
                      </div>
                      <p className="text-purple-200 text-sm">
                        {dexterData.equipmentSalesOpportunity.timeframe} pipeline
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white">Dexter Network Optimization</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="text-green-400 font-medium mb-3">Active Optimizations</h5>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-slate-300 text-sm">Water usage optimization (-12%)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-slate-300 text-sm">Energy efficiency improvement (+8%)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-slate-300 text-sm">Cycle time reduction (-2 minutes)</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="text-blue-400 font-medium mb-3">Network Intelligence</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Data Points (Weekly):</span>
                            <span className="text-blue-400">{dexterData.networkOptimization.dataPoints.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">AI Recommendations:</span>
                            <span className="text-blue-400">{dexterData.networkOptimization.aiRecommendations}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Automation Level:</span>
                            <span className="text-blue-400">Ryan Controlled</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Continental Analysis Tab */}
          <TabsContent value="continental-analysis" className="space-y-6">
            {salesStrategy && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-red-900/30 border-red-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-red-400 font-medium">Replace Now</h4>
                        <AlertTriangle className="w-6 h-6 text-red-400" />
                      </div>
                      <div className="text-3xl font-bold text-red-400 mb-2">
                        {salesStrategy.fleetStatus.replaceImmediately}
                      </div>
                      <p className="text-red-200 text-sm">
                        {salesStrategy.salesOpportunity.immediateReplacements} opportunity
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-yellow-900/30 border-yellow-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-yellow-400 font-medium">Plan Upgrade</h4>
                        <Target className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div className="text-3xl font-bold text-yellow-400 mb-2">
                        {salesStrategy.fleetStatus.optimizeThenUpgrade}
                      </div>
                      <p className="text-yellow-200 text-sm">
                        {salesStrategy.salesOpportunity.plannedUpgrades} pipeline
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-900/30 border-green-600">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-green-400 font-medium">Optimize & Monitor</h4>
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="text-3xl font-bold text-green-400 mb-2">
                        {salesStrategy.fleetStatus.optimizeAndMonitor}
                      </div>
                      <p className="text-green-200 text-sm">
                        {salesStrategy.salesOpportunity.connectivityUpgrades} upgrades
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white">Continental Strategic Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h5 className="text-blue-400 font-medium mb-3">Retention Strategy</h5>
                        <ul className="space-y-2">
                          {salesStrategy.strategicPositioning.continentalRetention.slice(0, 3).map((item: string, index: number) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                              <span className="text-slate-300 text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-green-400 font-medium mb-3">Dexter Advantages</h5>
                        <ul className="space-y-2">
                          {salesStrategy.strategicPositioning.dexterAdvantages.slice(0, 3).map((item: string, index: number) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                              <span className="text-slate-300 text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-purple-400 font-medium mb-3">Hybrid Approach</h5>
                        <ul className="space-y-2">
                          {salesStrategy.strategicPositioning.hybridStrategy.slice(0, 3).map((item: string, index: number) => (
                            <li key={index} className="flex items-start space-x-2">
                              <Target className="w-3 h-3 text-purple-400 mt-1 flex-shrink-0" />
                              <span className="text-slate-300 text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Sales Opportunities Tab */}
          <TabsContent value="sales-opportunities" className="space-y-6">
            {salesStrategy && (
              <>
                <Card className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border-red-600">
                  <CardHeader>
                    <CardTitle className="text-red-400 flex items-center">
                      <Trophy className="w-5 h-5 mr-2" />
                      Total Sales Pipeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-red-400 mb-2">
                        {salesStrategy.salesOpportunity.totalOpportunity}
                      </div>
                      <p className="text-red-200">
                        Identified through AI-powered equipment analysis
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-800/50 p-4 rounded-lg">
                        <div className="text-red-400 font-bold text-xl">{salesStrategy.salesOpportunity.immediateReplacements}</div>
                        <div className="text-slate-300 text-sm">Immediate Replacements</div>
                        <div className="text-slate-400 text-xs">High-priority opportunities</div>
                      </div>
                      <div className="bg-slate-800/50 p-4 rounded-lg">
                        <div className="text-yellow-400 font-bold text-xl">{salesStrategy.salesOpportunity.plannedUpgrades}</div>
                        <div className="text-slate-300 text-sm">Planned Upgrades</div>
                        <div className="text-slate-400 text-xs">6-18 month pipeline</div>
                      </div>
                      <div className="bg-slate-800/50 p-4 rounded-lg">
                        <div className="text-green-400 font-bold text-xl">{salesStrategy.salesOpportunity.connectivityUpgrades}</div>
                        <div className="text-slate-300 text-sm">Connectivity Upgrades</div>
                        <div className="text-slate-400 text-xs">Technology enhancements</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white">Ryan's Strategic Playbook</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {salesStrategy.ryanSalesAngles.map((angle: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-slate-700/30 rounded-lg">
                        <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-slate-200">{angle}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              The Complete Equipment Intelligence Solution
            </h3>
            <p className="text-slate-300 mb-6 max-w-4xl mx-auto text-lg">
              Ryan, this unified platform gives you unprecedented visibility across all equipment brands. 
              You're not just selling machines - you're selling intelligence, optimization, and strategic 
              business advantages that your competitors simply cannot match.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-blue-400 font-bold text-xl">Brand Agnostic</div>
                <div className="text-slate-300 text-sm">Works with any equipment</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-green-400 font-bold text-xl">96-98% Accuracy</div>
                <div className="text-slate-300 text-sm">AI recommendations</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-purple-400 font-bold text-xl">6-9 Months</div>
                <div className="text-slate-300 text-sm">Early problem detection</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="text-red-400 font-bold text-xl">Natural Funnel</div>
                <div className="text-slate-300 text-sm">Automated sales opportunities</div>
              </div>
            </div>
            <Button size="lg" className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Access Complete Equipment Intelligence Platform
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}