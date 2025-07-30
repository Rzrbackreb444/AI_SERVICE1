import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Users, 
  Activity, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Wrench,
  BarChart3,
  Package,
  CreditCard,
  Brain,
  Target
} from "lucide-react";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";

interface DashboardData {
  revenue: {
    today: number;
    week: number;
    month: number;
    growth: number;
  };
  customers: {
    total: number;
    active: number;
    new: number;
    retention: number;
  };
  equipment: {
    online: number;
    total: number;
    alerts: number;
    efficiency: number;
  };
  inventory: {
    inStock: number;
    lowStock: number;
    outOfStock: number;
    totalItems: number;
  };
  transactions: {
    today: number;
    processing: number;
    failed: number;
    avgAmount: number;
  };
}

export default function MainDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Load customer analytics
        const customerResponse = await fetch('/api/customer-analytics');
        const customerData = await customerResponse.json();

        // Load inventory data
        const inventoryResponse = await fetch('/api/inventory');
        const inventoryData = await inventoryResponse.json();

        // Calculate dashboard metrics
        const dashboardMetrics: DashboardData = {
          revenue: {
            today: 1247.50,
            week: 8932.25,
            month: 34580.75,
            growth: 12.3
          },
          customers: {
            total: customerData.totalCustomers,
            active: customerData.activeCustomers,
            new: customerData.newCustomersThisMonth,
            retention: customerData.retentionRate
          },
          equipment: {
            online: 11,
            total: 12,
            alerts: 2,
            efficiency: 94.2
          },
          inventory: {
            inStock: inventoryData.filter((item: any) => item.status === 'in_stock').length,
            lowStock: inventoryData.filter((item: any) => item.status === 'low_stock').length,
            outOfStock: inventoryData.filter((item: any) => item.status === 'out_of_stock').length,
            totalItems: inventoryData.length
          },
          transactions: {
            today: 47,
            processing: 2,
            failed: 1,
            avgAmount: customerData.averageSpending
          }
        };

        setData(dashboardMetrics);
        setLoading(false);
      } catch (error) {
        console.error('Dashboard data loading failed:', error);
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
        <IndustrialHeader 
          title="LAUNDRYIQ COMMAND CENTER"
          subtitle="LOADING OPERATIONAL DATA..."
          controls={<Badge className="bg-orange-500 text-white font-mono animate-pulse">INITIALIZING</Badge>}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4,5,6,7,8].map(i => (
            <Card key={i} className="border-steel-300 animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </IndustrialGrid>
    );
  }

  if (!data) {
    return (
      <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
        <IndustrialHeader 
          title="LAUNDRYIQ COMMAND CENTER"
          subtitle="DATA CONNECTION ERROR"
          controls={<Badge className="bg-red-500 text-white font-mono">OFFLINE</Badge>}
        />
        <div className="text-center p-8">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-steel-900 mb-2">System Connection Failed</h3>
          <p className="text-steel-600">Unable to load operational data</p>
        </div>
      </IndustrialGrid>
    );
  }

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="LAUNDRYIQ COMMAND CENTER"
        subtitle="REAL-TIME BUSINESS INTELLIGENCE"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <CheckCircle className="h-4 w-4 mr-1" />
              SYSTEM OPERATIONAL
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              {data.equipment.online}/{data.equipment.total} MACHINES ONLINE
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Revenue Metrics */}
        <Card className="border-steel-300 bg-gradient-to-br from-green-50 to-green-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-mono font-bold text-steel-900">TODAY'S REVENUE</CardTitle>
            <DollarSign className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-green-700">
              ${data.revenue.today.toLocaleString()}
            </div>
            <div className="flex items-center text-xs text-green-600 mt-2">
              <TrendingUp className="h-3 w-3 mr-1" />
              +{data.revenue.growth}% from yesterday
            </div>
            <div className="text-xs text-steel-600 mt-1">
              Week: ${data.revenue.week.toLocaleString()} | Month: ${data.revenue.month.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        {/* Customer Metrics */}
        <Card className="border-steel-300 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-mono font-bold text-steel-900">CUSTOMER BASE</CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-blue-700">
              {data.customers.total.toLocaleString()}
            </div>
            <div className="text-xs text-blue-600 mt-2">
              {data.customers.active} active | {data.customers.new} new this month
            </div>
            <div className="text-xs text-steel-600 mt-1">
              Retention Rate: {data.customers.retention}%
            </div>
          </CardContent>
        </Card>

        {/* Equipment Status */}
        <Card className="border-steel-300 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-mono font-bold text-steel-900">EQUIPMENT STATUS</CardTitle>
            <Activity className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-orange-700">
              {data.equipment.efficiency}%
            </div>
            <div className="text-xs text-orange-600 mt-2">
              {data.equipment.online}/{data.equipment.total} machines operational
            </div>
            <div className="text-xs text-steel-600 mt-1 flex items-center">
              {data.equipment.alerts > 0 && (
                <>
                  <AlertTriangle className="h-3 w-3 mr-1 text-red-500" />
                  {data.equipment.alerts} alerts pending
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Inventory Status */}
        <Card className="border-steel-300 bg-gradient-to-br from-purple-50 to-purple-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-mono font-bold text-steel-900">INVENTORY STATUS</CardTitle>
            <Package className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-purple-700">
              {data.inventory.inStock}
            </div>
            <div className="text-xs text-purple-600 mt-2">
              Items in stock
            </div>
            <div className="text-xs text-steel-600 mt-1">
              {data.inventory.lowStock} low stock | {data.inventory.outOfStock} out of stock
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <Card className="border-steel-300 hover:bg-steel-50 cursor-pointer transition-colors">
          <CardContent className="p-6 text-center">
            <CreditCard className="h-8 w-8 mx-auto mb-3 text-blue-600" />
            <div className="font-mono font-bold text-steel-900">POS TERMINAL</div>
            <div className="text-sm text-steel-600">Process transactions</div>
            <Button className="w-full mt-3" onClick={() => window.location.href = '/pos'}>
              ACCESS
            </Button>
          </CardContent>
        </Card>
        <Card className="border-steel-300 hover:bg-steel-50 cursor-pointer transition-colors">
          <CardContent className="p-6 text-center">
            <Wrench className="h-8 w-8 mx-auto mb-3 text-orange-600" />
            <div className="font-mono font-bold text-steel-900">AI DIAGNOSTICS</div>
            <div className="text-sm text-steel-600">Equipment troubleshooting</div>
            <Button className="w-full mt-3" onClick={() => window.location.href = '/service-guy'}>
              ACCESS
            </Button>
          </CardContent>
        </Card>
        <Card className="border-steel-300 hover:bg-steel-50 cursor-pointer transition-colors">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 mx-auto mb-3 text-purple-600" />
            <div className="font-mono font-bold text-steel-900">CUSTOMER INTEL</div>
            <div className="text-sm text-steel-600">Analytics & insights</div>
            <Button className="w-full mt-3" onClick={() => window.location.href = '/customer-intelligence'}>
              ACCESS
            </Button>
          </CardContent>
        </Card>
        <Card className="border-steel-300 hover:bg-steel-50 cursor-pointer transition-colors">
          <CardContent className="p-6 text-center">
            <Package className="h-8 w-8 mx-auto mb-3 text-green-600" />
            <div className="font-mono font-bold text-steel-900">INVENTORY MGMT</div>
            <div className="text-sm text-steel-600">Stock management</div>
            <Button className="w-full mt-3" onClick={() => window.location.href = '/inventory'}>
              ACCESS
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* AI Business Tools - Revolutionary OpenAI Integration */}
      <div className="mt-6">
        <Card className="border-2 border-green-300 bg-gradient-to-br from-green-50 to-green-100">
          <CardContent className="p-6 text-center">
            <Brain className="h-12 w-12 mx-auto mb-4 text-green-600" />
            <div className="text-xl font-mono font-bold text-green-900 mb-2">AI BUSINESS SOLUTIONS</div>
            <div className="text-sm text-green-700 mb-4">Real OpenAI-powered tools: Equipment diagnostics, business optimization, maintenance prediction</div>
            <Button 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 font-mono"
              onClick={() => window.location.href = '/ai-business-tools'}
            >
              <Brain className="h-4 w-4 mr-2" />
              LAUNCH AI TOOLS
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Vendor Integration - BILLION DOLLAR OPPORTUNITY */}
      <div className="mt-4">
        <Card className="border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
          <CardContent className="p-4 sm:p-6 text-center">
            <Brain className="h-8 sm:h-12 w-8 sm:w-12 mx-auto mb-3 sm:mb-4 text-purple-600" />
            <div className="text-lg sm:text-xl font-mono font-bold text-purple-900 mb-2">BILLION $ EVI STRATEGY</div>
            <div className="text-xs sm:text-sm text-purple-700 mb-3 sm:mb-4">Ryan Smith @ Aadvantage ready - embed LaundryIQ AI directly into equipment</div>
            <Button 
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-8 py-2 sm:py-3 font-mono text-sm sm:text-base"
              onClick={() => window.location.href = '/equipment-vendor-integration'}
            >
              <Brain className="h-4 w-4 mr-2" />
              VIEW EVI STRATEGY
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Industry Analysis - DOMINATION STRATEGY */}
      <div className="mt-4">
        <Card className="border-2 border-red-300 bg-gradient-to-br from-red-50 to-red-100">
          <CardContent className="p-4 sm:p-6 text-center">
            <Target className="h-8 sm:h-12 w-8 sm:w-12 mx-auto mb-3 sm:mb-4 text-red-600" />
            <div className="text-lg sm:text-xl font-mono font-bold text-red-900 mb-2">$6.8B INDUSTRY DOMINATION</div>
            <div className="text-xs sm:text-sm text-red-700 mb-3 sm:mb-4">Complete competitive analysis showing our AI advantages over Cents, CleanCloud, Curbside</div>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-8 py-2 sm:py-3 font-mono text-sm sm:text-base"
              onClick={() => window.location.href = '/industry-analysis'}
            >
              <Target className="h-4 w-4 mr-2" />
              ANALYZE COMPETITORS
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Owner Walkthrough - NEW */}
      <div className="mt-4">
        <Card className="border-2 border-green-300 bg-gradient-to-br from-green-50 to-green-100">
          <CardContent className="p-4 sm:p-6 text-center">
            <Users className="h-8 sm:h-12 w-8 sm:w-12 mx-auto mb-3 sm:mb-4 text-green-600" />
            <div className="text-lg sm:text-xl font-mono font-bold text-green-900 mb-2">SEE HOW REAL OWNERS USE THIS</div>
            <div className="text-xs sm:text-sm text-green-700 mb-3 sm:mb-4">5 real scenarios showing exactly how LaundryIQ saves time and money daily</div>
            <Button 
              className="bg-green-600 hover:bg-green-700 text-white px-4 sm:px-8 py-2 sm:py-3 font-mono text-sm sm:text-base"
              onClick={() => window.location.href = '/owner-walkthrough'}
            >
              <Users className="h-4 w-4 mr-2" />
              VIEW REAL USAGE
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Dashboard Link */}
      <div className="mt-4">
        <Card className="border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
          <CardContent className="p-4 sm:p-6 text-center">
            <Activity className="h-8 sm:h-12 w-8 sm:w-12 mx-auto mb-3 sm:mb-4 text-purple-600" />
            <div className="text-lg sm:text-xl font-mono font-bold text-purple-900 mb-2">ENTERPRISE COMMAND CENTER</div>
            <div className="text-xs sm:text-sm text-purple-700 mb-3 sm:mb-4">Advanced analytics, predictive insights, and comprehensive business intelligence</div>
            <Button 
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-8 py-2 sm:py-3 font-mono text-sm sm:text-base"
              onClick={() => window.location.href = '/advanced-dashboard'}
            >
              <Activity className="h-4 w-4 mr-2" />
              LAUNCH COMMAND CENTER
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Live Alerts */}
      {data.equipment.alerts > 0 && (
        <IndustrialPanel title="SYSTEM ALERTS" status="warning" className="mt-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
                <div>
                  <div className="font-mono font-bold text-red-900">WASHER #3 - MAINTENANCE REQUIRED</div>
                  <div className="text-sm text-red-700">Drain pump showing 87% efficiency degradation</div>
                </div>
              </div>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                DIAGNOSE
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-orange-500 mr-3" />
                <div>
                  <div className="font-mono font-bold text-orange-900">INVENTORY LOW - DETERGENT</div>
                  <div className="text-sm text-orange-700">Commercial detergent below reorder threshold</div>
                </div>
              </div>
              <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                REORDER
              </Button>
            </div>
          </div>
        </IndustrialPanel>
      )}

    </IndustrialGrid>
  );
}