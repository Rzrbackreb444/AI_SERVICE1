import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Crown, Building2, ArrowRight } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  billingCycle: 'monthly' | 'annual';
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
  savings?: string;
  targetAudience: string;
}

export default function EnterprisePricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const pricingTiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'Professional',
      price: billingCycle === 'monthly' ? 149 : 1490,
      billingCycle,
      description: 'Complete AI-powered laundromat management for single locations',
      targetAudience: 'Single Location Owners',
      features: [
        '94.8% accurate AI equipment diagnostics',
        'Predictive maintenance 2-3 weeks advance',
        'Real parts integration (Allied, Western State)',
        'QuickBooks & Stripe integration',
        'Customer analytics & loyalty programs',
        'Location intelligence with US Census data',
        'Email & SMS automation',
        'Mobile-optimized dashboard'
      ],
      cta: 'Start Now - $149/Month',
      savings: billingCycle === 'annual' ? 'Save $298/year' : undefined
    },
    {
      id: 'business',
      name: 'Enterprise',
      price: billingCycle === 'monthly' ? 299 : 2990,
      billingCycle,
      description: 'Advanced AI intelligence for growing laundromat chains',
      targetAudience: '2-10 Locations',
      highlighted: true,
      features: [
        'Everything in Professional',
        'Multi-location dashboard management',
        'Advanced predictive analytics',
        'HubSpot CRM integration',
        'Staff management & scheduling',
        'Custom reporting & alerts',
        'Priority WhatsApp support',
        'Equipment ROI optimization',
        'Competitive market analysis'
      ],
      cta: 'Start Now - $299/Month',
      savings: billingCycle === 'annual' ? 'Save $596/year' : undefined
    },
    {
      id: 'corporate',
      name: 'Corporate',
      price: billingCycle === 'monthly' ? 599 : 5990,
      billingCycle,
      description: 'Complete enterprise solution for large laundromat operations',
      targetAudience: '10+ Locations & Chains',
      features: [
        'Everything in Enterprise',
        'NetSuite ERP integration',
        'Salesforce advanced CRM',
        'ADP Workforce management',
        'Custom API development',
        'Dedicated account manager',
        'White-label solutions',
        'Advanced business intelligence',
        'Industry consulting included',
        'Equipment vendor negotiations'
      ],
      cta: 'Contact Sales',
      savings: billingCycle === 'annual' ? 'Save $1,196/year' : undefined
    }
  ];

  const handleGetStarted = async (tier: PricingTier) => {
    if (tier.id === 'corporate') {
      // Direct contact for enterprise
      window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=AlphAIOmegAI Corporate Inquiry&body=I am interested in the Corporate tier for my laundromat operations.';
      return;
    }

    try {
      // Create immediate Stripe checkout for instant payment
      const response = await fetch('/api/create-subscription-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId: tier.id === 'starter' ? 'price_starter_monthly' : 'price_business_monthly',
          billingCycle: tier.billingCycle,
          amount: tier.price
        })
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout creation failed:', error);
      // Fallback to direct payment page
      window.location.href = `/payment?tier=${tier.id}&price=${tier.price}`;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Enterprise Pricing for AlphAIOmegAI Industrial
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Revolutionary AI-powered laundromat management. Pay for results, not promises. 
            <strong className="text-cyan-400"> 75% cost savings vs competitors.</strong>
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md transition-all ${
                  billingCycle === 'monthly' 
                    ? 'bg-cyan-600 text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-6 py-2 rounded-md transition-all ${
                  billingCycle === 'annual' 
                    ? 'bg-cyan-600 text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Annual
                <Badge className="ml-2 bg-green-600 text-white">Save 17%</Badge>
              </button>
            </div>
          </div>

          {/* Value Proposition */}
          <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-lg p-6 mb-12">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">
              Why AlphAIOmegAI Dominates the Competition
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-white mb-1">AI Diagnostics</h4>
                <p className="text-slate-300 text-sm">94.8% accuracy saves $300+ per service call vs competitors' basic monitoring</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Cost Savings</h4>
                <p className="text-slate-300 text-sm">$149-599/month vs competitors' $1,821/month fragmented solutions</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Proven Results</h4>
                <p className="text-slate-300 text-sm">Metro Laundromat saved $156K annually, 45% revenue increase documented</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier) => (
            <Card 
              key={tier.id} 
              className={`bg-slate-800 border-slate-700 relative ${
                tier.highlighted 
                  ? 'ring-2 ring-cyan-500 border-cyan-500' 
                  : ''
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-cyan-600 text-white px-4 py-1">
                    <Crown className="w-4 h-4 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className="flex items-center justify-center mb-2">
                  {tier.id === 'starter' && <Zap className="w-6 h-6 text-cyan-400 mr-2" />}
                  {tier.id === 'business' && <Crown className="w-6 h-6 text-cyan-400 mr-2" />}
                  {tier.id === 'corporate' && <Building2 className="w-6 h-6 text-cyan-400 mr-2" />}
                  <CardTitle className="text-white text-xl">{tier.name}</CardTitle>
                </div>
                
                <div className="mb-2">
                  <span className="text-3xl font-bold text-white">
                    ${tier.price}
                  </span>
                  <span className="text-slate-400">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                
                {tier.savings && (
                  <Badge variant="outline" className="border-green-500 text-green-400">
                    {tier.savings}
                  </Badge>
                )}
                
                <p className="text-slate-300 text-sm">{tier.description}</p>
                <p className="text-cyan-400 text-xs font-medium">{tier.targetAudience}</p>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => handleGetStarted(tier)}
                  className={`w-full ${
                    tier.highlighted 
                      ? 'bg-cyan-600 hover:bg-cyan-700 text-white' 
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enterprise Benefits */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Enterprise Benefits - Ready for Ryan Smith Partnership
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Instant Deployment</h4>
              <p className="text-slate-300 text-sm">No trials, no setup delays. Start generating savings immediately.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Guaranteed ROI</h4>
              <p className="text-slate-300 text-sm">Platform pays for itself through prevented service calls alone.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Scalable Integration</h4>
              <p className="text-slate-300 text-sm">Works with any equipment manufacturer - Dexter, Continental, Alliance.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Industry First</h4>
              <p className="text-slate-300 text-sm">Only AI-powered comprehensive platform in commercial laundry industry.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Dominate Your Market?
          </h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Join the AI revolution in commercial laundry. Get started today with immediate access 
            to 94.8% accurate diagnostics, comprehensive business management, and proven cost savings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => handleGetStarted(pricingTiers[0])}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3"
            >
              Start Professional - $149/Month
            </Button>
            <Button 
              onClick={() => window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=AlphAIOmegAI Enterprise Inquiry'}
              variant="outline" 
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-3"
            >
              Enterprise Sales Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}