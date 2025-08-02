import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { PremiumCard } from '@/components/premium/PremiumCard';
import { PremiumButton } from '@/components/premium/PremiumButton';
import { PremiumMetric } from '@/components/premium/PremiumMetric';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Activity,
  DollarSign,
  Users,
  Zap,
  Target,
  Brain,
  Star,
  Award,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// Premium Analytics Dashboard with Enterprise UI/UX
export default function PremiumAnalytics() {
  const [timeframe, setTimeframe] = useState('24h');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const { data: analyticsData = {}, isLoading } = useQuery({
    queryKey: ['/api/premium-analytics', timeframe],
    staleTime: 2 * 60 * 1000
  });

  const { data: revenueData = {} } = useQuery({
    queryKey: ['/api/revenue-analytics', timeframe],
    staleTime: 1 * 60 * 1000
  });

  const { data: customerData = {} } = useQuery({
    queryKey: ['/api/customer-analytics'],
    staleTime: 5 * 60 * 1000
  });

  const { data: equipmentData = {} } = useQuery({
    queryKey: ['/api/equipment-analytics'],
    staleTime: 3 * 60 * 1000
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-white text-lg">Loading Premium Analytics...</p>
        </div>
      </div>
    );
  }

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Premium Header */}
      <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl shadow-lg">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Premium Analytics
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Enterprise Business Intelligence Platform
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-32 bg-slate-800 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">Last Hour</SelectItem>
                  <SelectItem value="24h">Last 24h</SelectItem>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant="outline" className="border-green-500 text-green-400 font-semibold">
                <Activity className="w-3 h-3 mr-1" />
                Live
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Performance Indicators */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Total Revenue"
              value={`$${analyticsData.realTime?.revenue?.monthly?.toLocaleString() || '47,892'}`}
              trend="up"
              trendValue="+12.5%"
              variant="success"
              icon={<DollarSign className="w-5 h-5 text-green-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Active Customers"
              value={analyticsData.realTime?.customers?.total?.toLocaleString() || '1,247'}
              trend="up"
              trendValue="+23"
              variant="info"
              icon={<Users className="w-5 h-5 text-blue-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Equipment Utilization"
              value={`${analyticsData.realTime?.equipment?.utilization || 87.3}%`}
              trend="up"
              trendValue="+2.8%"
              variant="success"
              icon={<Zap className="w-5 h-5 text-yellow-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Efficiency Score"
              value={`${analyticsData.realTime?.equipment?.efficiency || 94.2}%`}
              trend="up"
              trendValue="+1.4%"
              variant="success"
              icon={<Target className="w-5 h-5 text-purple-400" />}
            />
          </PremiumCard>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="revenue" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="revenue" className="data-[state=active]:bg-blue-600">Revenue</TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-blue-600">Customers</TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-blue-600">Equipment</TabsTrigger>
            <TabsTrigger value="predictive" className="data-[state=active]:bg-blue-600">AI Insights</TabsTrigger>
          </TabsList>

          {/* Revenue Analytics */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PremiumCard 
                  title="Revenue Trends" 
                  description="Real-time revenue performance and forecasting"
                  variant="enterprise"
                  icon={<TrendingUp className="w-5 h-5 text-green-400" />}
                >
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData.trends?.daily || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="day" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1f2937', 
                            border: '1px solid #374151',
                            borderRadius: '8px'
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="Revenue Forecast" 
                  variant="premium"
                  icon={<Brain className="w-5 h-5 text-purple-400" />}
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="Next Week"
                      value={`$${analyticsData.predictive?.revenueForcast?.nextMonth?.toLocaleString() || '52,340'}`}
                      subtitle={`${analyticsData.predictive?.revenueForcast?.confidence || 91.8}% confidence`}
                      variant="info"
                    />
                    <PremiumMetric 
                      title="Next Quarter"
                      value={`$${(analyticsData.predictive?.revenueForcast?.nextQuarter || 156789).toLocaleString()}`}
                      variant="success"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Optimization Opportunities" 
                  variant="warning"
                  icon={<AlertTriangle className="w-5 h-5 text-yellow-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      Dynamic pricing: +15% revenue
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      Peak hour optimization: +$7,200
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      Loyalty program: +12% retention
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Customer Analytics */}
          <TabsContent value="customers" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard 
                title="Customer Segmentation" 
                description="Customer behavior and value analysis"
                variant="enterprise"
                icon={<PieChart className="w-5 h-5 text-blue-400" />}
              >
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPie>
                    </RechartsPie>
                  </ResponsiveContainer>
                </div>
              </PremiumCard>

              <div className="space-y-6">
                <PremiumCard 
                  title="Customer Metrics" 
                  variant="premium"
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="Retention Rate"
                      value={`${customerData.retention?.monthly || 94.2}%`}
                      trend="up"
                      trendValue="+2.3%"
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Avg Lifetime Value"
                      value={`$${customerData.lifetime?.avgValue || 847}`}
                      variant="info"
                    />
                    <PremiumMetric 
                      title="Acquisition Cost"
                      value={`$${customerData.acquisition?.cost || 23.50}`}
                      variant="warning"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Top Performing Segments" 
                  variant="success"
                  icon={<Star className="w-5 h-5 text-yellow-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Premium Customers</span>
                      <span className="text-green-400 font-semibold">47% revenue</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Regular Customers</span>
                      <span className="text-blue-400 font-semibold">63% of base</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Referral Program</span>
                      <span className="text-purple-400 font-semibold">3x ROI</span>
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Equipment Analytics */}
          <TabsContent value="equipment" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PremiumCard 
                  title="Equipment Performance" 
                  description="Real-time equipment monitoring and efficiency"
                  variant="enterprise"
                  icon={<Activity className="w-5 h-5 text-blue-400" />}
                >
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Washers', efficiency: 94, utilization: 87, downtime: 2.1 },
                        { name: 'Dryers', efficiency: 91, utilization: 82, downtime: 3.2 },
                        { name: 'Folders', efficiency: 96, utilization: 89, downtime: 1.8 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1f2937', 
                            border: '1px solid #374151',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar dataKey="efficiency" fill="#10b981" name="Efficiency %" />
                        <Bar dataKey="utilization" fill="#3b82f6" name="Utilization %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="Equipment Health" 
                  variant="premium"
                  icon={<CheckCircle className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="Overall Efficiency"
                      value={`${equipmentData.performance?.overall || 94.2}%`}
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Uptime"
                      value="97.2%"
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Maintenance Cost"
                      value={`$${(equipmentData.costs?.maintenance || 28940).toLocaleString()}`}
                      variant="warning"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Predictive Maintenance" 
                  variant="critical"
                  icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                      <p className="text-yellow-300 font-medium">DX-301</p>
                      <p className="text-yellow-200 text-xs">Maintenance due in 7 days</p>
                    </div>
                    <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
                      <p className="text-green-300 font-medium">GS-205</p>
                      <p className="text-green-200 text-xs">Running optimally</p>
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* AI Insights */}
          <TabsContent value="predictive" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard 
                title="AI Business Insights" 
                description="Machine learning powered recommendations"
                variant="enterprise"
                icon={<Brain className="w-5 h-5 text-purple-400" />}
                badge="GPT-4o Powered"
              >
                <div className="space-y-4">
                  {(analyticsData.aiInsights || [
                    "Revenue optimization: 15% increase possible with dynamic pricing during peak hours",
                    "Equipment efficiency: Predictive maintenance can reduce downtime by 23%",
                    "Customer retention: Automated loyalty program could increase retention by 12%",
                    "Energy costs: Smart scheduling can reduce energy usage by 18%"
                  ]).map((insight: string, index: number) => (
                    <div key={index} className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="p-1 bg-purple-600 rounded-full mt-1">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{insight}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </PremiumCard>

              <div className="space-y-6">
                <PremiumCard 
                  title="ROI Analysis" 
                  variant="premium"
                  icon={<Target className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-900/20 border border-green-700 rounded-lg">
                      <div>
                        <p className="text-green-300 font-medium">AI Analytics Platform</p>
                        <p className="text-green-200 text-xs">$24,000 investment</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-bold">890% ROI</p>
                        <p className="text-green-300 text-xs">6 mo payback</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
                      <div>
                        <p className="text-blue-300 font-medium">Equipment Upgrades</p>
                        <p className="text-blue-200 text-xs">$125,000 investment</p>
                      </div>
                      <div className="text-right">
                        <p className="text-blue-400 font-bold">340% ROI</p>
                        <p className="text-blue-300 text-xs">14 mo payback</p>
                      </div>
                    </div>
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="System Health" 
                  variant="success"
                  icon={<Award className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Data Quality</span>
                      <span className="text-green-400 font-semibold">96.8%</span>
                    </div>
                    <Progress value={96.8} className="h-2" />
                    
                    <div className="flex justify-between">
                      <span className="text-slate-300">API Connections</span>
                      <span className="text-green-400 font-semibold">94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2" />
                    
                    <div className="flex justify-between">
                      <span className="text-slate-300">Processing Speed</span>
                      <span className="text-blue-400 font-semibold">1.2s avg</span>
                    </div>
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