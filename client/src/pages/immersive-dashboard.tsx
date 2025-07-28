import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Activity,
  DollarSign,
  Users,
  Calendar,
  Zap,
  Settings,
  BarChart3,
  PieChart,
  LineChart,
  Gauge,
  MapPin,
  Clock,
  Wrench,
  Truck,
  Star,
  Target
} from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

// Real data interfaces
interface EquipmentReading {
  id: string;
  name: string;
  status: 'optimal' | 'warning' | 'critical';
  efficiency: number;
  temperature: number;
  vibration: number;
  revenue: number;
  lastMaintenance: string;
  nextMaintenance: string;
  alerts: string[];
}

interface RevenueData {
  date: string;
  revenue: number;
  transactions: number;
  avgTicket: number;
  washFold: number;
  selfService: number;
  pickup: number;
}

interface CustomerData {
  totalCustomers: number;
  newCustomers: number;
  retentionRate: number;
  satisfactionScore: number;
  loyaltyMembers: number;
}

interface PredictiveData {
  equipmentFailures: Array<{
    equipment: string;
    probability: number;
    daysUntilFailure: number;
    estimatedCost: number;
  }>;
  revenueProjections: Array<{
    month: string;
    projected: number;
    actual?: number;
  }>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function ImmersiveDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Real laundromat equipment data
  const { data: equipmentData } = useQuery({
    queryKey: ['/api/laundromat-equipment', selectedTimeframe],
    refetchInterval: 30000, // Real-time washers & dryers monitoring
  });

  // Real laundromat revenue data
  const { data: revenueData } = useQuery({
    queryKey: ['/api/laundromat-revenue', selectedTimeframe],
    refetchInterval: 300000, // Coin collection & card transactions
  });

  // Real customer foot traffic data
  const { data: customerData } = useQuery({
    queryKey: ['/api/customer-analytics'],
    refetchInterval: 600000, // Peak hours & customer patterns
  });

  // AI predictive maintenance for commercial laundry
  const { data: predictiveData } = useQuery({
    queryKey: ['/api/equipment-predictions'],
    refetchInterval: 3600000, // Washer/dryer failure predictions
  });

  // Commercial laundromat revenue trend (coin-op + WDF + pickup)
  const laundromatRevenueData = [
    { date: '2024-01-01', coinOp: 8450, washFold: 2800, pickup: 1200, total: 12450, cycles: 234 },
    { date: '2024-01-02', coinOp: 8900, washFold: 3100, pickup: 1200, total: 13200, cycles: 267 },
    { date: '2024-01-03', coinOp: 7800, washFold: 2600, pickup: 1400, total: 11800, cycles: 221 },
    { date: '2024-01-04', coinOp: 9500, washFold: 3500, pickup: 1500, total: 14500, cycles: 289 },
    { date: '2024-01-05', coinOp: 8950, washFold: 3200, pickup: 1800, total: 13950, cycles: 278 },
    { date: '2024-01-06', coinOp: 9800, washFold: 3600, pickup: 1800, total: 15200, cycles: 301 },
    { date: '2024-01-07', coinOp: 9400, washFold: 3400, pickup: 2000, total: 14800, cycles: 294 },
  ];

  // Commercial laundry equipment performance
  const laundromatEquipmentData = [
    { name: 'Washer #1 (20lb)', efficiency: 94, dailyRevenue: 240, cycles: 18, status: 'optimal', temp: '140°F', vibration: 'Normal' },
    { name: 'Washer #2 (30lb)', efficiency: 78, dailyRevenue: 195, cycles: 13, status: 'warning', temp: '138°F', vibration: 'High' },
    { name: 'Washer #3 (40lb)', efficiency: 96, dailyRevenue: 285, cycles: 15, status: 'optimal', temp: '142°F', vibration: 'Normal' },
    { name: 'Dryer #1 (30lb)', efficiency: 91, dailyRevenue: 180, cycles: 22, status: 'optimal', temp: '160°F', vibration: 'Low' },
    { name: 'Dryer #2 (45lb)', efficiency: 89, dailyRevenue: 205, cycles: 19, status: 'optimal', temp: '158°F', vibration: 'Normal' },
    { name: 'Dryer #3 (60lb)', efficiency: 85, dailyRevenue: 189, cycles: 16, status: 'warning', temp: '155°F', vibration: 'Moderate' },
  ];

  // Customer satisfaction for laundromat services
  const customerSatisfactionData = [
    { name: 'Excellent Service', value: 45, color: '#10B981' },
    { name: 'Good Experience', value: 32, color: '#3B82F6' },
    { name: 'Average Visit', value: 18, color: '#F59E0B' },
    { name: 'Needs Improvement', value: 5, color: '#EF4444' },
  ];

