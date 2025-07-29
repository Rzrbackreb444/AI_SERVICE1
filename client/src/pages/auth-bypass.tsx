import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  MapPin, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Target,
  CheckCircle,
  BarChart3,
  Zap,
  Star,
  Building2,
  Coins,
  ArrowRight
} from "lucide-react";

export default function AuthBypass() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative max-w-7xl mx-auto px-8 py-16">
          <div className="text-center space-y-6">
            <Badge className="bg-blue-500/20 text-blue-300 px-4 py-2 text-sm">
              🚀 BETA ACCESS - NO LOGIN REQUIRED
            </Badge>
            <h1 className="text-5xl font-bold text-white leading-tight">
              LaundryIQ™ Location Scout
              <span className="block text-3xl text-blue-300 mt-2">
                Find Million-Dollar Laundromat Locations
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Real Census Bureau data + AI intelligence = Find profitable locations before your competitors do.
              Direct access for Facebook group members.
            </p>
            
            {/* Demo Access Buttons */}
            <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto">
              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-colors">
                <CardContent className="p-8 text-center">
                  <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Interactive Demo</h3>
                  <p className="text-slate-400 mb-6">
                    Try the full Location Scout with realistic scenarios and data
                  </p>
                  <Link href="/location-scout">
                    <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 w-full">
                      <Zap className="h-5 w-5 mr-2" />
                      Try Demo Version
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-500 transition-colors">
                <CardContent className="p-8 text-center">
                  <Building2 className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Premium Experience</h3>
                  <p className="text-slate-400 mb-6">
                    Full immersive experience with real Census API integration
                  </p>
                  <Link href="/immersive-scout">
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 w-full">
                      <Star className="h-5 w-5 mr-2" />
                      Premium Demo
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Quick Access Tools */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-white mb-8">Quick Access Tools</h2>
              <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <Link href="/service-guy-ai">
                  <Card className="bg-slate-800/30 border-slate-700 hover:border-green-500 transition-colors cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Target className="h-8 w-8 text-green-400 mx-auto mb-2" />
                      <div className="text-white font-semibold">Equipment AI</div>
                      <div className="text-sm text-slate-400">Diagnose issues</div>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/pos-terminal">
                  <Card className="bg-slate-800/30 border-slate-700 hover:border-yellow-500 transition-colors cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Coins className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                      <div className="text-white font-semibold">POS System</div>
                      <div className="text-sm text-slate-400">Process payments</div>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/business-dashboard">
                  <Card className="bg-slate-800/30 border-slate-700 hover:border-blue-500 transition-colors cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <BarChart3 className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                      <div className="text-white font-semibold">Dashboard</div>
                      <div className="text-sm text-slate-400">Business metrics</div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>

            {/* Success Stats */}
            <div className="mt-16 grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-green-400">$2.1M</div>
                <div className="text-sm text-slate-400">Revenue Located</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-blue-400">500+</div>
                <div className="text-sm text-slate-400">Locations Analyzed</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-purple-400">87%</div>
                <div className="text-sm text-slate-400">Success Rate</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                <div className="text-3xl font-bold text-yellow-400">292%</div>
                <div className="text-sm text-slate-400">Avg ROI</div>
              </div>
            </div>

            {/* Facebook Group CTA */}
            <div className="mt-16">
              <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-700 max-w-4xl mx-auto">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Join The Laundromat Facebook Group
                  </h3>
                  <p className="text-blue-200 mb-6">
                    65,000+ members sharing insights, deals, and success stories
                  </p>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90">
                    <Users className="h-5 w-5 mr-2" />
                    Join Facebook Group
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}