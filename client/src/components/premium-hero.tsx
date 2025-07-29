import React from 'react';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";
import { PremiumButton, AnimatedCounter } from './premium-interactions';

export default function PremiumHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-slide-in-up">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-semibold text-blue-800 border border-blue-200 animate-scale-in">
              <Sparkles className="w-4 h-4 mr-2" />
              The Alpha and Omega of Laundry Software
            </div>
            
            {/* Main Headline */}
            <div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="block text-gray-900 mb-2">LaundryIQ™</span>
                <span className="block gradient-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                  AI-Powered
                </span>
                <span className="block text-gray-900">Business Suite</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mt-6 leading-relaxed">
                The world's most advanced AI-powered laundry business management platform. 
                <span className="font-semibold text-blue-600"> 30+ years of industry expertise</span> 
                refined into the ultimate all-in-one solution.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8">
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-3xl font-bold text-gray-900">
                  <AnimatedCounter value={92} suffix="%" />
                </div>
                <p className="text-sm text-gray-600 font-medium">AI Accuracy</p>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.4s' }}>
                <div className="text-3xl font-bold text-green-600">
                  <AnimatedCounter value={1672} prefix="$" />
                </div>
                <p className="text-sm text-gray-600 font-medium">Monthly Savings</p>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: '0.6s' }}>
                <div className="text-3xl font-bold text-blue-600">
                  <AnimatedCounter value={65} suffix="K+" />
                </div>
                <p className="text-sm text-gray-600 font-medium">Community</p>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-up" style={{ animationDelay: '0.8s' }}>
              <PremiumButton 
                variant="premium" 
                size="lg"
                className="group"
                onClick={() => window.location.href = '/magic-login?plan=professional'}
              >
                <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Start 3-Day Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </PremiumButton>
              
              <PremiumButton 
                variant="secondary" 
                size="lg"
                onClick={() => document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Watch Demo
              </PremiumButton>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 text-sm text-gray-500 animate-slide-in-up" style={{ animationDelay: '1s' }}>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                No credit card required
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                Cancel anytime
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-pulse"></div>
                24/7 Support
              </div>
            </div>
          </div>
          
          {/* Right Column - Visual */}
          <div className="relative animate-slide-in-right">
            {/* Main Logo/Visual */}
            <div className="relative">
              <div className="w-96 h-96 mx-auto relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-3xl animate-glow"></div>
                
                {/* Main Image */}
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <img 
                    src={brainWasherLogo} 
                    alt="LaundryIQ Brain-Washer AI" 
                    className="w-80 h-80 object-contain animate-float drop-shadow-2xl"
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-12 right-12 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="text-sm font-semibold text-gray-900">AI Diagnostics</div>
                  <div className="text-xs text-gray-600">92% Accuracy</div>
                  <div className="w-12 h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full mt-2"></div>
                </div>
                
                <div className="absolute bottom-12 left-12 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="text-sm font-semibold text-gray-900">Cost Savings</div>
                  <div className="text-xs text-green-600 font-bold">$1,672/month</div>
                  <div className="text-xs text-gray-600">vs competitors</div>
                </div>
                
                <div className="absolute top-1/2 -right-8 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
                  <div className="text-sm font-semibold text-gray-900">Revenue Boost</div>
                  <div className="text-xs text-blue-600 font-bold">+47%</div>
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full mt-2 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}