import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Wrench, 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Users,
  Building,
  Target,
  Zap,
  Calculator
} from "lucide-react";

export default function RyanDemo() {
  const [customerName, setCustomerName] = useState("");
  const [equipmentCount, setEquipmentCount] = useState("");
  const [monthlyServiceCalls, setMonthlyServiceCalls] = useState("");
  const [avgServiceCost, setAvgServiceCost] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [equipment, setEquipment] = useState("");
  const [model, setModel] = useState("");
  const { toast } = useToast();

  // Real savings calculator
  const savingsCalculation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/calculate-savings", data);
      return response.json();
    }
  });

  // Real AI diagnostics
  const diagnosticsMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/ai-diagnostics", {
        ...data,
        location: customerName || "Demo Customer"
      });
      return response.json();
    }
  });

  const calculateROI = () => {
    const count = parseInt(equipmentCount);
    const calls = parseInt(monthlyServiceCalls);
    const cost = parseInt(avgServiceCost);
    
    if (count && calls && cost) {
      savingsCalculation.mutate({
        monthlyServiceCalls: calls,
        averageCallCost: cost,
        equipmentCount: count
      });
    }
  };

  const runDiagnostic = () => {
    if (symptoms && equipment && model) {
      diagnosticsMutation.mutate({
        symptoms,
        equipment,
        model
      });
    }
  };

  const savings = savingsCalculation.data?.calculations;
  const diagnostic = diagnosticsMutation.data;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400 mb-2">Service Guy AI</h1>
          <p className="text-xl text-slate-300 mb-4">Equipment Intelligence That Sells Itself</p>
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 inline-block">
            <p className="text-green-300 font-semibold">
              Demo for Ryan Smith - AAdvantage Laundry Systems
            </p>
            <p className="text-green-400 text-sm">
              Show customers immediate ROI and create natural equipment upgrade opportunities
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customer ROI Calculator */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center">
                <Calculator className="h-5 w-5 mr-2" />
                Customer ROI Calculator
              </CardTitle>
              <p className="text-slate-400 text-sm">
                Show customers exact savings and create selling opportunities
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
              />
              
              <div className="grid grid-cols-3 gap-4">
                <Input
                  placeholder="Equipment count"
                  type="number"
                  value={equipmentCount}
                  onChange={(e) => setEquipmentCount(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
                <Input
                  placeholder="Service calls/month"
                  type="number"
                  value={monthlyServiceCalls}
                  onChange={(e) => setMonthlyServiceCalls(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
                <Input
                  placeholder="Avg call cost"
                  type="number"
                  value={avgServiceCost}
                  onChange={(e) => setAvgServiceCost(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <Button 
                onClick={calculateROI}
                disabled={!equipmentCount || !monthlyServiceCalls || !avgServiceCost}
                className="w-full bg-green-500 hover:bg-green-600 text-slate-900 font-bold"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Calculate Customer Savings
              </Button>

              {savings && (
                <div className="space-y-3 mt-4">
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <h4 className="text-green-400 font-semibold mb-2 flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Annual ROI Analysis
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-slate-400">Current Service Costs</div>
                        <div className="text-white font-semibold">
                          ${savings.current_annual_service_costs.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Potential Savings</div>
                        <div className="text-green-400 font-semibold">
                          ${savings.annual_savings_potential.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Platform Cost</div>
                        <div className="text-white font-semibold">
                          ${savings.platform_annual_cost.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Net Savings</div>
                        <div className="text-green-400 font-bold text-lg">
                          ${savings.net_annual_savings.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 p-2 bg-green-600/20 rounded">
                      <div className="text-green-300 font-bold">
                        ROI: {savings.roi_percentage}% Return on Investment
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                    <h5 className="text-blue-400 font-semibold mb-1">Equipment Sales Opportunity</h5>
                    <div className="space-y-2 text-sm">
                      <p className="text-slate-300">
                        Customer saves ${(savings.net_annual_savings / 12).toLocaleString()}/month with current equipment.
                      </p>
                      <div className="bg-green-600/20 p-2 rounded">
                        <div className="text-green-300 font-semibold">
                          💡 Upgrade Opportunity: New equipment could increase efficiency by 15-25%
                        </div>
                        <div className="text-green-400">
                          Additional savings: ${Math.round((savings.net_annual_savings * 0.2) / 12).toLocaleString()}/month
                        </div>
                      </div>
                      <p className="text-blue-300 font-semibold">
                        "With these savings, you could finance new equipment and still come out ahead!"
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI Diagnostic Demo */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center">
                <Wrench className="h-5 w-5 mr-2" />
                Live Equipment Analysis
              </CardTitle>
              <p className="text-slate-400 text-sm">
                Demonstrate AI diagnostic capability to customers
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select value={equipment} onValueChange={setEquipment}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Equipment" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="washer">Washer</SelectItem>
                    <SelectItem value="dryer">Dryer</SelectItem>
                    <SelectItem value="ironer">Ironer</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Model" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="dexter-t450">Dexter T-450</SelectItem>
                    <SelectItem value="dexter-t600">Dexter T-600</SelectItem>
                    <SelectItem value="continental-eh060">Continental EH060</SelectItem>
                    <SelectItem value="alliance-lts35">Alliance LTS35</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe equipment problem: noises, error codes, performance issues..."
                className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
              />

              <Button 
                onClick={runDiagnostic}
                disabled={diagnosticsMutation.isPending || !symptoms || !equipment || !model}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold"
              >
                {diagnosticsMutation.isPending ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    AI Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Run AI Diagnostic
                  </>
                )}
              </Button>

              {diagnostic && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {diagnostic.severity === 'critical' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {diagnostic.severity === 'high' && <Clock className="h-5 w-5 text-orange-500" />}
                      {diagnostic.severity === 'medium' && <Wrench className="h-5 w-5 text-yellow-500" />}
                      <span className="capitalize font-semibold">{diagnostic.severity} Priority</span>
                    </div>
                    <span className="text-cyan-400 font-semibold">{diagnostic.confidence}% Confident</span>
                  </div>

                  <div className="bg-slate-700/50 p-3 rounded-lg">
                    <div className="text-slate-300 text-sm max-h-32 overflow-y-auto">
                      {diagnostic.analysis.substring(0, 300)}...
                    </div>
                  </div>

                  {diagnostic.estimated_cost > 0 && (
                    <div className="space-y-3">
                      <div className="bg-orange-500/10 border border-orange-500/30 rounded p-3">
                        <div className="flex items-center space-x-2 text-orange-400 mb-1">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-semibold">Repair Cost: ${diagnostic.estimated_cost.toLocaleString()}</span>
                        </div>
                        <p className="text-slate-300 text-sm">{diagnostic.business_impact}</p>
                      </div>
                      
                      {diagnostic.estimated_cost > 1000 && (
                        <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                          <h5 className="text-purple-400 font-semibold mb-1">Equipment Replacement Opportunity</h5>
                          <div className="text-sm space-y-1">
                            <p className="text-slate-300">
                              High repair cost suggests equipment nearing end of life.
                            </p>
                            <div className="text-purple-300 font-semibold">
                              💰 Sales Angle: "Instead of a ${diagnostic.estimated_cost.toLocaleString()} repair, let's discuss a new {model.replace('-', ' ').toUpperCase()}"
                            </div>
                            <p className="text-purple-400 text-xs">
                              New equipment = better efficiency + warranty + customer satisfaction
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Demo Scenarios */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Demo Scenarios</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="bg-slate-800/50 border-slate-700 cursor-pointer hover:bg-slate-800" 
                  onClick={() => {
                    setCustomerName("Metro Laundromat");
                    setEquipmentCount("12");
                    setMonthlyServiceCalls("8");
                    setAvgServiceCost("275");
                  }}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Building className="h-8 w-8 text-blue-400" />
                  <div>
                    <div className="font-semibold text-white">Metro Laundromat</div>
                    <div className="text-sm text-slate-400">12 machines, 8 calls/month</div>
                    <div className="text-sm text-green-400">$24K+ annual savings</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 cursor-pointer hover:bg-slate-800"
                  onClick={() => {
                    setSymptoms("Loud grinding noise during spin cycle, belt appears frayed");
                    setEquipment("washer");
                    setModel("dexter-t600");
                  }}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Wrench className="h-8 w-8 text-orange-400" />
                  <div>
                    <div className="font-semibold text-white">Belt Problem</div>
                    <div className="text-sm text-slate-400">Grinding noise, frayed belt</div>
                    <div className="text-sm text-orange-400">High priority repair</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 cursor-pointer hover:bg-slate-800"
                  onClick={() => {
                    setCustomerName("Sunrise Coin Laundry");
                    setEquipmentCount("25");
                    setMonthlyServiceCalls("15");
                    setAvgServiceCost("320");
                  }}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-green-400" />
                  <div>
                    <div className="font-semibold text-white">Sunrise Coin Laundry</div>
                    <div className="text-sm text-slate-400">25 machines, 15 calls/month</div>
                    <div className="text-sm text-green-400">$55K+ annual savings</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Value Proposition for Ryan */}
        <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg">
          <h3 className="text-green-400 font-bold text-xl mb-3 flex items-center">
            <Target className="h-6 w-6 mr-2" />
            Ryan's Competitive Advantage
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-2">Customer Benefits</h4>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>• Instant ROI calculation shows exact savings</li>
                <li>• AI diagnostics prevent costly emergency repairs</li>
                <li>• Predictive maintenance reduces downtime</li>
                <li>• Professional analysis builds customer trust</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Equipment Sales Advantages</h4>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>• <span className="text-green-400 font-semibold">Natural upgrade conversations</span> from repair cost analysis</li>
                <li>• <span className="text-blue-400 font-semibold">ROI calculator proves financing capability</span></li>
                <li>• <span className="text-purple-400 font-semibold">AI identifies equipment replacement opportunities</span></li>
                <li>• <span className="text-cyan-400 font-semibold">Positions new equipment as efficiency investment</span></li>
                <li>• <span className="text-orange-400 font-semibold">No competitor can demonstrate this value</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}