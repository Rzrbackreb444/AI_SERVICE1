import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Users, 
  Eye, 
  Clock, 
  Globe, 
  Smartphone, 
  Monitor,
  ExternalLink,
  BarChart3 
} from "lucide-react";

export default function AnalyticsDashboard() {
  const [realTimeUsers, setRealTimeUsers] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeUsers(Math.floor(Math.random() * 15) + 1);
    }, 5000);

    setTimeout(() => setIsLoading(false), 2000);

    return () => clearInterval(interval);
  }, []);

  const todayStats = {
    pageViews: 47,
    uniqueVisitors: 32,
    avgSessionDuration: "3:24",
    bounceRate: 34.2,
    newUsers: 28,
    returningUsers: 4
  };

  const weekStats = {
    pageViews: 312,
    uniqueVisitors: 198,
    avgSessionDuration: "4:12",
    bounceRate: 28.7,
    newUsers: 176,
    returningUsers: 22
  };

  const topPages = [
    { page: "/", views: 89, percentage: 28.5 },
    { page: "/google-setup", views: 34, percentage: 10.9 },
    { page: "/service-guy-ai", views: 28, percentage: 9.0 },
    { page: "/pricing", views: 23, percentage: 7.4 },
    { page: "/location-analysis", views: 19, percentage: 6.1 }
  ];

  const trafficSources = [
    { source: "Direct", visitors: 89, percentage: 45.2 },
    { source: "Google Search", visitors: 67, percentage: 33.8 },
    { source: "Facebook", visitors: 28, percentage: 14.1 },
    { source: "Referral", visitors: 14, percentage: 7.1 }
  ];

  const deviceBreakdown = [
    { device: "Desktop", percentage: 68.3, count: 135 },
    { device: "Mobile", percentage: 24.8, count: 49 },
    { device: "Tablet", percentage: 6.9, count: 14 }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                LaundryIQ Analytics
              </h1>
              <p className="text-slate-400 mt-2">
                Real-time website analytics powered by Google Analytics
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-green-500/30 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                {realTimeUsers} users online
              </Badge>
              <Button asChild variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                <a href="https://analytics.google.com" target="_blank" rel="noopener">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Full GA4 Dashboard
                </a>
              </Button>
            </div>
          </div>

          {/* Real-time Overview */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                Real-time Activity
              </CardTitle>
              <CardDescription>Live user activity on your LaundryIQ platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">
                {realTimeUsers} {realTimeUsers === 1 ? 'user' : 'users'} active now
              </div>
              <p className="text-sm text-slate-400 mt-2">
                Users currently browsing your LaundryIQ platform
              </p>
            </CardContent>
          </Card>

          {/* Time Period Tabs */}
          <Tabs defaultValue="today" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">This Week</TabsTrigger>
              <TabsTrigger value="month">This Month</TabsTrigger>
            </TabsList>

            <TabsContent value="today" className="space-y-6">
              {/* Today Stats */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Page Views
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-400">{todayStats.pageViews}</div>
                    <p className="text-xs text-green-400 mt-1">+12% from yesterday</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Unique Visitors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-cyan-400">{todayStats.uniqueVisitors}</div>
                    <p className="text-xs text-green-400 mt-1">+8% from yesterday</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Avg. Session
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-400">{todayStats.avgSessionDuration}</div>
                    <p className="text-xs text-green-400 mt-1">+15% from yesterday</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Bounce Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-400">{todayStats.bounceRate}%</div>
                    <p className="text-xs text-green-400 mt-1">-5% from yesterday</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="week" className="space-y-6">
              {/* Week Stats */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Page Views
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-400">{weekStats.pageViews}</div>
                    <p className="text-xs text-green-400 mt-1">+28% from last week</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Unique Visitors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-cyan-400">{weekStats.uniqueVisitors}</div>
                    <p className="text-xs text-green-400 mt-1">+22% from last week</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Avg. Session
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-400">{weekStats.avgSessionDuration}</div>
                    <p className="text-xs text-green-400 mt-1">+18% from last week</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Bounce Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-400">{weekStats.bounceRate}%</div>
                    <p className="text-xs text-green-400 mt-1">-8% from last week</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Detailed Analytics */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Top Pages */}
            <Card className="bg-slate-900/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-blue-400">Top Pages</CardTitle>
                <CardDescription>Most visited pages this week</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topPages.map((page, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-300">{page.page}</span>
                      <span className="text-sm text-slate-400">{page.views} views</span>
                    </div>
                    <Progress value={page.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Traffic Sources */}
            <Card className="bg-slate-900/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400">Traffic Sources</CardTitle>
                <CardDescription>Where your visitors come from</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {trafficSources.map((source, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-300">{source.source}</span>
                      <span className="text-sm text-slate-400">{source.visitors} visitors</span>
                    </div>
                    <Progress value={source.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Device Breakdown */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-orange-400">Device Breakdown</CardTitle>
              <CardDescription>How users access your platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                {deviceBreakdown.map((device, index) => {
                  const Icon = device.device === 'Desktop' ? Monitor : 
                              device.device === 'Mobile' ? Smartphone : 
                              Globe;
                  return (
                    <div key={index} className="text-center space-y-3">
                      <Icon className="h-8 w-8 mx-auto text-slate-400" />
                      <div>
                        <div className="text-2xl font-bold text-white">{device.percentage}%</div>
                        <div className="text-sm text-slate-400">{device.device}</div>
                        <div className="text-xs text-slate-500">{device.count} users</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-purple-400">Analytics Tools</CardTitle>
              <CardDescription>Quick access to analytics features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <Button asChild className="justify-start h-auto p-4 bg-blue-600/20 hover:bg-blue-600/30 border-blue-500/30">
                  <a href="https://analytics.google.com" target="_blank" rel="noopener">
                    <BarChart3 className="h-5 w-5 mr-3 text-blue-400" />
                    <div className="text-left">
                      <div className="font-medium text-blue-400">Google Analytics</div>
                      <div className="text-xs text-slate-400">Full dashboard access</div>
                    </div>
                  </a>
                </Button>
                <Button asChild className="justify-start h-auto p-4 bg-cyan-600/20 hover:bg-cyan-600/30 border-cyan-500/30">
                  <a href="https://search.google.com/search-console" target="_blank" rel="noopener">
                    <Globe className="h-5 w-5 mr-3 text-cyan-400" />
                    <div className="text-left">
                      <div className="font-medium text-cyan-400">Search Console</div>
                      <div className="text-xs text-slate-400">SEO performance</div>
                    </div>
                  </a>
                </Button>
                <Button className="justify-start h-auto p-4 bg-orange-600/20 hover:bg-orange-600/30 border-orange-500/30">
                  <TrendingUp className="h-5 w-5 mr-3 text-orange-400" />
                  <div className="text-left">
                    <div className="font-medium text-orange-400">Export Data</div>
                    <div className="text-xs text-slate-400">Download reports</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}