import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Building2,
  Wrench,
  DollarSign,
  Users,
  TrendingUp,
  AlertTriangle,
  Shield,
  Zap,
  Clock,
  Calendar,
  BarChart3,
  MapPin,
  CreditCard,
  Settings,
  Bell,
  ChevronRight,
  Star,
  CheckCircle,
  Gauge,
  Target,
  Truck,
  Package,
  Phone,
  Mail,
  Calculator,
  FileText,
  Download,
  Upload,
  Database,
  Wifi,
  Activity
} from "lucide-react";

export default function CompleteLaundrySuite() {
  const [activeModule, setActiveModule] = useState("overview");
  const [customerData, setCustomerData] = useState({
    name: "Metro Laundromat",
    equipmentCount: "12",
    monthlyRevenue: "28500",
    monthlyServiceCalls: "8",
    avgServiceCost: "275"
  });
  const { toast } = useToast();

  // Real-time dashboard data
  const { data: dashboardData } = useQuery({
    queryKey: ['/api/analytics/dashboard'],
    refetchInterval: 30000,
  });

  // Equipment monitoring data
  const { data: equipmentStatus } = useQuery({
    queryKey: ['/api/system-status'],
    refetchInterval: 15000,
  });

  // Location intelligence data
  const { data: locationData } = useQuery({
    queryKey: ['/api/location-intelligence'],
    enabled: false, // Only fetch when user provides address
  });

  // Calculate business metrics
  const monthlyRevenue = parseInt(customerData.monthlyRevenue) || 0;
  const annualRevenue = monthlyRevenue * 12;
  const serviceCosts = parseInt(customerData.monthlyServiceCalls) * parseInt(customerData.avgServiceCost) * 12;
  const platformROI = serviceCosts > 0 ? Math.round(((serviceCosts * 0.65) / 1788) * 100) : 450;

  const businessModules = [
    {
      id: "overview",
      name: "Business Overview",
      icon: Building2,
      color: "text-blue-400",
      description: "Complete business intelligence dashboard"
    },
    {
      id: "operations",
      name: "Operations Center",
      icon: Wrench,
      color: "text-cyan-400",
      description: "Equipment monitoring & maintenance"
    },
    {
      id: "pos",
      name: "Point of Sale",
      icon: CreditCard,
      color: "text-green-400",
      description: "Complete POS & payment processing"
    },
    {
      id: "analytics",
      name: "Business Analytics",
      icon: BarChart3,
      color: "text-purple-400",
      description: "Revenue optimization & forecasting"
    },
    {
      id: "customers",
      name: "Customer Management",
      icon: Users,
      color: "text-orange-400",
      description: "CRM & loyalty programs"
    },
    {
      id: "marketing",
      name: "Marketing Hub",
      icon: Target,
      color: "text-pink-400",
      description: "Automated campaigns & promotions"
    },
    {
      id: "delivery",
      name: "Pickup & Delivery",
      icon: Truck,
      color: "text-indigo-400",
      description: "Route optimization & logistics"
    },
    {
      id: "inventory",
      name: "Inventory & Parts",
      icon: Package,
      color: "text-yellow-400",
      description: "Supply chain management"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                LaundryIQ™ Complete Business Suite
              </h1>
              <p className="text-slate-400 mt-1">
                The all-in-one platform for commercial laundry operations
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-slate-300">All Systems Operational</span>
              </div>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Module Navigation */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {businessModules.map((module) => {
            const IconComponent = module.icon;
            return (
              <Card 
                key={module.id}
                className={`cursor-pointer transition-all hover:scale-105 ${
                  activeModule === module.id 
                    ? 'bg-slate-700 border-cyan-500' 
                    : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                }`}
                onClick={() => setActiveModule(module.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <IconComponent className={`h-6 w-6 ${module.color}`} />
                    <div>
                      <div className="font-semibold text-white text-sm">{module.name}</div>
                      <div className="text-xs text-slate-400">{module.description}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Business Overview */}
        {activeModule === "overview" && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Monthly Revenue</p>
                      <p className="text-2xl font-bold text-green-400">
                        ${monthlyRevenue.toLocaleString()}
                      </p>
                      <p className="text-xs text-green-300">+8.5% vs last month</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Equipment Health</p>
                      <p className="text-2xl font-bold text-cyan-400">94.8%</p>
                      <p className="text-xs text-cyan-300">2 alerts pending</p>
                    </div>
                    <Gauge className="h-8 w-8 text-cyan-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Platform ROI</p>
                      <p className="text-2xl font-bold text-purple-400">{platformROI}%</p>
                      <p className="text-xs text-purple-300">Annual return</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Customer Base</p>
                      <p className="text-2xl font-bold text-orange-400">2,847</p>
                      <p className="text-xs text-orange-300">+127 this month</p>
                    </div>
                    <Users className="h-8 w-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Business Intelligence Dashboard */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Revenue Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-slate-700/50 p-4 rounded">
                          <div className="text-slate-400 text-sm">Daily Average</div>
                          <div className="text-xl font-bold text-white">
                            ${Math.round(monthlyRevenue / 30).toLocaleString()}
                          </div>
                        </div>
                        <div className="bg-slate-700/50 p-4 rounded">
                          <div className="text-slate-400 text-sm">Weekly Trend</div>
                          <div className="text-xl font-bold text-green-400">+12.3%</div>
                        </div>
                        <div className="bg-slate-700/50 p-4 rounded">
                          <div className="text-slate-400 text-sm">Peak Hours</div>
                          <div className="text-xl font-bold text-cyan-400">10AM-2PM</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 p-4 rounded">
                        <h4 className="text-green-400 font-semibold mb-2">AI Revenue Insights</h4>
                        <ul className="space-y-1 text-sm text-slate-300">
                          <li>• Peak demand periods: Weekends show 35% higher volume</li>
                          <li>• Recommended pricing adjustment: +$0.25 during peak hours</li>
                          <li>• Loyalty program impact: +18% customer retention</li>
                          <li>• Projected annual growth: 23% with current trends</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 flex items-center">
                      <Bell className="h-5 w-5 mr-2" />
                      Smart Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="bg-red-500/10 border border-red-500/30 rounded p-3">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-red-400" />
                          <span className="text-red-400 font-semibold text-sm">Critical</span>
                        </div>
                        <p className="text-slate-300 text-sm mt-1">
                          Washer #3 showing bearing failure signs
                        </p>
                        <Button size="sm" className="mt-2 bg-red-500 hover:bg-red-600">
                          Schedule Repair
                        </Button>
                      </div>

                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-yellow-400" />
                          <span className="text-yellow-400 font-semibold text-sm">Maintenance</span>
                        </div>
                        <p className="text-slate-300 text-sm mt-1">
                          5 machines due for preventive maintenance
                        </p>
                        <Button size="sm" variant="outline" className="mt-2">
                          View Schedule
                        </Button>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-green-400" />
                          <span className="text-green-400 font-semibold text-sm">Opportunity</span>
                        </div>
                        <p className="text-slate-300 text-sm mt-1">
                          Peak hour utilization can increase 15%
                        </p>
                        <Button size="sm" variant="outline" className="mt-2">
                          Optimize
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Operations Center */}
        {activeModule === "operations" && (
          <div className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Equipment Monitoring */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Live Equipment Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { id: "W-001", type: "Washer", model: "Dexter T-600", status: "operational", health: 96 },
                      { id: "W-002", type: "Washer", model: "Dexter T-600", status: "maintenance", health: 78 },
                      { id: "D-001", type: "Dryer", model: "Continental EH080", status: "operational", health: 94 },
                      { id: "D-002", type: "Dryer", model: "Continental EH080", status: "alert", health: 65 }
                    ].map((equipment) => (
                      <div key={equipment.id} className="bg-slate-700/50 p-4 rounded flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            equipment.status === 'operational' ? 'bg-green-500' :
                            equipment.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}></div>
                          <div>
                            <div className="font-semibold text-white">{equipment.id}</div>
                            <div className="text-sm text-slate-400">{equipment.type} - {equipment.model}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-cyan-400">{equipment.health}%</div>
                          <div className="text-xs text-slate-400">Health Score</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Diagnostics */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    AI Equipment Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Select>
                      <SelectTrigger className="bg-slate-700 border-slate-600">
                        <SelectValue placeholder="Select equipment for analysis" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="w001">Washer W-001 (Dexter T-600)</SelectItem>
                        <SelectItem value="w002">Washer W-002 (Alert Status)</SelectItem>
                        <SelectItem value="d001">Dryer D-001 (Continental EH080)</SelectItem>
                      </SelectContent>
                    </Select>

                    <Textarea
                      placeholder="Describe equipment symptoms or enter sensor data..."
                      className="bg-slate-700 border-slate-600 text-white"
                    />

                    <Button className="w-full bg-purple-500 hover:bg-purple-600">
                      <Zap className="h-4 w-4 mr-2" />
                      Run AI Diagnostic Analysis
                    </Button>

                    <div className="bg-slate-700/50 p-4 rounded">
                      <h4 className="text-purple-400 font-semibold mb-2">Recent Analysis</h4>
                      <div className="text-sm text-slate-300">
                        <p className="mb-2"><strong>Equipment:</strong> Washer W-002</p>
                        <p className="mb-2"><strong>Issue:</strong> Bearing wear detected (87% confidence)</p>
                        <p className="mb-2"><strong>Action:</strong> Schedule replacement within 2-3 weeks</p>
                        <p><strong>Cost Impact:</strong> $1,200 repair vs $4,500 emergency replacement</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Maintenance Schedule */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-yellow-400 flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Intelligent Maintenance Scheduling
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-3">This Week</h4>
                    <div className="space-y-2">
                      <div className="bg-red-500/10 border border-red-500/30 rounded p-3">
                        <div className="text-red-400 font-semibold text-sm">Critical - Today</div>
                        <div className="text-slate-300 text-sm">Washer W-002 bearing replacement</div>
                      </div>
                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3">
                        <div className="text-yellow-400 font-semibold text-sm">Scheduled - Thu</div>
                        <div className="text-slate-300 text-sm">Dryer D-003 lint system cleaning</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-3">Next Week</h4>
                    <div className="space-y-2">
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                        <div className="text-blue-400 font-semibold text-sm">Preventive</div>
                        <div className="text-slate-300 text-sm">3 washers routine maintenance</div>
                      </div>
                      <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                        <div className="text-green-400 font-semibold text-sm">Optimization</div>
                        <div className="text-slate-300 text-sm">Belt tension adjustments</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-3">AI Recommendations</h4>
                    <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                      <div className="text-purple-400 font-semibold text-sm mb-2">Optimization Opportunity</div>
                      <div className="text-slate-300 text-sm">
                        Consolidate maintenance schedules to reduce downtime by 23%
                      </div>
                      <Button size="sm" className="mt-2 bg-purple-500 hover:bg-purple-600">
                        Apply Schedule
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Point of Sale System */}
        {activeModule === "pos" && (
          <div className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Transaction Processing */}
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Point of Sale Terminal
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Quick Service Buttons */}
                      <div>
                        <h4 className="text-white font-semibold mb-4">Quick Services</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { service: "Wash & Fold", price: "$1.75/lb", color: "bg-blue-500" },
                            { service: "Dry Cleaning", price: "$8.50", color: "bg-purple-500" },
                            { service: "Comforters", price: "$15.00", color: "bg-green-500" },
                            { service: "Alterations", price: "Custom", color: "bg-orange-500" }
                          ].map((item) => (
                            <Button
                              key={item.service}
                              className={`${item.color} hover:opacity-90 h-auto p-4 flex flex-col`}
                            >
                              <div className="font-semibold">{item.service}</div>
                              <div className="text-xs opacity-90">{item.price}</div>
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Current Transaction */}
                      <div>
                        <h4 className="text-white font-semibold mb-4">Current Transaction</h4>
                        <div className="bg-slate-700/50 p-4 rounded space-y-3">
                          <div className="flex justify-between">
                            <span className="text-slate-300">Wash & Fold (3.5 lbs)</span>
                            <span className="text-white">$6.13</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Dry Cleaning (2 items)</span>
                            <span className="text-white">$17.00</span>
                          </div>
                          <div className="border-t border-slate-600 pt-2">
                            <div className="flex justify-between">
                              <span className="text-slate-300">Subtotal</span>
                              <span className="text-white">$23.13</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Tax (8.5%)</span>
                              <span className="text-white">$1.97</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg">
                              <span className="text-green-400">Total</span>
                              <span className="text-green-400">$25.10</span>
                            </div>
                          </div>
                        </div>
                        <Button className="w-full mt-4 bg-green-500 hover:bg-green-600 font-bold">
                          Process Payment
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Daily Summary */}
              <div>
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Daily Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">$847.25</div>
                        <div className="text-slate-400 text-sm">Today's Revenue</div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Transactions</span>
                          <span className="text-white">47</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Avg Ticket</span>
                          <span className="text-white">$18.03</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Cash</span>
                          <span className="text-white">$201.50</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Card</span>
                          <span className="text-white">$645.75</span>
                        </div>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                        <div className="text-green-400 font-semibold text-sm">Performance</div>
                        <div className="text-slate-300 text-sm">+15% vs yesterday</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Customer Orders */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Active Orders & Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left text-slate-400 py-2">Order #</th>
                        <th className="text-left text-slate-400 py-2">Customer</th>
                        <th className="text-left text-slate-400 py-2">Service</th>
                        <th className="text-left text-slate-400 py-2">Status</th>
                        <th className="text-left text-slate-400 py-2">Due Date</th>
                        <th className="text-left text-slate-400 py-2">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: "LQ-2401", customer: "Sarah Johnson", service: "Wash & Fold", status: "In Progress", due: "Today 5PM", amount: "$24.75" },
                        { id: "LQ-2402", customer: "Mike Chen", service: "Dry Cleaning", status: "Ready", due: "Tomorrow", amount: "$45.00" },
                        { id: "LQ-2403", customer: "Lisa Williams", service: "Comforter", status: "Washing", due: "Jan 3", amount: "$18.50" }
                      ].map((order) => (
                        <tr key={order.id} className="border-b border-slate-700/50">
                          <td className="py-3 text-cyan-400 font-medium">{order.id}</td>
                          <td className="py-3 text-white">{order.customer}</td>
                          <td className="py-3 text-slate-300">{order.service}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 text-xs rounded ${
                              order.status === 'Ready' ? 'bg-green-500/20 text-green-400' :
                              order.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 text-slate-300">{order.due}</td>
                          <td className="py-3 text-white font-medium">{order.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Additional modules would continue here... */}
        {activeModule === "analytics" && (
          <div className="text-center py-16">
            <BarChart3 className="h-16 w-16 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Advanced Analytics Module</h3>
            <p className="text-slate-400 mb-6">Comprehensive business intelligence and forecasting</p>
            <Button className="bg-purple-500 hover:bg-purple-600">
              Launch Analytics Dashboard
            </Button>
          </div>
        )}

        {/* Customer Management placeholder */}
        {activeModule === "customers" && (
          <div className="text-center py-16">
            <Users className="h-16 w-16 text-orange-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Customer Management System</h3>
            <p className="text-slate-400 mb-6">CRM, loyalty programs, and customer analytics</p>
            <Button className="bg-orange-500 hover:bg-orange-600">
              Access Customer Database
            </Button>
          </div>
        )}

        {/* Marketing Hub placeholder */}
        {activeModule === "marketing" && (
          <div className="text-center py-16">
            <Target className="h-16 w-16 text-pink-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Marketing Automation Hub</h3>
            <p className="text-slate-400 mb-6">Campaigns, promotions, and customer engagement</p>
            <Button className="bg-pink-500 hover:bg-pink-600">
              Launch Marketing Center
            </Button>
          </div>
        )}

        {/* Delivery System placeholder */}
        {activeModule === "delivery" && (
          <div className="text-center py-16">
            <Truck className="h-16 w-16 text-indigo-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Pickup & Delivery System</h3>
            <p className="text-slate-400 mb-6">Route optimization and logistics management</p>
            <Button className="bg-indigo-500 hover:bg-indigo-600">
              Manage Routes
            </Button>
          </div>
        )}

        {/* Inventory Management placeholder */}
        {activeModule === "inventory" && (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Inventory & Parts Management</h3>
            <p className="text-slate-400 mb-6">Supply chain optimization and parts tracking</p>
            <Button className="bg-yellow-500 hover:bg-yellow-600">
              View Inventory
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}