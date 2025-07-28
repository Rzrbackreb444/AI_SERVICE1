import React from 'react';
import SharpLogo from "@/components/SharpLogo";
import EnterpriseButton from "@/components/EnterpriseButton";
import EnterpriseCard from "@/components/EnterpriseCard";
import { ArrowRight, BarChart3, Shield, Zap, Users, Bot, Target, TrendingUp, Brain, Lightbulb, Activity } from "lucide-react";
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";

const EnterpriseHomepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Enterprise Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <SharpLogo size="lg" variant="primary" />
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#intelligence" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Intelligence</a>
              <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Features</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Pricing</a>
              <EnterpriseButton size="sm">Get Started</EnterpriseButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Ultra Clean with IQ Focus */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-8 flex items-center justify-center gap-6">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ Brain-Washer AI" 
              className="w-28 h-28 object-contain flex-shrink-0"
            />
            <div className="text-6xl font-black text-blue-800 leading-none">LaundryIQ</div>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight max-w-4xl mx-auto">
            The Alpha and Omega
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            The beginning and end of laundromat software. Everything else is just noise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <EnterpriseButton size="lg" className="min-w-[200px]">
              Experience the IQ
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg" className="min-w-[200px]">
              Watch Intelligence Demo
            </EnterpriseButton>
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

      {/* Complete Business System Flow */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-6">Complete Intelligent Business Management</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every tool powered by AI intelligence - methodically organized for maximum efficiency
            </p>
          </div>

          {/* Core Operations Flow */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">AI-Powered Operations Center</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* 1. Equipment Intelligence */}
              <EnterpriseCard className="p-8 border-2 border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg mr-4">
                    <Bot className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Equipment Intelligence</h4>
                    <p className="text-sm text-gray-600">AI diagnostics & predictive maintenance</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Service Guy AI</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">92% Accuracy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Live Equipment Status</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Real-time</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Predictive Maintenance</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Auto-alerts</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" size="sm">
                  View Equipment Intelligence
                </EnterpriseButton>
              </EnterpriseCard>

              {/* 2. Smart POS */}
              <EnterpriseCard className="p-8 border-2 border-emerald-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-emerald-100 rounded-lg mr-4">
                    <BarChart3 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Smart POS System</h4>
                    <p className="text-sm text-gray-600">AI-optimized transaction management</p>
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
                    <span className="text-sm text-gray-700">Revenue Optimization</span>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Auto-learning</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" variant="secondary" size="sm">
                  View Smart POS
                </EnterpriseButton>
              </EnterpriseCard>

              {/* 3. Business Intelligence */}
              <EnterpriseCard className="p-8 border-2 border-purple-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-purple-100 rounded-lg mr-4">
                    <TrendingUp className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Business Intelligence</h4>
                    <p className="text-sm text-gray-600">AI insights & profit optimization</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Revenue Forecasting</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">AI Predictions</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Market Intelligence</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Competitive AI</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Growth Recommendations</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Strategic AI</span>
                  </div>
                </div>
                <EnterpriseButton className="w-full" variant="outline" size="sm">
                  View Intelligence Dashboard
                </EnterpriseButton>
              </EnterpriseCard>
            </div>
          </div>

          {/* Results Metrics */}
          <div className="bg-gray-50 rounded-2xl p-12">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Intelligence Results</h3>
              <p className="text-gray-600">Validated AI performance metrics from commercial deployments</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-blue-600 mb-2">94%</div>
                <div className="text-sm font-semibold text-gray-700">AI Prediction Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-black text-emerald-600 mb-2">$149</div>
                <div className="text-sm font-semibold text-gray-700">vs $1,821 competitors</div>
              </div>
              <div>
                <div className="text-3xl font-black text-purple-600 mb-2">47%</div>
                <div className="text-sm font-semibold text-gray-700">Revenue Increase</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-600 mb-2">7 Days</div>
                <div className="text-sm font-semibold text-gray-700">AI Learning Period</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Single Action CTA */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-black text-gray-900 mb-6">Ready to Experience True AI Intelligence?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start with a 7-day free trial. Watch the AI learn your business and optimize operations automatically.
          </p>
          <EnterpriseButton size="lg" className="min-w-[250px]">
            Start AI Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </EnterpriseButton>
          <p className="text-sm text-gray-500 mt-4">AI begins learning your business within 24 hours</p>
        </div>
      </section>
    </div>
  );
};

export default EnterpriseHomepage;