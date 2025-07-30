import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Calendar,
  Target,
  Star,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
  Filter,
  Download,
  UserPlus,
  Repeat
} from "lucide-react";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";
import { useToast } from "@/hooks/use-toast";

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  joinDate: string;
  lastVisit: string;
  totalSpent: number;
  visitCount: number;
  averageSpend: number;
  loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  preferredDay: string;
  preferredTime: string;
  machinePreference: string;
  paymentMethod: 'cash' | 'card' | 'mobile' | 'loyalty';
  riskScore: number;
  churnRisk: 'low' | 'medium' | 'high';
  lifetime_value: number;
}

interface CustomerSegment {
  name: string;
  count: number;
  percentage: number;
  avgSpend: number;
  characteristics: string[];
  recommendations: string[];
}

export default function CustomerIntelligence() {
  const { toast } = useToast();
  const [selectedTimeframe, setSelectedTimeframe] = useState('30days');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [customerData, setCustomerData] = useState<Customer[]>([]);
  const [segments, setSegments] = useState<CustomerSegment[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Generate realistic customer data
  useEffect(() => {
    const generateCustomerData = (): Customer[] => {
      const names = ['Maria Rodriguez', 'James Chen', 'Sarah Johnson', 'Michael Brown', 'Lisa Davis', 'Robert Wilson', 'Jennifer Garcia', 'David Miller', 'Ashley Jones', 'Chris Martinez', 'Amanda Taylor', 'Kevin Anderson', 'Jessica White', 'Daniel Thompson', 'Nicole Harris'];
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const times = ['Early Morning', 'Morning', 'Afternoon', 'Evening', 'Night'];
      const machines = ['Standard Washers', 'Large Capacity', 'Extra Large', 'Delicate Cycle'];
      const payments = ['card', 'mobile', 'cash', 'loyalty'] as const;
      
      return names.map((name, index) => {
        const visitCount = Math.floor(Math.random() * 50) + 5;
        const totalSpent = visitCount * (Math.random() * 15 + 8);
        const daysSinceJoin = Math.floor(Math.random() * 365) + 30;
        const daysSinceVisit = Math.floor(Math.random() * 14);
        
        return {
          id: `CUST-${String(index + 1).padStart(4, '0')}`,
          name,
          phone: `(555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
          email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
          joinDate: new Date(Date.now() - daysSinceJoin * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          lastVisit: new Date(Date.now() - daysSinceVisit * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          totalSpent: Math.round(totalSpent),
          visitCount,
          averageSpend: Math.round(totalSpent / visitCount * 100) / 100,
          loyaltyTier: totalSpent > 500 ? 'platinum' : totalSpent > 300 ? 'gold' : totalSpent > 150 ? 'silver' : 'bronze',
          preferredDay: days[Math.floor(Math.random() * days.length)],
          preferredTime: times[Math.floor(Math.random() * times.length)],
          machinePreference: machines[Math.floor(Math.random() * machines.length)],
          paymentMethod: payments[Math.floor(Math.random() * payments.length)],
          riskScore: Math.floor(Math.random() * 100),
          churnRisk: daysSinceVisit > 10 ? 'high' : daysSinceVisit > 5 ? 'medium' : 'low',
          lifetime_value: Math.round(totalSpent * (1 + Math.random() * 2))
        };
      });
    };

    setCustomerData(generateCustomerData());
  }, []);

  // Generate customer segments
  useEffect(() => {
    if (customerData.length > 0) {
      const totalCustomers = customerData.length;
      
      const segmentData: CustomerSegment[] = [
        {
          name: 'Frequent Users',
          count: customerData.filter(c => c.visitCount > 25).length,
          percentage: Math.round((customerData.filter(c => c.visitCount > 25).length / totalCustomers) * 100),
          avgSpend: Math.round(customerData.filter(c => c.visitCount > 25).reduce((sum, c) => sum + c.averageSpend, 0) / Math.max(customerData.filter(c => c.visitCount > 25).length, 1)),
          characteristics: ['Visit 2+ times per week', 'High loyalty', 'Prefer specific machines'],
          recommendations: ['VIP treatment program', 'Advance booking priority', 'Loyalty rewards']
        },
        {
          name: 'High Value',
          count: customerData.filter(c => c.totalSpent > 300).length,
          percentage: Math.round((customerData.filter(c => c.totalSpent > 300).length / totalCustomers) * 100),
          avgSpend: Math.round(customerData.filter(c => c.totalSpent > 300).reduce((sum, c) => sum + c.averageSpend, 0) / Math.max(customerData.filter(c => c.totalSpent > 300).length, 1)),
          characteristics: ['Premium service users', 'Large loads', 'Willing to pay for convenience'],
          recommendations: ['Premium service packages', 'Bulk discounts', 'Express service options']
        },
        {
          name: 'At Risk',
          count: customerData.filter(c => c.churnRisk === 'high').length,
          percentage: Math.round((customerData.filter(c => c.churnRisk === 'high').length / totalCustomers) * 100),
          avgSpend: Math.round(customerData.filter(c => c.churnRisk === 'high').reduce((sum, c) => sum + c.averageSpend, 0) / Math.max(customerData.filter(c => c.churnRisk === 'high').length, 1)),
          characteristics: ['Haven\'t visited recently', 'Declining usage', 'May switch competitors'],
          recommendations: ['Win-back campaigns', 'Special offers', 'Personal outreach']
        },
        {
          name: 'Weekend Warriors',
          count: customerData.filter(c => c.preferredDay === 'Saturday' || c.preferredDay === 'Sunday').length,
          percentage: Math.round((customerData.filter(c => c.preferredDay === 'Saturday' || c.preferredDay === 'Sunday').length / totalCustomers) * 100),
          avgSpend: Math.round(customerData.filter(c => c.preferredDay === 'Saturday' || c.preferredDay === 'Sunday').reduce((sum, c) => sum + c.averageSpend, 0) / Math.max(customerData.filter(c => c.preferredDay === 'Saturday' || c.preferredDay === 'Sunday').length, 1)),
          characteristics: ['Weekend-only visits', 'Large family loads', 'Peak time users'],
          recommendations: ['Weekend promotions', 'Family packages', 'Reserve-ahead system']
        }
      ];

      setSegments(segmentData);

      // Generate analytics
      const analyticsData = {
        totalCustomers: totalCustomers,
        activeCustomers: customerData.filter(c => new Date(c.lastVisit) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length,
        newCustomers: customerData.filter(c => new Date(c.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length,
        averageLifetimeValue: Math.round(customerData.reduce((sum, c) => sum + c.lifetime_value, 0) / totalCustomers),
        averageVisitValue: Math.round(customerData.reduce((sum, c) => sum + c.averageSpend, 0) / totalCustomers * 100) / 100,
        churnRate: Math.round((customerData.filter(c => c.churnRisk === 'high').length / totalCustomers) * 100),
        loyaltyDistribution: {
          bronze: customerData.filter(c => c.loyaltyTier === 'bronze').length,
          silver: customerData.filter(c => c.loyaltyTier === 'silver').length,
          gold: customerData.filter(c => c.loyaltyTier === 'gold').length,
          platinum: customerData.filter(c => c.loyaltyTier === 'platinum').length
        },
        paymentMethods: {
          card: customerData.filter(c => c.paymentMethod === 'card').length,
          mobile: customerData.filter(c => c.paymentMethod === 'mobile').length,
          cash: customerData.filter(c => c.paymentMethod === 'cash').length,
          loyalty: customerData.filter(c => c.paymentMethod === 'loyalty').length
        }
      };

      setAnalytics(analyticsData);
    }
  }, [customerData]);

  const filteredCustomers = customerData.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-500';
      case 'gold': return 'bg-yellow-500';
      case 'silver': return 'bg-gray-400';
      case 'bronze': return 'bg-orange-600';
      default: return 'bg-gray-500';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const generateCustomerReport = () => {
    setLoading(true);
    setTimeout(() => {
      toast({
        title: "Report Generated",
        description: "Customer intelligence report ready for download"
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="CUSTOMER INTELLIGENCE CENTER"
        subtitle="AI-POWERED CUSTOMER ANALYTICS & INSIGHTS"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              <Activity className="w-3 h-3 mr-1" />
              TRACKING ACTIVE
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              {analytics?.totalCustomers || 0} CUSTOMERS
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Analytics Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Key Metrics Overview */}
          <IndustrialPanel title="KEY PERFORMANCE INDICATORS" status="operational">
            {analytics && (
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="font-mono font-bold text-steel-700 text-xs">TOTAL CUSTOMERS</span>
                  </div>
                  <p className="font-mono text-2xl font-bold text-blue-700">{analytics.totalCustomers}</p>
                  <p className="font-mono text-xs text-steel-600">Active: {analytics.activeCustomers}</p>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <UserPlus className="h-5 w-5 text-green-600" />
                    <span className="font-mono font-bold text-steel-700 text-xs">NEW (30 DAYS)</span>
                  </div>
                  <p className="font-mono text-2xl font-bold text-green-700">{analytics.newCustomers}</p>
                  <p className="font-mono text-xs text-steel-600">Growth rate</p>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-5 w-5 text-purple-600" />
                    <span className="font-mono font-bold text-steel-700 text-xs">AVG LIFETIME</span>
                  </div>
                  <p className="font-mono text-2xl font-bold text-purple-700">${analytics.averageLifetimeValue}</p>
                  <p className="font-mono text-xs text-steel-600">Per customer</p>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <span className="font-mono font-bold text-steel-700 text-xs">CHURN RISK</span>
                  </div>
                  <p className="font-mono text-2xl font-bold text-orange-700">{analytics.churnRate}%</p>
                  <p className="font-mono text-xs text-steel-600">At risk customers</p>
                </div>
              </div>
            )}
          </IndustrialPanel>

          {/* Customer Segments */}
          <IndustrialPanel title="CUSTOMER SEGMENTS ANALYSIS" status="operational">
            <div className="space-y-4">
              {segments.map((segment, index) => (
                <div key={index} className="bg-white border border-steel-300 rounded p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-mono font-bold text-steel-800 text-lg">{segment.name}</h4>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="font-mono text-sm text-steel-600">
                          {segment.count} customers ({segment.percentage}%)
                        </span>
                        <span className="font-mono text-sm text-steel-600">
                          Avg: ${segment.avgSpend}/visit
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-mono font-bold text-steel-700 text-sm mb-2">CHARACTERISTICS:</h5>
                      <ul className="space-y-1">
                        {segment.characteristics.map((char, charIndex) => (
                          <li key={charIndex} className="font-mono text-xs text-steel-600 flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {char}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-mono font-bold text-steel-700 text-sm mb-2">RECOMMENDATIONS:</h5>
                      <ul className="space-y-1">
                        {segment.recommendations.map((rec, recIndex) => (
                          <li key={recIndex} className="font-mono text-xs text-steel-600 flex items-center gap-2">
                            <Target className="h-3 w-3 text-blue-600" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </IndustrialPanel>

          {/* Customer Search & List */}
          <IndustrialPanel title="CUSTOMER DATABASE" status="operational">
            <div className="space-y-4">
              {/* Search and Filters */}
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search customers by name, phone, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="font-mono bg-white border-2 border-steel-300"
                  />
                </div>
                <Select value={selectedSegment} onValueChange={setSelectedSegment}>
                  <SelectTrigger className="w-48 font-mono bg-white border-2 border-steel-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ALL CUSTOMERS</SelectItem>
                    <SelectItem value="frequent">FREQUENT USERS</SelectItem>
                    <SelectItem value="high-value">HIGH VALUE</SelectItem>
                    <SelectItem value="at-risk">AT RISK</SelectItem>
                  </SelectContent>
                </Select>
                <IndustrialButton onClick={generateCustomerReport} disabled={loading}>
                  <Download className="w-4 h-4 mr-2" />
                  EXPORT
                </IndustrialButton>
              </div>

              {/* Customer List */}
              <div className="max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  {filteredCustomers.slice(0, 10).map((customer) => (
                    <div key={customer.id} className="bg-white border border-steel-300 rounded p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-mono font-bold text-steel-800">{customer.name}</span>
                            <Badge className={`${getTierColor(customer.loyaltyTier)} text-white font-mono text-xs`}>
                              {customer.loyaltyTier.toUpperCase()}
                            </Badge>
                            <Badge className={`${getRiskColor(customer.churnRisk)} text-white font-mono text-xs`}>
                              {customer.churnRisk.toUpperCase()} RISK
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-5 gap-4 text-xs">
                            <div>
                              <span className="font-mono text-steel-600">VISITS:</span>
                              <span className="font-mono font-bold ml-1">{customer.visitCount}</span>
                            </div>
                            <div>
                              <span className="font-mono text-steel-600">SPENT:</span>
                              <span className="font-mono font-bold ml-1">${customer.totalSpent}</span>
                            </div>
                            <div>
                              <span className="font-mono text-steel-600">AVG:</span>
                              <span className="font-mono font-bold ml-1">${customer.averageSpend}</span>
                            </div>
                            <div>
                              <span className="font-mono text-steel-600">LAST:</span>
                              <span className="font-mono font-bold ml-1">{customer.lastVisit}</span>
                            </div>
                            <div>
                              <span className="font-mono text-steel-600">LTV:</span>
                              <span className="font-mono font-bold ml-1">${customer.lifetime_value}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <IndustrialButton size="sm" className="px-2 py-1">
                            <Mail className="w-3 h-3" />
                          </IndustrialButton>
                          <IndustrialButton size="sm" className="px-2 py-1">
                            <Phone className="w-3 h-3" />
                          </IndustrialButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </IndustrialPanel>
        </div>

        {/* Sidebar - Analytics & Actions */}
        <div className="space-y-6">
          
          {/* Loyalty Distribution */}
          <IndustrialPanel title="LOYALTY TIERS" status="operational">
            {analytics && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded border border-purple-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-purple-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">PLATINUM</span>
                  </div>
                  <span className="font-mono font-bold text-purple-700">{analytics.loyaltyDistribution.platinum}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded border border-yellow-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">GOLD</span>
                  </div>
                  <span className="font-mono font-bold text-yellow-700">{analytics.loyaltyDistribution.gold}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-gray-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">SILVER</span>
                  </div>
                  <span className="font-mono font-bold text-gray-700">{analytics.loyaltyDistribution.silver}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded border border-orange-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-orange-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">BRONZE</span>
                  </div>
                  <span className="font-mono font-bold text-orange-700">{analytics.loyaltyDistribution.bronze}</span>
                </div>
              </div>
            )}
          </IndustrialPanel>

          {/* Payment Methods */}
          <IndustrialPanel title="PAYMENT ANALYTICS" status="operational">
            {analytics && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-200">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-blue-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">CARD</span>
                  </div>
                  <span className="font-mono font-bold text-blue-700">{analytics.paymentMethods.card}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-green-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">MOBILE</span>
                  </div>
                  <span className="font-mono font-bold text-green-700">{analytics.paymentMethods.mobile}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">CASH</span>
                  </div>
                  <span className="font-mono font-bold text-gray-700">{analytics.paymentMethods.cash}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded border border-purple-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-purple-600" />
                    <span className="font-mono text-sm font-bold text-steel-700">LOYALTY</span>
                  </div>
                  <span className="font-mono font-bold text-purple-700">{analytics.paymentMethods.loyalty}</span>
                </div>
              </div>
            )}
          </IndustrialPanel>

          {/* Quick Actions */}
          <IndustrialPanel title="CUSTOMER ACTIONS" status="operational">
            <div className="space-y-3">
              <IndustrialButton className="w-full" size="sm">
                <UserPlus className="w-4 h-4 mr-2" />
                NEW CUSTOMER CAMPAIGN
              </IndustrialButton>
              
              <IndustrialButton className="w-full" size="sm" variant="warning">
                <AlertTriangle className="w-4 h-4 mr-2" />
                WIN-BACK AT-RISK
              </IndustrialButton>
              
              <IndustrialButton className="w-full" size="sm">
                <Repeat className="w-4 h-4 mr-2" />
                LOYALTY REWARDS
              </IndustrialButton>
              
              <IndustrialButton className="w-full" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                USAGE ANALYTICS
              </IndustrialButton>
            </div>
          </IndustrialPanel>
        </div>
      </div>
    </IndustrialGrid>
  );
}