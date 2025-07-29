import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Users,
  TrendingUp,
  TrendingDown,
  Target,
  Heart,
  AlertTriangle,
  Star,
  DollarSign,
  Clock,
  ShoppingCart,
  UserCheck,
  UserX,
  BarChart3,
  PieChart
} from "lucide-react";

interface CustomerSegment {
  name: string;
  size: number;
  avgSpend: number;
  frequency: number;
  preferences: string[];
  churnRisk: 'low' | 'medium' | 'high';
  lifetimeValue: number;
}

interface BehaviorPattern {
  mostActiveDay: string;
  peakHour: string;
  avgSessionDuration: string;
  paymentMethods: {
    card: number;
    cash: number;
    mobile: number;
  };
}

interface SatisfactionDriver {
  factor: string;
  impact: number;
}

export default function CustomerIntelligence() {
  const [selectedView, setSelectedView] = useState<'segments' | 'behavior' | 'loyalty'>('segments');
  
  // Get customer intelligence data
  const { data: intelligenceData, isLoading } = useQuery({
    queryKey: ['/api/analytics/customer-intelligence'],
    refetchInterval: 300000 // 5 minutes
  });

  const getChurnRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getChurnRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high': return <UserX className="w-4 h-4 text-red-500" />;
      case 'medium': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'low': return <UserCheck className="w-4 h-4 text-green-500" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Customer Intelligence</h1>
          <div className="animate-pulse bg-gray-200 h-8 w-32 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse bg-gray-200 h-48 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  const segments = intelligenceData?.segments || [];
  const behaviorPatterns = intelligenceData?.behaviorPatterns || {};
  const satisfactionDrivers = intelligenceData?.satisfactionDrivers || [];

  const totalCustomers = segments.reduce((sum: number, segment: CustomerSegment) => sum + segment.size, 0);
  const avgLifetimeValue = segments.length > 0 ? 
    segments.reduce((sum: number, segment: CustomerSegment) => sum + (segment.lifetimeValue * segment.size), 0) / totalCustomers : 0;
  const highValueSegments = segments.filter((segment: CustomerSegment) => segment.lifetimeValue > 1000).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Customer Intelligence</h1>
          <p className="text-gray-600 mt-1">Behavioral AI and loyalty program optimization</p>
        </div>
        <div className="flex space-x-2">
          {(['segments', 'behavior', 'loyalty'] as const).map((view) => (
            <Button
              key={view}
              variant={selectedView === view ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedView(view)}
            >
              {view === 'segments' ? 'Segments' : view === 'behavior' ? 'Behavior' : 'Loyalty'}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCustomers}</div>
            <p className="text-xs text-gray-500 mt-1">Active customer base</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Lifetime Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${avgLifetimeValue.toFixed(0)}</div>
            <p className="text-xs text-gray-500 mt-1">Per customer value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">High-Value Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{highValueSegments}</div>
            <p className="text-xs text-gray-500 mt-1">Premium customer groups</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Peak Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{behaviorPatterns.peakHour || '--'}</div>
            <p className="text-xs text-gray-500 mt-1">Busiest hour</p>
          </CardContent>
        </Card>
      </div>

      {selectedView === 'segments' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span>Customer Segments</span>
            </CardTitle>
            <CardDescription>
              AI-powered customer segmentation with behavioral analysis and lifetime value prediction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {segments.map((segment: CustomerSegment, index: number) => (
                <div key={index} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{segment.name}</h3>
                        <p className="text-sm text-gray-600">{segment.size}% of customer base</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getChurnRiskColor(segment.churnRisk)} text-white mb-2`}>
                        {segment.churnRisk.toUpperCase()} CHURN RISK
                      </Badge>
                      <p className="text-lg font-bold text-green-600">
                        ${segment.lifetimeValue.toLocaleString()} LTV
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 rounded p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium">Average Spend</span>
                      </div>
                      <p className="text-xl font-bold">${segment.avgSpend.toFixed(2)}</p>
                    </div>

                    <div className="bg-gray-50 rounded p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium">Visit Frequency</span>
                      </div>
                      <p className="text-xl font-bold">{segment.frequency.toFixed(1)}/week</p>
                    </div>

                    <div className="bg-gray-50 rounded p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        {getChurnRiskIcon(segment.churnRisk)}
                        <span className="text-sm font-medium">Retention Risk</span>
                      </div>
                      <p className="text-xl font-bold capitalize">{segment.churnRisk}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Customer Preferences:</p>
                    <div className="flex flex-wrap gap-2">
                      {segment.preferences.map((preference, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {preference}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedView === 'behavior' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-purple-500" />
                <span>Usage Patterns</span>
              </CardTitle>
              <CardDescription>Customer behavior and usage analytics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Most Active Day</span>
                  <Calendar className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-2xl font-bold text-purple-600">{behaviorPatterns.mostActiveDay}</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Peak Hour</span>
                  <Clock className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-2xl font-bold text-blue-600">{behaviorPatterns.peakHour}</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Avg Session Duration</span>
                  <Target className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-green-600">{behaviorPatterns.avgSessionDuration}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-orange-500" />
                <span>Payment Methods</span>
              </CardTitle>
              <CardDescription>Customer payment preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Credit/Debit Card</span>
                  <span className="text-sm font-bold">{Math.round((behaviorPatterns.paymentMethods?.card || 0) * 100)}%</span>
                </div>
                <Progress value={(behaviorPatterns.paymentMethods?.card || 0) * 100} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Cash</span>
                  <span className="text-sm font-bold">{Math.round((behaviorPatterns.paymentMethods?.cash || 0) * 100)}%</span>
                </div>
                <Progress value={(behaviorPatterns.paymentMethods?.cash || 0) * 100} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mobile Payment</span>
                  <span className="text-sm font-bold">{Math.round((behaviorPatterns.paymentMethods?.mobile || 0) * 100)}%</span>
                </div>
                <Progress value={(behaviorPatterns.paymentMethods?.mobile || 0) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedView === 'loyalty' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-red-500" />
              <span>Satisfaction Drivers</span>
            </CardTitle>
            <CardDescription>
              Key factors influencing customer satisfaction and loyalty
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {satisfactionDrivers.map((driver: SatisfactionDriver, index: number) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{driver.factor}</h3>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium">{Math.round(driver.impact * 100)}% impact</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Impact on Customer Satisfaction</span>
                      <span className="font-medium">{Math.round(driver.impact * 100)}%</span>
                    </div>
                    <Progress value={driver.impact * 100} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}