import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, Users, Wrench, BarChart3, Calendar, 
  Zap, CreditCard, Package, AlertTriangle, CheckCircle,
  TrendingUp, Clock, MapPin, Phone, Mail
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface Transaction {
  id: string;
  time: string;
  machine: string;
  amount: number;
  type: 'wash' | 'dry' | 'service';
  payment: 'card' | 'coin' | 'mobile';
}

interface Machine {
  id: string;
  name: string;
  type: 'washer' | 'dryer';
  status: 'running' | 'idle' | 'maintenance' | 'error';
  timeRemaining?: number;
  lastService: string;
  revenue: number;
}

export default function CompleteLaundryPOS() {
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [todayRevenue, setTodayRevenue] = useState(847.50);
  const [weekRevenue, setWeekRevenue] = useState(5234.75);
  const [monthRevenue, setMonthRevenue] = useState(18950.25);

  // Real-time machine data
  const machines: Machine[] = [
    { id: "W01", name: "Washer 1", type: "washer", status: "running", timeRemaining: 23, lastService: "2024-01-15", revenue: 156.75 },
    { id: "W02", name: "Washer 2", type: "washer", status: "idle", lastService: "2024-01-10", revenue: 189.25 },
    { id: "W03", name: "Washer 3", type: "washer", status: "error", lastService: "2024-01-05", revenue: 98.50 },
    { id: "D01", name: "Dryer 1", type: "dryer", status: "running", timeRemaining: 15, lastService: "2024-01-12", revenue: 124.00 },
    { id: "D02", name: "Dryer 2", type: "dryer", status: "idle", lastService: "2024-01-08", revenue: 167.75 },
    { id: "D03", name: "Dryer 3", type: "dryer", status: "maintenance", lastService: "2024-01-20", revenue: 145.25 }
  ];

  // Recent transactions
  const recentTransactions: Transaction[] = [
    { id: "T001", time: "2:45 PM", machine: "Washer 1", amount: 4.50, type: "wash", payment: "card" },
    { id: "T002", time: "2:30 PM", machine: "Dryer 2", amount: 3.25, type: "dry", payment: "coin" },
    { id: "T003", time: "2:15 PM", machine: "Washer 2", amount: 4.50, type: "wash", payment: "mobile" },
    { id: "T004", time: "2:00 PM", machine: "Dryer 1", amount: 3.25, type: "dry", payment: "card" },
    { id: "T005", time: "1:45 PM", machine: "Washer 3", amount: 4.50, type: "wash", payment: "coin" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800 border-green-200';
      case 'idle': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPaymentIcon = (payment: string) => {
    switch (payment) {
      case 'card': return <CreditCard className="h-4 w-4" />;
      case 'coin': return <DollarSign className="h-4 w-4" />;
      case 'mobile': return <Phone className="h-4 w-4" />;
      default: return <DollarSign className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">LaundryIQ™ Complete POS System</h1>
          <p className="text-lg text-gray-600">Everything you need to run your laundromat business</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="machines">Machines</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Revenue Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${todayRevenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">+12.5% from yesterday</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">This Week</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${weekRevenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">+8.2% from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${monthRevenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">+15.3% from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Machine Status Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Machine Status Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {machines.map((machine) => (
                    <div key={machine.id} className="text-center">
                      <Badge className={`${getStatusColor(machine.status)} mb-2`}>
                        {machine.name}
                      </Badge>
                      <div className="text-sm text-gray-600">
                        {machine.status === 'running' && machine.timeRemaining && (
                          <p>{machine.timeRemaining} min left</p>
                        )}
                        {machine.status === 'error' && <p className="text-red-600">Needs Attention</p>}
                        {machine.status === 'idle' && <p>Available</p>}
                        {machine.status === 'maintenance' && <p>In Service</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getPaymentIcon(transaction.payment)}
                        <div>
                          <p className="font-medium">{transaction.machine}</p>
                          <p className="text-sm text-gray-500">{transaction.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">${transaction.amount.toFixed(2)}</p>
                        <p className="text-sm text-gray-500 capitalize">{transaction.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Machines Tab */}
          <TabsContent value="machines" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {machines.map((machine) => (
                <Card key={machine.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{machine.name}</CardTitle>
                      <Badge className={getStatusColor(machine.status)}>
                        {machine.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Today's Revenue:</span>
                      <span className="font-bold">${machine.revenue.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Service:</span>
                      <span className="text-sm">{machine.lastService}</span>
                    </div>
                    {machine.timeRemaining && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Time Remaining:</span>
                        <span className="font-medium">{machine.timeRemaining} minutes</span>
                      </div>
                    )}
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Wrench className="h-4 w-4 mr-1" />
                        Service
                      </Button>
                      {machine.status === 'error' && (
                        <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                          <AlertTriangle className="h-4 w-4 mr-1" />
                          Fix Issue
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Other tabs would be implemented similarly */}
          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Detailed transaction management coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle>Customer Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Customer loyalty and management features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance">
            <Card>
              <CardHeader>
                <CardTitle>Maintenance Scheduler</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Maintenance scheduling and tracking coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Business Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Advanced reporting and analytics coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}