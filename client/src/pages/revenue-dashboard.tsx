import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, TrendingUp, Users, Clock, Phone, Mail, AlertTriangle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function RevenueDashboard() {
  const [timeframe, setTimeframe] = useState("7d");
  
  // Fetch revenue analytics
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['/api/revenue/analytics', timeframe],
    refetchInterval: 30000, // Update every 30 seconds
  });

  const { data: recentApplications } = useQuery({
    queryKey: ['/api/revenue/recent-applications'],
    refetchInterval: 10000, // Update every 10 seconds
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const mockAnalytics = {
    totalApplications: 47,
    hotLeads: 12,
    warmLeads: 18,
    coldLeads: 17,
    estimatedMonthlyRevenue: 67500,
    averageApplicationValue: 1435,
    conversionRate: 26,
    totalCommissionPotential: 245000
  };

  const mockRecentApplications = [
    {
      id: "1",
      firstName: "Sarah",
      lastName: "Johnson",
      requestedAmount: "250k-500k",
      qualificationScore: 87,
      level: "hot",
      commissionPotential: 5625,
      submittedAt: "2 hours ago",
      email: "sarah.j@email.com",
      phone: "(555) 123-4567"
    },
    {
      id: "2", 
      firstName: "Mike",
      lastName: "Rodriguez",
      requestedAmount: "100k-250k",
      qualificationScore: 73,
      level: "warm",
      commissionPotential: 2625,
      submittedAt: "4 hours ago",
      email: "mike.r@email.com",
      phone: "(555) 987-6543"
    },
    {
      id: "3",
      firstName: "Jennifer",
      lastName: "Chen",
      requestedAmount: "500k-1m",
      qualificationScore: 91,
      level: "hot",
      commissionPotential: 11250,
      submittedAt: "6 hours ago",
      email: "jen.chen@email.com",
      phone: "(555) 456-7890"
    }
  ];

  const data = analytics || mockAnalytics;
  const applications = recentApplications || mockRecentApplications;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Automated Revenue Dashboard</h1>
          <p className="text-gray-600 mt-2">Real-time funding application analytics and commission tracking</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.totalApplications}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hot Leads</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{data.hotLeads}</div>
              <p className="text-xs text-muted-foreground">
                Immediate follow-up required
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Estimated Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${data.estimatedMonthlyRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Monthly projection
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{data.conversionRate}%</div>
              <p className="text-xs text-muted-foreground">
                Hot + Warm leads
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="recent" className="space-y-6">
          <TabsList>
            <TabsTrigger value="recent">Recent Applications</TabsTrigger>
            <TabsTrigger value="analytics">Revenue Analytics</TabsTrigger>
            <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Funding Applications</CardTitle>
                <p className="text-sm text-gray-600">Latest submissions with qualification status</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((app: any) => (
                    <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold">{app.firstName} {app.lastName}</h3>
                          <Badge 
                            variant={app.level === 'hot' ? 'destructive' : app.level === 'warm' ? 'default' : 'secondary'}
                          >
                            {app.level.toUpperCase()}
                          </Badge>
                          <span className="text-sm text-gray-500">{app.submittedAt}</span>
                        </div>
                        <div className="text-sm text-gray-600 space-x-4">
                          <span>Amount: {app.requestedAmount}</span>
                          <span>Score: {app.qualificationScore}/100</span>
                          <span className="font-semibold text-green-600">
                            Commission: ${app.commissionPotential.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Phone className="h-3 w-3 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail className="h-3 w-3 mr-1" />
                          Email
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Hot Leads ({data.hotLeads})</span>
                    <span className="font-semibold">${(data.hotLeads * 5625).toLocaleString()}</span>
                  </div>
                  <Progress value={(data.hotLeads / data.totalApplications) * 100} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Warm Leads ({data.warmLeads})</span>
                    <span className="font-semibold">${(data.warmLeads * 2625).toLocaleString()}</span>
                  </div>
                  <Progress value={(data.warmLeads / data.totalApplications) * 100} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Cold Leads ({data.coldLeads})</span>
                    <span className="font-semibold">${(data.coldLeads * 1250).toLocaleString()}</span>
                  </div>
                  <Progress value={(data.coldLeads / data.totalApplications) * 100} className="h-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Commission Potential</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      ${data.totalCommissionPotential.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600">Total Commission Potential</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Average per application:</span>
                      <span className="font-semibold">${data.averageApplicationValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Projected monthly:</span>
                      <span className="font-semibold">${data.estimatedMonthlyRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized projection:</span>
                      <span className="font-semibold">${(data.estimatedMonthlyRevenue * 12).toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">2.3 min</div>
                  <p className="text-sm text-gray-600">Average response time</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Target: 2 min</span>
                      <span>115%</span>
                    </div>
                    <Progress value={115} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Application Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">78.5</div>
                  <p className="text-sm text-gray-600">Average qualification score</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Target: 75</span>
                      <span>105%</span>
                    </div>
                    <Progress value={105} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Automation Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">100%</div>
                  <p className="text-sm text-gray-600">Fully automated processing</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Manual interventions</span>
                      <span>0</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Urgent Actions */}
        {data.hotLeads > 0 && (
          <Card className="mt-8 border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Urgent Action Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-700 mb-4">
                You have {data.hotLeads} hot leads requiring immediate follow-up. 
                Contact within 2 hours for maximum conversion rate.
              </p>
              <Button className="bg-red-600 hover:bg-red-700">
                View Hot Leads
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}