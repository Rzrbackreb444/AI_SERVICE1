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
  BarChart3,
  ShoppingCart,
  CheckCircle,
  AlertTriangle,
  Settings,
  Network,
  Trophy,
  GitCompare,
  Calculator,
  Shield
} from "lucide-react";

interface EquipmentComparison {
  machineId: string;
  currentMachine: any;
  competitorAlternatives: {
    dexter: {
      model: string;
      advantages: string[];
      disadvantages: string[];
      costDifference: string;
      migrationComplexity: string;
    };
    other: {
      model: string;
      advantages: string[];
      disadvantages: string[];
      costDifference: string;
    };
  };
  businessCase: {
    stayWithContinental: string;
    switchToDexter: string;
    hybridApproach: string;
  };
  ryanRecommendation: string;
}

interface UnifiedStrategy {
  fleetStatus: {
    totalContinentalMachines: number;
    replaceImmediately: number;
    optimizeThenUpgrade: number;
    optimizeAndMonitor: number;
  };
  salesOpportunity: {
    immediateReplacements: string;
    plannedUpgrades: string;
    connectivityUpgrades: string;
    totalOpportunity: string;
  };
  strategicPositioning: {
    dexterAdvantages: string[];
    continentalRetention: string[];
    hybridStrategy: string[];
  };
  ryanSalesAngles: string[];
}

