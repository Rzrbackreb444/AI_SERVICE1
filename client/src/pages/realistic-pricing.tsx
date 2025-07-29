import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { CheckCircle, X, Star, ArrowRight, Brain, Zap, Shield, Building2, Sparkles } from "lucide-react";
import { SubscriptionLoader } from "@/components/LaundryIQLoader";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import { Link } from "wouter";
import SEOMetadata, { generateSoftwareSchema } from "@/components/seo-metadata";
import SocialSharing, { LaundryIQSocialConfig } from "@/components/social-sharing";

export default function RealisticPricing() {
  const [email, setEmail] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "pro" | "enterprise">("pro");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const { toast } = useToast();

  const subscriptionMutation = useMutation({
    mutationFn: async (data: { email: string; plan: string; billing: string }) => {
      return apiRequest('POST', '/api/subscribe', data);
    },
    onSuccess: async (response) => {
      const data = await response.json();
      toast({
        title: "Welcome to LaundryIQ™!",
        description: `Your 3-day free trial has started. Check your email for access details.`,
        variant: "default",
      });
      // Redirect to onboarding
      window.location.href = '/magic-login?plan=' + selectedPlan;
    },
    onError: (error) => {
      toast({
        title: "Subscription Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  });

  const handleSubscribe = () => {
    if (email && email.includes('@')) {
      subscriptionMutation.mutate({
        email,
        plan: selectedPlan,
        billing: billingCycle
      });
    }
  };

  const pricingPlans = {
    basic: {
      name: "LaundryIQ™ Starter",
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        "Service Guy AI diagnostics (5 per month)",
        "Basic location analysis",
        "Email support",
        "Equipment maintenance alerts",
        "Basic POS functionality",
        "Customer management"
      ],
      notIncluded: [
        "Unlimited AI diagnostics",
        "Advanced analytics", 
        "Automated blog system",
        "Priority support",
        "API access"
      ],
      badge: null,
      description: "Perfect for single location testing our platform",
      icon: Brain,
      color: "from-blue-500 to-blue-600"
    },
    pro: {
      name: "LaundryIQ™ Professional", 
      monthlyPrice: 149,
      annualPrice: 119,
      features: [
        "Unlimited AI diagnostics",
        "Complete POS system",
        "Advanced analytics dashboard",
        "Location intelligence",
        "Automated marketing campaigns",
        "Parts catalog & ordering",
        "Revenue optimization AI",
        "24/7 phone & email support",
        "Equipment monitoring",
        "Customer loyalty programs"
      ],
      notIncluded: [
        "Multiple locations",
        "White-label branding",
        "API access",
        "Autopilot system"
      ],
      badge: "Most Popular",
      description: "Complete business management for serious operators",
      icon: Zap,
      color: "from-purple-500 to-purple-600"
    },
    enterprise: {
      name: "LaundryIQ™ Enterprise",
      monthlyPrice: 299,
      annualPrice: 249,
      features: [
        "Everything in Professional",
        "Multiple location management",
        "Full autopilot system",
        "Automated content marketing",
        "White-label branding",
        "API access & integrations",
        "Dedicated account manager",
        "Priority 24/7 support",
        "Custom training & setup",
        "Advanced business intelligence",
        "Bulk parts ordering",
        "Revenue sharing programs"
      ],
      notIncluded: [],
      badge: "Best for Chains",
      description: "Complete automation for multi-location operations",
      icon: Building2,
      color: "from-green-500 to-green-600"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <OptimalSocialMeta 
        title="LaundryIQ™ Pricing - The Alpha and Omega of Laundry Software"
        description="Complete laundry business management from $149/month. AI diagnostics, POS system, analytics, and automation. 7-day free trial."
      />
      
      {/* Header */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900">
              LaundryIQ™ Pricing
            </h1>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 px-2">
            The Alpha and Omega of Commercial Laundry Software
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            Complete business management covering operations, analytics, AI diagnostics, automated marketing, and revenue optimization. Everything else is just noise - this is THE solution.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4">
            <span className={`text-base sm:text-lg font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-600'}`}>
              Monthly
            </span>
            <Switch 
              checked={billingCycle === 'annual'} 
              onCheckedChange={(checked) => setBillingCycle(checked ? 'annual' : 'monthly')}
            />
            <span className={`text-base sm:text-lg font-medium ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-600'}`}>
              Annual <span className="text-green-600 font-bold">(Save 20%)</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {Object.entries(pricingPlans).map(([key, plan]) => {
              const isSelected = selectedPlan === key;
              const currentPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
              const savings = billingCycle === 'annual' ? (plan.monthlyPrice - plan.annualPrice) * 12 : 0;
              const Icon = plan.icon;
              
              return (
                <Card key={key} className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${isSelected ? 'ring-2 ring-blue-500 shadow-xl' : ''} ${key === 'pro' ? 'lg:scale-105 lg:shadow-xl' : ''} w-full`}>
                  {plan.badge && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-2 text-xs sm:text-sm font-semibold">
                      {plan.badge}
                    </div>
                  )}
                  
                  <CardContent className={`p-4 sm:p-6 lg:p-8 ${plan.badge ? 'pt-12 sm:pt-16' : ''}`}>
                    <div className="text-center mb-8">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                      
                      <div className="mb-4">
                        <div className="text-5xl font-bold text-gray-900 mb-2">
                          ${currentPrice}
                          <span className="text-lg text-gray-500 font-normal">/mo</span>
                        </div>
                        {billingCycle === 'annual' && savings > 0 && (
                          <div className="text-green-600 font-semibold">
                            Save ${savings}/year
                          </div>
                        )}
                        {billingCycle === 'annual' && (
                          <div className="text-sm text-gray-500">
                            Billed ${currentPrice * 12}/year
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                      
                      {plan.notIncluded.map((feature, index) => (
                        <div key={index} className="flex items-start opacity-50">
                          <X className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() => setSelectedPlan(key as any)}
                      className={`w-full py-2 sm:py-3 text-sm sm:text-base lg:text-lg font-semibold transition-all duration-200 ${
                        isSelected 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      {isSelected ? 'Selected Plan' : 'Select Plan'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why This Is the Best Investment You'll Make</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-red-600 mb-4">$1,821</div>
              <h4 className="font-bold text-gray-900 mb-2">Competitor Software</h4>
              <p className="text-gray-600">Monthly cost for equivalent features across multiple platforms</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-4">$149</div>
              <h4 className="font-bold text-gray-900 mb-2">LaundryIQ Professional</h4>
              <p className="text-gray-600">Complete all-in-one business management platform</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-4">$1,672</div>
              <h4 className="font-bold text-gray-900 mb-2">You Save Monthly</h4>
              <p className="text-gray-600">91% cost savings vs fragmented competitor solutions</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Real Customer Success</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$156K</div>
                <p className="text-sm text-gray-600">Metro Laundromat<br/>Annual revenue increase</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">45%</div>
                <p className="text-sm text-gray-600">Sunrise Coin Laundry<br/>Profit margin improvement</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$89K</div>
                <p className="text-sm text-gray-600">Valley Wash<br/>Equipment costs avoided</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Start Your Free Trial?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join the operators who've chosen THE solution for commercial laundry management
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Selected: {pricingPlans[selectedPlan].name}
              </h3>
              <div className="text-3xl font-bold text-blue-600">
                ${billingCycle === 'monthly' ? pricingPlans[selectedPlan].monthlyPrice : pricingPlans[selectedPlan].annualPrice}/month
              </div>
              {billingCycle === 'annual' && (
                <div className="text-green-600 font-semibold mt-2">
                  20% savings with annual billing
                </div>
              )}
            </div>
            
            <div className="mb-6">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-lg p-4 text-center"
              />
            </div>
            
            <Button
              onClick={handleSubscribe}
              disabled={!email || subscriptionMutation.isPending}
              className="w-full py-3 sm:py-4 text-base sm:text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white"
            >
              {subscriptionMutation.isPending ? (
                <SubscriptionLoader />
              ) : (
                <>
                  <span className="hidden sm:inline">Start 3-Day Free Trial</span>
                  <span className="sm:hidden">Start Free Trial</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </>
              )}
            </Button>
            
            <p className="text-sm text-gray-500 mt-4">
              ✓ No credit card required ✓ Cancel anytime ✓ Full access during trial
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link href="/magic-login">
              <Button variant="outline" className="text-blue-600 hover:text-blue-700">
                Already have an account? Sign in
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}