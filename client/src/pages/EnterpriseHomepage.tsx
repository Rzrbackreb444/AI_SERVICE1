import React from 'react';
import UnifiedNavigation from "@/components/UnifiedNavigation";
import EnterpriseButton from "@/components/EnterpriseButton";
import EnterpriseCard from "@/components/EnterpriseCard";
import { ArrowRight, BarChart3, Shield, Zap, Users, Bot, Target, TrendingUp, Brain, Lightbulb, Activity, CheckCircle, Star, Wrench, Settings, DollarSign, Globe } from "lucide-react";
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";

const EnterpriseHomepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <UnifiedNavigation />

      {/* Hero Section - Unified Experience */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Main Hero */}
          <div className="text-center mb-16">
            <div className="mb-8 flex items-center justify-center gap-6">
              <img 
                src={brainWasherLogo} 
                alt="LaundryIQ Brain-Washer AI" 
                className="w-24 h-24 object-contain flex-shrink-0"
              />
              <div className="text-5xl font-black text-blue-800 leading-none">LaundryIQ</div>
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-6 tracking-tight leading-tight max-w-4xl mx-auto">
              The Alpha and Omega
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Complete AI-powered laundromat management. One platform, infinite intelligence.
            </p>
            
            {/* Intelligence Flow Preview */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-blue-100 rounded-lg w-fit mx-auto mb-4">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">AI Predicts</h3>
                <p className="text-sm text-gray-600">Equipment failures 2-3 weeks ahead</p>
              </div>
              
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-purple-100 rounded-lg w-fit mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">AI Learns</h3>
                <p className="text-sm text-gray-600">Your business patterns in 7 days</p>
              </div>
              
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-emerald-100 rounded-lg w-fit mx-auto mb-4">
                  <Activity className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">AI Optimizes</h3>
                <p className="text-sm text-gray-600">Revenue with real-time insights</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <EnterpriseButton size="lg" className="min-w-[200px] bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Experience the IQ
                <ArrowRight className="ml-2 w-5 h-5" />
              </EnterpriseButton>
              <EnterpriseButton variant="outline" size="lg" className="min-w-[200px] border-blue-600 text-blue-600 hover:bg-blue-50">
                Watch Intelligence Demo
              </EnterpriseButton>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Bar */}
      <section className="py-8 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold mb-1">94%</div>
              <div className="text-sm opacity-90">AI Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">$149</div>
              <div className="text-sm opacity-90">vs $1,821 competitors</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">47%</div>
              <div className="text-sm opacity-90">Revenue Increase</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">7 Days</div>
              <div className="text-sm opacity-90">AI Learning Period</div>
            </div>
          </div>
        </div>
      </section>

      {/* Intelligence Showcase */}
      <section id="intelligence" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-6">The IQ Behind LaundryIQ</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              True artificial intelligence that learns, adapts, and optimizes your entire laundromat operation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Predictive Intelligence */}
            <EnterpriseCard className="p-8 text-center border-2 border-blue-100">
              <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-6">
                <Brain className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Predictive Intelligence</h3>
              <p className="text-gray-600 mb-6">AI predicts equipment failures 2-3 weeks before they happen, automatically ordering parts and scheduling maintenance</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Failure Prediction</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">94% Accuracy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Cost Avoidance</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">$47K Annual</span>
                </div>
              </div>
            </EnterpriseCard>

            {/* Adaptive Learning */}
            <EnterpriseCard className="p-8 text-center border-2 border-purple-100">
              <div className="p-4 bg-purple-100 rounded-full w-fit mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Adaptive Learning</h3>
              <p className="text-gray-600 mb-6">System learns your business patterns and customer behavior, automatically optimizing pricing, scheduling, and operations</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Revenue Optimization</span>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">23% Increase</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Learning Speed</span>
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">7 Days</span>
                </div>
              </div>
            </EnterpriseCard>

            {/* Real-Time Intelligence */}
            <EnterpriseCard className="p-8 text-center border-2 border-emerald-100">
              <div className="p-4 bg-emerald-100 rounded-full w-fit mx-auto mb-6">
                <Activity className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Real-Time Intelligence</h3>
              <p className="text-gray-600 mb-6">Live monitoring and instant decision-making across all equipment, customers, and business operations</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Response Time</span>
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Under 30s</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Data Processing</span>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Live Stream</span>
                </div>
              </div>
            </EnterpriseCard>
          </div>
        </div>
      </section>

      {/* Unified Platform Features */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-6">All-in-One Business Management Platform</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Unified suite of intelligent tools designed to work together seamlessly - no more juggling multiple software solutions
            </p>
          </div>

          {/* Operations Management Suite */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
              <Settings className="w-6 h-6 text-blue-600" />
              Operations Management Suite
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Equipment & Maintenance Intelligence */}
              <EnterpriseCard className="p-8 border-2 border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg mr-4">
                    <Bot className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Equipment & Maintenance Intelligence</h4>
                    <p className="text-sm text-gray-600">Complete equipment management with AI diagnostics, parts ordering, and maintenance scheduling</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">AI Diagnostics (Service Guy AI)</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">92% Accuracy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Automated Parts Ordering</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">14 Brands</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Predictive Maintenance</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">2-3 Week Notice</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Emergency Technician Support</span>
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">24/7 Available</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" size="sm">
                  View Equipment Center
                </EnterpriseButton>
              </EnterpriseCard>

              {/* Transaction & Customer Management */}
              <EnterpriseCard className="p-8 border-2 border-emerald-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-emerald-100 rounded-lg mr-4">
                    <Users className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Transaction & Customer Management</h4>
                    <p className="text-sm text-gray-600">Unified POS, customer intelligence, and loyalty management system</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Dynamic Pricing</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">AI-Powered</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Customer Intelligence</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Behavioral AI</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Loyalty Programs</span>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Automated</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Wash & Fold Management</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Integrated</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" variant="secondary" size="sm">
                  View Smart POS
                </EnterpriseButton>
              </EnterpriseCard>

            </div>
          </div>

          {/* Business Intelligence & Analytics Suite */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              Business Intelligence & Analytics Suite
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Financial Intelligence */}
              <EnterpriseCard className="p-8 border-2 border-purple-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-purple-100 rounded-lg mr-4">
                    <DollarSign className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Financial Intelligence</h4>
                    <p className="text-sm text-gray-600">AI-powered revenue optimization, forecasting, and profit analysis</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Revenue Forecasting</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">12-Month AI</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Profit Optimization</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Real-time</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Cost Analysis</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Automated</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" variant="outline" size="sm">
                  View Financial Dashboard
                </EnterpriseButton>
              </EnterpriseCard>

              {/* Market Intelligence */}
              <EnterpriseCard className="p-8 border-2 border-indigo-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-100 rounded-lg mr-4">
                    <Globe className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Market Intelligence</h4>
                    <p className="text-sm text-gray-600">Competitive analysis, market positioning, and strategic growth planning</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Competitor Monitoring</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Live Data</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Market Analysis</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">AI Insights</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Growth Strategies</span>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Strategic AI</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" variant="outline" size="sm">
                  View Market Intelligence
                </EnterpriseButton>
              </EnterpriseCard>
            </div>
          </div>

          {/* Unified Platform Advantages */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The All-in-One Advantage</h3>
              <p className="text-gray-600">Why unified platforms outperform fragmented software solutions</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-500" />
                  Fragmented Solutions Problem
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>• Multiple software subscriptions ($1,821/month total)</div>
                  <div>• Data silos preventing intelligent insights</div>
                  <div>• Complex integrations and maintenance</div>
                  <div>• Inconsistent user experience</div>
                  <div>• No unified AI learning across systems</div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  LaundryIQ Unified Solution
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>• Single platform subscription ($149/month)</div>
                  <div>• Unified data enabling cross-functional AI</div>
                  <div>• Seamless integration by design</div>
                  <div>• Consistent, intuitive user experience</div>
                  <div>• AI learns from ALL business operations</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-blue-600 mb-2">91%</div>
                <div className="text-sm font-semibold text-gray-700">Cost Savings vs Competitors</div>
              </div>
              <div>
                <div className="text-3xl font-black text-emerald-600 mb-2">1</div>
                <div className="text-sm font-semibold text-gray-700">Platform vs 12 Separate Tools</div>
              </div>
              <div>
                <div className="text-3xl font-black text-purple-600 mb-2">94%</div>
                <div className="text-sm font-semibold text-gray-700">AI Accuracy Across Functions</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-600 mb-2">24/7</div>
                <div className="text-sm font-semibold text-gray-700">Unified Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified CTA with Customer Logos */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-3xl font-black text-gray-900 mb-6">Join 500+ Laundromat Owners Using LaundryIQ</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your 7-day free trial. AI begins learning and optimizing your business within 24 hours.
          </p>
          
          {/* Customer Dashboard Customization Preview */}
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-xs font-bold">
                    LOGO
                  </div>
                  <div className="text-lg font-bold text-gray-800">Your Business Name</div>
                  <div className="text-sm text-gray-500">powered by LaundryIQ</div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">All Systems Optimal</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">92%</div>
                  <div className="text-xs text-gray-600">Equipment Health</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">$3,247</div>
                  <div className="text-xs text-gray-600">Today's Revenue</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">15</div>
                  <div className="text-xs text-gray-600">AI Recommendations</div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              <Star className="w-4 h-4 inline text-yellow-500 mr-1" />
              Customize your dashboard with your business logo and branding
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <EnterpriseButton size="lg" className="min-w-[250px] bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg" className="min-w-[200px] border-blue-600 text-blue-600 hover:bg-blue-50">
              Schedule Demo
            </EnterpriseButton>
          </div>
          
          <div className="text-sm text-gray-500 space-y-1">
            <p>✓ 7-day free trial • ✓ No credit card required • ✓ Setup in under 5 minutes</p>
            <p>✓ AI learning starts immediately • ✓ Custom branding included</p>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src={brainWasherLogo} 
                alt="LaundryIQ AI" 
                className="w-8 h-8 object-contain"
              />
              <div className="text-xl font-bold text-blue-800">LaundryIQ</div>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              The complete AI-powered laundromat management platform. 
              Built for Fortune 500-level operations with small business simplicity.
            </p>
            <div className="flex justify-center gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Support</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
            </div>
            <div className="border-t border-gray-200 pt-6 mt-6 text-sm text-gray-500">
              © 2025 LaundryIQ. All rights reserved. The Alpha and Omega of laundromat software.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EnterpriseHomepage;