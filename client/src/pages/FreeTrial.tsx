import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Clock, Star, ArrowRight, Shield } from 'lucide-react';

export default function FreeTrial() {
  const trialFeatures = [
    'Full AI equipment diagnostics access',
    'Real-time machine monitoring',
    'Predictive maintenance alerts',
    'Customer behavior analytics',
    'Revenue optimization insights',
    'WhatsApp/SMS alert setup',
    'Complete ROI dashboard',
    'Business intelligence reports'
  ];

  const plans = [
    {
      name: 'Starter',
      price: '$49',
      description: 'Perfect for single location',
      features: ['Up to 15 machines', 'Basic analytics', 'Email alerts'],
      popular: false
    },
    {
      name: 'Professional', 
      price: '$149',
      description: 'Most popular choice',
      features: ['Unlimited machines', 'Advanced AI', 'Multi-channel alerts', 'Business intelligence'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$299', 
      description: 'For multiple locations',
      features: ['Multi-location management', 'Custom integrations', 'Priority support'],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 p-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <Badge className="bg-green-100 text-green-800 px-4 py-2">
            <Clock className="w-4 h-4 mr-2" />
            10-Day Free Trial
          </Badge>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Try LaundryIQ Risk-Free
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get full access to all features for 10 days. No credit card required. 
            Cancel anytime with zero charges.
          </p>
        </div>

        {/* Trial Benefits */}
        <Card className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              What You Get During Your Trial
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trialFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4">
                <Shield className="w-5 h-5 inline mr-2" />
                100% Risk-Free Guarantee
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-semibold">No Credit Card</div>
                  <div className="text-gray-600">Start immediately without payment info</div>
                </div>
                <div>
                  <div className="font-semibold">Cancel Anytime</div>
                  <div className="text-gray-600">One-click cancellation during trial</div>
                </div>
                <div>
                  <div className="font-semibold">Full Features</div>
                  <div className="text-gray-600">Complete access to all tools</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing Plans */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Choose Your Plan After Trial</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Start your trial now, decide on pricing later
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${
                plan.popular 
                  ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20 shadow-lg' 
                  : 'border-gray-200'
              }`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600">{plan.price}<span className="text-lg text-gray-500">/month</span></div>
                    <p className="text-sm text-gray-600">{plan.description}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => window.location.href = `/subscription-checkout?tier=${plan.name.toLowerCase()}`}
                  >
                    Start Free Trial
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <Card className="border-purple-200 bg-purple-50/30 dark:bg-purple-900/10">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              What Happens During Your First 10 Days
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-blue-600">1-3</span>
                </div>
                <h3 className="font-bold">Days 1-3: Setup & Relief</h3>
                <p className="text-sm text-gray-600">
                  Complete setup, connect machines, first predictive alerts active. 
                  Immediate peace of mind.
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-green-600">4-7</span>
                </div>
                <h3 className="font-bold">Days 4-7: AI Learning</h3>
                <p className="text-sm text-gray-600">
                  AI learns your equipment patterns. First failure prevention, 
                  typically saving $400-800.
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-purple-600">8-10</span>
                </div>
                <h3 className="font-bold">Days 8-10: ROI Proof</h3>
                <p className="text-sm text-gray-600">
                  Full business intelligence active. Clear ROI demonstration. 
                  Decision time with confidence.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="font-semibold">4.9/5 from 800+ owners</span>
              </div>
              <blockquote className="text-gray-700 dark:text-gray-300 italic">
                "By day 5, LaundryIQ had already identified a bearing issue that would have cost me $3,200. 
                The trial paid for itself before it even ended."
              </blockquote>
              <cite className="text-sm text-gray-600 mt-2 block">
                - Maria Santos, Sunshine Laundromat, Miami FL
              </cite>
            </div>
          </CardContent>
        </Card>

        {/* Final CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Start Your Risk-Free Trial Today
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join 800+ laundromat owners who use LaundryIQ to automate their business 
              and get their freedom back.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Start 10-Day Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Schedule Demo First
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-sm opacity-75">
              <div>✓ No credit card required</div>
              <div>✓ Full feature access</div>
              <div>✓ Cancel anytime</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}