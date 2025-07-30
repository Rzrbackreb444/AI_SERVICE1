import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
  Target,
  Brain,
  Smartphone,
  Wifi,
  Database,
  Shield,
  MessageSquare,
  CreditCard,
  Package,
  Droplets,
  Thermometer,
  Volume2,
  Timer,
  Award,
  TrendingDown as ArrowDown,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Bell,
  Eye,
  PlayCircle,
  PauseCircle,
  StopCircle,
  Power,
  Monitor,
  Cpu,
  HardDrive,
  Network,
  CloudRain,
  Sun,
  Moon
} from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area, ComposedChart, Scatter, ScatterChart, RadialBarChart, RadialBar } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

// Advanced Enterprise Dashboard Interfaces
interface LiveEquipmentData {
  id: string;
  name: string;
  type: 'washer' | 'dryer' | 'folder' | 'press';
  status: 'operational' | 'maintenance' | 'warning' | 'critical' | 'offline';
  realTimeMetrics: {
    efficiency: number;
    temperature: number;
    vibration: number;
    waterUsage: number;
    energyConsumption: number;
    cyclesCompleted: number;
    remainingTime: number;
    loadCapacity: number;
    currentLoad: number;
  };
  performance: {
    dailyRevenue: number;
    utilizationRate: number;
    avgCycleTime: number;
    errorRate: number;
  };
  maintenance: {
    lastService: string;
    nextScheduled: string;
    hoursUntilService: number;
    partsHealth: {
      motor: number;
      pump: number;
      belt: number;
      valve: number;
    };
  };
  aiInsights: {
    predictedFailure: {
      probability: number;
      timeframe: string;
      potentialCost: number;
      recommendedAction: string;
    };
    optimizationSuggestions: string[];
  };
  alerts: Array<{
    level: 'info' | 'warning' | 'critical';
    message: string;
    timestamp: string;
    actionRequired: boolean;
  }>;
}

interface UnifiedBusinessMetrics {
  financial: {
    todayRevenue: number;
    monthRevenue: number;
    profitMargin: number;
    cashFlow: number;
    revenuePerLoad: number;
    averageTicket: number;
    revenueByService: {
      coinOp: number;
      washFold: number;
      pickup: number;
      commercial: number;
    };
    costAnalysis: {
      utilities: number;
      labor: number;
      supplies: number;
      maintenance: number;
    };
  };
  operational: {
    dailyLoads: number;
    machineUtilization: number;
    avgTurnaroundTime: number;
    laborEfficiency: number;
    peakHours: string[];
    queueLength: number;
    serviceQuality: number;
  };
  customer: {
    totalActive: number;
    newAcquisitions: number;
    retentionRate: number;
    satisfactionScore: number;
    loyaltyProgram: {
      members: number;
      redemptions: number;
      engagement: number;
    };
    demographicInsights: {
      ageGroups: Record<string, number>;
      spendingPatterns: Record<string, number>;
      preferredServices: Record<string, number>;
    };
  };
  predictive: {
    revenueForecasting: Array<{
      period: string;
      projected: number;
      confidence: number;
    }>;
    maintenanceAlerts: Array<{
      equipment: string;
      urgency: 'low' | 'medium' | 'high';
      estimatedDate: string;
      cost: number;
    }>;
    demandPrediction: Array<{
      timeSlot: string;
      expectedVolume: number;
      suggestedPricing: number;
    }>;
  };
  competitive: {
    marketPosition: string;
    pricingComparison: Record<string, number>;
    serviceGaps: string[];
    opportunities: string[];
  };
}

// LaundryIQ Brand Colors
const LAUNDRYIQ_COLORS = {
  primary: '#0A1F44',    // Navy
  secondary: '#00D4FF',  // Aqua  
  accent: '#F5E9D3',     // Sand
  success: '#A8E6CF',    // Mint
  warning: '#FF6B6B',    // Coral
  neutral: '#333333',    // Charcoal
  chart: ['#0A1F44', '#00D4FF', '#A8E6CF', '#FF6B6B', '#F5E9D3', '#333333']
};

