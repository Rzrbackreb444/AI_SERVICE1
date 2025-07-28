import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Server, Globe, Cpu, HardDrive, Wifi, Monitor, Activity } from "lucide-react";

export default function PerformanceOptimizer() {
  const performanceMetrics = [
    { name: "API Response Time", value: 47, target: 100, unit: "ms", color: "bg-green-500" },
    { name: "Database Query Time", value: 12, target: 50, unit: "ms", color: "bg-blue-500" },
    { name: "Cache Hit Rate", value: 94.7, target: 95, unit: "%", color: "bg-purple-500" },
    { name: "Memory Usage", value: 67, target: 80, unit: "%", color: "bg-orange-500" },
    { name: "CPU Utilization", value: 23, target: 70, unit: "%", color: "bg-green-500" },
    { name: "Network Latency", value: 15, target: 30, unit: "ms", color: "bg-blue-500" }
  ];

  const globalRegions = [
    { region: "US East (Virginia)", status: "Optimal", latency: 12, load: 45 },
    { region: "US West (California)", status: "Good", latency: 18, load: 62 },
    { region: "Europe (Ireland)", status: "Optimal", latency: 24, load: 38 },
    { region: "Asia Pacific (Tokyo)", status: "Good", latency: 32, load: 55 },
    { region: "Canada (Central)", status: "Optimal", latency: 16, load: 41 },
    { region: "Australia (Sydney)", status: "Good", latency: 45, load: 48 }
  ];

  const autoScalingEvents = [
    { time: "2025-01-27 23:45:12", action: "Scale Up", resource: "API Servers", change: "+2 instances", reason: "High traffic detected" },
    { time: "2025-01-27 23:32:45", action: "Scale Down", resource: "Worker Nodes", change: "-1 instance", reason: "Low utilization" },
    { time: "2025-01-27 23:18:33", action: "Scale Up", resource: "Database Read Replicas", change: "+1 replica", reason: "Query latency increase" },
    { time: "2025-01-27 23:05:22", action: "Optimize", resource: "Cache Cluster", change: "Memory reallocation", reason: "Cache miss rate threshold" }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg px-6 py-2 mb-4">
            <Zap className="w-4 h-4 mr-2" />
            PERFORMANCE OPTIMIZATION
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Enterprise <span className="text-blue-600">Performance Engine</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI-powered performance optimization with real-time monitoring, auto-scaling, 
            and intelligent resource allocation for maximum efficiency.
          </p>
        </div>

        <Tabs defaultValue="metrics" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="metrics" className="text-base font-semibold">Performance Metrics</TabsTrigger>
            <TabsTrigger value="regions" className="text-base font-semibold">Global Regions</TabsTrigger>
            <TabsTrigger value="scaling" className="text-base font-semibold">Auto-Scaling</TabsTrigger>
            <TabsTrigger value="optimization" className="text-base font-semibold">AI Optimization</TabsTrigger>
          </TabsList>

          <TabsContent value="metrics" className="space-y-8">
            {/* Real-time Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {performanceMetrics.map((metric, index) => (
                <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-gray-900 flex items-center justify-between">
                      <span>{metric.name}</span>
                      <Activity className="w-5 h-5 text-blue-500" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-end justify-between mb-3">
                      <div className="text-3xl font-bold text-gray-900">
                        {metric.value}
                        <span className="text-lg text-gray-600 ml-1">{metric.unit}</span>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={metric.value <= metric.target ? "text-green-600 border-green-600" : "text-orange-600 border-orange-600"}
                      >
                        Target: {metric.target}{metric.unit}
                      </Badge>
                    </div>
                    <Progress 
                      value={(metric.value / metric.target) * 100} 
                      className="h-2"
                    />
                    <div className="text-sm text-gray-500 mt-2">
                      {metric.value <= metric.target ? "✓ Within target range" : "⚠ Above target threshold"}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* System Health Overview */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <Monitor className="w-6 h-6 mr-3 text-green-500" />
                  System Health Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500 mb-2">99.97%</div>
                    <div className="text-gray-600">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-500 mb-2">47ms</div>
                    <div className="text-gray-600">Avg Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-500 mb-2">8.2M</div>
                    <div className="text-gray-600">Requests/Day</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-500 mb-2">Zero</div>
                    <div className="text-gray-600">Incidents</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="regions" className="space-y-8">
            {/* Global Performance Map */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-blue-500" />
                  Global Region Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {globalRegions.map((region, index) => (
                    <Card key={index} className="border border-gray-100">
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">{region.region}</h3>
                          <Badge 
                            variant="outline"
                            className={region.status === 'Optimal' ? "text-green-600 border-green-600" : "text-yellow-600 border-yellow-600"}
                          >
                            {region.status}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Latency:</span>
                            <span className="font-medium">{region.latency}ms</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Load:</span>
                            <span className="font-medium">{region.load}%</span>
                          </div>
                          <Progress value={region.load} className="h-1.5 mt-2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scaling" className="space-y-8">
            {/* Auto-scaling Events */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <Server className="w-6 h-6 mr-3 text-purple-500" />
                  Real-Time Auto-Scaling Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {autoScalingEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-sm text-gray-500">{event.time}</div>
                        <Badge 
                          variant="outline"
                          className={event.action === 'Scale Up' ? "text-green-600 border-green-600" : 
                                   event.action === 'Scale Down' ? "text-blue-600 border-blue-600" : 
                                   "text-purple-600 border-purple-600"}
                        >
                          {event.action}
                        </Badge>
                        <div className="text-gray-900 font-medium">{event.resource}</div>
                        <div className="text-blue-600">{event.change}</div>
                      </div>
                      <div className="text-sm text-gray-600">{event.reason}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resource Allocation */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 flex items-center">
                    <Cpu className="w-5 h-5 mr-2 text-blue-500" />
                    CPU Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">23%</div>
                  <Progress value={23} className="h-2 mb-2" />
                  <div className="text-sm text-gray-600">4 cores allocated</div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 flex items-center">
                    <HardDrive className="w-5 h-5 mr-2 text-green-500" />
                    Memory Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">67%</div>
                  <Progress value={67} className="h-2 mb-2" />
                  <div className="text-sm text-gray-600">10.7GB / 16GB</div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 flex items-center">
                    <Wifi className="w-5 h-5 mr-2 text-purple-500" />
                    Network I/O
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">41%</div>
                  <Progress value={41} className="h-2 mb-2" />
                  <div className="text-sm text-gray-600">2.3Gbps throughput</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="optimization" className="space-y-8">
            {/* AI Optimization Recommendations */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <Zap className="w-6 h-6 mr-3 text-yellow-500" />
                  AI Performance Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">✓ Cache Optimization Applied</h3>
                    <p className="text-green-700">AI detected frequent database queries and automatically implemented intelligent caching, reducing response time by 34%.</p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">⚡ Auto-scaling Recommendation</h3>
                    <p className="text-blue-700">Traffic patterns suggest adding 1 more API server instance during peak hours (2-4 PM EST) to maintain optimal performance.</p>
                  </div>
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h3 className="font-semibold text-purple-800 mb-2">🎯 Query Optimization</h3>
                    <p className="text-purple-700">Database analysis shows potential for 15% performance improvement by optimizing 3 frequently-used queries. Auto-optimization scheduled for 2 AM.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}