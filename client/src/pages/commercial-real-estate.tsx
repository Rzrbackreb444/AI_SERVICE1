import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building, MapPin, TrendingUp, Shield } from "lucide-react";

export default function CommercialRealEstate() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-dark to-gray-900 text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.85), rgba(17, 24, 39, 0.85)), url('@assets/Twin Cities Laundromat_1753609048171.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Commercial Real Estate Financing</h1>
            <p className="text-xl mb-8">
              Secure property financing for laundromat locations. Purchase, refinance, or develop commercial real estate with competitive rates and flexible terms.
            </p>
            
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-4">
                  <Building className="h-6 w-6 text-yellow-300 mx-auto mb-2" />
                  <div className="text-xl font-bold text-yellow-300 mb-1">75-80%</div>
                  <div className="text-xs">LTV Ratio</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-4">
                  <TrendingUp className="h-6 w-6 text-yellow-300 mx-auto mb-2" />
                  <div className="text-xl font-bold text-yellow-300 mb-1">25 Yrs</div>
                  <div className="text-xs">Amortization</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-4">
                  <MapPin className="h-6 w-6 text-yellow-300 mx-auto mb-2" />
                  <div className="text-xl font-bold text-yellow-300 mb-1">Prime+</div>
                  <div className="text-xs">Competitive Rates</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-4">
                  <Shield className="h-6 w-6 text-yellow-300 mx-auto mb-2" />
                  <div className="text-xl font-bold text-yellow-300 mb-1">SBA</div>
                  <div className="text-xs">Options Available</div>
                </CardContent>
              </Card>
            </div>
            
            <a
              href="https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Apply for Real Estate Financing
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-tlfg-dark mb-6">Commercial Real Estate Requirements</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Basic Qualifications</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• <strong>Credit Score:</strong> 680+ for best rates</li>
                    <li>• <strong>Down Payment:</strong> 20-25% minimum</li>
                    <li>• <strong>Debt Service Coverage:</strong> 1.25x minimum</li>
                    <li>• <strong>Experience:</strong> Property management preferred</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Property Types</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Owner-occupied laundromat properties</li>
                    <li>• Multi-tenant commercial buildings</li>
                    <li>• Strip centers with laundromat anchor</li>
                    <li>• Ground-up construction projects</li>
                    <li>• Refinancing existing properties</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Required Documentation</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Property appraisal and inspection</li>
                    <li>• Environmental site assessment</li>
                    <li>• Lease agreements (if applicable)</li>
                    <li>• Property operating statements</li>
                    <li>• Personal financial statements</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Commercial real estate building"
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Location Strategy</h3>
                  <p className="text-gray-600 mb-4">
                    Successful laundromat real estate requires strategic location selection. TLFG provides expertise in:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Demographic analysis and market research</li>
                    <li>• Competition mapping and assessment</li>
                    <li>• Traffic patterns and accessibility</li>
                    <li>• Zoning and regulatory compliance</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">SBA 504 Program</h3>
                  <p className="mb-4">
                    The SBA 504 loan program offers excellent terms for owner-occupied commercial real estate purchases:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>• 10% down payment option</li>
                    <li>• Below-market fixed rates</li>
                    <li>• 25-year amortization</li>
                    <li>• Up to $5.5 million financing</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}