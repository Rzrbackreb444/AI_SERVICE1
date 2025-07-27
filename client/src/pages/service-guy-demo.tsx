import DiagnosticCockpit from "@/components/diagnostic-cockpit";
import serviceGuyLogo from "@assets/Guy_1753616232480.png";

export default function ServiceGuyDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-tlfg-dark to-gray-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-tlfg-dark to-tlfg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img src={serviceGuyLogo} alt="Service Guy AI" className="w-12 h-12 mr-4 drop-shadow-lg" style={{filter: 'brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(7500%) hue-rotate(180deg) brightness(100%) contrast(100%)'}} />
              <h1 className="text-4xl font-bold">Service Guy AI Live Demo</h1>
            </div>
            <p className="text-xl opacity-90">Experience the future of equipment diagnostics</p>
            <div className="mt-4 flex justify-center space-x-8 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>98.7% Accuracy</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                <span>30-Second Analysis</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                <span>24/7 Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Interface */}
      <div className="py-8">
        <DiagnosticCockpit />
      </div>

      {/* Pricing Section */}
      <div className="bg-gradient-to-r from-tlfg-primary to-tlfg-secondary text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Service Guy AI Pricing</h2>
            <p className="text-xl opacity-90">Professional-grade diagnostics that pay for themselves</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-white/40 transition-all">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <div className="text-4xl font-bold mb-1">$199</div>
                <div className="text-sm opacity-75 mb-6">/month per location</div>
                
                <ul className="space-y-3 text-sm mb-8">
                  <li>• Up to 50 diagnostics/month</li>
                  <li>• Basic equipment database</li>
                  <li>• Email support</li>
                  <li>• Standard repair guides</li>
                  <li>• Parts identification</li>
                </ul>
                
                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-3 mb-6">
                  <div className="text-sm font-medium">ROI: $2,000-5,000/month savings</div>
                </div>
                
                <button className="w-full bg-yellow-400 text-tlfg-dark font-bold py-3 rounded-lg hover:bg-yellow-300 transition-colors">
                  Start Free Trial
                </button>
              </div>
            </div>

            {/* Professional Plan */}
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-8 border-2 border-yellow-400 hover:border-yellow-300 transition-all relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-yellow-400 text-tlfg-dark px-4 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Professional</h3>
                <div className="text-4xl font-bold mb-1">$399</div>
                <div className="text-sm opacity-75 mb-6">/month per location</div>
                
                <ul className="space-y-3 text-sm mb-8">
                  <li>• Unlimited diagnostics</li>
                  <li>• Complete equipment database</li>
                  <li>• Priority phone support</li>
                  <li>• Step-by-step video guides</li>
                  <li>• Automated parts ordering</li>
                  <li>• IoT sensor integration</li>
                  <li>• Predictive maintenance alerts</li>
                </ul>
                
                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-3 mb-6">
                  <div className="text-sm font-medium">ROI: $8,000-15,000/month savings</div>
                </div>
                
                <button className="w-full bg-yellow-400 text-tlfg-dark font-bold py-3 rounded-lg hover:bg-yellow-300 transition-colors">
                  Start Free Trial
                </button>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-white/40 transition-all">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                <div className="text-4xl font-bold mb-1">$799</div>
                <div className="text-sm opacity-75 mb-6">/month per location</div>
                
                <ul className="space-y-3 text-sm mb-8">
                  <li>• Multi-location management</li>
                  <li>• Custom equipment profiles</li>
                  <li>• 24/7 phone support</li>
                  <li>• On-site training included</li>
                  <li>• Custom integrations</li>
                  <li>• Advanced analytics dashboard</li>
                  <li>• Dedicated account manager</li>
                </ul>
                
                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-3 mb-6">
                  <div className="text-sm font-medium">ROI: $15,000-25,000/month savings</div>
                </div>
                
                <button className="w-full bg-yellow-400 text-tlfg-dark font-bold py-3 rounded-lg hover:bg-yellow-300 transition-colors">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>

          {/* Volume Discounts */}
          <div className="mt-12 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 max-w-4xl mx-auto">
              <h3 className="text-xl font-bold mb-4">Volume Discounts Available</h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="text-2xl font-bold text-yellow-300">10-25</div>
                  <div>locations: 15% off</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-300">26-50</div>
                  <div>locations: 25% off</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-300">50+</div>
                  <div>locations: 35% off</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}