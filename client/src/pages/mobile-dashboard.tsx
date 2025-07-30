import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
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
  Menu,
  ChevronRight
} from "lucide-react";

interface MobileDashboardData {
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
  };
  equipment: {
    online: number;
    total: number;
    alerts: number;
  };
  quickActions: Array<{
    name: string;
    icon: any;
    route: string;
    urgent?: boolean;
  }>;
}

export default function MobileDashboard() {
  const [data, setData] = useState<MobileDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const customerResponse = await fetch('/api/customer-analytics');
        const customerData = await customerResponse.json();

        setData({
          revenue: {
            today: 1247.50,
            week: 8932.25,
            month: 34580.75,
            growth: 12.3
          },
          customers: {
            total: customerData.totalCustomers,
            active: customerData.activeCustomers,
            new: customerData.newCustomers
          },
          equipment: {
            online: 16,
            total: 18,
            alerts: 2
          },
          quickActions: [
            { name: "POS System", icon: CreditCard, route: "/pos-system" },
            { name: "AI Diagnostics", icon: Brain, route: "/industrial-service-guy", urgent: true },
            { name: "Equipment Monitor", icon: Activity, route: "/equipment-monitor" },
            { name: "Customer Intel", icon: Users, route: "/customer-intelligence" },
            { name: "Inventory", icon: Package, route: "/inventory" },
            { name: "Analytics", icon: BarChart3, route: "/business-analytics" },
            { name: "Command Center", icon: TrendingUp, route: "/advanced-dashboard", urgent: true }
          ]
        });
        setLoading(false);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <div className="text-gray-600">Loading LaundryIQ...</div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold">LaundryIQ</h1>
            <p className="text-sm opacity-90">Mobile Command Center</p>
          </div>
          <Badge className="bg-green-500 text-white">Online</Badge>
        </div>
        
        {/* Key Stats Row */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-lg font-bold">${data.revenue.today.toLocaleString()}</div>
            <div className="text-xs opacity-80">Today</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-lg font-bold">{data.equipment.online}/{data.equipment.total}</div>
            <div className="text-xs opacity-80">Machines</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="text-lg font-bold">{data.customers.active}</div>
            <div className="text-xs opacity-80">Active</div>
          </div>
        </div>
      </div>

      <div className="p-4 -mt-2">
        {/* Alerts Section */}
        {data.equipment.alerts > 0 && (
          <Card className="mb-4 border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-orange-500 mr-3" />
                  <div>
                    <div className="font-semibold text-orange-900">
                      {data.equipment.alerts} Equipment Alerts
                    </div>
                    <div className="text-sm text-orange-700">
                      Washer #3 needs attention
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                  View
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Revenue Card */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <DollarSign className="h-6 w-6 text-green-600 mr-2" />
                <span className="font-semibold">Revenue</span>
              </div>
              <Badge className="bg-green-100 text-green-800">
                +{data.revenue.growth}%
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-600">This Week</div>
                <div className="font-bold text-lg">${data.revenue.week.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-600">This Month</div>
                <div className="font-bold text-lg">${data.revenue.month.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {data.quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Card 
                  key={index}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    action.urgent ? 'border-red-200 bg-red-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => window.location.href = action.route}
                >
                  <CardContent className="p-4 text-center">
                    <div className="flex flex-col items-center">
                      <div className={`p-2 rounded-lg mb-2 ${
                        action.urgent 
                          ? 'bg-red-100' 
                          : 'bg-blue-100'
                      }`}>
                        <IconComponent className={`h-6 w-6 ${
                          action.urgent 
                            ? 'text-red-600' 
                            : 'text-blue-600'
                        }`} />
                      </div>
                      <span className="text-sm font-medium">{action.name}</span>
                      {action.urgent && (
                        <Badge className="mt-1 bg-red-500 text-white text-xs">
                          Urgent
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Today's Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-sm">New Customers</span>
                </div>
                <span className="font-semibold">{data.customers.new}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Activity className="h-4 w-4 text-green-600 mr-2" />
                  <span className="text-sm">Equipment Online</span>
                </div>
                <span className="font-semibold">{data.equipment.online}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-purple-600 mr-2" />
                  <span className="text-sm">System Health</span>
                </div>
                <Badge className="bg-green-100 text-green-800">Excellent</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Action */}
        <div className="mt-6 mb-8">
          <Button 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 text-lg font-semibold"
            onClick={() => window.location.href = '/advanced-dashboard'}
          >
            <Brain className="h-5 w-5 mr-2" />
            Launch Full Command Center
            <ChevronRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}