import React from 'react';
import MinimalLogo from "@/components/MinimalLogo";
import EnterpriseButton from "@/components/EnterpriseButton";
import EnterpriseCard from "@/components/EnterpriseCard";
import { ArrowRight, BarChart3, Shield, Zap, Users } from "lucide-react";

const EnterprisePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <MinimalLogo size="lg" variant="primary" />
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Features</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Contact</a>
              <EnterpriseButton size="sm">Get Started</EnterpriseButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
            Enterprise AI Operations
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Professional equipment diagnostics and business intelligence for commercial laundromat operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <EnterpriseButton size="lg">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg">
              Watch Demo
            </EnterpriseButton>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-blue-600 mb-2">92%</div>
              <div className="text-sm font-semibold text-gray-700">Diagnostic Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-emerald-600 mb-2">$156K</div>
              <div className="text-sm font-semibold text-gray-700">Average Annual Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-purple-600 mb-2">99.9%</div>
              <div className="text-sm font-semibold text-gray-700">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-orange-600 mb-2">60s</div>
              <div className="text-sm font-semibold text-gray-700">Setup Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Enterprise Features</h2>
            <p className="text-xl text-gray-600">Professional tools built for commercial operations</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <EnterpriseCard>
              <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">AI Diagnostics</h3>
              <p className="text-gray-600 text-sm">Advanced equipment analysis with 92% accuracy</p>
            </EnterpriseCard>

            <EnterpriseCard>
              <div className="p-3 bg-emerald-100 rounded-lg w-fit mb-4">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Enterprise Security</h3>
              <p className="text-gray-600 text-sm">SOC 2 compliance with bank-grade encryption</p>
            </EnterpriseCard>

            <EnterpriseCard>
              <div className="p-3 bg-purple-100 rounded-lg w-fit mb-4">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real-time Monitoring</h3>
              <p className="text-gray-600 text-sm">24/7 equipment status and performance tracking</p>
            </EnterpriseCard>

            <EnterpriseCard>
              <div className="p-3 bg-orange-100 rounded-lg w-fit mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Multi-location Support</h3>
              <p className="text-gray-600 text-sm">Centralized management for enterprise chains</p>
            </EnterpriseCard>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Join leading commercial laundromat operators using LaundryIQ
          </p>
          <EnterpriseButton size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </EnterpriseButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <MinimalLogo size="md" variant="primary" />
              <p className="text-gray-600 mt-4 text-sm">
                Professional AI operations platform for commercial laundromat businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Features</a></li>
                <li><a href="#" className="hover:text-gray-900">Pricing</a></li>
                <li><a href="#" className="hover:text-gray-900">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
                <li><a href="#" className="hover:text-gray-900">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
                <li><a href="#" className="hover:text-gray-900">Terms</a></li>
                <li><a href="#" className="hover:text-gray-900">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            © 2025 LaundryIQ. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EnterprisePage;