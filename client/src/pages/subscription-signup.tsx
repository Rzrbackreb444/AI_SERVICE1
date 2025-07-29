import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle, DollarSign, Users, BarChart3, Wrench, ArrowRight } from "lucide-react";

const FEATURES = [
  { icon: BarChart3, title: "Business Dashboard", desc: "Real-time revenue tracking and analytics" },
  { icon: DollarSign, title: "POS Terminal", desc: "Complete point-of-sale system with payments" },
  { icon: Users, title: "Customer Management", desc: "Track customers and loyalty programs" },
  { icon: Wrench, title: "Equipment Monitoring", desc: "Basic machine status and maintenance alerts" },
];

export default function SubscriptionSignup() {
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const subscriptionMutation = useMutation({
    mutationFn: async (data: { email: string, businessName: string }) => {
      return await apiRequest("POST", "/api/create-subscription", data);
    },
    onSuccess: (data) => {
      toast({
        title: "Subscription Created!",
        description: "Welcome to LaundryIQ - your business platform is ready",
      });
      setIsProcessing(false);
      // In a real app, we'd redirect to a Stripe checkout or success page
      console.log("Subscription created:", data);
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Unable to create subscription",
        variant: "destructive",
      });
      setIsProcessing(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !businessName) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    subscriptionMutation.mutate({ email, businessName });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            LaundryIQ Business Platform
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Complete business management for laundromats
          </p>
          <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
            <DollarSign className="w-5 h-5 mr-2" />
            $149/month - Everything included
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Features */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included:</h2>
            
            {FEATURES.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow">
                <feature.icon className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">Why LaundryIQ?</h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Built specifically for laundromat owners
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Replaces multiple expensive systems
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Real-time business insights
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Easy to use, no technical expertise required
                </li>
              </ul>
            </div>
          </div>

          {/* Signup Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Start Your Subscription</CardTitle>
                <p className="text-gray-600">Join successful laundromat owners using LaundryIQ</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      type="text"
                      placeholder="Your Laundromat Name"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="owner@yourbusiness.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">LaundryIQ Platform</span>
                      <span className="font-semibold">$149.00/month</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>Total</span>
                      <span>$149.00/month</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Cancel anytime. No long-term contracts.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      "Creating Subscription..."
                    ) : (
                      <>
                        Start LaundryIQ Subscription
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    By subscribing, you agree to our terms of service and privacy policy.
                    Your subscription helps support a stroke survivor's family business.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}