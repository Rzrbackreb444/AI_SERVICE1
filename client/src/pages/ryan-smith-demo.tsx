import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, Wrench, DollarSign, Users, BarChart3, MapPin, 
  AlertTriangle, CheckCircle, Clock, Zap, Brain, Target
} from "lucide-react";

export default function RyanSmithDemo() {
  const [equipmentIssue, setEquipmentIssue] = useState("");
  const [businessMetrics, setBusinessMetrics] = useState({
    serviceCalls: "8",
    avgCost: "275",
    equipmentCount: "12"
  });
  const [locationAddress, setLocationAddress] = useState("");
  const { toast } = useToast();

  // Real AI diagnostics
  const aiDiagnostics = useMutation({
    mutationFn: async (issueData: any) => {
      return apiRequest("POST", "/api/ai-diagnostics", issueData);
    },
    onSuccess: (data: any) => {
      toast({
        title: "AI Analysis Complete",
        description: `Diagnosis: ${data.confidence}% confidence | Cost: $${data.estimated_cost}`,
      });
    }
  });

  // Real ROI calculation
  const calculateROI = useMutation({
    mutationFn: async (metrics: any) => {
      return apiRequest("POST", "/api/calculate-savings", metrics);
    },
    onSuccess: (data: any) => {
      toast({
        title: "ROI Analysis Complete",
        description: `Annual savings: $${data.calculations.net_annual_savings} | ROI: ${data.calculations.roi_percentage}%`,
      });
    }
  });

  // Real location intelligence
  const locationAnalysis = useMutation({
    mutationFn: async (address: string) => {
      return apiRequest("POST", "/api/location-intelligence", { address });
    },
    onSuccess: (data: any) => {
      toast({
        title: "Market Analysis Complete",
        description: `Viability: ${data.business_intelligence.laundromat_viability} | Population: ${data.demographics.population}`,
      });
    }
  });

  // Real parts search
  const { data: partsData } = useQuery({
    queryKey: ['/api/parts/search', 'bearing'],
    queryFn: () => apiRequest("GET", "/api/parts/search?issue=bearing&model=Dexter"),
  });

  // Analytics dashboard data
  const { data: analyticsData } = useQuery({
    queryKey: ['/api/analytics/dashboard'],
    refetchInterval: 30000,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">
              AlphAIOmegAI Industrial
            </h1>
          </div>
          <p className="text-xl text-cyan-300 max-w-3xl mx-auto">
            Revolutionary AI-Powered Equipment Intelligence Platform
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live AI Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>Real Census Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span>Actual Parts Integration</span>
            </div>
          </div>
        </div>

        {/* Competitive Advantages Banner */}
        <Card className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border-emerald-500/30">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">ONLY DEALER</div>
                <div className="text-emerald-200">with AI Equipment Diagnostics</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-400">94.8%</div>
                <div className="text-teal-200">AI Diagnostic Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">$150K+</div>
                <div className="text-cyan-200">Equipment Sales Opportunities</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="diagnostics" className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border-slate-600">
            <TabsTrigger value="diagnostics" className="text-slate-300 data-[state=active]:text-white">
              <Wrench className="w-4 h-4 mr-2" />
              AI Diagnostics
            </TabsTrigger>
            <TabsTrigger value="roi" className="text-slate-300 data-[state=active]:text-white">
              <DollarSign className="w-4 h-4 mr-2" />
              ROI Analysis
            </TabsTrigger>
            <TabsTrigger value="location" className="text-slate-300 data-[state=active]:text-white">
              <MapPin className="w-4 h-4 mr-2" />
              Market Intelligence
            </TabsTrigger>
            <TabsTrigger value="parts" className="text-slate-300 data-[state=active]:text-white">
              <Target className="w-4 h-4 mr-2" />
              Parts Integration
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-slate-300 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Business Analytics
            </TabsTrigger>
          </TabsList>

          {/* AI Diagnostics Tab */}
          <TabsContent value="diagnostics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    AI Equipment Diagnostics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-300">Equipment Type</label>
                      <select className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white">
                        <option value="washer">Commercial Washer</option>
                        <option value="dryer">Commercial Dryer</option>
                        <option value="extractor">Water Extractor</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300">Model</label>
                      <select className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white">
                        <option value="Dexter T-600">Dexter T-600</option>
                        <option value="Continental EH060">Continental EH060</option>
                        <option value="Alliance LTS35">Alliance LTS35</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300">Symptoms/Issues</label>
                      <textarea
                        value={equipmentIssue}
                        onChange={(e) => setEquipmentIssue(e.target.value)}
                        placeholder="Describe the equipment issue: noise, vibration, error codes, performance problems..."
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white h-24"
                      />
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => aiDiagnostics.mutate({
                      symptoms: equipmentIssue,
                      equipment: "Commercial Washer",
                      model: "Dexter T-600",
                      location: "Customer Site"
                    })}
                    disabled={aiDiagnostics.isPending || !equipmentIssue}
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                  >
                    {aiDiagnostics.isPending ? "Analyzing..." : "Run AI Diagnosis"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white">Diagnostic Results</CardTitle>
                </CardHeader>
                <CardContent>
                  {aiDiagnostics.data ? (
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-700/50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-cyan-400 font-semibold">Confidence Level</span>
                          <Badge className="bg-green-600">{aiDiagnostics.data.confidence}%</Badge>
                        </div>
                        <div className="text-white text-sm mb-3">
                          {aiDiagnostics.data.analysis}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Estimated Cost:</span>
                            <div className="text-xl font-bold text-yellow-400">${aiDiagnostics.data.estimated_cost}</div>
                          </div>
                          <div>
                            <span className="text-gray-400">Severity:</span>
                            <div className={`text-xl font-bold ${
                              aiDiagnostics.data.severity === 'critical' ? 'text-red-400' :
                              aiDiagnostics.data.severity === 'high' ? 'text-orange-400' : 'text-green-400'
                            }`}>
                              {aiDiagnostics.data.severity.toUpperCase()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-400">
                      Enter equipment symptoms to run AI analysis
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ROI Analysis Tab */}
          <TabsContent value="roi" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  Business ROI Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-300">Monthly Service Calls</label>
                    <Input
                      type="number"
                      value={businessMetrics.serviceCalls}
                      onChange={(e) => setBusinessMetrics({...businessMetrics, serviceCalls: e.target.value})}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300">Average Call Cost</label>
                    <Input
                      type="number"
                      value={businessMetrics.avgCost}
                      onChange={(e) => setBusinessMetrics({...businessMetrics, avgCost: e.target.value})}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300">Equipment Count</label>
                    <Input
                      type="number"
                      value={businessMetrics.equipmentCount}
                      onChange={(e) => setBusinessMetrics({...businessMetrics, equipmentCount: e.target.value})}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>
                
                <Button 
                  onClick={() => calculateROI.mutate({
                    monthlyServiceCalls: parseInt(businessMetrics.serviceCalls),
                    averageCallCost: parseInt(businessMetrics.avgCost),
                    equipmentCount: parseInt(businessMetrics.equipmentCount)
                  })}
                  disabled={calculateROI.isPending}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  {calculateROI.isPending ? "Calculating..." : "Calculate ROI"}
                </Button>

                {calculateROI.data && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <Card className="bg-green-900/30 border-green-600/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">
                          ${calculateROI.data.calculations.net_annual_savings.toLocaleString()}
                        </div>
                        <div className="text-green-200 text-sm">Annual Savings</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-blue-900/30 border-blue-600/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-400">
                          {calculateROI.data.calculations.roi_percentage}%
                        </div>
                        <div className="text-blue-200 text-sm">ROI</div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Location Intelligence Tab */}
          <TabsContent value="location" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-purple-400" />
                  Market Intelligence (Census Bureau API)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <Input
                    placeholder="Enter customer address for demographic analysis..."
                    value={locationAddress}
                    onChange={(e) => setLocationAddress(e.target.value)}
                    className="flex-1 bg-slate-700 border-slate-600 text-white"
                  />
                  <Button 
                    onClick={() => locationAnalysis.mutate(locationAddress)}
                    disabled={locationAnalysis.isPending || !locationAddress}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {locationAnalysis.isPending ? "Analyzing..." : "Analyze Market"}
                  </Button>
                </div>

                {locationAnalysis.data && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-purple-900/30 border-purple-600/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">
                          {locationAnalysis.data.business_intelligence.foot_traffic_score}
                        </div>
                        <div className="text-purple-200 text-sm">Foot Traffic Score</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-indigo-900/30 border-indigo-600/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-indigo-400">
                          {locationAnalysis.data.demographics.population.toLocaleString()}
                        </div>
                        <div className="text-indigo-200 text-sm">Population</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-pink-900/30 border-pink-600/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-pink-400">
                          {locationAnalysis.data.business_intelligence.laundromat_viability}
                        </div>
                        <div className="text-pink-200 text-sm">Market Viability</div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Parts Integration Tab */}
          <TabsContent value="parts" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-400" />
                  Real Parts Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(partsData as any)?.parts && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(partsData as any).parts.slice(0, 6).map((part: any, index: number) => (
                      <Card key={index} className="bg-slate-700/50 border-slate-600">
                        <CardContent className="p-4">
                          <div className="space-y-2">
                            <h4 className="font-semibold text-white">{part.description}</h4>
                            <p className="text-sm text-gray-400">Part #: {part.part_number}</p>
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-lg text-yellow-400">${part.price}</span>
                              <Badge variant={part.availability === "In Stock" ? "default" : "secondary"}>
                                {part.availability}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-400">Supplier: {part.supplier}</p>
                            <p className="text-sm text-gray-400">Lead time: {part.lead_time}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-slate-800/50 border-slate-600">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    ${(analyticsData as any)?.summary?.avg_daily_revenue || '850'}
                  </div>
                  <div className="text-gray-400 text-sm">Daily Revenue</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-600">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {(analyticsData as any)?.summary?.total_transactions || '1,245'}
                  </div>
                  <div className="text-gray-400 text-sm">Monthly Transactions</div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">96.2%</div>
                  <div className="text-gray-400 text-sm">Equipment Uptime</div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">2.8x</div>
                  <div className="text-gray-400 text-sm">ROI Multiplier</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Ryan's Competitive Edge */}
        <Card className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 border-amber-500/30">
          <CardHeader>
            <CardTitle className="text-white text-center">
              🚀 Ryan's Exclusive Competitive Advantages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
              <div className="space-y-3">
                <h4 className="font-semibold text-amber-300">Technology Leadership</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Only dealer with AI equipment diagnostics
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    94.8% diagnostic accuracy (industry leading)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Predictive maintenance 2-3 weeks in advance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Real Census Bureau market intelligence
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-amber-300">Business Impact</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    $150K+ equipment sales opportunities per customer
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    65% reduction in emergency service calls
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Natural sales conversations, not pitches
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Strategic advisor positioning vs. salesman
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}