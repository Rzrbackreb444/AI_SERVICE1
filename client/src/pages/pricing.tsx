import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckIcon, HeartIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useToast } from '@/hooks/use-toast';

const PricingPage = () => {
  const [isMonthly, setIsMonthly] = useState(true);
  const { toast } = useToast();

  const handleSubscribe = (plan: string) => {
    toast({
      title: "Coming Soon!",
      description: `${plan} subscription will be available soon. Join our waitlist!`,
    });
  };

  const plans = [
    {
      name: "Basic",
      monthlyPrice: 29,
      yearlyPrice: 290,
      description: "Perfect for casual dating",
      features: [
        "50 daily swipes",
        "See who likes you",
        "Basic matching algorithm",
        "Standard profile features",
        "Email support"
      ],
      color: "pink",
      popular: false
    },
    {
      name: "Premium",
      monthlyPrice: 49,
      yearlyPrice: 490,
      description: "Most popular choice",
      features: [
        "Unlimited swipes",
        "See who likes you",
        "Advanced matching algorithm",
        "Boost your profile",
        "Premium profile features",
        "Priority support",
        "Read receipts"
      ],
      color: "rose",
      popular: true
    },
    {
      name: "Elite",
      monthlyPrice: 99,
      yearlyPrice: 990,
      description: "For serious relationships",
      features: [
        "Everything in Premium",
        "AI-powered compatibility matching",
        "Personal dating coach",
        "Verified profiles only",
        "Exclusive events access",
        "VIP customer support",
        "Advanced privacy controls",
        "Travel passport feature"
      ],
      color: "purple",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Find Your Perfect American Match
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Choose the plan that's right for your dating journey
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className={`text-lg ${isMonthly ? 'text-white' : 'text-white/60'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsMonthly(!isMonthly)}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  isMonthly ? 'bg-white/30' : 'bg-green-500'
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    isMonthly ? 'left-1' : 'left-9'
                  }`}
                />
              </button>
              <span className={`text-lg ${!isMonthly ? 'text-white' : 'text-white/60'}`}>
                Yearly
              </span>
              {!isMonthly && (
                <Badge className="bg-green-500 text-white">
                  Save 20%
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`relative bg-white/95 backdrop-blur-md border-0 shadow-2xl transition-transform hover:scale-105 ${
                plan.popular ? 'ring-4 ring-yellow-400' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-yellow-400 text-yellow-900 px-4 py-2 text-sm font-bold">
                    <SparklesIcon className="h-4 w-4 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800 mb-2">
                  {plan.name}
                </CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">
                    ${isMonthly ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-gray-600 ml-2">
                    /{isMonthly ? 'month' : 'year'}
                  </span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  onClick={() => handleSubscribe(plan.name)}
                  className={`w-full py-3 text-lg font-semibold ${
                    plan.popular
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'
                      : 'bg-gray-900 hover:bg-gray-800'
                  } text-white`}
                >
                  <HeartIcon className="h-5 w-5 mr-2" />
                  Choose {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            Why Choose MeetAnAmerican?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">🇺🇸</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Verified Americans
                </h3>
                <p className="text-gray-600">
                  Connect with authentic American singles looking for international relationships
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  AI Matching
                </h3>
                <p className="text-gray-600">
                  Advanced algorithms ensure compatible matches based on culture and interests
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Global Community
                </h3>
                <p className="text-gray-600">
                  Join thousands of international users finding love with Americans
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-16 text-center">
          <Card className="bg-green-500/20 backdrop-blur-md border-green-400/30 border-2">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                30-Day Money Back Guarantee
              </h3>
              <p className="text-white/90 text-lg">
                Not satisfied? Get a full refund within 30 days, no questions asked.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;