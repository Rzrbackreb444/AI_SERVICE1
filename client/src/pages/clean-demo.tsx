import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign,
  Settings,
  Target,
  Cpu,
  Thermometer,
  Gauge,
  Droplets,
  Power,
  ShoppingCart,
  Users,
  TrendingUp,
  Calendar,
  Package,
  Wrench,
  CreditCard,
  BarChart3,
  FileText,
  Timer,
  Zap
} from 'lucide-react';

export default function CleanDemo() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Clean Simple Header */}
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-cyan-500 p-3 rounded-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  AlphAIOmegAI Industrial
                </h1>
                <p className="text-slate-400 text-sm">Equipment Intelligence Platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                LIVE DEMO
              </Badge>
              <div className="text-sm text-slate-400 font-mono">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="operations" className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border-slate-700">
            <TabsTrigger value="operations" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              <Settings className="w-4 h-4 mr-2" />
              Operations
            </TabsTrigger>
            <TabsTrigger value="pos" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              <ShoppingCart className="w-4 h-4 mr-2" />
              POS System
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              <Wrench className="w-4 h-4 mr-2" />
              Maintenance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="operations" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Key Metrics */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">8</div>
                  <div className="text-sm text-slate-400">Equipment Units</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">92%</div>
                  <div className="text-sm text-slate-400">AI Accuracy</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">$3,200</div>
                  <div className="text-sm text-slate-400">Savings Per Fix</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">89%</div>
                  <div className="text-sm text-slate-400">Fleet Health</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Equipment Status */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  <span>Equipment Fleet</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  
                  {/* Washer 1 */}
                  <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div>
                        <div className="text-white font-medium">Dexter T-450 #1</div>
                        <div className="text-sm text-slate-400">45 lb Washer</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-medium">Optimal</div>
                      <div className="text-sm text-slate-400">94% Health</div>
                    </div>
                  </div>

                  {/* Washer 2 */}
                  <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div>
                        <div className="text-white font-medium">Dexter T-450 #2</div>
                        <div className="text-sm text-slate-400">45 lb Washer</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 font-medium">Warning</div>
                      <div className="text-sm text-slate-400">78% Health</div>
                    </div>
                  </div>

                  {/* Dryers */}
                  <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div>
                        <div className="text-white font-medium">Dexter T-75 #1</div>
                        <div className="text-sm text-slate-400">75 lb Dryer</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-medium">Optimal</div>
                      <div className="text-sm text-slate-400">91% Health</div>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Diagnostics */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-cyan-400" />
                  <span>AI Diagnostics</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span className="text-yellow-400 font-medium text-sm">Warning</span>
                    </div>
                    <p className="text-sm text-slate-300">T-450 #2: Belt tension 15% below optimal. Recommend adjustment within 2 weeks.</p>
                    <div className="mt-2 text-xs text-slate-400">Confidence: 87%</div>
                  </div>

                  <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-medium text-sm">All Clear</span>
                    </div>
                    <p className="text-sm text-slate-300">T-75 #1: All systems optimal. Next maintenance in 3 weeks.</p>
                    <div className="mt-2 text-xs text-slate-400">Confidence: 94%</div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Business Intelligence */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  <span>Business Intelligence</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="text-center p-4 bg-slate-700 rounded-lg">
                    <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white mb-1">$2,847</div>
                    <div className="text-sm text-slate-400">Weekly Revenue</div>
                  </div>

                  <div className="text-center p-4 bg-slate-700 rounded-lg">
                    <Activity className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white mb-1">156</div>
                    <div className="text-sm text-slate-400">Customers This Week</div>
                  </div>

                  <div className="text-center p-4 bg-slate-700 rounded-lg">
                    <Gauge className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white mb-1">87%</div>
                    <div className="text-sm text-slate-400">Equipment Utilization</div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </div>

            </div>
          </TabsContent>

          <TabsContent value="pos" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* POS Terminal */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5 text-cyan-400" />
                    <span>Point of Sale Terminal</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    {/* Service Options */}
                    <div className="grid grid-cols-2 gap-4">
                      <Button className="h-20 bg-blue-600 hover:bg-blue-700 text-white">
                        <div className="text-center">
                          <div className="text-lg font-bold">Wash & Fold</div>
                          <div className="text-sm">$1.50/lb</div>
                        </div>
                      </Button>
                      <Button className="h-20 bg-green-600 hover:bg-green-700 text-white">
                        <div className="text-center">
                          <div className="text-lg font-bold">Dry Cleaning</div>
                          <div className="text-sm">$8.99/item</div>
                        </div>
                      </Button>
                      <Button className="h-20 bg-purple-600 hover:bg-purple-700 text-white">
                        <div className="text-center">
                          <div className="text-lg font-bold">Alterations</div>
                          <div className="text-sm">$15.00</div>
                        </div>
                      </Button>
                      <Button className="h-20 bg-yellow-600 hover:bg-yellow-700 text-white">
                        <div className="text-center">
                          <div className="text-lg font-bold">Pickup/Delivery</div>
                          <div className="text-sm">$5.00</div>
                        </div>
                      </Button>
                    </div>

                    {/* Current Order */}
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-3">Current Order</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Wash & Fold (8.5 lbs)</span>
                          <span className="text-white">$12.75</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Pickup Service</span>
                          <span className="text-white">$5.00</span>
                        </div>
                        <div className="border-t border-slate-600 pt-2 flex justify-between font-bold">
                          <span className="text-white">Total:</span>
                          <span className="text-cyan-400">$17.75</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600">
                        Process Payment
                      </Button>
                    </div>

                  </div>
                </CardContent>
              </Card>

              {/* Daily Sales */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-cyan-400" />
                    <span>Today's Sales</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    
                    <div className="text-center">
                      <div className="text-4xl font-bold text-cyan-400 mb-2">$1,247</div>
                      <div className="text-slate-400">Total Revenue</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-700 rounded-lg">
                        <div className="text-2xl font-bold text-white">73</div>
                        <div className="text-sm text-slate-400">Transactions</div>
                      </div>
                      <div className="text-center p-3 bg-slate-700 rounded-lg">
                        <div className="text-2xl font-bold text-white">$17.06</div>
                        <div className="text-sm text-slate-400">Avg Order</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Wash & Fold</span>
                        <span className="text-white">$847 (68%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Dry Cleaning</span>
                        <span className="text-white">$267 (21%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Services</span>
                        <span className="text-white">$133 (11%)</span>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          <TabsContent value="customers" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Customer Management */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    <span>Customer Database</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    {/* Customer List */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                        <div>
                          <div className="text-white font-medium">Sarah Johnson</div>
                          <div className="text-sm text-slate-400">sarah.j@email.com • (555) 123-4567</div>
                        </div>
                        <div className="text-right">
                          <div className="text-cyan-400 font-medium">$127</div>
                          <div className="text-sm text-slate-400">Monthly</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                        <div>
                          <div className="text-white font-medium">Mike Chen</div>
                          <div className="text-sm text-slate-400">mike.chen@email.com • (555) 987-6543</div>
                        </div>
                        <div className="text-right">
                          <div className="text-cyan-400 font-medium">$89</div>
                          <div className="text-sm text-slate-400">Monthly</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                        <div>
                          <div className="text-white font-medium">Lisa Rodriguez</div>
                          <div className="text-sm text-slate-400">lisa.r@email.com • (555) 456-7890</div>
                        </div>
                        <div className="text-right">
                          <div className="text-cyan-400 font-medium">$203</div>
                          <div className="text-sm text-slate-400">Monthly</div>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
                      Add New Customer
                    </Button>

                  </div>
                </CardContent>
              </Card>

              {/* Loyalty Program */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Target className="w-5 h-5 text-cyan-400" />
                    <span>Loyalty Programs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="p-4 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Active Promotions</h4>
                      <div className="space-y-2">
                        <div className="text-purple-400 text-sm">• 10th wash free program</div>
                        <div className="text-purple-400 text-sm">• Refer a friend - $5 credit</div>
                        <div className="text-purple-400 text-sm">• Weekend special - 20% off dry cleaning</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-700 rounded-lg">
                        <div className="text-2xl font-bold text-white">342</div>
                        <div className="text-sm text-slate-400">Active Members</div>
                      </div>
                      <div className="text-center p-3 bg-slate-700 rounded-lg">
                        <div className="text-2xl font-bold text-white">$2,847</div>
                        <div className="text-sm text-slate-400">Credits Redeemed</div>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Revenue Analytics */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span>Revenue Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="text-center p-4 bg-slate-700 rounded-lg">
                      <div className="text-3xl font-bold text-green-400 mb-1">$18,947</div>
                      <div className="text-sm text-slate-400">This Month</div>
                      <div className="text-xs text-green-400 mt-1">+12% vs last month</div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Week 1</span>
                        <span className="text-white">$4,234</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Week 2</span>
                        <span className="text-white">$4,891</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Week 3</span>
                        <span className="text-white">$5,012</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Week 4</span>
                        <span className="text-cyan-400 font-medium">$4,810</span>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

              {/* Peak Hours */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Timer className="w-5 h-5 text-cyan-400" />
                    <span>Peak Hours</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">8:00 AM - 10:00 AM</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-600 rounded-full h-2">
                            <div className="w-3/4 bg-cyan-400 h-2 rounded-full"></div>
                          </div>
                          <span className="text-white">75%</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">12:00 PM - 2:00 PM</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-600 rounded-full h-2">
                            <div className="w-full bg-yellow-400 h-2 rounded-full"></div>
                          </div>
                          <span className="text-white">95%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">6:00 PM - 8:00 PM</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-600 rounded-full h-2">
                            <div className="w-4/5 bg-green-400 h-2 rounded-full"></div>
                          </div>
                          <span className="text-white">80%</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center p-3 bg-slate-700 rounded-lg">
                      <div className="text-2xl font-bold text-white">67%</div>
                      <div className="text-sm text-slate-400">Avg Daily Utilization</div>
                    </div>

                  </div>
                </CardContent>
              </Card>

              {/* Utility Costs */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-cyan-400" />
                    <span>Utility Costs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="text-center p-4 bg-slate-700 rounded-lg">
                      <div className="text-3xl font-bold text-yellow-400 mb-1">$1,243</div>
                      <div className="text-sm text-slate-400">This Month</div>
                      <div className="text-xs text-red-400 mt-1">+8% vs last month</div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Electricity</span>
                        <span className="text-white">$847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Water</span>
                        <span className="text-white">$267</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Gas</span>
                        <span className="text-white">$129</span>
                      </div>
                    </div>

                    <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                      <div className="text-cyan-400 font-medium text-sm mb-1">AI Optimization</div>
                      <div className="text-xs text-slate-300">Potential 15% reduction through schedule optimization</div>
                    </div>

                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          <TabsContent value="maintenance" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Equipment Status */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-cyan-400" />
                    <span>Equipment Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    {/* Equipment List with AI Diagnostics */}
                    <div className="space-y-3">
                      <div className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <span className="text-white font-medium">Dexter T-450 #1</span>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Optimal</Badge>
                        </div>
                        <div className="text-sm text-slate-400">Last maintenance: 2 weeks ago</div>
                        <div className="text-sm text-slate-400">Next service: 4 weeks</div>
                      </div>

                      <div className="p-4 bg-slate-700 rounded-lg border border-yellow-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                            <span className="text-white font-medium">Dexter T-450 #2</span>
                          </div>
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Warning</Badge>
                        </div>
                        <div className="text-sm text-yellow-400 mb-1">Belt tension 15% below optimal</div>
                        <div className="text-sm text-slate-400">Recommend adjustment within 2 weeks</div>
                        <div className="text-xs text-slate-500 mt-2">AI Confidence: 87%</div>
                      </div>

                      <div className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <span className="text-white font-medium">Dexter T-75 #1</span>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Optimal</Badge>
                        </div>
                        <div className="text-sm text-slate-400">Last maintenance: 1 week ago</div>
                        <div className="text-sm text-slate-400">Next service: 5 weeks</div>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

              {/* AI Diagnostics */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    <span>AI Maintenance Predictions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Brain className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-400 font-medium">Predictive Analysis</span>
                      </div>
                      <p className="text-sm text-slate-300 mb-2">T-450 #2 belt replacement needed in 10-14 days based on vibration patterns.</p>
                      <div className="text-xs text-slate-400">Confidence: 87% • Cost avoidance: $320</div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 font-medium">Optimization</span>
                      </div>
                      <p className="text-sm text-slate-300 mb-2">T-75 dryer efficiency can be improved 8% through filter cleaning schedule adjustment.</p>
                      <div className="text-xs text-slate-400">Confidence: 94% • Savings: $45/month</div>
                    </div>

                    <div className="text-center p-4 bg-slate-700 rounded-lg">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">$3,200</div>
                      <div className="text-sm text-slate-400">Avg Cost Per Service Call</div>
                      <div className="text-xs text-green-400 mt-1">AI prevents 85% of emergency calls</div>
                    </div>

                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}