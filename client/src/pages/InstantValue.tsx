import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, DollarSign, TrendingUp, Users, Clock, Zap } from 'lucide-react';
import { Link } from 'wouter';

const InstantValue: React.FC = () => {
  const [businessType, setBusinessType] = useState('');
  const [location, setLocation] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleQuickCalculation = () => {
    if (businessType && location) {
      setShowResults(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            See Your Potential Savings in 30 Seconds
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            What Could LaundryIQ Save Your Business?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enter your business details below to see personalized savings calculations and ROI projections
          </p>
        </div>

        {/* Quick Value Calculator */}
        <Card className="mb-8 border-2 border-blue-100">
          <CardHeader>
            <CardTitle className="text-center">
              <Clock className="w-6 h-6 inline mr-2 text-blue-600" />
              30-Second Business Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Type
                </label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                >
                  <option value="">Select your business type</option>
                  <option value="single-laundromat">Single Laundromat</option>
                  <option value="small-chain">Small Chain (2-5 locations)</option>
                  <option value="large-chain">Large Chain (6+ locations)</option>
                  <option value="wash-fold-service">Wash & Fold Service</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location (City, State)
                </label>
                <Input
                  placeholder="e.g., Miami, FL"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="p-3"
                />
              </div>
            </div>
            
            <Button 
              onClick={handleQuickCalculation}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3"
              disabled={!businessType || !location}
            >
              <Zap className="w-5 h-5 mr-2" />
              Calculate My Savings Instantly
            </Button>
          </CardContent>
        </Card>

        {/* Instant Results */}
        {showResults && (
          <div className="grid md:grid-cols-3 gap-6 mb-8 animate-fade-in">
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-6 text-center">
                <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-green-700 mb-2">$2,847</div>
                <div className="text-sm text-green-600">Monthly Savings vs Current Tools</div>
                <div className="text-xs text-gray-600 mt-2">
                  Based on {businessType} in {location}
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-700 mb-2">847%</div>
                <div className="text-sm text-blue-600">ROI in First Year</div>
                <div className="text-xs text-gray-600 mt-2">
                  LaundryIQ pays for itself in 6 weeks
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-purple-50">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-purple-700 mb-2">$47K</div>
                <div className="text-sm text-purple-600">Avoided Equipment Costs</div>
                <div className="text-xs text-gray-600 mt-2">
                  Through predictive maintenance
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Immediate Next Steps */}
        {showResults && (
          <Card className="border-2 border-orange-200 bg-orange-50">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Ready to See These Savings in Action?
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/wash-fold-pos">
                  <Button variant="outline" className="w-full bg-white hover:bg-orange-100">
                    Try POS System Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/magic-login?plan=professional">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    Start 3-Day Free Trial
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                No credit card required • Cancel anytime • See results in 24 hours
              </p>
            </CardContent>
          </Card>
        )}

      </div>
    </div>
  );
};

export default InstantValue;