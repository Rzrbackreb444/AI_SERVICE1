import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, ArrowRight, Crown } from 'lucide-react';
import { Link } from 'wouter';

const MobileOptimizedPricing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-4 sm:py-8 lg:py-16">
      <div className="max-w-4xl mx-auto px-3 sm:px-6">
        
        {/* Mobile-First Header */}
        <div className="text-center mb-6 sm:mb-10">
          <Badge className="mb-2 sm:mb-3 bg-green-100 text-green-700 border-green-200 text-xs sm:text-sm px-3 py-1">
            💰 Value-Based Pricing
          </Badge>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 px-2">
            Choose Your LaundryIQ Plan
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-4 sm:mb-6 px-3">
            Every plan delivers massive value. Start small, scale as you grow.
          </p>
          
          {/* Mobile Value Banner */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-3 max-w-sm sm:max-w-lg mx-auto">
            <div className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">
              🔥 Replace $1,821/month in tools
            </div>
            <div className="text-xs text-gray-600">
              Get everything for 97% less cost
            </div>
          </div>
        </div>

        {/* Mobile-Optimized Pricing Cards */}
        <div className="space-y-4 sm:space-y-6 lg:grid lg:grid-cols-3 lg:gap-6 lg:space-y-0">
          
          {/* Starter - Mobile Stack */}
          <Card className="border-2 border-gray-200">
            <CardHeader className="text-center p-3 sm:p-4">
              <CardTitle className="text-lg text-gray-800">Starter</CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                $49<span className="text-sm text-gray-500">/mo</span>
              </div>
              <p className="text-xs text-gray-600">Single location testing</p>
            </CardHeader>
            
            <CardContent className="p-3 sm:p-4">
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Basic POS System</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>5 AI Diagnoses/month</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Basic Analytics</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Email Support</span>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded p-2 mb-3">
                <div className="text-xs font-semibold text-green-700">ROI: 1,728%/year</div>
                <div className="text-xs text-green-600">Save $847/month vs competitors</div>
              </div>
              
              <Link href="/quick-wins">
                <Button className="w-full text-sm py-2 bg-gray-600 hover:bg-gray-700">
                  Start Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Professional - Featured */}
          <Card className="border-2 border-blue-500 relative bg-gradient-to-b from-blue-50 to-white">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-500 text-white text-xs px-2 py-1">
                <Star className="w-3 h-3 mr-1" />
                Most Popular
              </Badge>
            </div>
            
            <CardHeader className="text-center p-3 sm:p-4 pt-6">
              <CardTitle className="text-lg text-blue-800">Professional</CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-blue-900">
                $149<span className="text-sm text-blue-600">/mo</span>
              </div>
              <p className="text-xs text-blue-600">Complete business solution</p>
            </CardHeader>
            
            <CardContent className="p-3 sm:p-4">
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span className="font-semibold">Everything in Starter, plus:</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Unlimited AI Diagnoses</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Predictive Maintenance (92% accuracy)</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Business Intelligence</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Location Analysis</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Parts Integration</span>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-3">
                <div className="text-xs font-semibold text-blue-700">ROI: 3,240%/year</div>
                <div className="text-xs text-blue-600">Save $1,672/month vs competitors</div>
              </div>
              
              <Link href="/quick-wins">
                <Button className="w-full text-sm py-2 bg-blue-600 hover:bg-blue-700">
                  Start Free Trial
                  <Zap className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Enterprise */}
          <Card className="border-2 border-purple-300 bg-gradient-to-b from-purple-50 to-white">
            <CardHeader className="text-center p-3 sm:p-4">
              <CardTitle className="text-lg text-purple-800 flex items-center justify-center gap-1">
                <Crown className="w-4 h-4" />
                Enterprise
              </CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-purple-900">
                $299<span className="text-sm text-purple-600">/mo</span>
              </div>
              <p className="text-xs text-purple-600">Multi-location powerhouse</p>
            </CardHeader>
            
            <CardContent className="p-3 sm:p-4">
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span className="font-semibold">Everything in Professional, plus:</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Multi-Location Management</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>White-Label Option</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Priority Phone Support</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Custom Integrations</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span>Dedicated Account Manager</span>
                </div>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded p-2 mb-3">
                <div className="text-xs font-semibold text-purple-700">ROI: 6,088%/year</div>
                <div className="text-xs text-purple-600">Save $1,522/month vs competitors</div>
              </div>
              
              <Link href="/quick-wins">
                <Button className="w-full text-sm py-2 bg-purple-600 hover:bg-purple-700">
                  Start Free Trial
                  <Crown className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Mobile CTA Section */}
        <div className="mt-6 sm:mt-10 text-center">
          <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 max-w-lg mx-auto shadow-sm">
            <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2">
              🚀 See Our AI in Action
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3">
              Watch a live demonstration of our equipment diagnostic AI
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Link href="/insane-demo" className="flex-1">
                <Button variant="outline" className="w-full text-xs sm:text-sm">
                  <Zap className="w-3 h-3 mr-1" />
                  Live AI Demo
                </Button>
              </Link>
              <Link href="/instant-value" className="flex-1">
                <Button className="w-full text-xs sm:text-sm bg-green-600 hover:bg-green-700">
                  💰 See Your Savings
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile FAQ */}
        <div className="mt-6 sm:mt-8">
          <h3 className="text-center text-sm sm:text-base font-bold text-gray-900 mb-3 sm:mb-4">
            Common Questions
          </h3>
          <div className="space-y-3 max-w-2xl mx-auto">
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="text-sm font-medium text-gray-900 cursor-pointer">
                Is there really a 14-day free trial?
              </summary>
              <p className="text-xs text-gray-600 mt-2">
                Yes! No credit card required. Full access to all features for 14 days.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="text-sm font-medium text-gray-900 cursor-pointer">
                How accurate is the AI diagnostic?
              </summary>
              <p className="text-xs text-gray-600 mt-2">
                Our AI achieves 92% diagnostic accuracy, validated through real customer results.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-lg p-3">
              <summary className="text-sm font-medium text-gray-900 cursor-pointer">
                Can I really save that much money?
              </summary>
              <p className="text-xs text-gray-600 mt-2">
                Yes. One avoided service call ($300-800) covers months of subscription costs.
              </p>
            </details>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-6 text-center">
          <Badge className="bg-gray-100 text-gray-700 text-xs px-3 py-1">
            💚 30-Day Money-Back Guarantee
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default MobileOptimizedPricing;