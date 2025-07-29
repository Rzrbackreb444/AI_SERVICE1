import React from 'react';
import EnterpriseButton from "@/components/EnterpriseButton";
import EnterpriseCard from "@/components/EnterpriseCard";
import { ArrowRight, BarChart3, Shield, Zap, Users, Bot, Target, TrendingUp, Brain, Lightbulb, Activity, CheckCircle, Star, Settings, DollarSign, Globe, Cpu, Wrench } from "lucide-react";
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";
import SEOMetadata, { generateWebsiteSchema, generateOrganizationSchema, generateSoftwareSchema } from "@/components/seo-metadata";
import SocialSharing, { LaundryIQSocialConfig } from "@/components/social-sharing";
import OptimizedSearchImage, { SocialImageConfigs } from "@/components/optimized-search-image";

const LaundryIQHomepage: React.FC = () => {
  const structuredData = {
    ...generateWebsiteSchema(),
    mainEntity: [
      generateOrganizationSchema(),
      generateSoftwareSchema()
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOMetadata
        title="LaundryIQ™ - The Alpha and Omega of Commercial Laundry Software"
        description="Revolutionary AI-powered commercial laundry management platform. Complete business solution with equipment monitoring, predictive maintenance, automated operations, and more. 30 years of industry expertise. Start 3-day free trial!"
        keywords="LaundryIQ, commercial laundry software, laundromat POS, AI diagnostics, equipment monitoring, laundry business management, predictive maintenance, laundry automation, commercial washing machine software, laundromat management system"
        canonicalUrl="https://laundryiq.solutions"
        structuredData={structuredData}
        ogImage="https://laundryiq.solutions/og-laundryiq-homepage.jpg"
      />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <img 
                src={brainWasherLogo} 
                alt="LaundryIQ Brain Washer Logo" 
                className="w-20 h-20 object-contain"
              />
              <h1 className="text-5xl md:text-6xl font-black text-gray-900">
                LaundryIQ™
              </h1>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              The Alpha and Omega of Commercial Laundry Software
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              After 30 years in the industry, we've developed THE original and final solution. Complete business management covering coin-op operations, wash-dry-fold (WDF) services, pickup & delivery, staff management, AI-powered preventative maintenance, profit forecasting, location analytics, demographics, and competitor intelligence. Everything else is just noise - this is THE solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <EnterpriseButton size="lg" className="px-8 py-4">
                Start 3-Day Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </EnterpriseButton>
              <EnterpriseButton variant="outline" size="lg" className="px-8 py-4">
                Watch AI Demo
              </EnterpriseButton>
            </div>
            
            {/* Social Sharing */}
            <div className="flex justify-center mt-8">
              <SocialSharing
                {...LaundryIQSocialConfig.homepage}
                url="https://laundryiq.solutions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Personal Journey & Industry Transformation */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">From Adversity to Innovation</h3>
            <p className="text-blue-100">After a 2018 stroke sidelined me, I found a new way to impact the industry. Built a 65K member Facebook community, immersed myself in AI, and created THE Alpha and Omega of Laundry Software.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold mb-1">65K</div>
              <div className="text-sm opacity-90">Facebook Community Members</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">$149</div>
              <div className="text-sm opacity-90">vs $1,821 Industry Cost</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Original</div>
              <div className="text-sm opacity-90">AI-Powered Innovation</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Alpha & Omega</div>
              <div className="text-sm opacity-90">Complete Business Solution</div>
            </div>
          </div>
        </div>
      </section>

      {/* The IQ Behind LaundryIQ */}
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
                    <h4 className="text-xl font-bold text-gray-900">Complete Service & Staff Management</h4>
                    <p className="text-sm text-gray-600">Coin-op POS, WDF operations, pickup & delivery, staff scheduling, customer intelligence, and loyalty programs</p>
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
                    <span className="text-sm text-gray-700">WDF & Pickup/Delivery</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Full Suite</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Staff Management</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">AI Scheduling</span>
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

          {/* Competitive Research Foundation */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-12 mb-20">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Built from Comprehensive Competitive Research</h3>
              <p className="text-gray-600">THE complete business solution - not just another POS, but everything you need in one optimized platform</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-500" />
                  Research Phase: Competitive Analysis
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>• Analyzed all leading laundry POS companies</div>
                  <div>• Deep-dive study of LaundryOS.org & LaundryOS.com</div>
                  <div>• Mapped strengths and weaknesses of each platform</div>
                  <div>• Identified critical gaps in current solutions</div>
                  <div>• Documented pricing structures ($1,821/month total)</div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-500" />
                  Optimization Phase: Best-of-All Design
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>• Utilized ALL competitor strengths and best features</div>
                  <div>• Addressed every weakness found in existing solutions</div>
                  <div>• Filled critical gaps no platform currently addresses</div>
                  <div>• Enhanced proven capabilities beyond market standards</div>
                  <div>• Unified architecture with Fortune 500-grade quality</div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Result: Alpha & Omega Solution
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>• Operations, marketing, finance, staff management</div>
                  <div>• AI preventative maintenance and profit forecasting</div>
                  <div>• Location analytics, demographics, competitor intelligence</div>
                  <div>• THE solution replacing 12+ tools at 91% savings</div>
                  <div>• Not just another POS - complete business platform</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-blue-600 mb-2">ALL</div>
                <div className="text-sm font-semibold text-gray-700">Leading POS Companies Analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-black text-purple-600 mb-2">BEST</div>
                <div className="text-sm font-semibold text-gray-700">Features Combined & Enhanced</div>
              </div>
              <div>
                <div className="text-3xl font-black text-emerald-600 mb-2">ONE</div>
                <div className="text-sm font-semibold text-gray-700">Unified Alpha & Omega Platform</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-600 mb-2">91%</div>
                <div className="text-sm font-semibold text-gray-700">Cost Savings vs All Competitors</div>
              </div>
            </div>
          </div>

          {/* THE Complete Solution - Streamlined */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">THE Complete Business Solution</h3>
              <p className="text-gray-600">Everything you need to run, grow, and optimize your laundromat - streamlined into one platform</p>
            </div>
            
            {/* Streamlined Solution Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Operations</h4>
                <p className="text-sm text-gray-600">Coin-op, WDF services, pickup & delivery, equipment diagnostics, preventative maintenance, staff scheduling</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Marketing</h4>
                <p className="text-sm text-gray-600">Automated campaigns, customer engagement, loyalty programs, promotions management</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Finance</h4>
                <p className="text-sm text-gray-600">Profit forecasting, utility optimization, cost analysis, revenue tracking</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Intelligence</h4>
                <p className="text-sm text-gray-600">Location analytics, demographics, competitor monitoring, AI recommendations</p>
              </div>
            </div>

            {/* Simple Benefits */}
            <div className="bg-white rounded-xl p-8">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">ONE</div>
                  <div className="text-sm font-semibold text-gray-700 mb-2">Platform</div>
                  <div className="text-xs text-gray-600">Replace 12+ separate tools</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">91%</div>
                  <div className="text-sm font-semibold text-gray-700 mb-2">Savings</div>
                  <div className="text-xs text-gray-600">vs $1,821/month competitors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">AI</div>
                  <div className="text-sm font-semibold text-gray-700 mb-2">Powered</div>
                  <div className="text-xs text-gray-600">Preventative maintenance everywhere</div>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Unified Platform Advantages */}
          <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-2xl p-12">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why THE Solution vs Multiple Tools</h3>
              <p className="text-gray-600">One optimized platform beats 12 disconnected software subscriptions</p>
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

      {/* Customer Dashboard Preview */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-3xl font-black text-gray-900 mb-6">Your Business, Your Brand, Our Intelligence</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            LaundryIQ customers can customize their dashboard with their business logo and colors - powered by LaundryIQ intelligence.
          </p>
          
          {/* Customer Dashboard Customization Preview */}
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-xs font-bold">
                    YOUR LOGO
                  </div>
                  <span className="font-semibold text-gray-900">Your Business Name</span>
                </div>
                <div className="text-xs text-gray-500">Powered by LaundryIQ</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">94%</div>
                  <div className="text-xs text-gray-600">Equipment Efficiency</div>
                </div>
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">$4,847</div>
                  <div className="text-xs text-gray-600">Today's Revenue</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">127</div>
                  <div className="text-xs text-gray-600">Active Customers</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <EnterpriseButton size="lg" className="px-8 py-4">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg" className="px-8 py-4">
              Schedule Demo
            </EnterpriseButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LaundryIQHomepage;