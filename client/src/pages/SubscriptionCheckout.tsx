import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  CreditCard, 
  Shield, 
  CheckCircle, 
  AlertTriangle,
  Star,
  Crown,
  Zap,
  ArrowLeft
} from "lucide-react";

export default function SubscriptionCheckout() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [existingSubscription, setExistingSubscription] = useState<any>(null);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [emailChecked, setEmailChecked] = useState(false);
  const [tier, setTier] = useState("professional");
  const { toast } = useToast();

  // Get tier from URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tierParam = urlParams.get('tier');
    if (tierParam && ['starter', 'professional', 'enterprise'].includes(tierParam)) {
      setTier(tierParam);
    }
  }, []);

  const tierConfig = {
    starter: {
      name: "Starter",
      price: 49,
      color: "gray",
      features: ["Basic POS System", "5 AI Diagnoses/month", "Basic Analytics", "Email Support"],
      paymentLink: "https://buy.stripe.com/7sY3cu5PXgcwe2D1bF7ss00"
    },
    professional: {
      name: "Professional",
      price: 149,
      color: "blue",
      features: ["Everything in Starter", "Unlimited AI Diagnoses", "Predictive Maintenance", "Business Intelligence", "Priority Support"],
      paymentLink: "https://buy.stripe.com/7sY3cua6d0dyaQrg6z7ss01"
    },
    enterprise: {
      name: "Enterprise",
      price: 299,
      color: "purple",
      features: ["Everything in Professional", "Unlimited Locations", "Advanced Analytics", "Custom Integrations", "24/7 Support"],
      paymentLink: "https://buy.stripe.com/9B600ia6d5xS3nZ5rV7ss02"
    }
  };

  const currentTier = tierConfig[tier as keyof typeof tierConfig] || tierConfig.professional;

  const checkEmailMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("POST", "/api/subscription/check-email", { email });
    },
    onSuccess: (data) => {
      if (data.hasSubscription) {
        setExistingSubscription(data.subscription);
        toast({
          title: "Existing Subscription Found",
          description: `You already have an active ${data.subscription.tier} subscription.`,
          variant: "destructive",
        });
      } else {
        setEmailChecked(true);
        toast({
          title: "Email Verified",
          description: "You can proceed with your subscription.",
        });
      }
      setIsCheckingEmail(false);
    },
    onError: () => {
      setEmailChecked(true);
      setIsCheckingEmail(false);
    },
  });

  const createCheckoutMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/subscription/create-checkout", data);
    },
    onSuccess: (data) => {
      // Redirect to Stripe Checkout
      window.location.href = data.checkoutUrl;
    },
    onError: (error: any) => {
      toast({
        title: "Checkout Failed",
        description: error.message || "Unable to create checkout session. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEmailCheck = () => {
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your email address to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsCheckingEmail(true);
    checkEmailMutation.mutate(email);
  };

  const handleSubscribe = () => {
    if (!name || !email || !phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    createCheckoutMutation.mutate({
      tier,
      email,
      name,
      phone,
      company,
      priceId: currentTier.paymentLink.split('/').pop(),
    });
  };

  const getTierIcon = () => {
    switch (tier) {
      case 'starter': return <CreditCard className="w-6 h-6" />;
      case 'professional': return <Star className="w-6 h-6" />;
      case 'enterprise': return <Crown className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  const getTierBadgeColor = () => {
    switch (tier) {
      case 'starter': return 'bg-gray-500';
      case 'professional': return 'bg-blue-500';
      case 'enterprise': return 'bg-purple-500';
      default: return 'bg-blue-500';
    }
  };

  if (existingSubscription) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12">
              <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Existing Subscription Found</h1>
              <p className="text-lg text-gray-600 mb-6">
                You already have an active <strong>{existingSubscription.tier}</strong> subscription for ${existingSubscription.price}/month.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2">Your Current Plan</h3>
                <div className="text-sm text-blue-700 space-y-1">
                  <div>Plan: {existingSubscription.tier}</div>
                  <div>Status: {existingSubscription.status}</div>
                  <div>Next Billing: {new Date(existingSubscription.nextBilling).toLocaleDateString()}</div>
                </div>
              </div>
              <div className="flex justify-center gap-4">
                <Button 
                  onClick={() => window.location.href = "/subscription"}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Manage Subscription
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = "/value-pricing"}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Pricing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = "/value-pricing"}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Pricing
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Start Your Free Trial</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete your information to begin your 10-day free trial of LaundryIQ {currentTier.name}.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Selected Plan Summary */}
          <Card className={`border-2 border-${currentTier.color}-500`}>
            <CardHeader className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                {getTierIcon()}
                <Badge className={`${getTierBadgeColor()} text-white`}>
                  {currentTier.name}
                </Badge>
              </div>
              <CardTitle className="text-2xl text-gray-900">
                ${currentTier.price}<span className="text-lg text-gray-600">/month</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800">10-Day Free Trial</span>
                </div>
                <p className="text-sm text-green-700">
                  No credit card required. Start using LaundryIQ immediately and only pay after your trial ends.
                </p>
              </div>

              <h3 className="font-semibold mb-3">What's Included:</h3>
              <ul className="space-y-2">
                {currentTier.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">Protected by Stripe</span>
                </div>
                <p className="text-sm text-blue-700">
                  Your payment information is secured by Stripe's enterprise-grade encryption. Cancel anytime with one click.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Form */}
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!emailChecked ? (
                <>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      disabled={isCheckingEmail}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      We'll check if you already have a subscription
                    </p>
                  </div>
                  <Button 
                    onClick={handleEmailCheck}
                    disabled={isCheckingEmail || !email}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {isCheckingEmail ? "Checking..." : "Verify Email & Continue"}
                  </Button>
                </>
              ) : (
                <>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-800">Email Verified: {email}</span>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Required for trial abuse prevention
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="company">Business Name (Optional)</Label>
                    <Input
                      id="company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your Laundromat LLC"
                    />
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5" />
                      <div className="text-sm text-yellow-800">
                        <strong>Important:</strong> After clicking "Start Free Trial", you'll be redirected to Stripe to set up your payment method. Your card will NOT be charged during the 10-day trial period.
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleSubscribe}
                    disabled={createCheckoutMutation.isPending}
                    className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
                  >
                    {createCheckoutMutation.isPending ? (
                      "Creating Checkout..."
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Start 10-Day Free Trial
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    By clicking "Start Free Trial", you agree to our Terms of Service and Privacy Policy. 
                    You can cancel anytime during your trial with no charges.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}