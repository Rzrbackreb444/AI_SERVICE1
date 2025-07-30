import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, TrendingUp, Zap, Target, Settings, BarChart3, Clock, DollarSign } from 'lucide-react';

// AI Learning & Adaptation Engine
export default function SmartLearningEngine() {
  const [learningData, setLearningData] = useState({
    patterns: {
      usage_optimization: {
        confidence: 94,
        savings: 1847,
        insights: "Peak demand shifted 2 hours earlier on weekends",
        recommendations: ["Adjust staff schedule", "Dynamic pricing 2-6 PM", "Pre-heat dryers at 1 PM"]
      },
      maintenance_prediction: {
        confidence: 89,
        prevented_costs: 3200,
        insights: "Washer #7 showing early vibration patterns",
        recommendations: ["Schedule belt inspection", "Monitor water pressure", "Plan parts order"]
      },
      customer_behavior: {
        confidence: 92,
        revenue_impact: 2340,
        insights: "Loyalty customers respond better to discount timing than amount",
        recommendations: ["Send offers Thursday 10 AM", "Focus on convenience over savings", "Target busy professionals"]
      }
    },
    adaptations: [
      {
        module: "Pricing Optimization",
        adaptation: "Auto-adjusted dryer prices during peak hours",
        impact: "+18% revenue",
        confidence: 96,
        status: "active"
      },
      {
        module: "Maintenance Scheduling", 
        adaptation: "Predictive service calls based on usage patterns",
        impact: "-67% emergency repairs",
        confidence: 91,
        status: "active"
      },
      {
        module: "Customer Retention",
        adaptation: "Personalized loyalty rewards by customer segment",
        impact: "+34% repeat visits",
        confidence: 88,
        status: "learning"
      },
      {
        module: "Inventory Management",
        adaptation: "Smart restock timing based on weather & events",
        impact: "-23% waste",
        confidence: 85,
        status: "testing"
      }
    ],
    insights: {
      daily: 23,
      weekly: 156,
      monthly: 642,
      accuracy_improving: true,
      learning_speed: "Fast"
    }
  });

  // Simulate learning progress
  useEffect(() => {
    const interval = setInterval(() => {
      setLearningData(prev => ({
        ...prev,
        insights: {
          ...prev.insights,
          daily: prev.insights.daily + Math.floor(Math.random() * 3)
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600 bg-green-100";
    if (confidence >= 80) return "text-yellow-600 bg-yellow-100";
    return "text-blue-600 bg-blue-100";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'learning': return 'bg-blue-100 text-blue-800';
      case 'testing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Smart Learning Engine
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            AI that learns your business patterns and optimizes automatically
          </p>
        </div>

        {/* Learning Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Daily Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{learningData.insights.daily}</span>
                <Brain className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">New patterns detected</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Learning Speed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{learningData.insights.learning_speed}</span>
                <Zap className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Pattern recognition rate</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${(learningData.patterns.usage_optimization.savings + learningData.patterns.maintenance_prediction.prevented_costs + learningData.patterns.customer_behavior.revenue_impact).toLocaleString()}</span>
                <DollarSign className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">AI-driven optimizations</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Adaptations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{learningData.adaptations.filter(a => a.status === 'active').length}</span>
                <Target className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Autonomous optimizations</p>
            </CardContent>
          </Card>
        </div>

        {/* Learning Modules */}
        <Tabs defaultValue="patterns" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="patterns">Pattern Recognition</TabsTrigger>
            <TabsTrigger value="adaptations">Auto-Adaptations</TabsTrigger>
            <TabsTrigger value="predictions">Future Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="patterns" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(learningData.patterns).map(([key, pattern]) => (
                <Card key={key} className="relative overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="capitalize text-lg">
                        {key.replace('_', ' ')}
                      </CardTitle>
                      <Badge className={`${getConfidenceColor(pattern.confidence)} border-0`}>
                        {pattern.confidence}% confident
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-medium text-sm mb-2">Key Insight</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{pattern.insights}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">AI Recommendations</h4>
                      <ul className="space-y-1">
                        {pattern.recommendations.map((rec, idx) => (
                          <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
                            <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-sm font-medium">
                        {key === 'maintenance_prediction' ? 'Costs Prevented' : 
                         key === 'customer_behavior' ? 'Revenue Impact' : 'Monthly Savings'}
                      </span>
                      <span className="text-lg font-bold text-green-600">
                        ${(key === 'maintenance_prediction' ? (pattern as any).prevented_costs : 
                           key === 'customer_behavior' ? (pattern as any).revenue_impact : (pattern as any).savings).toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="adaptations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Autonomous System Adaptations</CardTitle>
                <CardDescription>
                  AI modules that automatically adjust your business operations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningData.adaptations.map((adaptation, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium text-lg">{adaptation.module}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {adaptation.adaptation}
                        </p>
                      </div>
                      <Badge className={getStatusColor(adaptation.status)}>
                        {adaptation.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Impact: </span>
                          <span className="font-medium text-green-600">{adaptation.impact}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Confidence: </span>
                          <span className="font-medium">{adaptation.confidence}%</span>
                        </div>
                      </div>
                      
                      <Progress value={adaptation.confidence} className="w-24" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    Revenue Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-medium mb-2">Next 30 Days</h4>
                    <p className="text-2xl font-bold text-green-600">$34,750</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">+12% vs last month</p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Key Drivers</h5>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Seasonal laundry increase (winter clothing)</li>
                      <li>• Optimized pricing during peak hours</li>
                      <li>• New customer retention campaigns</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-purple-500" />
                    Maintenance Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <h4 className="font-medium mb-2">Next Service Needed</h4>
                    <p className="text-lg font-bold">Washer #3</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">In 8-12 days (89% confidence)</p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Predicted Issues</h5>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Belt tension adjustment needed</li>
                      <li>• Water pressure valve check</li>
                      <li>• Drain cleaning recommended</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-500" />
                    Usage Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-medium mb-2">Peak Shift Detected</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Saturday rush now starts 2 hours earlier due to local events scheduling
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Auto-Adjustments Made</h5>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Staff schedule shifted 1 hour earlier</li>
                      <li>• Dynamic pricing activated at 11 AM</li>
                      <li>• Machine pre-heating advanced</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-500" />
                    Learning Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Week 1: Basic patterns identified</p>
                        <p className="text-xs text-gray-500">Peak hours, customer preferences</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Week 2-4: Advanced optimization</p>
                        <p className="text-xs text-gray-500">Predictive maintenance, dynamic pricing</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Month 2+: Full automation</p>
                        <p className="text-xs text-gray-500">Autonomous adaptations, strategic insights</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Learning Status Banner */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-full">
                  <Brain className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">AI Learning Status: Active</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    System is continuously learning and optimizing your operations. Current accuracy: 92.4%
                  </p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 text-sm px-4 py-2">
                Actively Learning
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}