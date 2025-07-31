import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Activity, 
  AlertTriangle, 
  BarChart3, 
  Brain, 
  Calendar, 
  CheckCircle, 
  DollarSign, 
  Settings, 
  TrendingUp, 
  Users, 
  Zap,
  Wrench,
  MapPin,
  Clock,
  Target,
  Shield,
  Phone
} from 'lucide-react';

export default function EnterpriseLaundrySuite() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedLocation, setSelectedLocation] = useState('main');
  const [activeAlerts, setActiveAlerts] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time equipment data
  const equipmentData = {
    washers: [
      { id: 'W001', model: 'Dexter T-450', status: 'running', cycle: 'Heavy Cotton', timeLeft: '12:34', efficiency: 94, revenue: 2847.50 },
      { id: 'W002', model: 'Continental EH040', status: 'maintenance', cycle: 'N/A', timeLeft: 'Service Required', efficiency: 0, revenue: 0 },
      { id: 'W003', model: 'Alliance LRA18', status: 'idle', cycle: 'Ready', timeLeft: 'Available', efficiency: 89, revenue: 1923.75 },
      { id: 'W004', model: 'Dexter T-600', status: 'running', cycle: 'Delicate', timeLeft: '8:45', efficiency: 91, revenue: 3122.25 }
    ],
    dryers: [
      { id: 'D001', model: 'Dexter DX3', status: 'running', cycle: 'High Heat', timeLeft: '15:22', efficiency: 88, revenue: 1654.00 },
      { id: 'D002', model: 'Continental CD30', status: 'running', cycle: 'Medium Heat', timeLeft: '9:17', efficiency: 92, revenue: 2341.50 },
      { id: 'D003', model: 'Alliance ADG330', status: 'error', cycle: 'Error Code 23', timeLeft: 'Call Service', efficiency: 0, revenue: 0 }
    ]
  };

  const businessMetrics = {
    todayRevenue: 4847.25,
    weeklyRevenue: 28945.75,
    monthlyRevenue: 124567.50,
    customerCount: 1247,
    avgTicket: 8.75,
    peakHours: '2:00 PM - 6:00 PM',
    occupancyRate: 78,
    equipmentUtilization: 84
  };

  const predictiveAlerts = [
    { equipment: 'Washer W002', issue: 'Belt replacement needed', confidence: 94, impact: '$2,400 lost revenue', timeframe: '3-5 days' },
    { equipment: 'Dryer D003', issue: 'Heating element failure', confidence: 87, impact: '$1,800 lost revenue', timeframe: '1-2 days' },
    { equipment: 'Water System', issue: 'Filter replacement due', confidence: 71, impact: '$450 efficiency loss', timeframe: '7-10 days' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Enterprise Header */}
      <div className="bg-slate-800/90 backdrop-blur-sm border-b border-cyan-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg shadow-lg">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    AlphAIOmegAI INDUSTRIAL
                  </h1>
                  <p className="text-cyan-400 text-sm">Enterprise Laundry Operations Suite • Ready for Immediate Deployment</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 font-mono">
                PRODUCTION READY
              </Badge>
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 font-mono">
                {currentTime.toLocaleTimeString()}
              </Badge>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700">
                Emergency Contact: (479) 883-4314
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-slate-800/50 border border-cyan-500/30">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              Equipment Monitor
            </TabsTrigger>
            <TabsTrigger value="pos" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              POS System
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              Business Analytics
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              Predictive Maintenance
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              Customer Management
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-400 text-sm font-medium">Today's Revenue</p>
                      <p className="text-3xl font-bold text-white">${businessMetrics.todayRevenue.toLocaleString()}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-400 text-sm font-medium">Active Customers</p>
                      <p className="text-3xl font-bold text-white">{businessMetrics.customerCount}</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-400 text-sm font-medium">Equipment Uptime</p>
                      <p className="text-3xl font-bold text-white">{businessMetrics.equipmentUtilization}%</p>
                    </div>
                    <Activity className="h-8 w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border-orange-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-400 text-sm font-medium">Active Alerts</p>
                      <p className="text-3xl font-bold text-white">{activeAlerts}</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Equipment Status Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Wrench className="w-5 h-5 mr-2" />
                    Equipment Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[...equipmentData.washers, ...equipmentData.dryers].map((equipment) => (
                      <div key={equipment.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            equipment.status === 'running' ? 'bg-green-400 animate-pulse' :
                            equipment.status === 'idle' ? 'bg-yellow-400' :
                            equipment.status === 'maintenance' ? 'bg-orange-400' :
                            'bg-red-400 animate-pulse'
                          }`} />
                          <div>
                            <p className="text-white font-medium">{equipment.id} - {equipment.model}</p>
                            <p className="text-gray-400 text-sm">{equipment.cycle} • {equipment.timeLeft}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{equipment.efficiency}%</p>
                          <p className="text-gray-400 text-sm">${equipment.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    AI Predictive Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {predictiveAlerts.map((alert, index) => (
                      <div key={index} className="p-4 bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-500/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-white font-medium">{alert.equipment}</p>
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            {alert.confidence}% Confidence
                          </Badge>
                        </div>
                        <p className="text-red-400 text-sm mb-1">{alert.issue}</p>
                        <p className="text-orange-400 text-xs">{alert.impact} • {alert.timeframe}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Equipment Monitor Tab */}
          <TabsContent value="equipment" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[...equipmentData.washers, ...equipmentData.dryers].map((equipment) => (
                <Card key={equipment.id} className="bg-slate-800/50 border-cyan-500/30">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center justify-between">
                      {equipment.id} - {equipment.model}
                      <div className={`w-4 h-4 rounded-full ${
                        equipment.status === 'running' ? 'bg-green-400 animate-pulse' :
                        equipment.status === 'idle' ? 'bg-yellow-400' :
                        equipment.status === 'maintenance' ? 'bg-orange-400' :
                        'bg-red-400 animate-pulse'
                      }`} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <span className="text-white capitalize">{equipment.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Current Cycle:</span>
                        <span className="text-white">{equipment.cycle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Time Remaining:</span>
                        <span className="text-white">{equipment.timeLeft}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Efficiency:</span>
                        <span className="text-white">{equipment.efficiency}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Revenue Generated:</span>
                        <span className="text-white">${equipment.revenue.toLocaleString()}</span>
                      </div>
                      {equipment.status === 'maintenance' || equipment.status === 'error' ? (
                        <Button className="w-full bg-red-500 hover:bg-red-600 mt-4">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Service: (479) 883-4314
                        </Button>
                      ) : (
                        <Button className="w-full bg-cyan-500 hover:bg-cyan-600 mt-4">
                          View Diagnostics
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* POS System Tab */}
          <TabsContent value="pos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Quick Sale Terminal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button className="h-20 bg-blue-500 hover:bg-blue-600 text-lg">
                        Wash & Fold
                        <br />
                        <span className="text-sm">$2.50/lb</span>
                      </Button>
                      <Button className="h-20 bg-green-500 hover:bg-green-600 text-lg">
                        Dry Cleaning
                        <br />
                        <span className="text-sm">$8.99/item</span>
                      </Button>
                      <Button className="h-20 bg-purple-500 hover:bg-purple-600 text-lg">
                        Comforter
                        <br />
                        <span className="text-sm">$15.99</span>
                      </Button>
                      <Button className="h-20 bg-orange-500 hover:bg-orange-600 text-lg">
                        Alterations
                        <br />
                        <span className="text-sm">$12.99+</span>
                      </Button>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-white font-medium">Current Transaction: $0.00</p>
                      <Button className="w-full mt-4 bg-green-500 hover:bg-green-600">
                        Process Payment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Today's Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Transactions:</span>
                      <span className="text-white font-medium">247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Gross Revenue:</span>
                      <span className="text-white font-medium">${businessMetrics.todayRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Average Ticket:</span>
                      <span className="text-white font-medium">${businessMetrics.avgTicket}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Peak Hours:</span>
                      <span className="text-white font-medium">{businessMetrics.peakHours}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Business Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Revenue Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm">Today</p>
                      <p className="text-2xl font-bold text-white">${businessMetrics.todayRevenue.toLocaleString()}</p>
                      <p className="text-green-400 text-sm">+12.3% vs yesterday</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">This Week</p>
                      <p className="text-2xl font-bold text-white">${businessMetrics.weeklyRevenue.toLocaleString()}</p>
                      <p className="text-green-400 text-sm">+8.7% vs last week</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">This Month</p>
                      <p className="text-2xl font-bold text-white">${businessMetrics.monthlyRevenue.toLocaleString()}</p>
                      <p className="text-green-400 text-sm">+15.2% vs last month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Operational Efficiency</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm">Equipment Utilization</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-green-400 h-2 rounded-full" style={{ width: `${businessMetrics.equipmentUtilization}%` }} />
                        </div>
                        <span className="text-white font-medium">{businessMetrics.equipmentUtilization}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Occupancy Rate</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${businessMetrics.occupancyRate}%` }} />
                        </div>
                        <span className="text-white font-medium">{businessMetrics.occupancyRate}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">AI Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                      <p className="text-green-400 text-sm font-medium">Optimization Opportunity</p>
                      <p className="text-white text-sm">Peak hours revenue +$247 with dynamic pricing</p>
                    </div>
                    <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                      <p className="text-blue-400 text-sm font-medium">Customer Insight</p>
                      <p className="text-white text-sm">23% increase in loyalty program signups</p>
                    </div>
                    <div className="p-3 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                      <p className="text-purple-400 text-sm font-medium">Equipment Insight</p>
                      <p className="text-white text-sm">Washer W001 performing 6% above baseline</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Predictive Maintenance Tab */}
          <TabsContent value="maintenance" className="space-y-6">
            <Card className="bg-slate-800/50 border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  AI Predictive Maintenance Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-white font-medium">Immediate Attention Required</h3>
                    {predictiveAlerts.map((alert, index) => (
                      <div key={index} className="p-4 bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-500/30 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-medium">{alert.equipment}</h4>
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            {alert.confidence}% Confidence
                          </Badge>
                        </div>
                        <p className="text-red-400 mb-2">{alert.issue}</p>
                        <p className="text-orange-400 text-sm mb-3">{alert.impact}</p>
                        <p className="text-gray-300 text-sm mb-3">Expected timeframe: {alert.timeframe}</p>
                        <div className="flex space-x-2">
                          <Button size="sm" className="bg-red-500 hover:bg-red-600">
                            <Phone className="w-4 h-4 mr-2" />
                            Call Service
                          </Button>
                          <Button size="sm" variant="outline" className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20">
                            Schedule Maintenance
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-white font-medium">Preventive Maintenance Schedule</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-white">Filter Replacement - All Units</span>
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Due in 5 days</Badge>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-white">Belt Inspection - Dryers</span>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-white">Deep Clean - Washer W003</span>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Scheduled</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customer Management Tab */}
          <TabsContent value="customers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Customer Database</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Input placeholder="Search customers..." className="bg-slate-700/50 border-cyan-500/30 text-white" />
                    <div className="space-y-3">
                      {[
                        { name: 'John Smith', email: 'john@email.com', visits: 23, spent: 245.50, status: 'VIP' },
                        { name: 'Sarah Johnson', email: 'sarah@email.com', visits: 12, spent: 89.25, status: 'Regular' },
                        { name: 'Mike Davis', email: 'mike@email.com', visits: 8, spent: 156.75, status: 'Regular' },
                        { name: 'Lisa Wilson', email: 'lisa@email.com', visits: 45, spent: 892.50, status: 'VIP' }
                      ].map((customer, index) => (
                        <div key={index} className="p-3 bg-slate-700/30 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white font-medium">{customer.name}</p>
                              <p className="text-gray-400 text-sm">{customer.email}</p>
                            </div>
                            <div className="text-right">
                              <Badge className={customer.status === 'VIP' ? 'bg-gold-500/20 text-yellow-400 border-yellow-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'}>
                                {customer.status}
                              </Badge>
                              <p className="text-white text-sm">{customer.visits} visits</p>
                              <p className="text-gray-400 text-sm">${customer.spent}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Loyalty Program</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg">
                      <h3 className="text-white font-medium mb-2">Active Promotions</h3>
                      <div className="space-y-2">
                        <p className="text-purple-400 text-sm">• 10th wash free program</p>
                        <p className="text-purple-400 text-sm">• Refer a friend - $5 credit</p>
                        <p className="text-purple-400 text-sm">• Weekend special - 20% off dry cleaning</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                        <p className="text-2xl font-bold text-white">342</p>
                        <p className="text-gray-400 text-sm">Active Members</p>
                      </div>
                      <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                        <p className="text-2xl font-bold text-white">$12,847</p>
                        <p className="text-gray-400 text-sm">Credits Redeemed</p>
                      </div>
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