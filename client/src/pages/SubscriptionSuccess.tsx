import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Mail, 
  Calendar, 
  CreditCard,
  ArrowRight,
  Star,
  Shield,
  Zap
} from "lucide-react";

export default function SubscriptionSuccess() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setSessionId(urlParams.get('session_id'));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to LaundryIQ!</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your 10-day free trial is now active. We've sent you a welcome email with everything you need to get started.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          
          {/* Trial Information */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Calendar className="w-5 h-5" />
                Your Free Trial
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Trial Period:</span>
                    <Badge className="bg-green-500 text-white">10 Days Free</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Started: {new Date().toLocaleDateString()}</div>
                    <div>Ends: {new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toLocaleDateString()}</div>
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <strong>No Surprises:</strong> Your card will only be charged after your 10-day trial ends. 
                      Cancel anytime with one click at laundryiq.solutions/subscription
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Get Started Now
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 rounded-full p-1 mt-1">
                    <span className="text-xs font-bold text-blue-600 px-2">1</span>
                  </div>
                  <div>
                    <div className="font-semibold">Check Your Email</div>
                    <div className="text-sm text-gray-600">We've sent setup instructions and your account details</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 rounded-full p-1 mt-1">
                    <span className="text-xs font-bold text-blue-600 px-2">2</span>
                  </div>
                  <div>
                    <div className="font-semibold">Access Your Dashboard</div>
                    <div className="text-sm text-gray-600">Start using AI diagnostics and business intelligence tools</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 rounded-full p-1 mt-1">
                    <span className="text-xs font-bold text-blue-600 px-2">3</span>
                  </div>
                  <div>
                    <div className="font-semibold">Get Support</div>
                    <div className="text-sm text-gray-600">Our team is here to help you succeed</div>
                  </div>
                </div>

                <Button 
                  onClick={() => window.location.href = "/"}
                  className="w-full bg-blue-600 hover:bg-blue-700 mt-4"
                >
                  Access LaundryIQ Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Email Confirmation */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Check Your Email Inbox</h3>
                <p className="text-gray-600 text-sm">
                  We've sent you a welcome email with login instructions, feature guides, and important trial information. 
                  If you don't see it in 5 minutes, check your spam folder.
                </p>
              </div>
              <Button 
                variant="outline"
                onClick={() => window.open('mailto:support@laundryiq.solutions?subject=Welcome Email Not Received')}
              >
                Didn't Receive Email?
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="text-center pt-6">
              <CreditCard className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Easy Cancellation</h3>
              <p className="text-sm text-gray-600">
                Cancel anytime with one click. No phone calls, no forms, no hassle.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="text-center pt-6">
              <Mail className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Trial Reminders</h3>
              <p className="text-sm text-gray-600">
                We'll email you before your trial ends so there are never any surprises.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="text-center pt-6">
              <Star className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">
                Get help anytime at support@laundryiq.solutions or (479) 883-4314.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Debug Info (only show if session_id present) */}
        {sessionId && (
          <Card className="mt-8 bg-gray-50 border-gray-200">
            <CardContent className="pt-6">
              <div className="text-xs text-gray-500">
                <strong>Session ID:</strong> {sessionId}
                <br />
                <strong>Timestamp:</strong> {new Date().toISOString()}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}