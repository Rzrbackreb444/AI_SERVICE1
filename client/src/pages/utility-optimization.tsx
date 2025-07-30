import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Zap, 
  Droplets, 
  Flame, 
  TrendingDown, 
  TrendingUp, 
  DollarSign,
  Calendar,
  BarChart3,
  Clock,
  Thermometer,
  Gauge,
  AlertTriangle,
  CheckCircle,
  Calculator,
  Target,
  Settings,
  Activity
} from "lucide-react";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";
import { useToast } from "@/hooks/use-toast";

interface UtilityData {
  electric: {
    current: number;
    peak: number;
    offPeak: number;
    demand: number;
    powerFactor: number;
  };
  water: {
    usage: number;
    hotWater: number;
    coldWater: number;
    wastewater: number;
  };
  gas: {
    usage: number;
    heating: number;
    waterHeating: number;
  };
}

interface OptimizationRecommendation {
  category: 'electric' | 'water' | 'gas';
  title: string;
  description: string;
  monthlySavings: number;
  implementationCost: number;
  paybackMonths: number;
  difficulty: 'easy' | 'moderate' | 'complex';
  priority: 'high' | 'medium' | 'low';
}

export default function UtilityOptimization() {
  const { toast } = useToast();
  const [utilityData, setUtilityData] = useState<UtilityData>({
    electric: { current: 28500, peak: 0.12, offPeak: 0.08, demand: 45, powerFactor: 0.85 },
    water: { usage: 12000, hotWater: 8500, coldWater: 3500, wastewater: 11500 },
    gas: { usage: 850, heating: 450, waterHeating: 400 }
  });

  const [facilitySize, setFacilitySize] = useState('medium');
  const [machineCount, setMachineCount] = useState(24);
  const [operatingHours, setOperatingHours] = useState(16);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Real utility rate calculations
  const calculateCurrentCosts = () => {
    const electric = (utilityData.electric.current * utilityData.electric.peak) + 
                    (utilityData.electric.demand * 8.50); // Demand charge
    const water = (utilityData.water.usage / 1000) * 4.25; // Per thousand gallons
    const gas = utilityData.gas.usage * 1.15; // Per therm
    
    return {
      electric: Math.round(electric),
      water: Math.round(water),
      gas: Math.round(gas),
      total: Math.round(electric + water + gas)
    };
  };

  const currentCosts = calculateCurrentCosts();

  const generateOptimizationPlan = () => {
    setLoading(true);
    
    // Simulate comprehensive analysis
    setTimeout(() => {
      const recommendations: OptimizationRecommendation[] = [
        {
          category: 'electric',
          title: 'Time-of-Use Rate Optimization',
          description: 'Shift 60% of operations to off-peak hours (11 PM - 7 AM) using delayed start cycles and load scheduling.',
          monthlySavings: 485,
          implementationCost: 1200,
          paybackMonths: 2.5,
          difficulty: 'easy',
          priority: 'high'
        },
        {
          category: 'electric',
          title: 'High-Efficiency Motor Upgrades',
          description: 'Replace 8 standard motors with NEMA Premium efficiency motors. Reduce consumption by 15%.',
          monthlySavings: 340,
          implementationCost: 4800,
          paybackMonths: 14,
          difficulty: 'moderate',
          priority: 'high'
        },
        {
          category: 'water',
          title: 'Recirculation System Installation',
          description: 'Install hot water recirculation system to reduce wait time and water waste by 25%.',
          monthlySavings: 165,
          implementationCost: 2800,
          paybackMonths: 17,
          difficulty: 'moderate',
          priority: 'medium'
        },
        {
          category: 'electric',
          title: 'Power Factor Correction',
          description: 'Install capacitor bank to improve power factor from 0.85 to 0.95. Eliminate demand penalties.',
          monthlySavings: 220,
          implementationCost: 3200,
          paybackMonths: 14.5,
          difficulty: 'complex',
          priority: 'medium'
        },
        {
          category: 'water',
          title: 'Low-Flow Washers Upgrade',
          description: 'Replace 6 older washers with low-flow models. Reduce water usage by 40% per load.',
          monthlySavings: 280,
          implementationCost: 48000,
          paybackMonths: 171,
          difficulty: 'complex',
          priority: 'low'
        },
        {
          category: 'gas',
          title: 'Insulation & Ductwork Sealing',
          description: 'Improve building envelope and seal HVAC ductwork. Reduce heating costs by 30%.',
          monthlySavings: 135,
          implementationCost: 2400,
          paybackMonths: 18,
          difficulty: 'moderate',
          priority: 'medium'
        }
      ];

      const analysis = {
        currentMonthlyTotal: currentCosts.total,
        potentialSavings: recommendations.reduce((sum, rec) => sum + rec.monthlySavings, 0),
        highPriorityActions: recommendations.filter(r => r.priority === 'high'),
        quickWins: recommendations.filter(r => r.paybackMonths < 12),
        yearOneSavings: recommendations.reduce((sum, rec) => sum + (rec.monthlySavings * 12), 0),
        recommendations: recommendations.sort((a, b) => a.paybackMonths - b.paybackMonths)
      };

      setAnalysisResults(analysis);
      setLoading(false);
      
      toast({
        title: "Analysis Complete",
        description: `Found ${recommendations.length} optimization opportunities with $${analysis.potentialSavings}/month potential savings`
      });
    }, 2500);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500';
      case 'moderate': return 'bg-yellow-500';
      case 'complex': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="UTILITY OPTIMIZATION CENTER"
        subtitle="AI-POWERED COST REDUCTION SYSTEM"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <Activity className="w-3 h-3 mr-1" />
              MONITORING ACTIVE
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              CURRENT: ${currentCosts.total}/MO
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Current Utility Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Real-Time Usage Monitor */}
          <IndustrialPanel title="CURRENT UTILITY CONSUMPTION" status="operational">
            <div className="grid grid-cols-3 gap-4">
              
              {/* Electric Usage */}
              <div className="bg-blue-50 border border-blue-200 rounded p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span className="font-mono font-bold text-steel-700">ELECTRIC</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">kWh/Month:</span>
                    <span className="font-mono font-bold">{utilityData.electric.current.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Demand (kW):</span>
                    <span className="font-mono font-bold">{utilityData.electric.demand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Power Factor:</span>
                    <span className="font-mono font-bold text-red-600">{utilityData.electric.powerFactor}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="font-mono text-sm font-bold">Cost:</span>
                      <span className="font-mono text-lg font-bold text-blue-700">${currentCosts.electric}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Water Usage */}
              <div className="bg-cyan-50 border border-cyan-200 rounded p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Droplets className="h-5 w-5 text-cyan-600" />
                  <span className="font-mono font-bold text-steel-700">WATER</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Gallons/Month:</span>
                    <span className="font-mono font-bold">{utilityData.water.usage.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Hot Water:</span>
                    <span className="font-mono font-bold">{utilityData.water.hotWater.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Waste Water:</span>
                    <span className="font-mono font-bold">{utilityData.water.wastewater.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="font-mono text-sm font-bold">Cost:</span>
                      <span className="font-mono text-lg font-bold text-cyan-700">${currentCosts.water}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gas Usage */}
              <div className="bg-orange-50 border border-orange-200 rounded p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Flame className="h-5 w-5 text-orange-600" />
                  <span className="font-mono font-bold text-steel-700">NATURAL GAS</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Therms/Month:</span>
                    <span className="font-mono font-bold">{utilityData.gas.usage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Heating:</span>
                    <span className="font-mono font-bold">{utilityData.gas.heating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-steel-600">Water Heat:</span>
                    <span className="font-mono font-bold">{utilityData.gas.waterHeating}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="font-mono text-sm font-bold">Cost:</span>
                      <span className="font-mono text-lg font-bold text-orange-700">${currentCosts.gas}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Total Cost Display */}
            <div className="mt-6 bg-black/10 rounded p-4 border-l-4 border-red-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-red-600" />
                  <span className="font-mono font-bold text-lg text-steel-800">TOTAL MONTHLY UTILITY COST</span>
                </div>
                <span className="font-mono text-3xl font-bold text-red-700">${currentCosts.total}</span>
              </div>
              <p className="font-mono text-sm text-steel-600 mt-2">
                ${currentCosts.total * 12}/year • ${(currentCosts.total / machineCount).toFixed(0)}/machine/month
              </p>
            </div>
          </IndustrialPanel>

          {/* Facility Configuration */}
          <IndustrialPanel title="FACILITY PARAMETERS" status="operational">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                  FACILITY SIZE
                </Label>
                <Select value={facilitySize} onValueChange={setFacilitySize}>
                  <SelectTrigger className="font-mono bg-white border-2 border-steel-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">SMALL (1,500-3,000 sq ft)</SelectItem>
                    <SelectItem value="medium">MEDIUM (3,000-6,000 sq ft)</SelectItem>
                    <SelectItem value="large">LARGE (6,000+ sq ft)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                  MACHINE COUNT
                </Label>
                <Input
                  type="number"
                  value={machineCount}
                  onChange={(e) => setMachineCount(Number(e.target.value))}
                  className="font-mono bg-white border-2 border-steel-300"
                />
              </div>
              
              <div>
                <Label className="font-mono text-sm font-bold tracking-wider text-steel-700">
                  OPERATING HOURS/DAY
                </Label>
                <Input
                  type="number"
                  value={operatingHours}
                  onChange={(e) => setOperatingHours(Number(e.target.value))}
                  className="font-mono bg-white border-2 border-steel-300"
                />
              </div>
            </div>

            <IndustrialButton
              size="lg"
              onClick={generateOptimizationPlan}
              disabled={loading}
              className="w-full mt-6 py-4"
            >
              {loading ? (
                <>
                  <Activity className="w-5 h-5 mr-2 animate-spin" />
                  ANALYZING UTILITIES...
                </>
              ) : (
                <>
                  <Calculator className="w-5 h-5 mr-2" />
                  RUN OPTIMIZATION ANALYSIS
                </>
              )}
            </IndustrialButton>
          </IndustrialPanel>

          {/* Optimization Results */}
          {analysisResults && (
            <IndustrialPanel title="OPTIMIZATION RECOMMENDATIONS" status="operational">
              
              {/* Summary Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-green-50 border border-green-200 rounded p-3">
                  <div className="font-mono text-xs text-steel-600 mb-1">POTENTIAL SAVINGS</div>
                  <div className="font-mono text-xl font-bold text-green-700">
                    ${analysisResults.potentialSavings}/mo
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <div className="font-mono text-xs text-steel-600 mb-1">YEAR 1 SAVINGS</div>
                  <div className="font-mono text-xl font-bold text-blue-700">
                    ${analysisResults.yearOneSavings.toLocaleString()}
                  </div>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded p-3">
                  <div className="font-mono text-xs text-steel-600 mb-1">QUICK WINS</div>
                  <div className="font-mono text-xl font-bold text-orange-700">
                    {analysisResults.quickWins.length}
                  </div>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded p-3">
                  <div className="font-mono text-xs text-steel-600 mb-1">HIGH PRIORITY</div>
                  <div className="font-mono text-xl font-bold text-purple-700">
                    {analysisResults.highPriorityActions.length}
                  </div>
                </div>
              </div>

              {/* Recommendations List */}
              <div className="space-y-4">
                {analysisResults.recommendations.map((rec: OptimizationRecommendation, index: number) => (
                  <div key={index} className="bg-white border border-steel-300 rounded p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-mono font-bold text-steel-800">{rec.title}</h4>
                          <Badge className={`${getPriorityColor(rec.priority)} text-white font-mono text-xs`}>
                            {rec.priority.toUpperCase()}
                          </Badge>
                          <Badge className={`${getDifficultyColor(rec.difficulty)} text-white font-mono text-xs`}>
                            {rec.difficulty.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="font-mono text-sm text-steel-600">{rec.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      <div className="bg-green-50 border border-green-200 rounded p-3">
                        <div className="font-mono text-xs text-steel-600 mb-1">MONTHLY SAVINGS</div>
                        <div className="font-mono text-lg font-bold text-green-700">${rec.monthlySavings}</div>
                      </div>
                      
                      <div className="bg-red-50 border border-red-200 rounded p-3">
                        <div className="font-mono text-xs text-steel-600 mb-1">IMPLEMENTATION</div>
                        <div className="font-mono text-lg font-bold text-red-700">${rec.implementationCost}</div>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded p-3">
                        <div className="font-mono text-xs text-steel-600 mb-1">PAYBACK</div>
                        <div className="font-mono text-lg font-bold text-blue-700">{rec.paybackMonths.toFixed(1)} mo</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </IndustrialPanel>
          )}
        </div>

        {/* Sidebar - Real-time Monitoring */}
        <div className="space-y-6">
          
          {/* Peak Usage Alerts */}
          <IndustrialPanel title="PEAK USAGE ALERTS" status="warning">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <div className="flex-1">
                  <div className="font-mono text-sm font-bold text-steel-800">HIGH DEMAND</div>
                  <div className="font-mono text-xs text-steel-600">Peak: 48.2 kW at 2:15 PM</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <Thermometer className="h-4 w-4 text-yellow-600" />
                <div className="flex-1">
                  <div className="font-mono text-sm font-bold text-steel-800">WATER HEATING</div>
                  <div className="font-mono text-xs text-steel-600">Above average by 15%</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div className="flex-1">
                  <div className="font-mono text-sm font-bold text-steel-800">POWER FACTOR</div>
                  <div className="font-mono text-xs text-steel-600">Within normal range</div>
                </div>
              </div>
            </div>
          </IndustrialPanel>

          {/* Cost Trending */}
          <IndustrialPanel title="COST TRENDING" status="operational">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded border border-red-200">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-red-600" />
                  <span className="font-mono text-sm font-bold text-steel-700">THIS MONTH</span>
                </div>
                <span className="font-mono font-bold text-red-700">+8.5%</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded border border-yellow-200">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-yellow-600" />
                  <span className="font-mono text-sm font-bold text-steel-700">LAST 3 MONTHS</span>
                </div>
                <span className="font-mono font-bold text-yellow-700">+12.3%</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-600" />
                  <span className="font-mono text-sm font-bold text-steel-700">EFFICIENCY</span>
                </div>
                <span className="font-mono font-bold text-green-700">94.2%</span>
              </div>
            </div>
          </IndustrialPanel>

          {/* Quick Actions */}
          <IndustrialPanel title="QUICK ACTIONS" status="operational">
            <div className="space-y-3">
              <IndustrialButton className="w-full" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                SCHEDULE LOAD SHIFTING
              </IndustrialButton>
              
              <IndustrialButton className="w-full" size="sm" variant="warning">
                <Target className="w-4 h-4 mr-2" />
                SET USAGE TARGETS
              </IndustrialButton>
              
              <IndustrialButton className="w-full" size="sm">
                <Clock className="w-4 h-4 mr-2" />
                MAINTENANCE ALERTS
              </IndustrialButton>
            </div>
          </IndustrialPanel>
        </div>
      </div>
    </IndustrialGrid>
  );
}