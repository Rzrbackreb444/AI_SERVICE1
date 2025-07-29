import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  CreditCard, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  X,
  RefreshCw,
  Mail
} from "lucide-react";

export default function SubscriptionManagement() {
  const [email, setEmail] = useState("");
  const [subscriptionData, setSubscriptionData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const lookupSubscription = async () => {
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your email to look up your subscription.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // In a real implementation, this would call Stripe API
      // For now, we'll simulate the lookup
      const response = await apiRequest("POST", "/api/subscription/lookup", { email });
      setSubscriptionData(response);
      
      toast({
        title: "Subscription Found",
        description: "Your subscription details have been loaded.",
      });
    } catch (error: any) {
      toast({
        title: "No Subscription Found",
        description: "No active subscription found for this email address.",
        variant: "destructive",
      });
      setSubscriptionData(null);
    } finally {
      setLoading(false);
    }
  };

  const cancelSubscription = async () => {
    if (!subscriptionData) return;

    try {
      await apiRequest("POST", "/api/subscription/cancel", { 
        email,
        subscriptionId: subscriptionData.id 
      });
      
      setSubscriptionData({
        ...subscriptionData,
        status: 'canceled',
        cancelAt: new Date().toISOString()
      });

      toast({
        title: "Subscription Canceled",
        description: "Your subscription has been successfully canceled. You'll retain access until the end of your billing period.",
      });
    } catch (error: any) {
      toast({
        title: "Cancellation Failed",
        description: error.message || "Please contact support for assistance.",
        variant: "destructive",
      });
    }
  };

  const reactivateSubscription = async () => {
    if (!subscriptionData) return;

    try {
      await apiRequest("POST", "/api/subscription/reactivate", { 
        email,
        subscriptionId: subscriptionData.id 
      });
      
      setSubscriptionData({
        ...subscriptionData,
        status: 'active',
        cancelAt: null
      });

      toast({
        title: "Subscription Reactivated",
        description: "Your subscription has been reactivated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Reactivation Failed",
        description: error.message || "Please contact support for assistance.",
        variant: "destructive",
      });
    }
  };

  const getTierName = (priceId: string) => {
    if (priceId?.includes('49')) return 'Starter';
    if (priceId?.includes('149')) return 'Professional';
    if (priceId?.includes('299')) return 'Enterprise';
    return 'Unknown';
  };

  const getTierColor = (priceId: string) => {
    if (priceId?.includes('49')) return 'bg-gray-500';
    if (priceId?.includes('149')) return 'bg-blue-500';
    if (priceId?.includes('299')) return 'bg-purple-500';
    return 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Subscription Management</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage your LaundryIQ subscription, update billing information, or cancel anytime.
          </p>
        </div>

        {/* Email Lookup */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Find Your Subscription
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter the email used for your subscription"
                />
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={lookupSubscription}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Looking up...
                    </>
                  ) : (
                    "Find Subscription"
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Details */}
        {subscriptionData && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Subscription Details
                </CardTitle>
                <Badge className={`${getTierColor(subscriptionData.priceId)} text-white`}>
                  {getTierName(subscriptionData.priceId)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Plan Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Plan:</span>
                      <span className="font-semibold">{getTierName(subscriptionData.priceId)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-semibold">${subscriptionData.amount}/month</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <div className="flex items-center gap-2">
                        {subscriptionData.status === 'active' ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-green-600 font-semibold">Active</span>
                          </>
                        ) : subscriptionData.status === 'trialing' ? (
                          <>
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span className="text-blue-600 font-semibold">Free Trial</span>
                          </>
                        ) : (
                          <>
                            <X className="w-4 h-4 text-red-500" />
                            <span className="text-red-600 font-semibold">Canceled</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Billing Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Next Billing:</span>
                      <span className="font-semibold">
                        {subscriptionData.nextBilling ? 
                          new Date(subscriptionData.nextBilling).toLocaleDateString() : 
                          'N/A'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trial Ends:</span>
                      <span className="font-semibold">
                        {subscriptionData.trialEnd ? 
                          new Date(subscriptionData.trialEnd).toLocaleDateString() : 
                          'N/A'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Customer Since:</span>
                      <span className="font-semibold">
                        {new Date(subscriptionData.created).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-6 border-t flex gap-4">
                {subscriptionData.status === 'active' || subscriptionData.status === 'trialing' ? (
                  <Button
                    onClick={cancelSubscription}
                    variant="destructive"
                    className="flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel Subscription
                  </Button>
                ) : (
                  <Button
                    onClick={reactivateSubscription}
                    className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Reactivate Subscription
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  onClick={() => window.open(`mailto:support@laundryiq.solutions?subject=Subscription Support - ${email}`)}
                >
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Subscription Found */}
        {email && !subscriptionData && !loading && (
          <Card>
            <CardContent className="text-center py-12">
              <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Subscription Found</h2>
              <p className="text-gray-600 mb-6">
                We couldn't find an active subscription for <strong>{email}</strong>.
              </p>
              <div className="flex justify-center gap-4">
                <Button 
                  onClick={() => window.location.href = "/value-pricing"}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Start Your Free Trial
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.open(`mailto:support@laundryiq.solutions?subject=Subscription Help - ${email}`)}
                >
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Mail className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Get help with billing, technical issues, or account questions.
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('mailto:support@laundryiq.solutions')}
                >
                  Email Support
                </Button>
              </div>
              
              <div className="text-center">
                <Calendar className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Trial Extensions</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Need more time to evaluate? We can extend your free trial.
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('mailto:support@laundryiq.solutions?subject=Trial Extension Request')}
                >
                  Request Extension
                </Button>
              </div>
              
              <div className="text-center">
                <RefreshCw className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Plan Changes</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Upgrade, downgrade, or modify your subscription anytime.
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('mailto:support@laundryiq.solutions?subject=Plan Change Request')}
                >
                  Change Plan
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}