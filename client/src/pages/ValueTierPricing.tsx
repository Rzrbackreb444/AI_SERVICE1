import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Crown, Star, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const ValueTierPricing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 sm:py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <Badge className="mb-3 sm:mb-4 bg-green-100 text-green-700 border-green-200 text-sm sm:text-base">
            Value-Based Pricing
          </Badge>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Choose Your LaundryIQ Experience
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
            Every tier delivers extraordinary value. Start small, scale up as your business grows.
          </p>
          
          {/* Value Comparison */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-3 sm:p-4 max-w-2xl mx-auto">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Replace 12+ expensive tools:</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Competitors charge $1,821/month for fragmented solutions. 
              LaundryIQ delivers everything integrated for 97% less.
            </p>
          </div>
        </div>

        {/* Pricing Tiers - Desktop Optimized */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:items-stretch">
          
          {/* Starter Tier */}
          <Card className="border-2 border-gray-200 relative flex flex-col h-full">
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="bg-green-100 border border-green-300 rounded-lg p-2 mb-4">
                <p className="text-sm font-bold text-green-800">🎉 10-Day FREE Trial</p>
                <p className="text-xs text-green-700">No credit card required</p>
              </div>
              <CardTitle className="text-lg sm:text-xl text-gray-800">Starter</CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                $49<span className="text-base sm:text-lg text-gray-500">/month</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600">Perfect for single location testing</p>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 flex-1">
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Basic POS System</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">5 AI Diagnoses/month</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Basic Analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Email Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="w-3 sm:w-4 h-3 sm:h-4 text-gray-400" />
                  <span className="text-xs sm:text-sm text-gray-400">Predictive Maintenance</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="w-3 sm:w-4 h-3 sm:h-4 text-gray-400" />
                  <span className="text-xs sm:text-sm text-gray-400">Advanced Integrations</span>
                </div>
              </div>
              
              <div className="mt-auto">
                <div className="bg-green-50 border border-green-200 rounded p-3 mb-4">
                  <div className="text-sm font-semibold text-green-700">ROI Calculation:</div>
                  <div className="text-xs text-green-600">
                    Save $847/month vs competitors<br/>
                    1,728% ROI in first year
                  </div>
                </div>
                
                <Button 
                  onClick={() => window.open("https://buy.stripe.com/7sY3cu5PXgcwe2D1bF7ss00", "_blank")}
                  className="w-full bg-gray-600 hover:bg-gray-700 text-sm sm:text-base py-2 sm:py-3"
                >
                  Start 10-Day Free Trial
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Professional Tier - Most Popular */}
          <Card className="border-2 border-blue-500 relative bg-gradient-to-b from-blue-50 to-white flex flex-col h-full">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-500 text-white">
                <Star className="w-3 h-3 mr-1" />
                Most Popular
              </Badge>
            </div>
            
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="bg-blue-100 border border-blue-300 rounded-lg p-2 mb-4">
                <p className="text-sm font-bold text-blue-800">🎉 10-Day FREE Trial</p>
                <p className="text-xs text-blue-700">No credit card required</p>
              </div>
              <CardTitle className="text-lg sm:text-xl text-blue-800">Professional</CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">
                $149<span className="text-base sm:text-lg text-blue-600">/month</span>
              </div>
              <p className="text-xs sm:text-sm text-blue-600">Complete business transformation</p>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 flex-1">
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm font-semibold">Everything in Starter, plus:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Unlimited AI Diagnoses</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Predictive Maintenance (92% accuracy)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Complete Business Intelligence</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Location Analysis & Demographics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Parts Ordering Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Priority Phone Support</span>
                </div>
              </div>
              
              <div className="mt-auto">
                <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4">
                  <div className="text-sm font-semibold text-blue-700">ROI Calculation:</div>
                  <div className="text-xs text-blue-600">
                    Save $1,672/month vs competitors<br/>
                    3,240% ROI + $47K prevented breakdowns
                  </div>
                </div>
                
                <Button 
                  onClick={() => window.open("https://buy.stripe.com/7sY3cua6d0dyaQrg6z7ss01", "_blank")}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-sm sm:text-base py-2 sm:py-3"
                >
                  Start 10-Day Free Trial
                  <Zap className="w-3 sm:w-4 h-3 sm:h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enterprise Tier */}
          <Card className="border-2 border-purple-500 relative bg-gradient-to-b from-purple-50 to-white flex flex-col h-full">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-purple-500 text-white">
                <Crown className="w-3 h-3 mr-1" />
                Enterprise
              </Badge>
            </div>
            
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="bg-purple-100 border border-purple-300 rounded-lg p-2 mb-4">
                <p className="text-sm font-bold text-purple-800">🎉 10-Day FREE Trial</p>
                <p className="text-xs text-purple-700">No credit card required</p>
              </div>
              <CardTitle className="text-lg sm:text-xl text-purple-800">Enterprise</CardTitle>
              <div className="text-2xl sm:text-3xl font-bold text-purple-900 mb-2">
                $299<span className="text-base sm:text-lg text-purple-600">/month</span>
              </div>
              <p className="text-xs sm:text-sm text-purple-600">Multi-location powerhouse</p>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 flex-1">
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm font-semibold">Everything in Professional, plus:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Unlimited Locations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Advanced Multi-Site Analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Custom Integrations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">Dedicated Account Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">24/7 Priority Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                  <span className="text-xs sm:text-sm">White-Label Options</span>
                </div>
              </div>
              
              <div className="mt-auto">
                <div className="bg-purple-50 border border-purple-200 rounded p-3 mb-4">
                  <div className="text-sm font-semibold text-purple-700">ROI Calculation:</div>
                  <div className="text-xs text-purple-600">
                    Save $1,522/month per location<br/>
                    6,088% ROI + unlimited scale potential
                  </div>
                </div>
                
                <a href="https://buy.stripe.com/9B600ia6d5xS3nZ5rV7ss02" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-sm sm:text-base py-2 sm:py-3">
                    Start 10-Day Free Trial
                    <Crown className="w-3 sm:w-4 h-3 sm:h-4 ml-2" />
                  </Button>
                </a>
              </div>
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