import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, Wrench, Truck, DollarSign, Star, MessageCircle, 
  MapPin, Clock, Shield, Award, TrendingUp, Network,
  CheckCircle, Zap, Phone, Mail, Calendar, Settings
} from "lucide-react";

export default function LaundryGuys() {
  const [selectedService, setSelectedService] = useState("equipment-repair");
  const [membershipTier, setMembershipTier] = useState("pro");

  const serviceProviders = [
    {
      name: "Mike's Equipment Solutions",
      location: "Chicago, IL",
      rating: 4.9,
      reviews: 247,
      specialties: ["Commercial Washers", "Dryer Repair", "Parts Supply"],
      response: "< 2 hours",
      price: "$85-150/hour",
      verified: true,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Laundromat Legends",
      location: "Phoenix, AZ", 
      rating: 4.8,
      reviews: 189,
      specialties: ["Equipment Maintenance", "Business Consulting", "Location Analysis"],
      response: "< 4 hours",
      price: "$95-175/hour",
      verified: true,
      image: "/api/placeholder/150/150"
    },
    {
      name: "Coin-Op Kings",
      location: "Miami, FL",
      rating: 4.7,
      reviews: 156,
      specialties: ["Used Equipment", "Store Renovations", "POS Systems"],
      response: "Same day",
      price: "$75-125/hour",
      verified: true,
      image: "/api/placeholder/150/150"
    }
  ];

  const communityStats = {
    totalMembers: 65420,
    activeProviders: 1847,
    completedJobs: 12456,
    totalSavings: 2847000
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-blue-600 to-teal-600">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-[#A8E6CF] to-cyan-400 text-white px-6 py-2 text-lg mb-4 font-bold shadow-lg">
            Powered by 65K+ Laundromat Community
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            Laundry Guys Service Network
          </h1>
          <h2 className="text-2xl text-[#F5E9D3] mb-6">
            Connect with trusted service providers from Nick's 30+ years in the industry
          </h2>
          
          {/* Community Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-cyan-300">{communityStats.totalMembers.toLocaleString()}</div>
              <div className="text-[#F5E9D3] text-sm">Community Members</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-[#A8E6CF]">{communityStats.activeProviders.toLocaleString()}</div>
              <div className="text-[#F5E9D3] text-sm">Verified Providers</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-yellow-400">{communityStats.completedJobs.toLocaleString()}</div>
              <div className="text-[#F5E9D3] text-sm">Jobs Completed</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-400">${(communityStats.totalSavings / 1000000).toFixed(1)}M</div>
              <div className="text-[#F5E9D3] text-sm">Community Savings</div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="find-services" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-sm max-w-2xl mx-auto">
            <TabsTrigger value="find-services" className="text-white data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
              Find Services
            </TabsTrigger>
            <TabsTrigger value="become-provider" className="text-white data-[state=active]:bg-[#A8E6CF] data-[state=active]:text-white">  
              Become Provider
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="text-white data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="community" className="text-white data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              Community Hub
            </TabsTrigger>
          </TabsList>

          {/* Find Services Tab */}
          <TabsContent value="find-services">
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Service Request Form */}
              <Card className="lg:col-span-1 bg-gradient-to-br from-white/15 to-white/5 border-cyan-400/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Wrench className="h-6 w-6 text-cyan-400" />
                    Request Service
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Service Type</label>
                    <Select value={selectedService} onValueChange={setSelectedService}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="equipment-repair">Equipment Repair</SelectItem>
                        <SelectItem value="equipment-sales">Equipment Sales</SelectItem>
                        <SelectItem value="business-consulting">Business Consulting</SelectItem>
                        <SelectItem value="location-analysis">Location Analysis</SelectItem>
                        <SelectItem value="renovation">Store Renovation</SelectItem>
                        <SelectItem value="pos-systems">POS Systems</SelectItem>
                        <SelectItem value="financial-services">Financial Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Location</label>
                    <Input
                      placeholder="Enter your city, state"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Urgency</label>
                    <Select defaultValue="normal">
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emergency">Emergency (Same Day)</SelectItem>
                        <SelectItem value="urgent">Urgent (Within 24hrs)</SelectItem>
                        <SelectItem value="normal">Normal (Within Week)</SelectItem>
                        <SelectItem value="planned">Planned (Flexible)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Description</label>
                    <Textarea
                      placeholder="Describe your service needs..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      rows={3}
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                    <Network className="h-4 w-4 mr-2" />
                    Find Trusted Providers
                  </Button>

                  <div className="text-center text-[#F5E9D3] text-xs">
                    ✓ Vetted by Nick personally ✓ Community-reviewed ✓ Guaranteed response
                  </div>
                </CardContent>
              </Card>

              {/* Service Providers */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-white text-xl font-bold">Top Rated Providers</h3>
                  <Badge className="bg-green-600 text-white">All Verified by Nick</Badge>
                </div>

                {serviceProviders.map((provider, index) => (
                  <Card key={index} className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm hover:from-white/25 hover:to-white/10 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                            <Wrench className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h4 className="text-white font-bold text-lg flex items-center gap-2">
                              {provider.name}
                              {provider.verified && <Shield className="h-4 w-4 text-green-400" />}
                            </h4>
                            <div className="flex items-center gap-2 text-[#F5E9D3] text-sm">
                              <MapPin className="h-4 w-4" />
                              {provider.location}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-white font-semibold">{provider.rating}</span>
                            <span className="text-[#F5E9D3] text-sm">({provider.reviews})</span>
                          </div>
                          <div className="text-[#A8E6CF] text-sm font-semibold">{provider.price}</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {provider.specialties.map((specialty, idx) => (
                          <Badge key={idx} className="bg-cyan-600/30 text-cyan-200 text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4 text-[#F5E9D3] text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Response: {provider.response}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Message
                          </Button>
                          <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                            <Phone className="h-4 w-4 mr-1" />
                            Connect
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Become Provider Tab */}
          <TabsContent value="become-provider">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-[#A8E6CF]/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="h-6 w-6 text-[#A8E6CF]" />
                    Join the Network
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-[#A8E6CF]/20 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Why Join Laundry Guys?</h4>
                    <ul className="text-[#F5E9D3] text-sm space-y-2">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#A8E6CF]" />
                        Access to 65K+ potential customers
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#A8E6CF]" />
                        Nick's personal endorsement program
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#A8E6CF]" />
                        Premium placement in search results
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#A8E6CF]" />
                        Direct referrals from community leaders
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <Input
                      placeholder="Business Name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Input
                      placeholder="Your Name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Input
                      placeholder="Business Location"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Select>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Primary Service Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="repair">Equipment Repair</SelectItem>
                        <SelectItem value="sales">Equipment Sales</SelectItem>
                        <SelectItem value="consulting">Business Consulting</SelectItem>
                        <SelectItem value="installation">Installation Services</SelectItem>
                        <SelectItem value="maintenance">Maintenance Contracts</SelectItem>
                      </SelectContent>
                    </Select>
                    <Textarea
                      placeholder="Tell us about your experience and qualifications..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      rows={3}
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-[#A8E6CF] to-green-600 text-white">
                    <Award className="h-4 w-4 mr-2" />
                    Apply to Join Network
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-blue-400" />
                    Provider Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-600/20 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">$847</div>
                      <div className="text-[#F5E9D3] text-xs">Avg Job Value</div>
                    </div>
                    <div className="bg-green-600/20 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-400 mb-1">12.4</div>
                      <div className="text-[#F5E9D3] text-xs">Jobs/Month</div>
                    </div>
                    <div className="bg-purple-600/20 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-400 mb-1">94%</div>
                      <div className="text-[#F5E9D3] text-xs">Customer Satisfaction</div>
                    </div>
                    <div className="bg-yellow-600/20 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-yellow-400 mb-1">4.8★</div>
                      <div className="text-[#F5E9D3] text-xs">Avg Provider Rating</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-white font-semibold">Membership Tiers</h4>
                    
                    <div className="space-y-3">
                      <div className="bg-white/10 rounded-lg p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Basic Member</span>
                          <span className="text-[#A8E6CF]">Free</span>
                        </div>
                        <ul className="text-[#F5E9D3] text-xs space-y-1">
                          <li>• Profile listing</li>
                          <li>• Customer reviews</li>
                          <li>• Basic messaging</li>
                        </ul>
                      </div>

                      <div className="bg-blue-600/20 rounded-lg p-3 border border-blue-400/30">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Pro Member</span>
                          <span className="text-blue-400 font-bold">$49/month</span>
                        </div>
                        <ul className="text-[#F5E9D3] text-xs space-y-1">
                          <li>• Priority placement</li>
                          <li>• Direct referrals</li>
                          <li>• Analytics dashboard</li>
                          <li>• Nick's endorsement eligible</li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg p-3 border border-yellow-400/30">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Elite Partner</span>
                          <span className="text-yellow-400 font-bold">$149/month</span>
                        </div>
                        <ul className="text-[#F5E9D3] text-xs space-y-1">
                          <li>• Featured placement</li>
                          <li>• Exclusive job categories</li>
                          <li>• Marketing support</li>
                          <li>• Direct Nick partnership</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Marketplace Tab */}
          <TabsContent value="marketplace">
            <div className="text-center py-12">
              <div className="bg-white/10 rounded-2xl p-12 backdrop-blur-sm max-w-2xl mx-auto">
                <Truck className="h-16 w-16 text-blue-400 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-4">Equipment Marketplace</h3>
                <p className="text-[#F5E9D3] text-lg mb-8">
                  Buy and sell commercial laundry equipment with confidence. Every listing verified by our community experts.
                </p>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-lg px-8 py-4">
                  <Settings className="h-5 w-5 mr-2" />
                  Coming Soon - Join Waitlist
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Community Hub Tab */}
          <TabsContent value="community">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-teal-400/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="h-6 w-6 text-teal-400" />
                    Community Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <h4 className="text-white text-lg font-semibold mb-2">The Laundromat Facebook Group</h4>
                    <p className="text-[#F5E9D3] text-sm mb-4">
                      Join 65,000+ laundromat owners sharing experiences, tips, and opportunities
                    </p>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Join Facebook Group
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-white font-semibold">Recent Community Success</h5>
                    <div className="space-y-3">
                      <div className="bg-white/10 rounded-lg p-3">
                        <div className="text-[#A8E6CF] font-semibold text-sm">Sarah M. - Phoenix</div>
                        <div className="text-[#F5E9D3] text-xs">
                          "Found the perfect washer through Laundry Guys. Saved $3,200 compared to dealer pricing!"
                        </div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <div className="text-[#A8E6CF] font-semibold text-sm">Mike T. - Atlanta</div>
                        <div className="text-[#F5E9D3] text-xs">
                          "Nick's network connected me with a consultant who increased my revenue 40% in 6 months."
                        </div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <div className="text-[#A8E6CF] font-semibold text-sm">Lisa K. - Denver</div>
                        <div className="text-[#F5E9D3] text-xs">
                          "Emergency repair at 10PM - had a tech there within 2 hours. Community delivers!"
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white/15 to-white/5 border-white/30 shadow-xl backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Network className="h-6 w-6 text-orange-400" />
                    Industry Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 h-auto p-4 flex-col">
                      <Calendar className="h-6 w-6 mb-2 text-blue-400" />
                      <span className="text-sm">Industry Events</span>
                    </Button>
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 h-auto p-4 flex-col">
                      <Star className="h-6 w-6 mb-2 text-yellow-400" />
                      <span className="text-sm">Expert Reviews</span>
                    </Button>
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 h-auto p-4 flex-col">
                      <DollarSign className="h-6 w-6 mb-2 text-green-400" />
                      <span className="text-sm">Financing Options</span>
                    </Button>
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 h-auto p-4 flex-col">
                      <MapPin className="h-6 w-6 mb-2 text-red-400" />
                      <span className="text-sm">Location Scout</span>
                    </Button>
                  </div>

                  <div className="bg-gradient-to-r from-[#FF6B6B]/20 to-orange-600/20 rounded-lg p-4 border border-[#FF6B6B]/30">
                    <h5 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <Award className="h-5 w-5 text-[#FF6B6B]" />
                      Nick's Personal Network
                    </h5>
                    <p className="text-[#F5E9D3] text-sm mb-3">
                      Get direct access to Nick's 30+ years of industry connections and expertise.
                    </p>
                    <Button className="bg-gradient-to-r from-[#FF6B6B] to-orange-600 text-white text-sm">
                      Request Personal Introduction
                    </Button>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-400 mb-1">30+ Years</div>
                    <div className="text-[#F5E9D3] text-sm">Industry Experience</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}