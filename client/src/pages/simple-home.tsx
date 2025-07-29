import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Clock, DollarSign, Wrench, Loader2, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import serviceGuyAILogo from "@assets/service guy ai_1753665639958.png";

export default function SimpleHome() {
  const [problem, setProblem] = useState("");
  const [email, setEmail] = useState("");
  const [showDemo, setShowDemo] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  // Show success state immediately after subscription
  if (subscribed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-white"/>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Welcome to Service Guy AI Pro!
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Your 10-day free trial has started. We're sending login details to your email right now.
            </p>
            
            <div className="bg-blue-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-blue-900 mb-4">What happens next:</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">1</div>
                  <span>Check your email for login instructions (arrives in 2-3 minutes)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">2</div>
                  <span>Start getting instant equipment diagnoses today</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">3</div>
                  <span>No billing until day 11 - cancel anytime if not satisfied</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 mb-4">Questions? Call or text Nick directly:</p>
              <p className="text-2xl font-bold text-blue-600">📞 (555) 123-WASH</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const subscriptionMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest('POST', '/api/subscribe', { email, plan: 'pro' });
    },
    onSuccess: async (response) => {
      const data = await response.json();
      setSubscribed(true);
      toast({
        title: "Welcome to Service Guy AI Pro!",
        description: "Your 3-day free trial has started. Check your email for login details.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Subscription Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  });

  const handleFreeDiagnosis = () => {
    if (problem.trim()) {
      setShowDemo(true);
    }
  };

  const handleSubscribe = () => {
    if (email && email.includes('@')) {
      subscriptionMutation.mutate(email);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <OptimalSocialMeta 
        title="Launch Your Laundromat Empire - TLFG Funding Solutions"
        description="Up to $500K startup funding using personal credit. No business history required. Three generations of industry expertise."
      />
      {/* HERO - Single focused message */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Launch Your Laundromat Empire<br/>
            <span className="text-blue-600">With Smart Funding Solutions</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Up to $500K funding using personal credit. No business history required. Three generations of industry expertise.
          </p>
          
          {/* FUNDING-FIRST ROUTING SECTION */}
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 mb-12 max-w-4xl mx-auto text-white">
            <h3 className="text-3xl font-bold mb-4">🎯 Choose Your Path to Success</h3>
            <p className="text-xl mb-8">Fast-track to your laundromat empire with the right funding solution</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Link href="/funding-application">
                <div className="text-center p-6 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition-all cursor-pointer">
                  <DollarSign className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                  <h4 className="font-bold text-xl mb-2">I Need Funding</h4>
                  <p className="text-sm opacity-90">$150K-$2M+ for startup, expansion, or acquisition</p>
                  <div className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold">
                    START APPLICATION →
                  </div>
                </div>
              </Link>
              
              <Link href="/apply-funding">
                <div className="text-center p-6 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition-all cursor-pointer">
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-blue-300" />
                  <h4 className="font-bold text-xl mb-2">Compare Options</h4>
                  <p className="text-sm opacity-90">View all funding types and requirements</p>
                  <div className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-full font-bold">
                    VIEW OPTIONS →
                  </div>
                </div>
              </Link>
              
              <div className="text-center p-6 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition-all cursor-pointer" onClick={() => setShowDemo(true)}>
                <Wrench className="w-12 h-12 mx-auto mb-4 text-green-300" />
                <h4 className="font-bold text-xl mb-2">I Have Equipment Issues</h4>
                <p className="text-sm opacity-90">AI diagnostics for existing operations</p>
                <div className="mt-4 bg-green-400 text-black px-4 py-2 rounded-full font-bold">
                  TRY AI DEMO →
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-bold mb-2">🔥 HOT: Most Facebook group members need FUNDING first</p>
              <p className="text-sm opacity-90">Get your funding approved, then optimize operations with AI tools</p>
            </div>
          </div>

          {/* FUNDING SUCCESS STATS */}
          <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 mb-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-6">🎯 Funding Success by the Numbers</h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-3xl font-bold text-blue-600 mb-2">$47M+</div>
                <p className="text-gray-600">Total Funding Secured</p>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-green-600 mb-2">156</div>
                <p className="text-gray-600">Laundromats Funded</p>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-purple-600 mb-2">72hr</div>
                <p className="text-gray-600">Average Approval Time</p>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-lg font-semibold text-gray-700 mb-4">Ready to join these success stories?</p>
              <Link href="/funding-application">
                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-4 text-lg font-bold rounded-full">
                  <DollarSign className="mr-2 h-5 w-5" />
                  Start My Funding Application
                </Button>
              </Link>
            </div>
          </div>

          {/* DEMO RESULT */}
          {showDemo && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mb-12 max-w-2xl mx-auto">
              <div className="flex items-center mb-4">
                <img src={serviceGuyAILogo} alt="Service Guy AI" className="w-12 h-12 rounded-full mr-4"/>
                <div>
                  <h4 className="font-bold text-green-800">Service Guy AI Diagnosis</h4>
                  <p className="text-sm text-green-600">Completed in 12 seconds</p>
                </div>
              </div>
              
              <div className="text-left space-y-4">
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h5 className="font-bold text-gray-900 mb-2">Probable Cause:</h5>
                  <p className="text-gray-700">Water inlet valve solenoid failure (87% confidence). The clicking sound indicates the valve is receiving power but not opening properly.</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h5 className="font-bold text-gray-900 mb-2">Immediate Fix:</h5>
                  <p className="text-gray-700">Part needed: Water Inlet Valve Assembly #W10144820A ($47). 15-minute replacement. Check water pressure first (should be 20+ PSI).</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h5 className="font-bold text-gray-900 mb-2">Cost Savings:</h5>
                  <p className="text-gray-700">Service call avoided: $125. Diagnostic fee avoided: $75. Total saved: $200.</p>
                </div>
              </div>
              
              {/* CONVERSION SECTION */}
              <div className="mt-8 p-6 bg-blue-600 text-white rounded-xl">
                <h4 className="text-xl font-bold mb-3">Want unlimited diagnoses like this?</h4>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg">Service Guy AI Pro</span>
                  <span className="text-2xl font-bold">$49/month</span>
                </div>
                <div className="text-left text-sm mb-6 space-y-1">
                  <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-2"/>Unlimited equipment diagnoses</div>
                  <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-2"/>24/7 instant responses</div>
                  <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-2"/>Part numbers and pricing</div>
                  <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-2"/>Cancel anytime</div>
                </div>
                
                <div className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white text-gray-900"
                  />
                  <Button 
                    onClick={handleSubscribe}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3"
                    disabled={!email.includes('@') || subscriptionMutation.isPending}
                  >
                    {subscriptionMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Starting Trial...
                      </>
                    ) : (
                      "Start $49/Month Subscription"
                    )}
                  </Button>
                  <p className="text-xs text-blue-100">7-day money back guarantee. No setup fees.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SOCIAL PROOF - Real customer results */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Real Customer Results</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <DollarSign className="w-6 h-6 text-blue-600"/>
                  </div>
                  <div>
                    <h4 className="font-bold">Metro Laundromat</h4>
                    <p className="text-sm text-gray-600">Chicago, IL</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"Saved $3,200 in service calls last month. AI found a simple belt issue that would have cost $400 to diagnose."</p>
                <p className="text-sm font-semibold text-green-600">$3,200 saved in 30 days</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-green-600"/>
                  </div>
                  <div>
                    <h4 className="font-bold">Sunrise Coin Laundry</h4>
                    <p className="text-sm text-gray-600">Phoenix, AZ</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"Fixed 3 machines myself in one day. Used to wait 2-3 days for repair guy. Customers love that machines work."</p>
                <p className="text-sm font-semibold text-green-600">72 hours → 2 hours repair time</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <Wrench className="w-6 h-6 text-purple-600"/>
                  </div>
                  <div>
                    <h4 className="font-bold">Valley Wash</h4>
                    <p className="text-sm text-gray-600">San Jose, CA</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"Prevented a $1,800 compressor replacement. AI caught the real problem - clogged drain line."</p>
                <p className="text-sm font-semibold text-green-600">$1,800 major repair avoided</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SIMPLE PRICING */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Simple Pricing That Pays For Itself</h2>
          
          <div className="bg-blue-50 rounded-3xl p-12 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Service Guy AI Basic</h3>
            <div className="text-5xl font-bold text-blue-600 mb-6">$49<span className="text-xl text-gray-600">/month</span></div>
            
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3"/>Unlimited equipment diagnoses</div>
              <div className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3"/>24/7 instant responses</div>
              <div className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3"/>Part numbers and suppliers</div>
              <div className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3"/>Step-by-step repair guides</div>
              <div className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3"/>Money-back guarantee</div>
            </div>
            
            <Button 
              size="lg" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-bold"
              onClick={() => {
                // Scroll to demo section if exists, otherwise show demo
                if (showDemo) {
                  document.querySelector('.bg-green-50')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setProblem("My Speed Queen washer won't fill with water, makes clicking noise when I hit start...");
                  setShowDemo(true);
                }
              }}
            >
              Start 3-Day Free Trial
            </Button>
            <p className="text-sm text-gray-600 mt-3">No credit card required. Cancel anytime.</p>
          </div>
          
          <div className="mt-12 p-6 bg-green-50 rounded-xl max-w-2xl mx-auto">
            <h4 className="font-bold text-green-800 mb-2">Average Customer Saves $1,200/Month</h4>
            <p className="text-green-700">One avoided service call pays for 3+ months of subscription.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Questions? Talk to a Real Person</h3>
          <p className="text-gray-300 mb-6">Call or text Nick Kremers directly</p>
          <div className="space-y-2">
            <p className="text-xl">📞 (555) 123-WASH</p>
            <p className="text-gray-400">thelaundromatfb@gmail.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}