export default function EquipmentIntelligenceCenter() {
  const [fleetComparison, setFleetComparison] = useState<EquipmentComparison[]>([]);
  const [unifiedStrategy, setUnifiedStrategy] = useState<UnifiedStrategy | null>(null);
  const [dexterAnalysis, setDexterAnalysis] = useState<any>(null);
  const [selectedComparison, setSelectedComparison] = useState<string>('');
  const [activeAnalysis, setActiveAnalysis] = useState<string>('overview');

  useEffect(() => {
    loadEquipmentData();
  }, []);

  const loadEquipmentData = async () => {
    try {
      // Load Continental vs Dexter comparison
      const comparisonResponse = await fetch('/api/continental-fleet-comparison');
      const comparisonData = await comparisonResponse.json();
      setFleetComparison(comparisonData);

      // Load unified sales strategy
      const strategyResponse = await fetch('/api/unified-sales-strategy');
      const strategyData = await strategyResponse.json();
      setUnifiedStrategy(strategyData);

      // Load Dexter fleet analysis
      const dexterResponse = await fetch('/api/dexter-fleet-analysis');
      const dexterData = await dexterResponse.json();
      setDexterAnalysis(dexterData);
      
    } catch (error) {
      console.error('Equipment data loading failed:', error);
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    if (recommendation.startsWith('REPLACE')) return 'text-red-400 bg-red-950/30 border-red-600';
    if (recommendation.startsWith('OPTIMIZE THEN')) return 'text-yellow-400 bg-yellow-950/30 border-yellow-600';
    return 'text-green-400 bg-green-950/30 border-green-600';
  };

  const getRecommendationIcon = (recommendation: string) => {
    if (recommendation.startsWith('REPLACE')) return <AlertTriangle className="w-5 h-5" />;
    if (recommendation.startsWith('OPTIMIZE THEN')) return <Target className="w-5 h-5" />;
    return <CheckCircle className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Equipment Intelligence Center</h1>
          <p className="text-xl text-slate-300">
            Comprehensive analysis of Dexter vs Continental Girbau equipment performance
          </p>
          
          <Alert className="border-purple-600 bg-purple-950/30 max-w-4xl mx-auto">
            <Network className="h-4 w-4 text-purple-400" />
            <AlertDescription className="text-purple-200">
              <strong>Unified Analytics:</strong> LaundryIQ analyzes both Dexter and Continental equipment 
              to provide strategic recommendations that maximize your sales opportunities across all brands.
            </AlertDescription>
          </Alert>
        </div>

        {/* Fleet Overview Cards */}
        {unifiedStrategy && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Cpu className="w-8 h-8 text-blue-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{unifiedStrategy.fleetStatus.totalContinentalMachines}</div>
                    <div className="text-slate-400 text-sm">Continental Machines</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-8 h-8 text-red-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{unifiedStrategy.fleetStatus.replaceImmediately}</div>
                    <div className="text-slate-400 text-sm">Replace Now</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-yellow-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{unifiedStrategy.fleetStatus.optimizeThenUpgrade}</div>
                    <div className="text-slate-400 text-sm">Plan Upgrade</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{unifiedStrategy.salesOpportunity.totalOpportunity}</div>
                    <div className="text-slate-400 text-sm">Total Opportunity</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs value={activeAnalysis} onValueChange={setActiveAnalysis} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800/50">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="comparisons" className="data-[state=active]:bg-blue-600">
              <GitCompare className="w-4 h-4 mr-2" />
              Equipment Compare
            </TabsTrigger>
            <TabsTrigger value="strategy" className="data-[state=active]:bg-green-600">
              <Target className="w-4 h-4 mr-2" />
              Sales Strategy
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-red-600">
              <Trophy className="w-4 h-4 mr-2" />
              Ryan's Moves
            </TabsTrigger>
            <TabsTrigger value="network" className="data-[state=active]:bg-yellow-600">
              <Network className="w-4 h-4 mr-2" />
              Unified Network
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {unifiedStrategy && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-600">
                  <CardHeader>
                    <CardTitle className="text-blue-400 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Immediate Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Replace Now:</span>
                      <span className="text-red-400 font-bold">{unifiedStrategy.salesOpportunity.immediateReplacements}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Planned Upgrades:</span>
                      <span className="text-yellow-400 font-bold">{unifiedStrategy.salesOpportunity.plannedUpgrades}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Connectivity Upgrades:</span>
                      <span className="text-green-400 font-bold">{unifiedStrategy.salesOpportunity.connectivityUpgrades}</span>
                    </div>
                    <hr className="border-slate-600" />
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">Total Pipeline:</span>
                      <span className="text-purple-400 font-bold text-xl">{unifiedStrategy.salesOpportunity.totalOpportunity}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-600">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center">
                      <Calculator className="w-5 h-5 mr-2" />
                      Strategic Advantages
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <h5 className="text-white font-medium">Ryan's Positioning:</h5>
                    {unifiedStrategy.ryanSalesAngles.slice(0, 3).map((angle, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{angle}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Dexter Performance Overview */}
            {dexterAnalysis && (
              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white">Dexter Fleet Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{dexterAnalysis.fleetHealth.avgEfficiency}%</div>
                      <div className="text-slate-400 text-sm">Avg Efficiency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">${dexterAnalysis.costSavings.monthly.toLocaleString()}</div>
                      <div className="text-slate-400 text-sm">Monthly Savings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{dexterAnalysis.fleetHealth.totalCyclesDaily}</div>
                      <div className="text-slate-400 text-sm">Daily Cycles</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400">{dexterAnalysis.fleetHealth.upgradeOpportunities}</div>
                      <div className="text-slate-400 text-sm">Upgrade Opps</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Equipment Comparisons Tab */}
          <TabsContent value="comparisons" className="space-y-6">
            <div className="space-y-4">
              {fleetComparison.map((comparison, index) => (
                <Card key={index} className={`border-2 ${getRecommendationColor(comparison.ryanRecommendation)}`}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-white flex items-center">
                        {getRecommendationIcon(comparison.ryanRecommendation)}
                        <span className="ml-2">{comparison.currentMachine.model}</span>
                      </CardTitle>
                      <Badge variant="outline">
                        {comparison.currentMachine.performance.efficiency}% Efficiency
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Current Machine Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-slate-400 text-sm">Capacity</div>
                        <div className="text-white font-bold">{comparison.currentMachine.specifications.capacity} lbs</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-sm">Extraction</div>
                        <div className="text-white font-bold">{comparison.currentMachine.specifications.extractionSpeed} G-force</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-sm">Cycles</div>
                        <div className="text-white font-bold">{comparison.currentMachine.currentMetrics.cycleCount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-sm">Maintenance Score</div>
                        <div className="text-white font-bold">{comparison.currentMachine.performance.maintenanceScore}%</div>
                      </div>
                    </div>

                    {/* Dexter Alternative */}
                    <div className="bg-blue-950/30 p-4 rounded-lg border border-blue-600">
                      <h5 className="text-blue-400 font-medium mb-3">
                        Dexter Alternative: {comparison.competitorAlternatives.dexter.model}
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h6 className="text-green-400 text-sm font-medium mb-2">Advantages:</h6>
                          <ul className="space-y-1">
                            {comparison.competitorAlternatives.dexter.advantages.map((adv, i) => (
                              <li key={i} className="text-slate-300 text-sm flex items-start">
                                <CheckCircle className="w-3 h-3 text-green-400 mt-1 mr-2 flex-shrink-0" />
                                {adv}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h6 className="text-red-400 text-sm font-medium mb-2">Considerations:</h6>
                          <ul className="space-y-1">
                            {comparison.competitorAlternatives.dexter.disadvantages.map((dis, i) => (
                              <li key={i} className="text-slate-300 text-sm flex items-start">
                                <AlertTriangle className="w-3 h-3 text-red-400 mt-1 mr-2 flex-shrink-0" />
                                {dis}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-4 border-t border-blue-600">
                        <span className="text-slate-300">Cost Difference:</span>
                        <span className="text-blue-400 font-bold">{comparison.competitorAlternatives.dexter.costDifference}</span>
                      </div>
                    </div>

                    {/* Business Cases */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card className="bg-slate-700/30 border-slate-500">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-slate-300 text-sm">Stay Continental</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-slate-400 text-xs">{comparison.businessCase.stayWithContinental}</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-blue-900/30 border-blue-500">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-blue-300 text-sm">Switch to Dexter</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-blue-200 text-xs">{comparison.businessCase.switchToDexter}</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-purple-900/30 border-purple-500">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-purple-300 text-sm">Hybrid Approach</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-purple-200 text-xs">{comparison.businessCase.hybridApproach}</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Ryan's Recommendation */}
                    <Alert className={`border-2 ${getRecommendationColor(comparison.ryanRecommendation)}`}>
                      <Shield className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Ryan's Strategic Recommendation:</strong> {comparison.ryanRecommendation}
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sales Strategy Tab */}
          <TabsContent value="strategy" className="space-y-6">
            {unifiedStrategy && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-blue-900/30 border-blue-600">
                    <CardHeader>
                      <CardTitle className="text-blue-400">Dexter Advantages</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {unifiedStrategy.strategicPositioning.dexterAdvantages.map((advantage, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                          <span className="text-blue-200 text-sm">{advantage}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-green-900/30 border-green-600">
                    <CardHeader>
                      <CardTitle className="text-green-400">Continental Retention</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {unifiedStrategy.strategicPositioning.continentalRetention.map((retention, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-green-200 text-sm">{retention}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-900/30 border-purple-600">
                    <CardHeader>
                      <CardTitle className="text-purple-400">Hybrid Strategy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {unifiedStrategy.strategicPositioning.hybridStrategy.map((strategy, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Target className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                          <span className="text-purple-200 text-sm">{strategy}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border-red-600">
                  <CardHeader>
                    <CardTitle className="text-red-400">Ryan's Sales Playbook</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {unifiedStrategy.ryanSalesAngles.map((angle, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <span className="text-red-200">{angle}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <Card className="bg-gradient-to-r from-yellow-900/30 to-red-900/30 border-yellow-600">
              <CardHeader>
                <CardTitle className="text-yellow-400">Ryan's Strategic Positioning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert className="border-yellow-600 bg-yellow-950/30">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  <AlertDescription className="text-yellow-200">
                    <strong>The Equipment Advisor Advantage:</strong> Position yourself as the strategic 
                    advisor who uses AI analytics to prevent problems and optimize performance, 
                    not just sell equipment.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-white font-bold">Immediate Actions</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-red-300 font-medium">Replace underperforming Continental machines</div>
                          <div className="text-slate-400 text-sm">Use efficiency data to justify immediate upgrades</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Target className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-yellow-300 font-medium">Optimize high-performing machines</div>
                          <div className="text-slate-400 text-sm">Show value through AI optimization before suggesting upgrades</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Network className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-blue-300 font-medium">Install connectivity upgrades</div>
                          <div className="text-slate-400 text-sm">Add X-Series features to existing good machines</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-white font-bold">Long-term Strategy</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <BarChart3 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-green-300 font-medium">Build data-driven upgrade pipeline</div>
                          <div className="text-slate-400 text-sm">Use LaundryIQ predictions for proactive sales</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Trophy className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-purple-300 font-medium">Position as technology leader</div>
                          <div className="text-slate-400 text-sm">Only dealer with AI-powered equipment analytics</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <DollarSign className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-emerald-300 font-medium">Maximize customer lifetime value</div>
                          <div className="text-slate-400 text-sm">Ongoing optimization services create recurring revenue</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardContent className="p-6">
                    <h5 className="text-white font-bold mb-4">The LaundryIQ Advantage</h5>
                    <p className="text-slate-300 mb-4">
                      Ryan, you're not just selling equipment - you're selling intelligence. 
                      LaundryIQ gives you the data to prove every recommendation, predict every problem, 
                      and position every sale as a strategic business improvement.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400">6-9 months</div>
                        <div className="text-slate-400 text-sm">Early problem detection</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">92% accuracy</div>
                        <div className="text-slate-400 text-sm">AI recommendations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-400">100%</div>
                        <div className="text-slate-400 text-sm">Data-driven decisions</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Unified Network Tab */}
          <TabsContent value="network" className="space-y-6">
            <Card className="bg-gradient-to-r from-slate-900/50 to-blue-900/50 border-blue-600">
              <CardHeader>
                <CardTitle className="text-blue-400">Unified Equipment Network</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-slate-300 text-lg">
                  LaundryIQ creates a unified intelligence layer that works with both Dexter and Continental 
                  equipment, providing a single dashboard for all your customer's machines regardless of brand.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 p-6 rounded-lg border border-slate-600">
                    <h4 className="text-white font-bold mb-4 flex items-center">
                      <Cpu className="w-5 h-5 mr-2 text-blue-400" />
                      Network Capabilities
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-slate-300 text-sm">Real-time monitoring across all brands</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-slate-300 text-sm">Predictive maintenance for any equipment</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-slate-300 text-sm">Performance optimization suggestions</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-slate-300 text-sm">Brand-agnostic analytics dashboard</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-600">
                    <h4 className="text-white font-bold mb-4 flex items-center">
                      <ShoppingCart className="w-5 h-5 mr-2 text-purple-400" />
                      Sales Integration
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300 text-sm">Identifies upgrade opportunities automatically</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300 text-sm">Generates ROI calculations for replacements</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300 text-sm">Compares Dexter vs Continental performance</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300 text-sm">Creates natural upgrade conversation points</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <Alert className="border-green-600 bg-green-950/30">
                  <Network className="h-4 w-4 text-green-400" />
                  <AlertDescription className="text-green-200">
                    <strong>Ryan's Competitive Edge:</strong> You're the only dealer with AI that works 
                    across all equipment brands. This positions you as the strategic technology partner, 
                    not just another equipment salesman.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-red-900/50 to-purple-900/50 border-red-600">
          <CardContent className="text-center py-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              The Ultimate Equipment Intelligence Platform
            </h3>
            <p className="text-slate-300 mb-6 max-w-4xl mx-auto text-lg">
              Ryan, this is your secret weapon. While other dealers just sell equipment, 
              you're selling intelligence. LaundryIQ analyzes every machine, predicts every problem, 
              and identifies every opportunity - giving you the data-driven edge that closes deals 
              and builds lasting customer relationships.
            </p>
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
              Launch Full Demo for EVI Industries
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}