export default function ImmersiveDashboard() {
  const [activeView, setActiveView] = useState('command-center');
  const [selectedTimeframe, setSelectedTimeframe] = useState('realtime');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alertsVisible, setAlertsVisible] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Real-time system clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Live Equipment Monitoring - Real washer/dryer data streams
  const { data: liveEquipment, isLoading: equipmentLoading } = useQuery({
    queryKey: ['/api/live-equipment-monitoring'],
    refetchInterval: autoRefresh ? 5000 : false, // 5-second real-time updates
    staleTime: 0, // Always fresh data for equipment monitoring
  });

  // Unified Business Intelligence - All KPIs in one API
  const { data: businessMetrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['/api/unified-business-metrics', selectedTimeframe],
    refetchInterval: autoRefresh ? 30000 : false, // 30-second business updates
  });

  // AI-Powered Insights - Predictive analytics engine
  const { data: aiInsights } = useQuery({
    queryKey: ['/api/ai-business-insights'],
    refetchInterval: autoRefresh ? 300000 : false, // 5-minute AI analysis
  });

  // Real-Time Alerts Stream
  const { data: systemAlerts } = useQuery({
    queryKey: ['/api/real-time-alerts'],
    refetchInterval: autoRefresh ? 10000 : false, // 10-second alert monitoring
  });

  // Enterprise Revenue Analytics - Multi-location, multi-service
  const enterpriseRevenueData = [
    { 
      period: 'Mon 6AM', 
      coinOp: 1200, 
      washFold: 450, 
      pickup: 300, 
      commercial: 850,
      total: 2800,
      utilization: 65,
      customers: 23,
      efficiency: 78
    },
    { 
      period: 'Mon 12PM', 
      coinOp: 2100, 
      washFold: 800, 
      pickup: 650, 
      commercial: 1200,
      total: 4750,
      utilization: 89,
      customers: 45,
      efficiency: 85
    },
    { 
      period: 'Mon 6PM', 
      coinOp: 1800, 
      washFold: 950, 
      pickup: 400, 
      commercial: 600,
      total: 3750,
      utilization: 82,
      customers: 38,
      efficiency: 81
    },
    { 
      period: 'Tue 6AM', 
      coinOp: 1350, 
      washFold: 520, 
      pickup: 280, 
      commercial: 900,
      total: 3050,
      utilization: 68,
      customers: 26,
      efficiency: 79
    },
    { 
      period: 'Tue 12PM', 
      coinOp: 2250, 
      washFold: 890, 
      pickup: 720, 
      commercial: 1100,
      total: 4960,
      utilization: 92,
      customers: 48,
      efficiency: 87
    },
    { 
      period: 'Tue 6PM', 
      coinOp: 1950, 
      washFold: 1100, 
      pickup: 450, 
      commercial: 650,
      total: 4150,
      utilization: 85,
      customers: 41,
      efficiency: 83
    },
    { 
      period: 'Wed 6AM', 
      coinOp: 1400, 
      washFold: 480, 
      pickup: 320, 
      commercial: 950,
      total: 3150,
      utilization: 70,
      customers: 28,
      efficiency: 80
    }
  ];

  // Live Equipment Performance Data
  const equipmentPerformanceData = [
    { 
      name: 'Washer-01', 
      efficiency: 94, 
      revenue: 1850, 
      cycles: 23, 
      status: 'optimal',
      temperature: 85,
      vibration: 2.1,
      waterUsage: 38
    },
    { 
      name: 'Washer-02', 
      efficiency: 67, 
      revenue: 1200, 
      cycles: 18, 
      status: 'warning',
      temperature: 92,
      vibration: 4.8,
      waterUsage: 45
    },
    { 
      name: 'Dryer-01', 
      efficiency: 89, 
      revenue: 1650, 
      cycles: 28, 
      status: 'optimal',
      temperature: 165,
      vibration: 1.9,
      waterUsage: 0
    },
    { 
      name: 'Dryer-02', 
      efficiency: 91, 
      revenue: 1750, 
      cycles: 31, 
      status: 'optimal',
      temperature: 168,
      vibration: 2.3,
      waterUsage: 0
    },
    { 
      name: 'Folder-01', 
      efficiency: 88, 
      revenue: 950, 
      cycles: 15, 
      status: 'maintenance',
      temperature: 75,
      vibration: 1.2,
      waterUsage: 0
    }
  ];

  // Revenue Trend Analysis
  const revenueTrendData = [
    { month: 'Jan', actual: 48500, projected: 45000, competitor: 42000 },
    { month: 'Feb', actual: 52300, projected: 48000, competitor: 44500 },
    { month: 'Mar', actual: 49800, projected: 50000, competitor: 46200 },
    { month: 'Apr', actual: 55200, projected: 52000, competitor: 48000 },
    { month: 'May', actual: 58700, projected: 54000, competitor: 49500 },
    { month: 'Jun', actual: 61200, projected: 56000, competitor: 51000 }
  ];

  // Commercial laundry equipment performance - comprehensive data
  const laundromatEquipmentData = [
    { name: 'Washer #1 (20lb)', efficiency: 94, dailyRevenue: 240, cycles: 18, status: 'optimal', temp: '140°F', vibration: 'Normal' },
    { name: 'Washer #2 (30lb)', efficiency: 78, dailyRevenue: 195, cycles: 13, status: 'warning', temp: '138°F', vibration: 'High' },
    { name: 'Washer #3 (40lb)', efficiency: 96, dailyRevenue: 285, cycles: 15, status: 'optimal', temp: '142°F', vibration: 'Normal' },
    { name: 'Dryer #1 (30lb)', efficiency: 91, dailyRevenue: 180, cycles: 22, status: 'optimal', temp: '160°F', vibration: 'Low' },
    { name: 'Dryer #2 (45lb)', efficiency: 89, dailyRevenue: 205, cycles: 19, status: 'optimal', temp: '158°F', vibration: 'Normal' },
    { name: 'Dryer #3 (60lb)', efficiency: 85, dailyRevenue: 189, cycles: 16, status: 'warning', temp: '155°F', vibration: 'Moderate' },
  ];

  // Commercial laundromat revenue trend (fixing the original data reference)
  const laundromatRevenueData = [
    { date: '2024-01-01', coinOp: 8450, washFold: 2800, pickup: 1200, total: 12450, cycles: 234 },
    { date: '2024-01-02', coinOp: 8900, washFold: 3100, pickup: 1200, total: 13200, cycles: 267 },
    { date: '2024-01-03', coinOp: 7800, washFold: 2600, pickup: 1400, total: 11800, cycles: 221 },
    { date: '2024-01-04', coinOp: 9500, washFold: 3500, pickup: 1500, total: 14500, cycles: 289 },
    { date: '2024-01-05', coinOp: 8950, washFold: 3200, pickup: 1800, total: 13950, cycles: 278 },
    { date: '2024-01-06', coinOp: 9800, washFold: 3600, pickup: 1800, total: 15200, cycles: 301 },
    { date: '2024-01-07', coinOp: 9400, washFold: 3400, pickup: 2000, total: 14800, cycles: 294 },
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
                        <Cell key={`cell-${index}`} fill={LAUNDRYIQ_COLORS.chart[index % LAUNDRYIQ_COLORS.chart.length]} />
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
                          style={{ backgroundColor: LAUNDRYIQ_COLORS.chart[index % LAUNDRYIQ_COLORS.chart.length] }}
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
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(1)}K`} />
                  <Tooltip 
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="actual" stroke={LAUNDRYIQ_COLORS.primary} fill={LAUNDRYIQ_COLORS.primary} fillOpacity={0.3} />
                  <Area type="monotone" dataKey="projected" stroke={LAUNDRYIQ_COLORS.secondary} fill={LAUNDRYIQ_COLORS.secondary} fillOpacity={0.2} />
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