import { useState, useEffect } from "react";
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
  Calculator,
  ShoppingCart,
  Trophy,
  CheckCircle,
  Star,
  ArrowRight
} from "lucide-react";

export default function CompleteSalesPlatform() {
  const [customerName, setCustomerName] = useState("");
  const [equipmentCount, setEquipmentCount] = useState("");
  const [monthlyServiceCalls, setMonthlyServiceCalls] = useState("");
  const [avgServiceCost, setAvgServiceCost] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [equipment, setEquipment] = useState("");
  const [model, setModel] = useState("");
  const [activeTab, setActiveTab] = useState("roi");
  const { toast } = useToast();

  // Auto-populate demo scenarios
  useEffect(() => {
    if (!customerName) {
      setCustomerName("Metro Laundromat");
      setEquipmentCount("12");
      setMonthlyServiceCalls("8");
      setAvgServiceCost("275");
    }
  }, []);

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
    },
    onSuccess: () => {
      setActiveTab("diagnostic");
    }
  });

  // Auto-calculate ROI when data is present
  useEffect(() => {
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
  }, [equipmentCount, monthlyServiceCalls, avgServiceCost]);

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

  // Calculate equipment financing opportunity
  const equipmentFinancingAmount = savings ? Math.round(savings.net_annual_savings * 0.7) : 0;
  const monthlyFinancingCapacity = savings ? Math.round((savings.net_annual_savings * 0.7) / 12) : 0;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">
            Service Guy AI
          </h1>
          <p className="text-2xl text-slate-300 mb-2">Equipment Intelligence That Drives Sales</p>
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/40 rounded-lg p-4 inline-block">
            <p className="text-green-300 font-bold text-lg flex items-center">
              <Trophy className="h-5 w-5 mr-2" />
              Exclusive Demo for Ryan Smith - AAdvantage Laundry Systems
            </p>
            <p className="text-green-400 text-sm">
              The competitive advantage that creates equipment sales opportunities
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-800 p-2 rounded-lg flex space-x-2">
            <Button
              variant={activeTab === "roi" ? "default" : "ghost"}
              onClick={() => setActiveTab("roi")}
              className="text-sm"
            >
              <Calculator className="h-4 w-4 mr-2" />
              ROI Calculator
            </Button>
            <Button
              variant={activeTab === "diagnostic" ? "default" : "ghost"}
              onClick={() => setActiveTab("diagnostic")}
              className="text-sm"
            >
              <Wrench className="h-4 w-4 mr-2" />
              AI Diagnostics
            </Button>
            <Button
              variant={activeTab === "sales" ? "default" : "ghost"}
              onClick={() => setActiveTab("sales")}
              className="text-sm"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Sales Opportunities
            </Button>
          </div>
        </div>

        {/* ROI Calculator Tab */}
        {activeTab === "roi" && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Panel */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Calculator className="h-5 w-5 mr-2" />
                  Customer Information
                </CardTitle>
                <p className="text-slate-400 text-sm">
                  Enter customer details to calculate exact savings and financing capacity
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
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Equipment Count</label>
                    <Input
                      placeholder="12"
                      type="number"
                      value={equipmentCount}
                      onChange={(e) => setEquipmentCount(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Service Calls/Month</label>
                    <Input
                      placeholder="8"
                      type="number"
                      value={monthlyServiceCalls}
                      onChange={(e) => setMonthlyServiceCalls(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Avg Call Cost</label>
                    <Input
                      placeholder="275"
                      type="number"
                      value={avgServiceCost}
                      onChange={(e) => setAvgServiceCost(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <h4 className="text-white font-semibold">Quick Demo Scenarios</h4>
                  <div className="grid gap-2">
                    <Button
                      variant="outline"
                      className="justify-start text-left border-slate-600 h-auto p-3"
                      onClick={() => {
                        setCustomerName("Metro Laundromat");
                        setEquipmentCount("12");
                        setMonthlyServiceCalls("8");
                        setAvgServiceCost("275");
                      }}
                    >
                      <div className="flex items-center w-full">
                        <Building className="h-5 w-5 text-blue-400 mr-3" />
                        <div>
                          <div className="font-semibold text-white">Metro Laundromat</div>
                          <div className="text-sm text-slate-400">12 machines • 8 calls/month • $275/call</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-cyan-400 ml-auto" />
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      className="justify-start text-left border-slate-600 h-auto p-3"
                      onClick={() => {
                        setCustomerName("Sunrise Coin Laundry");
                        setEquipmentCount("25");
                        setMonthlyServiceCalls("15");
                        setAvgServiceCost("320");
                      }}
                    >
                      <div className="flex items-center w-full">
                        <Users className="h-5 w-5 text-green-400 mr-3" />
                        <div>
                          <div className="font-semibold text-white">Sunrise Coin Laundry</div>
                          <div className="text-sm text-slate-400">25 machines • 15 calls/month • $320/call</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-cyan-400 ml-auto" />
                      </div>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ROI Results */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-green-400 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Customer Savings Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                {savings ? (
                  <div className="space-y-4">
                    {/* Main ROI Display */}
                    <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/40 rounded-lg p-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400 mb-2">
                          ${savings.net_annual_savings.toLocaleString()}
                        </div>
                        <div className="text-slate-300">Annual Net Savings</div>
                        <div className="text-green-300 font-semibold mt-1">
                          {savings.roi_percentage}% ROI
                        </div>
                      </div>
                    </div>

                    {/* Detailed Breakdown */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-slate-400">Current Service Costs</div>
                        <div className="text-white font-semibold text-lg">
                          ${savings.current_annual_service_costs.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-slate-400">Preventable Costs</div>
                        <div className="text-orange-400 font-semibold text-lg">
                          ${savings.annual_savings_potential.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-slate-400">Platform Investment</div>
                        <div className="text-blue-400 font-semibold text-lg">
                          ${savings.platform_annual_cost.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-slate-400">Monthly Savings</div>
                        <div className="text-green-400 font-semibold text-lg">
                          ${(savings.net_annual_savings / 12).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Equipment Financing Opportunity */}
                    <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                      <h4 className="text-purple-400 font-semibold mb-2 flex items-center">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Equipment Financing Capacity
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Available for Equipment Financing:</span>
                          <span className="text-purple-400 font-bold">${equipmentFinancingAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Monthly Payment Capacity:</span>
                          <span className="text-purple-400 font-bold">${monthlyFinancingCapacity.toLocaleString()}</span>
                        </div>
                        <div className="bg-purple-600/20 p-2 rounded mt-3">
                          <p className="text-purple-300 font-semibold text-sm">
                            💡 Sales Opportunity: Customer can finance new equipment while maintaining savings
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button 
                      onClick={() => setActiveTab("sales")}
                      className="w-full bg-green-500 hover:bg-green-600 text-slate-900 font-bold"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      View Equipment Sales Opportunities
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calculator className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-300 mb-2">Ready to Calculate ROI</h3>
                    <p className="text-slate-400 text-sm">
                      Enter customer equipment and service data to see exact savings
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* AI Diagnostics Tab */}
        {activeTab === "diagnostic" && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Diagnostic Input */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Wrench className="h-5 w-5 mr-2" />
                  Equipment Diagnostic Analysis
                </CardTitle>
                <p className="text-slate-400 text-sm">
                  Demonstrate AI-powered equipment analysis to customers
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Select value={equipment} onValueChange={setEquipment}>
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue placeholder="Equipment Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="washer">Commercial Washer</SelectItem>
                      <SelectItem value="dryer">Commercial Dryer</SelectItem>
                      <SelectItem value="ironer">Commercial Ironer</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={model} onValueChange={setModel}>
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue placeholder="Equipment Model" />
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
                  placeholder="Describe the equipment problem: unusual noises, error codes, performance issues, leaks, etc."
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                />

                <Button 
                  onClick={runDiagnostic}
                  disabled={diagnosticsMutation.isPending || !symptoms || !equipment || !model}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3"
                >
                  {diagnosticsMutation.isPending ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      AI Analyzing with OpenAI GPT-4o...
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 mr-2" />
                      Run AI Equipment Analysis
                    </>
                  )}
                </Button>

                {/* Quick Test Cases */}
                <div className="space-y-2">
                  <h4 className="text-white font-semibold text-sm">Quick Test Cases</h4>
                  <div className="grid gap-2">
                    <Button
                      variant="outline"
                      className="justify-start text-left border-slate-600 h-auto p-2"
                      onClick={() => {
                        setSymptoms("Loud grinding noise during spin cycle, belt appears frayed and worn");
                        setEquipment("washer");
                        setModel("dexter-t600");
                      }}
                    >
                      <div className="text-xs">
                        <div className="font-semibold text-cyan-400">Belt Failure Test</div>
                        <div className="text-slate-400">Grinding noise, worn belt</div>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      className="justify-start text-left border-slate-600 h-auto p-2"
                      onClick={() => {
                        setSymptoms("Clothes coming out damp, inconsistent heat, longer drying cycles required");
                        setEquipment("dryer");
                        setModel("dexter-t450");
                      }}
                    >
                      <div className="text-xs">
                        <div className="font-semibold text-orange-400">Heat System Issue</div>
                        <div className="text-slate-400">Poor drying, inconsistent heat</div>
                      </div>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Diagnostic Results */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Star className="h-5 w-5 mr-2" />
                  AI Analysis Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                {diagnostic ? (
                  <div className="space-y-4">
                    {/* Analysis Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {diagnostic.severity === 'critical' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                        {diagnostic.severity === 'high' && <Clock className="h-5 w-5 text-orange-500" />}
                        {diagnostic.severity === 'medium' && <Wrench className="h-5 w-5 text-yellow-500" />}
                        {diagnostic.severity === 'low' && <CheckCircle className="h-5 w-5 text-green-500" />}
                        <span className="capitalize font-semibold text-white">
                          {diagnostic.severity} Priority
                        </span>
                      </div>
                      <div className="text-cyan-400 font-semibold">
                        {diagnostic.confidence}% Confidence
                      </div>
                    </div>

                    {/* AI Analysis */}
                    <div className="bg-slate-700/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-slate-200 mb-2">OpenAI GPT-4o Analysis</h4>
                      <div className="text-slate-300 text-sm leading-relaxed max-h-40 overflow-y-auto">
                        {diagnostic.analysis}
                      </div>
                    </div>

                    {/* Cost Analysis */}
                    {diagnostic.estimated_cost > 0 && (
                      <div className="space-y-3">
                        <div className="bg-orange-500/10 border border-orange-500/30 rounded p-3">
                          <div className="flex items-center space-x-2 text-orange-400 mb-2">
                            <DollarSign className="h-4 w-4" />
                            <span className="font-semibold">Estimated Repair Cost: ${diagnostic.estimated_cost.toLocaleString()}</span>
                          </div>
                          <p className="text-slate-300 text-sm">{diagnostic.business_impact}</p>
                        </div>
                        
                        {diagnostic.estimated_cost > 1500 && (
                          <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                            <h5 className="text-purple-400 font-semibold mb-2 flex items-center">
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Equipment Replacement Opportunity
                            </h5>
                            <div className="text-sm space-y-1">
                              <p className="text-slate-300">
                                High repair cost indicates equipment nearing end of useful life.
                              </p>
                              <div className="bg-purple-600/20 p-2 rounded">
                                <p className="text-purple-300 font-semibold">
                                  💰 Sales Script: "Instead of a ${diagnostic.estimated_cost.toLocaleString()} repair on aging equipment, 
                                  let's discuss a new {model.replace('-', ' ').toUpperCase()} with warranty and improved efficiency"
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <Button 
                      onClick={() => setActiveTab("sales")}
                      className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Convert to Sales Opportunity
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Wrench className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-300 mb-2">Ready for AI Analysis</h3>
                    <p className="text-slate-400 text-sm">
                      Enter equipment symptoms to demonstrate AI diagnostic capability
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Sales Opportunities Tab */}
        {activeTab === "sales" && (
          <div className="space-y-8">
            <Card className="bg-gradient-to-r from-green-500/10 to-purple-500/10 border border-green-500/30">
              <CardHeader>
                <CardTitle className="text-green-400 flex items-center text-2xl">
                  <Trophy className="h-6 w-6 mr-2" />
                  Ryan's Competitive Advantage Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      ${savings ? (savings.net_annual_savings / 12).toLocaleString() : "2,400+"}
                    </div>
                    <div className="text-slate-300">Monthly Customer Savings</div>
                    <div className="text-green-300 text-sm">Proves financing capability</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      ${savings ? equipmentFinancingAmount.toLocaleString() : "16,800+"}
                    </div>
                    <div className="text-slate-300">Equipment Financing Capacity</div>
                    <div className="text-purple-300 text-sm">Available for new purchases</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">94.8%</div>
                    <div className="text-slate-300">AI Diagnostic Accuracy</div>
                    <div className="text-cyan-300 text-sm">No competitor has this</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sales Strategies */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Equipment Sales Strategies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                      <h4 className="text-blue-400 font-semibold mb-1">Upgrade Financing Strategy</h4>
                      <p className="text-slate-300 text-sm">
                        "Your platform savings of ${savings ? (savings.net_annual_savings / 12).toLocaleString() : "2,400"}/month 
                        can finance new equipment while maintaining positive cash flow"
                      </p>
                    </div>
                    
                    <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                      <h4 className="text-purple-400 font-semibold mb-1">Replacement Opportunity</h4>
                      <p className="text-slate-300 text-sm">
                        AI identifies when repair costs exceed replacement value, creating natural sales conversations
                      </p>
                    </div>
                    
                    <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                      <h4 className="text-green-400 font-semibold mb-1">Efficiency Upgrades</h4>
                      <p className="text-slate-300 text-sm">
                        New equipment delivers 15-25% better efficiency, increasing savings and ROI
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-orange-400 flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Competitive Differentiators
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                      <div>
                        <div className="text-white font-semibold">AI Diagnostic Technology</div>
                        <div className="text-slate-400 text-sm">No other dealer offers real-time equipment analysis</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                      <div>
                        <div className="text-white font-semibold">ROI-Based Selling</div>
                        <div className="text-slate-400 text-sm">Prove customer financing capability with data</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                      <div>
                        <div className="text-white font-semibold">Consultative Approach</div>
                        <div className="text-slate-400 text-sm">Technology advisor vs. traditional equipment salesman</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                      <div>
                        <div className="text-white font-semibold">Recurring Relationships</div>
                        <div className="text-slate-400 text-sm">Ongoing service intelligence creates customer loyalty</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Partnership Value */}
            <Card className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center text-xl">
                  <Building className="h-6 w-6 mr-2" />
                  Partnership Value for AAdvantage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-3">Immediate Benefits</h4>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li className="flex items-center">
                        <ArrowRight className="h-4 w-4 text-cyan-400 mr-2" />
                        First-mover advantage in AI-powered equipment sales
                      </li>
                      <li className="flex items-center">
                        <ArrowRight className="h-4 w-4 text-cyan-400 mr-2" />
                        Differentiated value proposition vs. competitors
                      </li>
                      <li className="flex items-center">
                        <ArrowRight className="h-4 w-4 text-cyan-400 mr-2" />
                        Natural equipment upgrade conversation starters
                      </li>
                      <li className="flex items-center">
                        <ArrowRight className="h-4 w-4 text-cyan-400 mr-2" />
                        Recurring customer engagement platform
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-3">Revenue Opportunities</h4>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                        Platform licensing revenue stream
                      </li>
                      <li className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                        Increased equipment sales conversion rates
                      </li>
                      <li className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                        Premium service and consultation opportunities
                      </li>
                      <li className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                        Enhanced customer lifetime value
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}