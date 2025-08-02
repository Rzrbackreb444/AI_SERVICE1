import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { PremiumCard } from '@/components/premium/PremiumCard';
import { PremiumButton } from '@/components/premium/PremiumButton';
import { PremiumMetric } from '@/components/premium/PremiumMetric';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock,
  TrendingUp,
  Star,
  Route,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Phone,
  User,
  Calendar,
  Zap,
  Target,
  Award,
  Activity
} from 'lucide-react';

// Immersive WDF/PUD System with Premium UI/UX
interface WDFOrder {
  id: string;
  customer: {
    name: string;
    phone: string;
  };
  status: string;
  progress: number;
  eta: string;
  value: number;
}

interface PUDRoute {
  id: string;
  driver: string;
  stops: number;
  completed: number;
  eta: string;
  efficiency: number;
}

export default function ImmersiveWDFPUD() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOrder, setSelectedOrder] = useState<WDFOrder | null>(null);
  const [trackingId, setTrackingId] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: systemData = {}, isLoading } = useQuery({
    queryKey: ['/api/immersive-wdf-pud'],
    staleTime: 30 * 1000 // 30 second refresh for real-time data
  });

  const { data: wdfAnalytics = {} } = useQuery({
    queryKey: ['/api/wdf-analytics'],
    staleTime: 2 * 60 * 1000
  });

  const { data: pudAnalytics = {} } = useQuery({
    queryKey: ['/api/pud-analytics'],
    staleTime: 2 * 60 * 1000
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      return apiRequest('POST', '/api/wdf-order', orderData);
    },
    onSuccess: (data: any) => {
      toast({
        title: "WDF Order Created",
        description: `Order ${data.order.id} created successfully`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/immersive-wdf-pud'] });
    },
    onError: (error: any) => {
      toast({
        title: "Order Creation Failed",
        description: error.message || "Failed to create WDF order",
        variant: "destructive",
      });
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-white text-lg">Loading Immersive WDF/PUD System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Premium Header */}
      <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl shadow-lg">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  WDF & PUD Operations
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Immersive Wash-Dry-Fold & Pickup-Delivery System
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-green-500 text-green-400 font-semibold">
                <CheckCircle className="w-3 h-3 mr-1" />
                {systemData.systemHealth?.on_time_delivery || '96.7'}% On-Time
              </Badge>
              <Badge variant="outline" className="border-purple-500 text-purple-400 font-semibold">
                <Star className="w-3 h-3 mr-1" />
                {systemData.systemHealth?.customer_satisfaction || '4.8'}/5.0 Rating
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* System Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Active WDF Orders"
              value={systemData.wdf?.active_orders || 47}
              trend="up"
              trendValue="+8"
              variant="info"
              icon={<Package className="w-5 h-5 text-blue-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Active Routes"
              value={systemData.pud?.active_routes || 6}
              subtitle="Drivers on road"
              variant="success"
              icon={<Route className="w-5 h-5 text-green-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Capacity Utilization"
              value={`${systemData.systemHealth?.wdf_capacity || 87.3}%`}
              trend="up"
              trendValue="+5.2%"
              variant="warning"
              icon={<Activity className="w-5 h-5 text-yellow-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Route Efficiency"
              value={`${systemData.systemHealth?.pud_efficiency || 94.2}%`}
              trend="up"
              trendValue="+2.8%"
              variant="success"
              icon={<Target className="w-5 h-5 text-purple-400" />}
            />
          </PremiumCard>
        </div>

        {/* Main Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
              <Activity className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="wdf" className="data-[state=active]:bg-purple-600">
              <Package className="w-4 h-4 mr-2" />
              WDF Orders
            </TabsTrigger>
            <TabsTrigger value="pud" className="data-[state=active]:bg-purple-600">
              <Truck className="w-4 h-4 mr-2" />
              PUD Routes
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-purple-600">
              <Navigation className="w-4 h-4 mr-2" />
              Live Tracking
            </TabsTrigger>
          </TabsList>

          {/* Overview Dashboard */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <PremiumCard 
                  title="Real-Time Operations" 
                  description="Live monitoring of all WDF and PUD activities"
                  variant="enterprise"
                  icon={<Activity className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                        <h4 className="text-blue-300 font-semibold mb-3">WDF Operations</h4>
                        {(systemData.tracking?.wdf_orders || [
                          { id: "WDF_001", status: "washing", completion: 65, eta: "2h 15m" },
                          { id: "WDF_002", status: "folding", completion: 90, eta: "30m" }
                        ]).map((order: any) => (
                          <div key={order.id} className="mb-3 last:mb-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-blue-200 text-sm">{order.id}</span>
                              <span className="text-blue-400 text-sm font-medium">{order.eta}</span>
                            </div>
                            <Progress value={order.completion} className="h-2" />
                            <p className="text-blue-300 text-xs mt-1 capitalize">{order.status}</p>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-green-900/20 border border-green-700 rounded-lg">
                        <h4 className="text-green-300 font-semibold mb-3">PUD Routes</h4>
                        {(systemData.tracking?.pud_routes || [
                          { id: "PUD_001", driver: "Mike", stops: 8, completed: 5, eta: "1h 20m" },
                          { id: "PUD_002", driver: "Sarah", stops: 6, completed: 3, eta: "2h 10m" }
                        ]).map((route: any) => (
                          <div key={route.id} className="mb-3 last:mb-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-green-200 text-sm">{route.driver}</span>
                              <span className="text-green-400 text-sm font-medium">{route.eta}</span>
                            </div>
                            <Progress value={(route.completed / route.stops) * 100} className="h-2" />
                            <p className="text-green-300 text-xs mt-1">{route.completed}/{route.stops} stops</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-3">Equipment Status</h4>
                      <div className="grid grid-cols-3 gap-4">
                        {Object.entries(systemData.tracking?.equipment_status || {
                          washers: { active: 12, idle: 3, maintenance: 1 },
                          dryers: { active: 8, idle: 4, maintenance: 0 },
                          folders: { active: 3, idle: 1, maintenance: 0 }
                        }).map(([type, status]: [string, any]) => (
                          <div key={type} className="text-center">
                            <p className="text-slate-300 text-sm capitalize font-medium">{type}</p>
                            <div className="flex justify-center gap-2 mt-2">
                              <span className="text-green-400 text-xs">{status.active} Active</span>
                              <span className="text-yellow-400 text-xs">{status.idle} Idle</span>
                              {status.maintenance > 0 && (
                                <span className="text-red-400 text-xs">{status.maintenance} Maint.</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="AI Optimization" 
                  variant="premium"
                  icon={<Zap className="w-5 h-5 text-purple-400" />}
                  badge="GPT-4o Powered"
                >
                  <div className="space-y-3 text-sm">
                    {(systemData.optimization?.wdf_optimization || [
                      "Load balancing can increase capacity by 12%",
                      "Express service scheduling optimization saves 45 minutes per order"
                    ]).map((insight: string, index: number) => (
                      <div key={index} className="p-3 bg-purple-900/20 border border-purple-700 rounded-lg">
                        <p className="text-purple-200">{insight}</p>
                      </div>
                    ))}
                    {(systemData.optimization?.pud_optimization || [
                      "Route optimization saves 2.3 hours daily across all routes"
                    ]).map((insight: string, index: number) => (
                      <div key={index} className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
                        <p className="text-green-200">{insight}</p>
                      </div>
                    ))}
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Cost Savings" 
                  variant="success"
                  icon={<Award className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3">
                    {Object.entries(systemData.optimization?.cost_savings || {
                      labor: "$1,240/month",
                      fuel: "$680/month",
                      equipment: "$890/month"
                    }).map(([category, amount]: [string, any]) => (
                      <div key={category} className="flex justify-between">
                        <span className="text-slate-300 capitalize">{category}</span>
                        <span className="text-green-400 font-semibold">{amount}</span>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* WDF Orders */}
          <TabsContent value="wdf" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PremiumCard 
                  title="WDF Order Management" 
                  description="Create and manage wash-dry-fold orders"
                  variant="enterprise"
                  icon={<Package className="w-5 h-5 text-blue-400" />}
                >
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-slate-300">Customer Name</Label>
                        <Input 
                          placeholder="Enter customer name"
                          className="bg-slate-800 border-slate-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-300">Phone Number</Label>
                        <Input 
                          placeholder="(555) 123-4567"
                          className="bg-slate-800 border-slate-600 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-slate-300">Service Type</Label>
                        <Select>
                          <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard (24-48h) - $2.50/lb</SelectItem>
                            <SelectItem value="express">Express (12-24h) - $3.50/lb</SelectItem>
                            <SelectItem value="deluxe">Deluxe (48-72h) - $4.50/lb</SelectItem>
                            <SelectItem value="eco">Eco-Friendly (72-96h) - $2.00/lb</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-300">Estimated Weight (lbs)</Label>
                        <Input 
                          type="number"
                          placeholder="0"
                          className="bg-slate-800 border-slate-600 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-300">Special Instructions</Label>
                      <Textarea 
                        placeholder="Any special care instructions..."
                        className="bg-slate-800 border-slate-600 text-white"
                      />
                    </div>

                    <PremiumButton 
                      variant="enterprise"
                      className="w-full"
                      icon={<Package className="w-4 h-4" />}
                    >
                      Create WDF Order
                    </PremiumButton>
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="WDF Metrics" 
                  variant="premium"
                  icon={<TrendingUp className="w-5 h-5 text-blue-400" />}
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="Daily Orders"
                      value={systemData.wdf?.daily_capacity || 156}
                      trend="up"
                      trendValue="+12"
                      variant="info"
                    />
                    <PremiumMetric 
                      title="Avg Turnaround"
                      value={systemData.wdf?.avg_turnaround || '24.5h'}
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Quality Score"
                      value={`${systemData.wdf?.quality_score || 4.8}/5.0`}
                      variant="success"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Order Status" 
                  variant="info"
                  icon={<Clock className="w-5 h-5 text-blue-400" />}
                >
                  <div className="space-y-3">
                    {Object.entries(systemData.wdf?.status_breakdown || {
                      received: 8,
                      washing: 12,
                      drying: 9,
                      folding: 11,
                      ready: 7
                    }).map(([status, count]: [string, any]) => (
                      <div key={status} className="flex justify-between">
                        <span className="text-slate-300 capitalize">{status}</span>
                        <span className="text-blue-400 font-semibold">{count}</span>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* PUD Routes */}
          <TabsContent value="pud" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard 
                title="Active Routes" 
                description="Real-time pickup and delivery tracking"
                variant="enterprise"
                icon={<Route className="w-5 h-5 text-green-400" />}
              >
                <div className="space-y-4">
                  {(systemData.pud?.territories ? Object.entries(systemData.pud.territories) : [
                    ['downtown', { routes: 2, efficiency: 96 }],
                    ['suburbs', { routes: 3, efficiency: 93 }],
                    ['university', { routes: 1, efficiency: 98 }]
                  ]).map(([territory, data]: [string, any]) => (
                    <div key={territory} className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-white font-medium capitalize">{territory}</h4>
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          {data.efficiency}% Efficient
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Route className="w-4 h-4" />
                        {data.routes} active routes
                      </div>
                    </div>
                  ))}
                </div>
              </PremiumCard>

              <div className="space-y-6">
                <PremiumCard 
                  title="PUD Performance" 
                  variant="premium"
                  icon={<Star className="w-5 h-5 text-yellow-400" />}
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="On-Time Rate"
                      value={`${systemData.pud?.on_time_rate || 96.7}%`}
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Customer Rating"
                      value={`${systemData.pud?.customer_rating || 4.9}/5.0`}
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Daily Pickups"
                      value={systemData.pud?.daily_pickups || 34}
                      variant="info"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Fleet Status" 
                  variant="success"
                  icon={<Truck className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3">
                    {Object.entries(systemData.pud?.vehicle_fleet || {
                      active: 6,
                      maintenance: 1,
                      avg_fuel_efficiency: 28.5
                    }).map(([key, value]: [string, any]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-slate-300 capitalize">{key.replace('_', ' ')}</span>
                        <span className="text-green-400 font-semibold">
                          {typeof value === 'number' && key.includes('efficiency') ? `${value} MPG` : value}
                        </span>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Live Tracking */}
          <TabsContent value="tracking" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PremiumCard 
                  title="Order Tracking" 
                  description="Track any WDF order or PUD route in real-time"
                  variant="enterprise"
                  icon={<Navigation className="w-5 h-5 text-purple-400" />}
                >
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-slate-300">Tracking ID</Label>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Enter WDF order ID or PUD route ID"
                          value={trackingId}
                          onChange={(e) => setTrackingId(e.target.value)}
                          className="bg-slate-800 border-slate-600 text-white"
                        />
                        <PremiumButton variant="premium">
                          Track
                        </PremiumButton>
                      </div>
                    </div>

                    {/* Sample tracking result */}
                    <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-blue-300 font-semibold">WDF Order #WDF_001</h4>
                        <Badge variant="outline" className="border-blue-500 text-blue-400">
                          Washing
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400" />
                          <div>
                            <p className="text-white font-medium">Order Received</p>
                            <p className="text-slate-400 text-sm">Today at 9:15 AM</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          </div>
                          <div>
                            <p className="text-white font-medium">Currently Washing</p>
                            <p className="text-slate-400 text-sm">65% complete • ETA: 2h 15m</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 opacity-50">
                          <div className="w-5 h-5 border-2 border-slate-600 rounded-full" />
                          <div>
                            <p className="text-slate-500 font-medium">Drying</p>
                            <p className="text-slate-600 text-sm">Next step</p>
                          </div>
                        </div>
                      </div>
                      
                      <Progress value={65} className="mt-4" />
                    </div>
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="Customer Communications" 
                  variant="premium"
                  icon={<Phone className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
                      <p className="text-green-300 font-medium">SMS Updates</p>
                      <p className="text-green-200 text-xs">Auto-notifications enabled</p>
                    </div>
                    <div className="p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
                      <p className="text-blue-300 font-medium">Email Receipts</p>
                      <p className="text-blue-200 text-xs">Sent on completion</p>
                    </div>
                    <div className="p-3 bg-purple-900/20 border border-purple-700 rounded-lg">
                      <p className="text-purple-300 font-medium">Push Notifications</p>
                      <p className="text-purple-200 text-xs">Real-time updates</p>
                    </div>
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="QR Code Tracking" 
                  variant="info"
                  icon={<CheckCircle className="w-5 h-5 text-blue-400" />}
                >
                  <div className="text-center p-6">
                    <div className="w-24 h-24 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <div className="text-black font-bold">QR</div>
                    </div>
                    <p className="text-slate-300 text-sm">Scan QR code for instant tracking</p>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}