import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  DollarSign, 
  MapPin, 
  FileText, 
  Settings, 
  Bell,
  TrendingUp,
  Users,
  Calendar
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: orders = [] } = useQuery({
    queryKey: ["/api/user/orders"],
    enabled: !!user
  });

  const { data: consultations = [] } = useQuery({
    queryKey: ["/api/user/consultations"],
    enabled: !!user
  });

  const { data: applications = [] } = useQuery({
    queryKey: ["/api/user/funding-applications"],
    enabled: !!user
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Please log in to access your dashboard</h2>
          <Link href="/login">
            <Button>Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {user.firstName || 'User'}!
              </h1>
              <p className="text-gray-600">
                Manage your laundromat investments and services
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Location Analysis
              </CardTitle>
              <CardDescription>
                Get detailed demographic and market analysis for your location
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/location-analysis">
                <Button className="w-full">
                  Order Analysis - $799
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                Funding Application
              </CardTitle>
              <CardDescription>
                Apply for startup, business, or acquisition funding
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/startup-funding">
                <Button className="w-full" variant="outline">
                  Apply for Funding
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                Free Consultation
              </CardTitle>
              <CardDescription>
                Schedule a call with our funding experts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/consultation">
                <Button className="w-full" variant="outline">
                  Schedule Call
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Recent Orders
              </CardTitle>
              <CardDescription>
                Your location analysis and service orders
              </CardDescription>
            </CardHeader>
            <CardContent>
              {Array.isArray(orders) && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.slice(0, 3).map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{order.address}</p>
                        <p className="text-sm text-gray-600">
                          {order.city}, {order.state} {order.zipCode}
                        </p>
                      </div>
                      <Badge variant={order.status === 'completed' ? 'default' : 'secondary'}>
                        {order.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No orders yet</p>
                  <p className="text-sm">Order your first location analysis to get started</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Application Status
              </CardTitle>
              <CardDescription>
                Track your funding applications
              </CardDescription>
            </CardHeader>
            <CardContent>
              {Array.isArray(applications) && applications.length > 0 ? (
                <div className="space-y-4">
                  {applications.slice(0, 3).map((app: any) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{app.fundingType} Funding</p>
                        <p className="text-sm text-gray-600">
                          ${app.amount?.toLocaleString() || 'Amount TBD'}
                        </p>
                      </div>
                      <Badge variant={app.status === 'approved' ? 'default' : 'secondary'}>
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No applications submitted</p>
                  <p className="text-sm">Apply for funding to grow your business</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold">{Array.isArray(orders) ? orders.length : 0}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Applications</p>
                  <p className="text-2xl font-bold">{Array.isArray(applications) ? applications.length : 0}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Consultations</p>
                  <p className="text-2xl font-bold">{Array.isArray(consultations) ? consultations.length : 0}</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}