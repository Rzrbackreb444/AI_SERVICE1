import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Truck, Wrench, MapPin, Star } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import aadvantageImage from "@assets/Aadvantage Marketing Material_1753609576134.jpg";
import dexterUSAImage from "@assets/image_1753623776033.png";

export default function AadvantagePartner() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-primary to-tlfg-secondary text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(29, 181, 132, 0.85), rgba(15, 118, 110, 0.85)), url(${aadvantageImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Aadvantage Laundry Systems</h1>
            <p className="text-xl mb-8">
              Nationwide equipment sales for Dexter, Continental-Girbau, and premium commercial laundry brands. 
              Avoid delays and rising costs with USA-built equipment and local support.
            </p>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-8">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Why Choose Aadvantage</h3>
                <div className="grid md:grid-cols-2 gap-3 text-lg">
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-400 mr-3" />
                    Parts in stock - no overseas wait times
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-400 mr-3" />
                    No tariff hikes on USA-built equipment
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-400 mr-3" />
                    Nationwide sales and support
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-400 mr-3" />
                    Premium brand partnerships
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <ContactModal defaultTab="partnership">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold mr-4">
                Connect with Aadvantage
              </Button>
            </ContactModal>
            
            <a
              href="https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZZ33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Connect with Aadvantage
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* USA Built Advantage */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Built in the USA Advantage</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Avoid delays and rising costs with American-made Dexter equipment
            </p>
          </div>
          
          <div className="mb-8">
            <img 
              src={dexterUSAImage}
              alt="Avoid delays and rising costs - Choose Dexter, Built in the USA. Parts in stock, no overseas wait times, no tariff hikes."
              className="rounded-xl shadow-2xl w-full h-auto mx-auto"
            />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6 text-center">
                <Truck className="h-12 w-12 text-tlfg-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">Parts in Stock</h3>
                <p className="text-gray-600">No overseas wait times for critical components and repairs</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6 text-center">
                <Star className="h-12 w-12 text-tlfg-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">No Tariff Hikes</h3>
                <p className="text-gray-600">USA manufacturing protects against import tariff increases</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6 text-center">
                <Wrench className="h-12 w-12 text-tlfg-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">Local Support</h3>
                <p className="text-gray-600">Nationwide service network with faster response times</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equipment Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Premium Equipment Brands</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access to the industry's leading commercial laundry equipment manufacturers with nationwide support and financing options.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Dexter Laundry</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• USA manufactured commercial washers and dryers</li>
                    <li>• Energy-efficient designs for maximum profitability</li>
                    <li>• Coin, card, and mobile payment options</li>
                    <li>• Comprehensive warranty and service support</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Continental-Girbau</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• High-capacity commercial equipment</li>
                    <li>• Advanced extraction speeds for faster drying</li>
                    <li>• Programmable controls and automation</li>
                    <li>• Environmentally sustainable operations</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Additional Brands</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Speed Queen commercial equipment</li>
                    <li>• Huebsch commercial laundry systems</li>
                    <li>• Payment system integrations</li>
                    <li>• Ancillary equipment and supplies</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="@assets/big dexter laundromat_1753609031017.jpg"
                alt="Modern Dexter laundromat equipment"
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Service Excellence</h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <Truck className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Fast Delivery</div>
                      <div className="text-sm text-gray-600">Nationwide shipping</div>
                    </div>
                    <div>
                      <Wrench className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Expert Installation</div>
                      <div className="text-sm text-gray-600">Professional setup</div>
                    </div>
                    <div>
                      <MapPin className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Local Support</div>
                      <div className="text-sm text-gray-600">Regional service teams</div>
                    </div>
                    <div>
                      <Star className="h-8 w-8 text-tlfg-primary mx-auto mb-2" />
                      <div className="font-bold">Quality Assured</div>
                      <div className="text-sm text-gray-600">Premium brands only</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* TLFG Connection */}
      <section className="py-16 bg-tlfg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Expert Equipment Consultation</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            With three generations of industry experience, Nick Kremers provides valuable guidance on equipment selection, 
            sizing, and optimization for maximum profitability.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-2">Equipment Selection</h3>
                <p>Right-size your equipment based on demographics and projected volume</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-2">Layout Optimization</h3>
                <p>Maximize space efficiency and customer flow for better profitability</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-2">Technology Integration</h3>
                <p>Modern payment systems and operational software recommendations</p>
              </CardContent>
            </Card>
          </div>
          
          <p className="text-lg text-gray-300 mb-6">
            Ready to connect with Aadvantage Laundry Systems for premium equipment solutions?
          </p>
          
          <p className="text-sm text-gray-400">
            For equipment inquiries, partnerships, or consultation, contact: <strong>thelaundromatfb@gmail.com</strong>
          </p>
        </div>
      </section>
    </div>
  );
}