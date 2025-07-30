import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Phone, Mail, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";

export default function SimpleSalesPage() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple form submission - would integrate with email service
    console.log("Lead captured:", { email, phone });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Stop Guessing. Start Knowing.
          </h1>
          <h2 className="text-2xl text-blue-300 mb-6">
            AI Equipment Diagnostics That Save You $3,000+ Per Month
          </h2>
          <Badge className="bg-orange-600 text-white px-4 py-2 text-lg">
            92% Diagnostic Accuracy • 30-Day Free Trial
          </Badge>
        </div>

        {/* Problem/Solution */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-red-900/20 border-red-500">
            <CardHeader>
              <CardTitle className="text-red-300 flex items-center gap-2">
                <AlertTriangle className="h-6 w-6" />
                What You're Losing Right Now
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-3">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-red-400" />
                <span>$300-800 per service call when you guess wrong</span>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-red-400" />
                <span>$2,000+ per day in lost revenue during downtime</span>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-red-400" />
                <span>$500+ in customer refunds and complaints</span>
              </div>
              <div className="text-xl font-bold text-red-300 mt-4">
                Total Monthly Loss: $8,000-15,000
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-900/20 border-green-500">
            <CardHeader>
              <CardTitle className="text-green-300 flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                What LaundryIQ Saves You
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Know exactly what's wrong in 30 seconds</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Prevent 85% of equipment failures</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Order exact parts before technician arrives</span>
              </div>
              <div className="text-xl font-bold text-green-300 mt-4">
                Monthly Savings: $3,000-8,000
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Social Proof */}
        <div className="bg-white/10 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-white text-center mb-6">
            Real Results From Real Customers
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">$4,200</div>
              <div className="text-white">Saved in first month</div>
              <div className="text-sm text-blue-300">Metro Laundromat, Chicago</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">87%</div>
              <div className="text-white">Fewer service calls</div>
              <div className="text-sm text-blue-300">Sunshine Coin-Op, Miami</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">2 hours</div>
              <div className="text-white">Time saved daily</div>
              <div className="text-sm text-blue-300">Family Wash, Denver</div>
            </div>
          </div>
        </div>

        {/* Simple Pricing */}
        <Card className="max-w-md mx-auto mb-12 bg-white/10 border-blue-500">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-white">Simple Pricing</CardTitle>
            <div className="text-4xl font-bold text-blue-300">$149<span className="text-lg">/month</span></div>
            <div className="text-white">Everything included</div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>AI Equipment Diagnostics</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Predictive Maintenance Alerts</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Parts Ordering Automation</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>24/7 Equipment Monitoring</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Personal Setup & Training</span>
            </div>
          </CardContent>
        </Card>

        {/* Lead Capture Form */}
        {!submitted ? (
          <Card className="max-w-lg mx-auto bg-blue-900/30 border-blue-400">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-white">
                Start Your 30-Day Free Trial
              </CardTitle>
              <p className="text-blue-200">
                No credit card required. Personal setup included.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Phone number (for setup call)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg py-3"
                >
                  Start Free Trial Today
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="max-w-lg mx-auto bg-green-900/30 border-green-400">
            <CardContent className="text-center py-8">
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                You're All Set!
              </h3>
              <p className="text-green-200 mb-4">
                I'll personally call you within 24 hours to set up your equipment monitoring.
              </p>
              <div className="flex items-center justify-center gap-2 text-white">
                <Phone className="h-5 w-5" />
                <span>479-883-4314</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Personal Touch */}
        <div className="text-center mt-12">
          <div className="bg-white/10 rounded-lg p-6 max-w-2xl mx-auto">
            <h4 className="text-xl font-bold text-white mb-3">
              Built by a stroke survivor who knows your business
            </h4>
            <p className="text-blue-200 mb-4">
              I spent 30+ years in the laundry industry before my stroke at 36. 
              I built LaundryIQ because I know exactly what problems you face every day.
            </p>
            <div className="flex items-center justify-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>479-883-4314</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>nick@laundryiq.solutions</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}