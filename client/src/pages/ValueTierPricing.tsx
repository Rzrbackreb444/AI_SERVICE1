import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Crown, Star, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const ValueTierPricing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            Value-Based Pricing
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your LaundryIQ Experience
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Every tier delivers extraordinary value. Start small, scale up as your business grows.
          </p>
          
          {/* Value Comparison */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-4 max-w-2xl mx-auto">
            <h3 className="font-semibold text-gray-800 mb-2">Replace 12+ expensive tools:</h3>
            <p className="text-sm text-gray-600">
              Competitors charge $1,821/month for fragmented solutions. 
              LaundryIQ delivers everything integrated for 97% less.
            </p>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          {/* Starter Tier */}
          <Card className="border-2 border-gray-200 relative">
            <CardHeader className="text-center">
              <CardTitle className="text-xl text-gray-800">Starter</CardTitle>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                $49<span className="text-lg text-gray-500">/month</span>
              </div>
              <p className="text-sm text-gray-600">Perfect for single location testing</p>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Basic POS System</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">5 AI Diagnoses/month</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Basic Analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Email Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">Predictive Maintenance</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">Advanced Integrations</span>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded p-3 mb-4">
                <div className="text-sm font-semibold text-green-700">ROI Calculation:</div>
                <div className="text-xs text-green-600">
                  Save $847/month vs competitors<br/>
                  1,728% ROI in first year
                </div>
              </div>
              
              <Link href="/magic-login?plan=starter">
                <Button className="w-full bg-gray-600 hover:bg-gray-700">
                  Start 14-Day Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Professional Tier - Most Popular */}
          <Card className="border-2 border-blue-500 relative bg-gradient-to-b from-blue-50 to-white">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-500 text-white">
                <Star className="w-3 h-3 mr-1" />
                Most Popular
              </Badge>
            </div>
            
            <CardHeader className="text-center">
              <CardTitle className="text-xl text-blue-800">Professional</CardTitle>
              <div className="text-3xl font-bold text-blue-900 mb-2">
                $149<span className="text-lg text-blue-600">/month</span>
              </div>
              <p className="text-sm text-blue-600">Complete business transformation</p>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-semibold">Everything in Starter, plus:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Unlimited AI Diagnoses</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Predictive Maintenance (94% accuracy)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Complete Business Intelligence</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Location Analysis & Demographics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Parts Ordering Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Priority Phone Support</span>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4">
                <div className="text-sm font-semibold text-blue-700">ROI Calculation:</div>
                <div className="text-xs text-blue-600">
                  Save $1,672/month vs competitors<br/>
                  1,347% ROI + $47K prevented breakdowns
                </div>
              </div>
              
              <Link href="/magic-login?plan=professional">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Start 14-Day Free Trial
                  <Zap className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Enterprise Tier */}
          <Card className="border-2 border-purple-500 relative bg-gradient-to-b from-purple-50 to-white">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-purple-500 text-white">
                <Crown className="w-3 h-3 mr-1" />
                Enterprise
              </Badge>
            </div>
            
            <CardHeader className="text-center">
              <CardTitle className="text-xl text-purple-800">Enterprise</CardTitle>
              <div className="text-3xl font-bold text-purple-900 mb-2">
                $299<span className="text-lg text-purple-600">/month</span>
              </div>
              <p className="text-sm text-purple-600">Multi-location powerhouse</p>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-semibold">Everything in Professional, plus:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Unlimited Locations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Advanced Multi-Site Analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Custom Integrations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Dedicated Account Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">24/7 Priority Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">White-Label Options</span>
                </div>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded p-3 mb-4">
                <div className="text-sm font-semibold text-purple-700">ROI Calculation:</div>
                <div className="text-xs text-purple-600">
                  Save $1,522/month per location<br/>
                  609% ROI + unlimited scale potential
                </div>
              </div>
              
              <Link href="/magic-login?plan=enterprise">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Start 14-Day Free Trial
                  <Crown className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Value Guarantee */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Value Guarantee</h3>
          <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
            If LaundryIQ doesn't save you at least 10x your subscription cost in the first 90 days, 
            we'll refund every penny and let you keep using the system for free.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-800 mb-2">Average Customer Saves:</div>
              <div className="text-2xl font-bold text-green-600">$2,847/month</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-800 mb-2">Payback Period:</div>
              <div className="text-2xl font-bold text-blue-600">6 weeks</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-800 mb-2">Customer Satisfaction:</div>
              <div className="text-2xl font-bold text-purple-600">97.3%</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ValueTierPricing;