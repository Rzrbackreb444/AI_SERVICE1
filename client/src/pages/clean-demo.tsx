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
      {/* Clean Simple Header with Navigation */}
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-3">
              <div className="bg-cyan-500 p-2 rounded">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  AlphAIOmegAI Industrial
                </h1>
                <p className="text-slate-400 text-sm">Equipment Intelligence Platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <a href="/" className="text-cyan-400 hover:text-cyan-300 px-2 py-1 rounded">Main Platform</a>
                <a href="/service-guy-ai" className="text-slate-400 hover:text-cyan-300 px-2 py-1 rounded">Service Guy AI</a>
                <a href="/enterprise-demo" className="text-slate-400 hover:text-cyan-300 px-2 py-1 rounded">AAdvantage</a>
                <a href="/apply-funding" className="text-slate-400 hover:text-cyan-300 px-2 py-1 rounded">Apply Funding</a>
                <a href="/laundromat-financial-group" className="text-slate-400 hover:text-cyan-300 px-2 py-1 rounded">Financial Group</a>
              </div>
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

            </div>
          </TabsContent>

          <TabsContent value="pos" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Current Transaction */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-cyan-400" />
                    <span>Current Transaction</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded">
                      <span className="text-slate-300">Wash & Fold (15 lbs)</span>
                      <span className="text-white font-medium">$18.75</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded">
                      <span className="text-slate-300">Fabric Softener</span>
                      <span className="text-white font-medium">$2.50</span>
                    </div>
                    
                    <div className="border-t border-slate-600 pt-3">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span className="text-white">Total:</span>
                        <span className="text-cyan-400">$21.25</span>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                      Process Payment
                    </Button>
                    
                  </div>
                </CardContent>
              </Card>

              {/* Daily Sales */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    <span>Today's Sales</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400">$487.50</div>
                      <div className="text-sm text-slate-400">Total Revenue</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-700 rounded">
                        <div className="text-xl font-bold text-white">23</div>
                        <div className="text-sm text-slate-400">Transactions</div>
                      </div>
                      <div className="text-center p-3 bg-slate-700 rounded">
                        <div className="text-xl font-bold text-white">$21.20</div>
                        <div className="text-sm text-slate-400">Avg Ticket</div>
                      </div>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          <TabsContent value="customers" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Customer Stats */}
              <div className="lg:col-span-1">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center space-x-2">
                      <Users className="w-5 h-5 text-cyan-400" />
                      <span>Customer Metrics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      
                      <div className="text-center">
                        <div className="text-2xl font-bold text-cyan-400">847</div>
                        <div className="text-sm text-slate-400">Total Customers</div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        <div className="text-center p-3 bg-slate-700 rounded">
                          <div className="text-lg font-bold text-green-400">127</div>
                          <div className="text-sm text-slate-400">Active This Month</div>
                        </div>
                        <div className="text-center p-3 bg-slate-700 rounded">
                          <div className="text-lg font-bold text-yellow-400">78%</div>
                          <div className="text-sm text-slate-400">Retention Rate</div>
                        </div>
                      </div>
                      
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Customers */}
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      
                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                        <div>
                          <div className="text-white font-medium">Sarah Johnson</div>
                          <div className="text-sm text-slate-400">Wash & Fold • 12 lbs</div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-medium">$15.00</div>
                          <div className="text-xs text-slate-400">2 hours ago</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                        <div>
                          <div className="text-white font-medium">Mike Chen</div>
                          <div className="text-sm text-slate-400">Self Service • 8 loads</div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-medium">$24.00</div>
                          <div className="text-xs text-slate-400">3 hours ago</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                        <div>
                          <div className="text-white font-medium">Lisa Rodriguez</div>
                          <div className="text-sm text-slate-400">Drop-off Service • 18 lbs</div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-medium">$27.00</div>
                          <div className="text-xs text-slate-400">5 hours ago</div>
                        </div>
                      </div>
                      
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Revenue Trends */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    <span>Revenue Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-slate-700 rounded">
                        <div className="text-2xl font-bold text-green-400">$12,847</div>
                        <div className="text-sm text-slate-400">This Month</div>
                        <div className="text-xs text-green-400 mt-1">+18% vs last month</div>
                      </div>
                      <div className="text-center p-4 bg-slate-700 rounded">
                        <div className="text-2xl font-bold text-cyan-400">$487</div>
                        <div className="text-sm text-slate-400">Daily Average</div>
                        <div className="text-xs text-cyan-400 mt-1">+12% vs last week</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Wash & Fold</span>
                        <span className="text-white">62%</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-2">
                        <div className="bg-green-400 h-2 rounded-full" style={{width: '62%'}}></div>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Self Service</span>
                        <span className="text-white">28%</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-2">
                        <div className="bg-cyan-400 h-2 rounded-full" style={{width: '28%'}}></div>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Drop-off</span>
                        <span className="text-white">10%</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-2">
                        <div className="bg-yellow-400 h-2 rounded-full" style={{width: '10%'}}></div>
                      </div>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>

              {/* Operational Insights */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                    <span>Business Intelligence</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-400 font-medium">Peak Hours</span>
                      </div>
                      <p className="text-sm text-slate-300">Busiest: 2-4 PM weekdays. Consider staff scheduling optimization.</p>
                    </div>
                    
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 font-medium">Revenue Opportunity</span>
                      </div>
                      <p className="text-sm text-slate-300">Wash & fold demand up 23%. Consider capacity expansion.</p>
                    </div>
                    
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                        <span className="text-yellow-400 font-medium">Efficiency Alert</span>
                      </div>
                      <p className="text-sm text-slate-300">Machine #2 cycle time 8% longer than optimal. Check for issues.</p>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          <TabsContent value="maintenance" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Maintenance Schedule */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                    <span>Scheduled Maintenance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    
                    <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                      <div>
                        <div className="text-white font-medium">T-450 #1 - Filter Clean</div>
                        <div className="text-sm text-slate-400">Weekly maintenance</div>
                      </div>
                      <div className="text-right">
                        <div className="text-cyan-400 font-medium">Tomorrow</div>
                        <div className="text-xs text-slate-400">9:00 AM</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                      <div>
                        <div className="text-white font-medium">T-75 #1 - Belt Inspection</div>
                        <div className="text-sm text-slate-400">Monthly check</div>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 font-medium">Jan 15</div>
                        <div className="text-xs text-slate-400">10:30 AM</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                      <div>
                        <div className="text-white font-medium">T-450 #2 - Belt Replacement</div>
                        <div className="text-sm text-slate-400">AI Recommended</div>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-400 font-medium">Within 2 weeks</div>
                        <div className="text-xs text-slate-400">Priority</div>
                      </div>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>

              {/* AI Maintenance Predictions */}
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