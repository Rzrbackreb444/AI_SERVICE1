import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Activity, 
  Bot, 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Target,
  Shield,
  Settings
} from "lucide-react";

export default function AutomationCommandCenter() {
  const [automationStats, setAutomationStats] = useState({
    totalProcesses: 24,
    activeProcesses: 22,
    efficiency: 96.8,
    costSavings: 847200,
    customersSaved: 342,
    issuesResolved: 1247
  });

  const automationModules = [
    {
      name: "Customer Journey Automation",
      status: "active",
      efficiency: 98.2,
      description: "End-to-end customer lifecycle management",
      processes: [
        "Trial signup automation",
        "Onboarding sequence",
        "Engagement tracking",
        "Conversion optimization",
        "Retention campaigns",
        "Win-back automation"
      ]
    },
    {
      name: "Business Operations",
      status: "active", 
      efficiency: 94.7,
      description: "Core business process automation",
      processes: [
        "Lead management",
        "Account health monitoring",
        "Equipment diagnostics",
        "Predictive maintenance",
        "Revenue optimization",
        "Cost reduction"
      ]
    },
    {
      name: "Marketing Engine",
      status: "active",
      efficiency: 96.1,
      description: "Intelligent marketing automation",
      processes: [
        "Content generation",
        "Campaign management", 
        "Lead nurturing",
        "SEO optimization",
        "Social media automation",
        "Performance optimization"
      ]
    },
    {
      name: "Sales Automation",
      status: "active",
      efficiency: 92.4,
      description: "Automated sales process management",
      processes: [
        "Prospect identification",
        "Automated outreach",
        "Follow-up sequences",
        "Proposal generation",
        "Contract processing",
        "Deal closing"
      ]
    },
    {
      name: "Support & Success",
      status: "active",
      efficiency: 99.1,
      description: "24/7 customer support automation",
      processes: [
        "AI chat support",
        "Ticket management",
        "Knowledge base",
        "Issue resolution",
        "Satisfaction tracking",
        "Escalation management"
      ]
    },
    {
      name: "Analytics & Intelligence",
      status: "active",
      efficiency: 97.3,
      description: "Business intelligence automation",
      processes: [
        "Data collection",
        "Insight generation",
        "Performance tracking",
        "Predictive analytics",
        "Reporting automation",
        "Trend analysis"
      ]
    }
  ];

  const realtimeMetrics = [
    { label: "Active Customers", value: "1,247", change: "+23", icon: Users, color: "text-blue-600" },
    { label: "Monthly Revenue", value: "$94,500", change: "+$12,400", icon: DollarSign, color: "text-green-600" },
    { label: "Automation Efficiency", value: "96.8%", change: "+2.1%", icon: Zap, color: "text-purple-600" },
    { label: "Cost Savings", value: "$847K", change: "+$89K", icon: TrendingUp, color: "text-orange-600" },
    { label: "Issues Prevented", value: "342", change: "+47", icon: Shield, color: "text-cyan-600" },
    { label: "Response Time", value: "2.3s", change: "-0.7s", icon: Clock, color: "text-indigo-600" }
  ];

  const activeAlerts = [
    { type: "success", message: "Predictive maintenance prevented $47K equipment failure", time: "2 min ago" },
    { type: "info", message: "New high-value lead automatically qualified and routed", time: "5 min ago" },
    { type: "success", message: "Customer retention campaign achieved 94% success rate", time: "12 min ago" },
    { type: "warning", message: "Equipment monitoring detected minor efficiency drop - auto-correcting", time: "18 min ago" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Automation Command Center</h1>
          <p className="text-blue-200 text-lg">Complete business automation orchestration</p>
          <Badge variant="outline" className="mt-4 text-green-400 border-green-400">
            <CheckCircle className="w-4 h-4 mr-2" />
            Full Automation Active
          </Badge>
        </div>

        {/* Real-time Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {realtimeMetrics.map((metric, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <metric.icon className={`w-8 h-8 ${metric.color}`} />
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{metric.value}</p>
                    <p className="text-sm text-green-400">{metric.change}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 mt-2">{metric.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Automation Health */}
        <Card className="bg-slate-800/50 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Activity className="w-6 h-6 mr-2 text-green-400" />
              Automation Health Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">{automationStats.activeProcesses}/{automationStats.totalProcesses}</div>
                <p className="text-slate-300">Active Processes</p>
                <Progress value={(automationStats.activeProcesses / automationStats.totalProcesses) * 100} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">{automationStats.efficiency}%</div>
                <p className="text-slate-300">Overall Efficiency</p>
                <Progress value={automationStats.efficiency} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">${(automationStats.costSavings / 1000).toFixed(0)}K</div>
                <p className="text-slate-300">Total Cost Savings</p>
                <Progress value={85} className="mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="modules" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800">
            <TabsTrigger value="modules" className="text-white">Automation Modules</TabsTrigger>
            <TabsTrigger value="alerts" className="text-white">Live Alerts</TabsTrigger>
            <TabsTrigger value="control" className="text-white">Control Panel</TabsTrigger>
          </TabsList>

          {/* Automation Modules */}
          <TabsContent value="modules" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {automationModules.map((module, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{module.name}</CardTitle>
                      <Badge 
                        variant={module.status === "active" ? "default" : "secondary"}
                        className={module.status === "active" ? "bg-green-600" : ""}
                      >
                        {module.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-300">{module.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300">Efficiency</span>
                        <span className="text-green-400 font-bold">{module.efficiency}%</span>
                      </div>
                      <Progress value={module.efficiency} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-white font-medium mb-2">Active Processes:</h4>
                      {module.processes.map((process, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                          <span className="text-slate-300">{process}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Live Alerts */}
          <TabsContent value="alerts" className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-2 text-yellow-400" />
                  Live System Alerts
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Real-time automation events and system status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeAlerts.map((alert, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-slate-700/50">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        alert.type === 'success' ? 'bg-green-400' :
                        alert.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-white">{alert.message}</p>
                        <p className="text-slate-400 text-sm mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Control Panel */}
          <TabsContent value="control" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="w-6 h-6 mr-2 text-blue-400" />
                    Automation Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    All Systems Operational
                  </Button>
                  <Button variant="outline" className="w-full border-slate-600 text-white">
                    <Target className="w-4 h-4 mr-2" />
                    Optimize Performance
                  </Button>
                  <Button variant="outline" className="w-full border-slate-600 text-white">
                    <Bot className="w-4 h-4 mr-2" />
                    AI Training Mode
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">System Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Customer Journey</span>
                    <Badge className="bg-green-600">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Business Operations</span>
                    <Badge className="bg-green-600">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Marketing Engine</span>
                    <Badge className="bg-green-600">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Sales Automation</span>
                    <Badge className="bg-yellow-600">Optimizing</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Support System</span>
                    <Badge className="bg-green-600">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Analytics Engine</span>
                    <Badge className="bg-green-600">Optimal</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Full Automation Benefits */}
        <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-700">
          <CardHeader>
            <CardTitle className="text-white text-center text-2xl">Complete Automation Achieved</CardTitle>
            <CardDescription className="text-blue-200 text-center text-lg">
              LaundryIQ runs entirely hands-free with AI-powered optimization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">0</div>
                <p className="text-white font-medium">Manual Interventions Required</p>
                <p className="text-slate-300 text-sm">Complete autonomous operation</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
                <p className="text-white font-medium">Continuous Operation</p>
                <p className="text-slate-300 text-sm">Never sleeps, always optimizing</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">∞</div>
                <p className="text-white font-medium">Scalability</p>
                <p className="text-slate-300 text-sm">Grows with your business automatically</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}