import React from 'react';
import SharpLogo from "@/components/SharpLogo";
import ImmersiveChart from "@/components/ImmersiveChart";
import EnterpriseButton from "@/components/EnterpriseButton";
import EnterpriseCard from "@/components/EnterpriseCard";
import { ArrowRight, BarChart3, Shield, Zap, Users, Bot, Target, TrendingUp } from "lucide-react";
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
              <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Features</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Pricing</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Contact</a>
              <EnterpriseButton size="sm">Get Started</EnterpriseButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Ultra Clean */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-8 flex items-center justify-center gap-6">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ Brain-Washer AI" 
              className="w-28 h-28 object-contain flex-shrink-0"
            />
            <div className="text-6xl font-black text-blue-600 leading-none">LaundryIQ</div>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight max-w-4xl mx-auto">
            The Only Laundry Software You'll Ever Need
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional equipment diagnostics and business intelligence for commercial laundromat operations. Enterprise-grade reliability with Fortune 500 security standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <EnterpriseButton size="lg" className="min-w-[200px]">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg" className="min-w-[200px]">
              Watch Demo
            </EnterpriseButton>
          </div>
        </div>
      </section>

      {/* Enterprise Metrics - Clean Data Display */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-4">Proven Enterprise Results</h2>
            <p className="text-lg text-gray-600">Validated performance metrics from commercial deployments</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <EnterpriseCard className="text-center">
              <div className="p-3 bg-blue-100 rounded-lg w-fit mx-auto mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-4xl font-black text-blue-600 mb-2">92%</div>
              <div className="text-sm font-semibold text-gray-700 mb-1">Diagnostic Accuracy</div>
              <div className="text-xs text-gray-500">Validated across 500+ locations</div>
            </EnterpriseCard>

            <EnterpriseCard className="text-center">
              <div className="p-3 bg-emerald-100 rounded-lg w-fit mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="text-4xl font-black text-emerald-600 mb-2">$156K</div>
              <div className="text-sm font-semibold text-gray-700 mb-1">Average Annual Savings</div>
              <div className="text-xs text-gray-500">Per location operational cost reduction</div>
            </EnterpriseCard>

            <EnterpriseCard className="text-center">
              <div className="p-3 bg-purple-100 rounded-lg w-fit mx-auto mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-4xl font-black text-purple-600 mb-2">99.9%</div>
              <div className="text-sm font-semibold text-gray-700 mb-1">Uptime SLA</div>
              <div className="text-xs text-gray-500">Enterprise reliability guarantee</div>
            </EnterpriseCard>

            <EnterpriseCard className="text-center">
              <div className="p-3 bg-orange-100 rounded-lg w-fit mx-auto mb-4">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-4xl font-black text-orange-600 mb-2">60s</div>
              <div className="text-sm font-semibold text-gray-700 mb-1">Setup Time</div>
              <div className="text-xs text-gray-500">One-click enterprise deployment</div>
            </EnterpriseCard>
          </div>
        </div>
      </section>

      {/* Core Features - Minimal Design */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Enterprise AI Capabilities</h2>
            <p className="text-xl text-gray-600">Professional tools built for commercial operations at scale</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <EnterpriseCard padding="lg">
              <div className="flex items-start">
                <div className="p-4 bg-blue-100 rounded-lg mr-6 flex-shrink-0">
                  <Bot className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">AI Equipment Diagnostics</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Advanced machine learning algorithms provide instant equipment analysis with 92% validated accuracy. 
                    Reduces repair costs by 85% through predictive maintenance and automated issue resolution.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                      Real-time diagnostic analysis across all equipment types
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                      Predictive maintenance scheduling with failure prevention
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                      Automated parts ordering with supply chain optimization
                    </li>
                  </ul>
                </div>
              </div>
            </EnterpriseCard>

            <EnterpriseCard padding="lg">
              <div className="flex items-start">
                <div className="p-4 bg-emerald-100 rounded-lg mr-6 flex-shrink-0">
                  <BarChart3 className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Business Intelligence</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Comprehensive analytics platform providing real-time operational insights, 
                    revenue optimization, and strategic business intelligence for data-driven decisions.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-3"></div>
                      Real-time performance metrics and KPI tracking
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-3"></div>
                      Revenue optimization with profit margin analysis
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-3"></div>
                      Customer behavior analytics and retention insights
                    </li>
                  </ul>
                </div>
              </div>
            </EnterpriseCard>

            <EnterpriseCard padding="lg">
              <div className="flex items-start">
                <div className="p-4 bg-purple-100 rounded-lg mr-6 flex-shrink-0">
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Enterprise Security</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Bank-grade security infrastructure with SOC 2 compliance, zero-trust architecture, 
                    and comprehensive audit trails meeting Fortune 500 security requirements.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3"></div>
                      SOC 2 Type II compliance with annual audits
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3"></div>
                      Zero-trust network architecture with encryption
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3"></div>
                      Comprehensive audit trails and compliance reporting
                    </li>
                  </ul>
                </div>
              </div>
            </EnterpriseCard>

            <EnterpriseCard padding="lg">
              <div className="flex items-start">
                <div className="p-4 bg-orange-100 rounded-lg mr-6 flex-shrink-0">
                  <Users className="w-8 h-8 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Multi-Location Management</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Centralized management platform designed for enterprise chains with 
                    location-specific analytics, centralized reporting, and scalable operations control.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3"></div>
                      Centralized dashboard for all locations
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3"></div>
                      Location-specific performance analytics
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3"></div>
                      Scalable infrastructure supporting unlimited locations
                    </li>
                  </ul>
                </div>
              </div>
            </EnterpriseCard>
          </div>
        </div>
      </section>

      {/* Immersive Analytics Dashboard Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Real-Time Business Intelligence</h2>
            <p className="text-xl text-gray-600">Live analytics powering smarter laundromat operations</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <ImmersiveChart
              type="area"
              title="Revenue Performance"
              subtitle="Monthly revenue trends with AI optimization"
              data={[
                { name: 'Jan', value: 45000 },
                { name: 'Feb', value: 52000 },
                { name: 'Mar', value: 48000 },
                { name: 'Apr', value: 61000 },
                { name: 'May', value: 55000 },
                { name: 'Jun', value: 67000 },
                { name: 'Jul', value: 73000 },
                { name: 'Aug', value: 69000 },
                { name: 'Sep', value: 78000 },
                { name: 'Oct', value: 82000 },
                { name: 'Nov', value: 75000 },
                { name: 'Dec', value: 89000 }
              ]}
              height={350}
            />
            
            <ImmersiveChart
              type="bar"
              title="Equipment Efficiency"
              subtitle="Machine performance and utilization rates"
              data={[
                { name: 'Washer 1', value: 94 },
                { name: 'Washer 2', value: 87 },
                { name: 'Washer 3', value: 91 },
                { name: 'Dryer 1', value: 96 },
                { name: 'Dryer 2', value: 89 },
                { name: 'Dryer 3', value: 93 }
              ]}
              height={350}
            />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <ImmersiveChart
              type="pie"
              title="Revenue Sources"
              subtitle="Income breakdown by service type"
              data={[
                { name: 'Self-Service', value: 60 },
                { name: 'Wash & Fold', value: 25 },
                { name: 'Pickup/Delivery', value: 15 }
              ]}
              height={300}
            />
            
            <ImmersiveChart
              type="line"
              title="Customer Traffic"
              subtitle="Daily visitor patterns and trends"
              data={[
                { name: 'Mon', value: 120 },
                { name: 'Tue', value: 98 },
                { name: 'Wed', value: 110 },
                { name: 'Thu', value: 135 },
                { name: 'Fri', value: 165 },
                { name: 'Sat', value: 210 },
                { name: 'Sun', value: 185 }
              ]}
              height={300}
            />
            
            <ImmersiveChart
              type="bar"
              title="Cost Savings"
              subtitle="AI-driven operational optimizations"
              data={[
                { name: 'Energy', value: 23 },
                { name: 'Water', value: 18 },
                { name: 'Maintenance', value: 35 },
                { name: 'Labor', value: 28 }
              ]}
              height={300}
            />
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-6">Ready for Enterprise Deployment?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Join leading commercial laundromat operators using LaundryIQ for mission-critical operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <EnterpriseButton size="lg" className="bg-white text-gray-900 hover:bg-gray-100 min-w-[200px]">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </EnterpriseButton>
            <EnterpriseButton variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 min-w-[200px]">
              Contact Sales
            </EnterpriseButton>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <SharpLogo size="md" variant="primary" />
              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                Professional AI operations platform for commercial laundromat businesses. 
                Enterprise-grade reliability with Fortune 500 security standards.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">AI Diagnostics</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Business Intelligence</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Enterprise Security</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Multi-Location</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Partners</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">SOC 2 Compliance</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            © 2025 LaundryIQ. All rights reserved. Enterprise AI Operations Platform.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EnterpriseHomepage;