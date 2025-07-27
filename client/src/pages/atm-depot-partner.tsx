import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, DollarSign, Shield, TrendingUp, Clock, Users } from "lucide-react";

export default function AtmDepotPartner() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-secondary to-tlfg-dark text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(15, 118, 110, 0.85), rgba(30, 41, 59, 0.85)), url('@assets/Twin Cities Laundromat_1753609048171.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">ATM Depot Partnership</h1>
            <p className="text-xl mb-8">
              Maximize revenue with ATM placement in your laundromat and other business locations. 
              Professional ATM services through our ATM Depot partnership.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <CreditCard className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">$2-5/Trans</div>
                  <div className="text-sm">Revenue Per Transaction</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <Users className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">24/7</div>
                  <div className="text-sm">Customer Access</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <Shield className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">Full</div>
                  <div className="text-sm">Service Support</div>
                </CardContent>
              </Card>
            </div>
            
            <a
              href="https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Connect with ATM Depot
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ATM Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">ATM Revenue Opportunities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your laundromat into a comprehensive financial services hub while generating additional passive income.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Revenue Generation</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Earn $2-5 per transaction surcharge</li>
                    <li>• 100-300+ monthly transactions typical</li>
                    <li>• $200-1,500+ additional monthly income</li>
                    <li>• No overhead costs or maintenance fees</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Customer Benefits</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Convenient cash access for laundry</li>
                    <li>• Reduces need to seek external ATMs</li>
                    <li>• Increases customer dwell time</li>
                    <li>• Enhances overall customer experience</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Placement Strategy</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• High-traffic laundromat locations</li>
                    <li>• Convenience stores and gas stations</li>
                    <li>• Apartment complexes and shopping centers</li>
                    <li>• Strategic positioning for maximum visibility</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="ATM machine in commercial location"
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Full-Service Partnership</h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <Clock className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Installation</div>
                      <div className="text-sm text-gray-600">Professional setup</div>
                    </div>
                    <div>
                      <DollarSign className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Cash Management</div>
                      <div className="text-sm text-gray-600">Automated loading</div>
                    </div>
                    <div>
                      <Shield className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Security</div>
                      <div className="text-sm text-gray-600">24/7 monitoring</div>
                    </div>
                    <div>
                      <TrendingUp className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Maintenance</div>
                      <div className="text-sm text-gray-600">Full technical support</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">No Investment Required</h3>
                  <p className="mb-4">
                    ATM Depot handles all aspects of ATM ownership and operation:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>• ATM purchase and installation</li>
                    <li>• Cash loading and management</li>
                    <li>• Technical support and repairs</li>
                    <li>• Transaction processing and reporting</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* TLFG Integration */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-tlfg-dark mb-6">Comprehensive Business Solutions</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Combine ATM revenue with laundromat operations for maximum profitability. TLFG provides expert consultation 
            on optimal placement and revenue optimization strategies.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">Location Analysis</h3>
                <p className="text-gray-600">Strategic placement consultation for maximum transaction volume</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">Revenue Optimization</h3>
                <p className="text-gray-600">Maximize income through optimal surcharge and positioning strategies</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">Multi-Location Opportunities</h3>
                <p className="text-gray-600">Scale ATM income across multiple business locations and properties</p>
              </CardContent>
            </Card>
          </div>
          
          <p className="text-lg text-gray-600 mb-6">
            Ready to add ATM income to your business portfolio?
          </p>
          
          <p className="text-sm text-gray-500">
            For ATM placement consultation and partnerships, contact: <strong>thelaundromatfb@gmail.com</strong>
          </p>
        </div>
      </section>
    </div>
  );
}