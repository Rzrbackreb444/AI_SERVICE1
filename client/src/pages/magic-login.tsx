import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Mail, ArrowRight, Loader2, Sparkles, Brain, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

export default function MagicLogin() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [step, setStep] = useState<"login" | "register" | "sent" | "onboarding">("login");
  const [planFromUrl, setPlanFromUrl] = useState<string | null>(null);
  const { toast } = useToast();
  const [location] = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    if (plan) {
      setPlanFromUrl(plan);
    }
  }, []);

  const magicLinkMutation = useMutation({
    mutationFn: async (data: { email: string; firstName?: string; lastName?: string; company?: string }) => {
      return apiRequest('POST', '/api/auth/magic-link', data);
    },
    onSuccess: async (response) => {
      const data = await response.json();
      if (data.success) {
        setStep("sent");
        toast({
          title: "Magic Link Sent!",
          description: "Check your email for the secure login link.",
          variant: "default",
        });
      }
    },
    onError: async (error) => {
      try {
        const errorResponse = await error.response?.json();
        if (errorResponse?.needsRegistration) {
          setStep("register");
          toast({
            title: "Account Creation Required",
            description: "Please provide your details to create your LaundryIQ account.",
            variant: "default",
          });
        } else {
          toast({
            title: "Authentication Failed",
            description: errorResponse?.message || "Please try again.",
            variant: "destructive",
          });
        }
      } catch {
        toast({
          title: "Authentication Failed",
          description: "Please try again.",
          variant: "destructive",
        });
      }
    }
  });

  const handleSubmit = () => {
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (step === "register" && (!firstName || !lastName)) {
      toast({
        title: "Missing Information",
        description: "Please provide your first and last name.",
        variant: "destructive",
      });
      return;
    }

    magicLinkMutation.mutate({
      email,
      firstName: step === "register" ? firstName : undefined,
      lastName: step === "register" ? lastName : undefined,
      company: step === "register" ? company : undefined
    });
  };

  const planNames = {
    basic: "LaundryIQ™ Starter",
    pro: "LaundryIQ™ Professional",
    enterprise: "LaundryIQ™ Enterprise"
  };

  if (step === "sent") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <Mail className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Check Your Email</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              We've sent a secure login link to:
            </p>
            <div className="bg-blue-50 p-3 rounded-lg">
              <span className="font-semibold text-blue-700">{email}</span>
            </div>
            <p className="text-sm text-gray-500">
              Click the link in your email to access your LaundryIQ dashboard.
              {planFromUrl && ` Your ${planNames[planFromUrl as keyof typeof planNames] || 'selected'} plan will be activated automatically.`}
            </p>
            <Button
              onClick={() => setStep("login")}
              variant="outline"
              className="w-full"
            >
              Use Different Email
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to LaundryIQ™
          </h1>
          <p className="text-gray-600">
            {step === "register" ? "Create your account" : "Sign in to your account"}
          </p>
          {planFromUrl && (
            <div className="mt-4 p-3 bg-white rounded-lg border border-blue-200">
              <div className="flex items-center justify-center gap-2 text-blue-700">
                <Sparkles className="w-4 h-4" />
                <span className="font-semibold">
                  {planNames[planFromUrl as keyof typeof planNames] || 'Selected Plan'} - 7-Day Free Trial
                </span>
              </div>
            </div>
          )}
        </div>

        <Card>
          <CardContent className="p-6 space-y-6">
            {step === "register" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Smith"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="company">Business Name (Optional)</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Metro Laundromat"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </>
            )}

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={magicLinkMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
            >
              {magicLinkMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending Magic Link...
                </>
              ) : (
                <>
                  {step === "register" ? "Create Account & Send Link" : "Send Magic Link"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>

            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">
                Secure, passwordless authentication
              </p>
              
              {step === "login" ? (
                <Button
                  onClick={() => setStep("register")}
                  variant="ghost"
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                >
                  Don't have an account? Sign up
                </Button>
              ) : (
                <Button
                  onClick={() => setStep("login")}
                  variant="ghost"
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                >
                  Already have an account? Sign in
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="mt-8 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Brain className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">AI-Powered Diagnostics</h4>
                <p className="text-sm text-gray-600">92% accuracy equipment diagnostics</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Complete Business Suite</h4>
                <p className="text-sm text-gray-600">POS, analytics, marketing automation</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">91% Cost Savings</h4>
                <p className="text-sm text-gray-600">vs. fragmented competitor solutions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          <p>✓ 3-day free trial ✓ No credit card required ✓ Cancel anytime</p>
        </div>
      </div>
    </div>
  );
}