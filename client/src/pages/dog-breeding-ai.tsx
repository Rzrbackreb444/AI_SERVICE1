import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Heart, DNA, PawPrint, Trophy, Users, TrendingUp, 
  Target, Calendar, MapPin, DollarSign
} from "lucide-react";

export default function DogBreedingAI() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-500 via-orange-600 to-red-600">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 text-lg mb-4 font-bold shadow-lg">
            Experience Leverage
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Dog Breeding AI Platform
          </h1>
          <h2 className="text-2xl text-[#F5E9D3] mb-6">
            AI-powered genetic matching leveraging your existing breeding business
          </h2>
          
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-yellow-400">$5M+</div>
              <div className="text-[#F5E9D3] text-sm">Market Potential</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-400">Active</div>
              <div className="text-[#F5E9D3] text-sm">Current Business</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-400">AI Enhanced</div>
              <div className="text-[#F5E9D3] text-sm">Genetic Analysis</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-purple-400">45%</div>
              <div className="text-[#F5E9D3] text-sm">Development Progress</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* AI Genetic Matching */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DNA className="h-6 w-6 text-blue-400" />
                AI Genetic Matching System
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-600/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">Smart Breeding Recommendations</h4>
                <p className="text-[#F5E9D3] text-sm mb-4">
                  AI analyzes genetic profiles to suggest optimal breeding pairs for health, temperament, and desired traits.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white">Health Score Prediction:</span>
                    <span className="text-green-400 font-bold">94.7%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white">Trait Matching Accuracy:</span>
                    <span className="text-blue-400 font-bold">91.2%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white">Genetic Diversity Index:</span>
                    <span className="text-purple-400 font-bold">87%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Select>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select breeding goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="health">Optimize for Health</SelectItem>
                    <SelectItem value="temperament">Improve Temperament</SelectItem>
                    <SelectItem value="appearance">Enhance Appearance</SelectItem>
                    <SelectItem value="working">Working Dog Traits</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  <DNA className="h-4 w-4 mr-2" />
                  Generate Breeding Plan
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Business Optimization */}
          <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-green-400" />
                Business Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-600/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">Market Analysis</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm">Average Puppy Price:</span>
                    <span className="text-green-400 font-bold">$2,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm">Breeding Cycle ROI:</span>
                    <span className="text-green-400 font-bold">312%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#F5E9D3] text-sm">Market Demand:</span>
                    <span className="text-yellow-400 font-bold">High</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-600/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">AI Buyer Matching</h4>
                <p className="text-[#F5E9D3] text-sm mb-3">
                  Connect with qualified buyers based on lifestyle, preferences, and puppy characteristics.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-400">47</div>
                    <div className="text-[#F5E9D3] text-xs">Active Buyers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-400">89%</div>
                    <div className="text-[#F5E9D3] text-xs">Match Success</div>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                <Target className="h-4 w-4 mr-2" />
                Launch Buyer Campaign
              </Button>
            </CardContent>
          </Card>

        </div>

        {/* Revenue Projections */}
        <Card className="mt-8 bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-yellow-400" />
              Revenue Projection Model
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl p-6 mb-4">
                  <Trophy className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Premium Breeding Program</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Litters per year:</span>
                    <span className="text-white">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Avg puppies per litter:</span>
                    <span className="text-white">6</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Premium price each:</span>
                    <span className="text-green-400 font-bold">$3,500</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Annual Revenue:</span>
                    <span className="text-green-400">$252,000</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 mb-4">
                  <Users className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">AI Matching Service</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Service fee per match:</span>
                    <span className="text-white">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">External matches/year:</span>
                    <span className="text-white">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Avg external sale:</span>
                    <span className="text-white">$2,800</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Service Revenue:</span>
                    <span className="text-blue-400">$10,080</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 mb-4">
                  <PawPrint className="h-12 w-12 text-white mx-auto" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Platform Scaling</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Other breeders on platform:</span>
                    <span className="text-white">150</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Monthly platform fee:</span>
                    <span className="text-white">$97</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5E9D3]">Transaction fees:</span>
                    <span className="text-white">3%</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Platform Revenue:</span>
                    <span className="text-emerald-400">$4.2M</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg p-6 border border-yellow-400/30">
              <h4 className="text-white text-xl font-bold mb-2">Total Revenue Potential</h4>
              <div className="text-4xl font-bold text-yellow-400 mb-2">$5.2M+ Annually</div>
              <p className="text-[#F5E9D3]">
                Combining premium breeding operations with AI-powered platform scaling
              </p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}