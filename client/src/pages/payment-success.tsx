import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Download, ArrowRight, Mail } from "lucide-react";
import { Link } from "wouter";

export default function PaymentSuccess() {
  const [location] = useLocation();
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');
    const tier = urlParams.get('tier');
    const paymentIntentId = urlParams.get('payment_intent');
    
    setPaymentDetails({
      type,
      tier,
      paymentIntentId
    });

    // Send confirmation email or process order here
    if (paymentIntentId) {
      // TODO: Call API to process successful payment
      console.log('Payment successful:', { type, tier, paymentIntentId });
    }
  }, []);

  const getSuccessMessage = () => {
    if (!paymentDetails) return { title: "Payment Successful", description: "Thank you for your purchase!" };

    switch (paymentDetails.type) {
      case 'location-analysis':
        return {
          title: "Location Analysis Purchased!",
          description: "Your comprehensive location analysis report will be generated and delivered within 24-48 hours.",
          nextSteps: [
            "Check your email for order confirmation",
            "Our team will begin processing your analysis",
            "You'll receive the detailed report via email",
            "Follow-up consultation available if needed"
          ]
        };
      
      case 'service-guy-subscription':
        return {
          title: "Service Guy AI Activated!",
          description: "Your AI diagnostic subscription is now active and ready to use.",
          nextSteps: [
            "Access your dashboard immediately",
            "Start using AI diagnostics right away",
            "Download the mobile app (coming soon)",
            "Contact support for onboarding assistance"
          ]
        };
        
      case 'white-label-setup':
        return {
          title: "White-Label Setup Complete!",
          description: "Welcome to the TLFG partner program. Your platform setup is being processed.",
          nextSteps: [
            "Our team will contact you within 24 hours",
            "Complete onboarding and training sessions",
            "Receive your branded platform access",
            "Start generating revenue with your clients"
          ]
        };
        
      case 'white-label-subscription':
        return {
          title: "White-Label License Active!",
          description: "Your monthly licensing fee has been processed. Your platform access continues.",
          nextSteps: [
            "Continue serving your clients",
            "Monitor your revenue dashboard",
            "Access new features and updates",
            "Leverage our ongoing support"
          ]
        };
        
      default:
        return {
          title: "Payment Successful!",
          description: "Thank you for your purchase. Your order is being processed.",
          nextSteps: [
            "Check your email for confirmation",
            "Our team will contact you shortly",
            "Access your dashboard for updates"
          ]
        };
    }
  };

  const successInfo = getSuccessMessage();

  const handleContactSupport = () => {
    const subject = encodeURIComponent(`Payment Success Follow-up - ${paymentDetails?.type || 'General'}`);
    const body = encodeURIComponent(`
Hello LaundryIQ Team,

I've just completed a successful payment for ${paymentDetails?.type || 'a service'} (Tier: ${paymentDetails?.tier || 'N/A'}).

Payment Intent ID: ${paymentDetails?.paymentIntentId || 'Not available'}

Please confirm receipt and let me know the next steps.

Thank you!
    `);
    
    window.open(`mailto:thelaundromatfb@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        
        {/* Success Header */}
        <Card className="bg-white shadow-xl border-green-200">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              {successInfo.title}
            </CardTitle>
            <p className="text-lg text-gray-600 mt-2">
              {successInfo.description}
            </p>
            {paymentDetails?.paymentIntentId && (
              <Badge variant="outline" className="mt-4">
                Order ID: {paymentDetails.paymentIntentId.slice(-8).toUpperCase()}
              </Badge>
            )}
          </CardHeader>
        </Card>

        {/* Next Steps */}
        {successInfo.nextSteps && (
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">What Happens Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {successInfo.nextSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-sm font-medium">{index + 1}</span>
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4">
          <Button 
            onClick={handleContactSupport}
            variant="outline"
            className="flex items-center gap-2 border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            <Mail className="w-4 h-4" />
            Contact Support
          </Button>
          
          {paymentDetails?.type === 'service-guy-subscription' ? (
            <Link href="/service-guy-ai">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Access Dashboard
              </Button>
            </Link>
          ) : paymentDetails?.type === 'location-analysis' ? (
            <Link href="/dashboard">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
                <Download className="w-4 h-4" />
                View Orders
              </Button>
            </Link>
          ) : (
            <Link href="/">
              <Button className="w-full bg-gray-800 hover:bg-gray-900 text-white flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Return Home
              </Button>
            </Link>
          )}
        </div>

        {/* Support Information */}
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="text-center py-6">
            <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 text-sm mb-4">
              Our support team is available 24/7 to assist you with any questions.
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <div>
                <strong>Email:</strong> thelaundromatfb@gmail.com
              </div>
              <div>
                <strong>Response:</strong> Within 4 hours
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}