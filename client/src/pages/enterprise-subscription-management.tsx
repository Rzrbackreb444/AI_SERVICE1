import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CreditCard, Users, TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface Subscription {
  id: string;
  customerEmail: string;
  plan: 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodEnd: string;
  amount: number;
  createdAt: string;
}

interface SubscriptionMetrics {
  totalSubscribers: number;
  monthlyRecurringRevenue: number;
  churnRate: number;
  averageRevenuePerUser: number;
  trialConversions: number;
}

export default function EnterpriseSubscriptionManagement() {
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState('');
  
  // Real subscription data fetching
  const { data: subscriptions, isLoading: subscriptionsLoading, refetch: refetchSubscriptions } = useQuery({
    queryKey: ['/api/subscriptions'],
    queryFn: () => apiRequest('GET', '/api/subscriptions')
  });

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['/api/subscription-metrics'],
    queryFn: () => apiRequest('GET', '/api/subscription-metrics')
  });

  // Real subscription creation
  const createSubscriptionMutation = useMutation({
    mutationFn: (data: { email: string; plan: string }) =>
      apiRequest('POST', '/api/create-subscription', data),
    onSuccess: () => {
      refetchSubscriptions();
      setCustomerEmail('');
      setSelectedPlan('');
    }
  });

  // Real subscription cancellation
  const cancelSubscriptionMutation = useMutation({
    mutationFn: (subscriptionId: string) =>
      apiRequest('POST', `/api/cancel-subscription/${subscriptionId}`),
    onSuccess: () => {
      refetchSubscriptions();
    }
  });

  const plans = [
    { id: 'starter', name: 'Starter', price: 49, description: 'Basic AI diagnostics' },
    { id: 'professional', name: 'Professional', price: 149, description: 'Complete business suite' },
    { id: 'enterprise', name: 'Enterprise', price: 299, description: 'Multi-location + support' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'trialing': return 'bg-blue-100 text-blue-800';
      case 'past_due': return 'bg-yellow-100 text-yellow-800';
      case 'canceled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'trialing': return <TrendingUp className="w-4 h-4" />;
      case 'past_due': return <AlertTriangle className="w-4 h-4" />;
      case 'canceled': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  if (subscriptionsLoading || metricsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Enterprise Subscription Management</h1>
            <p className="text-gray-600 mt-2">Manage customer subscriptions and revenue metrics</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Subscribers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics?.totalSubscribers || 0}</div>
              <p className="text-xs text-muted-foreground">Active subscriptions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${metrics?.monthlyRecurringRevenue || 0}</div>
              <p className="text-xs text-muted-foreground">Current MRR</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Revenue Per User</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${metrics?.averageRevenuePerUser || 0}</div>
              <p className="text-xs text-muted-foreground">ARPU</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Trial Conversions</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics?.trialConversions || 0}%</div>
              <p className="text-xs text-muted-foreground">Trial to paid rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Create New Subscription */}
        <Card>
          <CardHeader>
            <CardTitle>Create New Subscription</CardTitle>
            <CardDescription>Add a new customer subscription manually</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Customer Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="customer@business.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="plan">Subscription Plan</Label>
                <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    {plans.map((plan) => (
                      <SelectItem key={plan.id} value={plan.id}>
                        {plan.name} - ${plan.price}/month
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button 
                  onClick={() => createSubscriptionMutation.mutate({ email: customerEmail, plan: selectedPlan })}
                  disabled={!customerEmail || !selectedPlan || createSubscriptionMutation.isPending}
                  className="w-full"
                >
                  {createSubscriptionMutation.isPending ? 'Creating...' : 'Create Subscription'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscriptions List */}
        <Card>
          <CardHeader>
            <CardTitle>Active Subscriptions</CardTitle>
            <CardDescription>Manage existing customer subscriptions</CardDescription>
          </CardHeader>
          <CardContent>
            {subscriptions && subscriptions.length > 0 ? (
              <div className="space-y-4">
                {subscriptions.map((subscription: Subscription) => (
                  <div key={subscription.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="font-medium">{subscription.customerEmail}</p>
                        <p className="text-sm text-gray-500">
                          {plans.find(p => p.id === subscription.plan)?.name} - ${subscription.amount}/month
                        </p>
                        <p className="text-xs text-gray-400">
                          Next billing: {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge className={getStatusColor(subscription.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(subscription.status)}
                          <span className="capitalize">{subscription.status}</span>
                        </div>
                      </Badge>
                      
                      {subscription.status === 'active' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => cancelSubscriptionMutation.mutate(subscription.id)}
                          disabled={cancelSubscriptionMutation.isPending}
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  No subscriptions found. Create your first subscription above.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}