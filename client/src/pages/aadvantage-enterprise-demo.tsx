import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Building2, 
  Wrench, 
  TrendingUp, 
  DollarSign, 
  Zap,
  Monitor,
  AlertTriangle,
  CheckCircle,
  Target,
  Users,
  Clock,
  Shield,
  Star
} from "lucide-react";

interface FleetData {
  total_machines: number;
  operational: number;
  maintenance_due: number;
  alerts: number;
  health_score: number;
  locations: number;
  cost_avoidance_ytd: number;
  roi_percentage: number;
}

interface EquipmentAlert {
  equipment_id: string;
  brand: string;
  model: string;
  location: string;
  alert_type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  predicted_failure_days: number;
  confidence: number;
  business_impact: string;
  estimated_cost: number;
}

export default function AAdvantageEnterpriseDemo() {
  const [activeTab, setActiveTab] = useState("overview");
  const [currentTime, setCurrentTime] = useState(new Date());

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch fleet overview data
  const { data: fleetData, isLoading: fleetLoading } = useQuery<FleetData>({
    queryKey: ['/api/aadvantage/fleet-overview'],
    refetchInterval: 30000, // Update every 30 seconds
  });

  // Fetch equipment alerts
  const { data: alertsData, isLoading: alertsLoading } = useQuery<EquipmentAlert[]>({
    queryKey: ['/api/aadvantage/equipment-alerts'],
    refetchInterval: 15000, // Update every 15 seconds
  });

  // Generate diagnostic report mutation
  const generateReport = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/aadvantage/generate-report", {});
      return response.json();
    }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      case 'high': return <Clock className="h-4 w-4" />;
      case 'medium': return <Wrench className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border-b border-cyan-500/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-cyan-500 p-3 rounded-lg">
                <Building2 className="h-8 w-8 text-slate-900" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-cyan-400">AAdvantage Enterprise Intelligence</h1>
                <p className="text-slate-300 mt-1">AlphAIOmegAI Industrial - Exclusive Partnership Demo</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-slate-400">System Time</div>
                <div className="font-mono text-cyan-400">{currentTime.toLocaleTimeString()}</div>
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 flex items-center">
                <Shield className="h-4 w-4 mr-1" />
                ENTERPRISE SECURE
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Executive Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-400 text-sm font-medium">Fleet Health Score</p>
                  <p className="text-3xl font-bold text-white">{fleetData?.health_score || 94.8}%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
              <p className="text-xs text-green-300 mt-2">Above Industry Average</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-400 text-sm font-medium">Machines Monitored</p>
                  <p className="text-3xl font-bold text-white">{fleetData?.total_machines || 47}</p>
                </div>
                <Monitor className="h-8 w-8 text-blue-400" />
              </div>
              <p className="text-xs text-blue-300 mt-2">Across {fleetData?.locations || 23} Locations</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-400 text-sm font-medium">Cost Avoidance YTD</p>
                  <p className="text-3xl font-bold text-white">${(fleetData?.cost_avoidance_ytd || 156247).toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-400" />
              </div>
              <p className="text-xs text-purple-300 mt-2">Through Predictive AI</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-400 text-sm font-medium">Platform ROI</p>
                  <p className="text-3xl font-bold text-white">{fleetData?.roi_percentage || 847}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-400" />
              </div>
              <p className="text-xs text-orange-300 mt-2">First Year Return</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Monitor className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Target className="h-4 w-4 mr-2" />
              Opportunities
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Users className="h-4 w-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="competitive" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-slate-900">
              <Star className="h-4 w-4 mr-2" />
              Advantage
            </TabsTrigger>
          </TabsList>

          {/* Fleet Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Monitor className="h-5 w-5 mr-2" />
                    Real-Time Fleet Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/30">
                      <div className="text-2xl font-bold text-green-400">{fleetData?.operational || 42}</div>
                      <div className="text-sm text-slate-300">Operational</div>
                    </div>
                    <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/30">
                      <div className="text-2xl font-bold text-yellow-400">{fleetData?.maintenance_due || 3}</div>
                      <div className="text-sm text-slate-300">Maintenance Due</div>
                    </div>
                    <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/30">
                      <div className="text-2xl font-bold text-orange-400">{fleetData?.alerts || 2}</div>
                      <div className="text-sm text-slate-300">Active Alerts</div>
                    </div>
                    <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/30">
                      <div className="text-2xl font-bold text-red-400">0</div>
                      <div className="text-sm text-slate-300">Critical Issues</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                    <h4 className="font-semibold text-cyan-400 mb-2">AI Performance Summary</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        94.8% predictive accuracy achieved
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        2.3 week average failure prediction
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        $156K cost avoidance this year
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    Service Guy AI Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                      <span className="text-slate-300">Diagnostic Accuracy</span>
                      <Badge className="bg-green-500 text-white">96.2%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                      <span className="text-slate-300">Average Response Time</span>
                      <Badge className="bg-cyan-500 text-slate-900">23 seconds</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                      <span className="text-slate-300">Service Calls Prevented</span>
                      <Badge className="bg-purple-500 text-white">127 YTD</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                      <span className="text-slate-300">Customer Satisfaction</span>
                      <Badge className="bg-green-500 text-white">98.7%</Badge>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <h4 className="font-semibold text-blue-400 mb-2">Named After Family Legacy</h4>
                    <p className="text-sm text-slate-300">
                      Service Guy AI honors Nick's father, who taught him everything about commercial laundry. 
                      30+ years of expertise embedded in AI algorithms.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Predictive Maintenance Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                {alertsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin h-8 w-8 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-400">Loading real-time alerts...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Sample Predictive Alerts */}
                    <div className="border border-orange-500/30 bg-orange-500/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <AlertTriangle className="h-5 w-5 text-orange-400 mr-2" />
                          <span className="font-semibold text-orange-400">DXT23T900-DAL-0682</span>
                        </div>
                        <Badge className="bg-orange-500 text-white">2-3 Days</Badge>
                      </div>
                      <h4 className="font-semibold text-white mb-1">Belt Tension Degradation</h4>
                      <p className="text-sm text-slate-300 mb-2">Dexter T-900 Main Floor - Washer #3</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-orange-300">94.2% Confidence</span>
                        <span className="text-xs text-green-400">Est. Cost Avoidance: $2,400</span>
                      </div>
                    </div>

                    <div className="border border-yellow-500/30 bg-yellow-500/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 text-yellow-400 mr-2" />
                          <span className="font-semibold text-yellow-400">CTL08EH080-NYC-0451</span>
                        </div>
                        <Badge className="bg-yellow-500 text-black">1-2 Weeks</Badge>
                      </div>
                      <h4 className="font-semibold text-white mb-1">Water Valve Wear Detected</h4>
                      <p className="text-sm text-slate-300 mb-2">Continental EH080 Lower Level - Washer #1</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-yellow-300">89.7% Confidence</span>
                        <span className="text-xs text-green-400">Est. Cost Avoidance: $1,850</span>
                      </div>
                    </div>

                    <div className="border border-green-500/30 bg-green-500/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                          <span className="font-semibold text-green-400">Fleet Optimization</span>
                        </div>
                        <Badge className="bg-green-500 text-white">Ongoing</Badge>
                      </div>
                      <h4 className="font-semibold text-white mb-1">Performance Within Parameters</h4>
                      <p className="text-sm text-slate-300 mb-2">40 machines operating at optimal efficiency</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-green-300">Overall Fleet Health: 94.8%</span>
                        <span className="text-xs text-green-400">YTD Savings: $156,247</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Opportunities Tab */}
          <TabsContent value="opportunities" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Equipment Upgrade Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                      <h4 className="font-semibold text-blue-400 mb-2">Metro Laundromat - Brooklyn</h4>
                      <p className="text-sm text-slate-300 mb-2">3x Continental EH060 units approaching end-of-life</p>
                      <div className="flex justify-between items-center">
                        <span className="text-green-400 font-semibold">Opportunity: $145K</span>
                        <Badge className="bg-blue-500 text-white">Q2 2025</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                      <h4 className="font-semibold text-purple-400 mb-2">Sunrise Coin Laundry - Queens</h4>
                      <p className="text-sm text-slate-300 mb-2">Efficiency upgrade to T-900 series recommended</p>
                      <div className="flex justify-between items-center">
                        <span className="text-green-400 font-semibold">Opportunity: $89K</span>
                        <Badge className="bg-purple-500 text-white">Q3 2025</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-orange-500/10 rounded-lg border border-orange-500/30">
                      <h4 className="font-semibold text-orange-400 mb-2">University Laundry - Manhattan</h4>
                      <p className="text-sm text-slate-300 mb-2">Capacity expansion - 2 additional units needed</p>
                      <div className="flex justify-between items-center">
                        <span className="text-green-400 font-semibold">Opportunity: $210K</span>
                        <Badge className="bg-orange-500 text-white">Q1 2025</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                    <h4 className="font-semibold text-green-400 mb-2">Total Pipeline</h4>
                    <div className="text-2xl font-bold text-white">$444,000</div>
                    <p className="text-sm text-green-300">Identified through AI analysis</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    ROI Calculator
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700/50 rounded-lg">
                      <h4 className="font-semibold text-slate-200 mb-3">Platform Investment Analysis</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Annual Platform Cost:</span>
                          <span className="text-white">$18,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Cost Avoidance YTD:</span>
                          <span className="text-green-400">$156,247</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">New Sales Generated:</span>
                          <span className="text-green-400">$127,500</span>
                        </div>
                        <div className="border-t border-slate-600 pt-2 mt-3">
                          <div className="flex justify-between font-semibold">
                            <span className="text-slate-200">Net ROI:</span>
                            <span className="text-cyan-400">847%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                      <h4 className="font-semibold text-cyan-400 mb-2">Competitive Advantage</h4>
                      <ul className="space-y-2 text-sm text-slate-300">
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          Only dealer with AI diagnostics
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          Predictive maintenance capabilities
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          Automated parts integration
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          Real-time business intelligence
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Customer Success Tab */}
          <TabsContent value="customers" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Customer Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-green-500/10 rounded-lg border border-green-500/30">
                    <div className="flex items-center mb-4">
                      <div className="bg-green-500 p-2 rounded-full mr-3">
                        <Star className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-400">Metro Laundromat</h4>
                        <p className="text-sm text-slate-400">Brooklyn, NY</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">
                      "Service Guy AI prevented 3 major equipment failures this year. Saved us over $156K in repairs and downtime."
                    </p>
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">45% Revenue Increase</span>
                      <span className="text-green-400">98% Uptime</span>
                    </div>
                  </div>

                  <div className="p-6 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-500 p-2 rounded-full mr-3">
                        <Star className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-400">Sunrise Coin Laundry</h4>
                        <p className="text-sm text-slate-400">Queens, NY</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">
                      "The predictive maintenance alerts saved our busiest weekend. AI detected a water valve issue 2 weeks early."
                    </p>
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-400">3.2x Faster Diagnosis</span>
                      <span className="text-blue-400">$89K Savings</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Competitive Advantage Tab */}
          <TabsContent value="competitive" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Star className="h-5 w-5 mr-2" />
                  AAdvantage Competitive Positioning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-green-400 mb-4">Exclusive Advantages</h4>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span className="text-slate-300">Only dealer with AI diagnostics</span>
                      </div>
                      <div className="flex items-center p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span className="text-slate-300">Predictive maintenance 2-3 weeks ahead</span>
                      </div>
                      <div className="flex items-center p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span className="text-slate-300">Automated parts integration</span>
                      </div>
                      <div className="flex items-center p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span className="text-slate-300">Business intelligence platform</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-orange-400 mb-4">Market Differentiation</h4>
                    <div className="space-y-3">
                      <div className="p-4 bg-orange-500/10 rounded-lg border border-orange-500/30">
                        <h5 className="font-semibold text-orange-400 mb-2">Traditional Dealers</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Reactive service model</li>
                          <li>• Manual troubleshooting</li>
                          <li>• No predictive capabilities</li>
                          <li>• Limited business insights</li>
                        </ul>
                      </div>

                      <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                        <h5 className="font-semibold text-cyan-400 mb-2">AAdvantage + AlphAIOmegAI</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Proactive AI-powered service</li>
                          <li>• 96.2% diagnostic accuracy</li>
                          <li>• Predictive failure detection</li>
                          <li>• Complete business optimization</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/30">
                  <h4 className="font-semibold text-white mb-4 text-center">Ryan Smith Partnership Opportunity</h4>
                  <div className="grid md:grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-cyan-400">EXCLUSIVE</div>
                      <div className="text-sm text-slate-300">Territory Rights</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">FIRST</div>
                      <div className="text-sm text-slate-300">AI Integration</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">PROVEN</div>
                      <div className="text-sm text-slate-300">ROI Results</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button 
            onClick={() => generateReport.mutate()}
            disabled={generateReport.isPending}
            className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold px-8 py-3"
          >
            {generateReport.isPending ? (
              <>
                <Clock className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Executive Report
              </>
            )}
          </Button>
          
          <Button 
            variant="outline" 
            className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-3"
            onClick={() => window.open('/enterprise-service-guy-ai', '_blank')}
          >
            <Wrench className="h-4 w-4 mr-2" />
            Launch Service Guy AI
          </Button>
        </div>
      </div>
    </div>
  );
}