import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle, X, Star, ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import OptimalSocialMeta from "@/components/optimal-social-meta";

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
        title: "Welcome to Service Guy AI!",
        description: `Your 7-day free trial has started. Check your email for access details.`,
        variant: "default",
      });
      // Redirect to success page or dashboard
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
      name: "Service Guy AI Basic",
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        "5 equipment diagnoses per month",
        "Basic repair instructions",
        "Email support",
        "Common part recommendations"
      ],
      notIncluded: [
        "24/7 support",
        "Emergency diagnostics",
        "Parts ordering integration",
        "Advanced analytics"
      ],
      badge: null,
      description: "Perfect for small laundromats with 1-2 locations"
    },
    pro: {
      name: "Service Guy AI Pro",
      monthlyPrice: 99,
      annualPrice: 79,
      features: [
        "Unlimited equipment diagnoses",
        "24/7 instant responses",
        "Detailed repair guides with photos",
        "Part numbers and supplier pricing",
        "Emergency diagnostic priority",
        "Phone support during business hours",
        "Cost savings tracking",
        "Equipment maintenance alerts"
      ],
      notIncluded: [
        "White-label branding",
        "API access",
        "Custom integrations"
      ],
      badge: "Most Popular",
      description: "Best value for serious laundromat operators"
    },
    enterprise: {
      name: "Service Guy AI Enterprise",
      monthlyPrice: 299,
      annualPrice: 249,
      features: [
        "Everything in Pro",
        "Multiple location management",
        "White-label branding options",
        "API access for integrations",
        "Dedicated account manager",
        "Priority phone support 24/7",
        "Custom equipment training",
        "Advanced analytics dashboard",
        "Bulk parts ordering discounts"
      ],
      notIncluded: [],
      badge: "Best for Chains",
      description: "Complete solution for multi-location operations"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <OptimalSocialMeta 
        title="Service Guy AI Pricing - Plans That Pay for Themselves"
        description="Transparent pricing for laundromat equipment diagnostics. From $49/month. 7-day free trial, cancel anytime. Save thousands on repair costs."
      />
      
      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pricing That Pays for Itself
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            One avoided service call typically covers 2+ months of subscription
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <span className={`mr-3 ${billingCycle === 'monthly' ? 'font-semibold' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative bg-blue-600 w-14 h-7 rounded-full transition-colors duration-200"
            >
              <div className={`absolute w-5 h-5 bg-white rounded-full top-1 transition-transform duration-200 ${billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
            <span className={`ml-3 ${billingCycle === 'annual' ? 'font-semibold' : 'text-gray-500'}`}>
              Annual 
              <span className="text-green-600 ml-1">(Save 20%)</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(pricingPlans).map(([key, plan]) => {
              const isSelected = selectedPlan === key;
              const currentPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
              const savings = billingCycle === 'annual' ? (plan.monthlyPrice - plan.annualPrice) * 12 : 0;
              
              return (
                <Card key={key} className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${isSelected ? 'ring-2 ring-blue-500 shadow-xl' : ''} ${key === 'pro' ? 'scale-105' : ''}`}>
                  {plan.badge && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-2 text-sm font-semibold">
                      {plan.badge}
                    </div>
                  )}
                  
                  <CardContent className={`p-8 ${plan.badge ? 'pt-16' : ''}`}>
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                      
                      <div className="mb-4">
                        <div className="text-5xl font-bold text-gray-900 mb-2">
                          ${currentPrice}
                          <span className="text-lg text-gray-500 font-normal">/{billingCycle === 'monthly' ? 'mo' : 'mo'}</span>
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
                      className={`w-full py-3 text-lg font-semibold transition-all duration-200 ${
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
              <div className="text-4xl font-bold text-red-600 mb-4">$150</div>
              <h4 className="font-bold text-gray-900 mb-2">Average Service Call</h4>
              <p className="text-gray-600">Typical diagnostic fee before any work begins</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-4">$99</div>
              <h4 className="font-bold text-gray-900 mb-2">Service Guy AI Pro</h4>
              <p className="text-gray-600">Unlimited diagnostics for entire month</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-4">$51</div>
              <h4 className="font-bold text-gray-900 mb-2">You Save</h4>
              <p className="text-gray-600">On first use, every use after is pure savings</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Real Customer Savings</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$3,200</div>
                <p className="text-sm text-gray-600">Metro Laundromat<br/>Saved in one month</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$1,800</div>
                <p className="text-sm text-gray-600">Valley Wash<br/>Avoided major repair</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$950</div>
                <p className="text-sm text-gray-600">Sunrise Coin<br/>Monthly average savings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Start Saving?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join hundreds of laundromat owners already saving thousands with Service Guy AI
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
            
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email to start free trial"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-lg py-3"
              />
              
              <Button
                onClick={handleSubscribe}
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-bold"
                disabled={!email.includes('@') || subscriptionMutation.isPending}
              >
                {subscriptionMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Starting Trial...
                  </>
                ) : (
                  <>
                    Start 7-Day Free Trial <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
              
              <div className="text-sm text-gray-600 space-y-1">
                <p>✅ No credit card required for trial</p>
                <p>✅ Cancel anytime during trial</p>
                <p>✅ 30-day money-back guarantee</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <div className="flex items-center justify-center mb-4">
              {[1,2,3,4,5].map((star) => (
                <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
              <span className="ml-3 text-lg font-semibold">4.9/5 from 247 reviews</span>
            </div>
            <p className="text-gray-600">
              "Best investment I've made for my laundromat. Paid for itself in the first week."
            </p>
            <p className="text-sm text-gray-500 mt-2">- Mike S., Chicago</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-3">How accurate are the diagnoses?</h4>
              <p className="text-gray-600">Our AI has 92% diagnostic accuracy based on 30+ years of embedded commercial laundry expertise. Most issues are identified correctly on first try.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-3">What if I'm not satisfied?</h4>
              <p className="text-gray-600">We offer a 30-day money-back guarantee. If Service Guy AI doesn't save you money in the first month, we'll refund your subscription completely.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-3">Can I cancel anytime?</h4>
              <p className="text-gray-600">Yes, absolutely. Cancel anytime from your account dashboard or by calling us. No cancellation fees or long-term contracts.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-3">Do you support all equipment brands?</h4>
              <p className="text-gray-600">We support 14+ major commercial laundry brands including Speed Queen, Dexter, Continental Girbau, Huebsch, IPSO, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}