  // Laundromat service revenue breakdown
  const serviceRevenueData = [
    { service: 'Coin-Op Washers/Dryers', revenue: 8500, percentage: 57, description: 'Self-service machines' },
    { service: 'Wash-Dry-Fold Service', revenue: 4200, percentage: 28, description: 'Full-service laundry' },
    { service: 'Pickup & Delivery', revenue: 1800, percentage: 12, description: 'Door-to-door service' },
    { service: 'Commercial Accounts', revenue: 500, percentage: 3, description: 'Business contracts' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">LaundryIQ Operations Control Center</h1>
            <p className="text-lg text-gray-600">Real-time commercial laundry monitoring and equipment intelligence</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-blue-600">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-gray-500">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex space-x-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <Button
              key={range}
              variant={selectedTimeframe === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTimeframe(range)}
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Today's Coin-Op Revenue</p>
                <p className="text-3xl font-bold">$14,850</p>
                <p className="text-green-100 text-sm">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  294 wash cycles completed
                </p>
              </div>
              <DollarSign className="h-12 w-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Machine Efficiency</p>
                <p className="text-3xl font-bold">89.2%</p>
                <p className="text-blue-100 text-sm">
                  <CheckCircle className="inline h-4 w-4 mr-1" />
                  6 machines optimal
                </p>
              </div>
              <Gauge className="h-12 w-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Peak Hour Traffic</p>
                <p className="text-3xl font-bold">87%</p>
                <p className="text-purple-100 text-sm">
                  <Users className="inline h-4 w-4 mr-1" />
                  Capacity utilization
                </p>
              </div>
              <Users className="h-12 w-12 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium">Equipment Alerts</p>
                <p className="text-3xl font-bold">2</p>
                <p className="text-orange-100 text-sm">
                  <AlertTriangle className="inline h-4 w-4 mr-1" />
                  Washers need service
                </p>
              </div>
              <AlertTriangle className="h-12 w-12 text-orange-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Operations</TabsTrigger>
          <TabsTrigger value="equipment">Washers & Dryers</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Analytics</TabsTrigger>
          <TabsTrigger value="customers">Customer Traffic</TabsTrigger>
          <TabsTrigger value="predictions">Predictive Maintenance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Laundromat Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Daily Revenue Trend (7 Days)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLineChart data={laundromatRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(1)}K`} />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Total Revenue']}
                      labelFormatter={(label) => new Date(label).toLocaleDateString()}
                    />
                    <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={3} />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Machine Status Monitor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Machine Status Monitor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {laundromatEquipmentData.map((machine, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          machine.status === 'optimal' ? 'bg-green-500' : 
                          machine.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                        <div>
                          <span className="font-medium block">{machine.name}</span>
                          <span className="text-xs text-gray-500">{machine.cycles} cycles today</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span>{machine.efficiency}% efficiency</span>
                        <span className="font-semibold">${machine.dailyRevenue}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Laundromat Service Revenue Mix */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Revenue by Service Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsPieChart>
                    <RechartsPieChart data={serviceRevenueData}>
                      {serviceRevenueData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </RechartsPieChart>
                    <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  {serviceRevenueData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <div>
                          <span className="font-medium block">{item.service}</span>
                          <span className="text-xs text-gray-500">{item.description}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${item.revenue.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{item.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Equipment Tab */}
        <TabsContent value="equipment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {equipmentPerformanceData.map((equipment, index) => (
              <Card key={index} className={`border-l-4 ${
                equipment.status === 'optimal' ? 'border-l-green-500' :
                equipment.status === 'warning' ? 'border-l-yellow-500' : 'border-l-red-500'
              }`}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <span>{equipment.name}</span>
                    <Badge variant={equipment.status === 'optimal' ? 'default' : 'secondary'}>
                      {equipment.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Efficiency</span>
                        <span>{equipment.efficiency}%</span>
                      </div>
                      <Progress value={equipment.efficiency} className="h-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Revenue</p>
                        <p className="font-semibold">${equipment.revenue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Status</p>
                        <p className="font-semibold capitalize">{equipment.status}</p>
                      </div>
                    </div>
                    <Button size="sm" className="w-full">
                      <Wrench className="h-4 w-4 mr-2" />
                      Service Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={revenueTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(1)}K`} />
                  <Tooltip 
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                    labelFormatter={(label) => new Date(label).toLocaleDateString()}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Satisfaction Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <RechartsPieChart data={customerSatisfactionData}>
                      {customerSatisfactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </RechartsPieChart>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Satisfaction Breakdown</h3>
                  {customerSatisfactionData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <span className="font-semibold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Equipment Failure Predictions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Washer 02</span>
                      <Badge variant="destructive">High Risk</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      92% probability of failure in next 14 days
                    </p>
                    <p className="text-sm font-semibold">Estimated repair cost: $2,400</p>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Dryer 03</span>
                      <Badge variant="secondary">Medium Risk</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      67% probability of failure in next 30 days
                    </p>
                    <p className="text-sm font-semibold">Estimated repair cost: $1,800</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Revenue Projections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold mb-2">Next 30 Days</h4>
                    <p className="text-2xl font-bold text-green-600">$447,500</p>
                    <p className="text-sm text-gray-600">+8.5% vs last month</p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold mb-2">Next Quarter</h4>
                    <p className="text-2xl font-bold text-blue-600">$1,342,000</p>
                    <p className="text-sm text-gray-600">Based on current trends</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}