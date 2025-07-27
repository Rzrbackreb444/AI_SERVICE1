import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Wrench, Clock, DollarSign } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import equipmentImage from "@assets/AdobeStock_790549884_1753641814371.jpeg";
import commercialEquipment from "@assets/AdobeStock_328444813_1753641805451.jpeg";

export default function EquipmentFinancing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-primary to-tlfg-secondary text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(29, 181, 132, 0.85), rgba(15, 118, 110, 0.85)), url(${commercialEquipment})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Equipment Financing</h1>
            <p className="text-xl mb-8">
              Specialized financing for commercial laundry equipment. Fund new installations, upgrades, and replacements with competitive rates and flexible terms.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <Wrench className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">100%</div>
                  <div className="text-sm">Equipment Financing</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <Clock className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">7-10 Yrs</div>
                  <div className="text-sm">Financing Terms</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <DollarSign className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-300 mb-1">$5K+</div>
                  <div className="text-sm">Minimum Amount</div>
                </CardContent>
              </Card>
            </div>
            
            <ContactModal defaultTab="funding">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Apply for Equipment Financing
              </Button>
            </ContactModal>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-tlfg-dark mb-6">Equipment Financing Requirements</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Basic Qualifications</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• <strong>Time in Business:</strong> 6+ months minimum</li>
                    <li>• <strong>Credit Score:</strong> 600+ preferred</li>
                    <li>• <strong>Down Payment:</strong> 10-20% typically required</li>
                    <li>• <strong>Equipment Value:</strong> $5,000 minimum</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Eligible Equipment</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Commercial washers and dryers</li>
                    <li>• Coin-operated laundry equipment</li>
                    <li>• Water heating and plumbing systems</li>
                    <li>• HVAC and electrical installations</li>
                    <li>• POS systems and payment solutions</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Financing Benefits</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Equipment serves as collateral</li>
                    <li>• Lower rates than unsecured loans</li>
                    <li>• Preserve working capital</li>
                    <li>• Potential tax advantages</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="@assets/Dexter Laundromat Stock photo_1753609035936.jpg"
                alt="Commercial laundry equipment"
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Equipment Expertise</h3>
                  <p className="text-gray-600 mb-4">
                    With three generations in the commercial laundry industry, TLFG provides expert guidance on:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Equipment selection and sizing</li>
                    <li>• Manufacturer comparisons</li>
                    <li>• Installation planning</li>
                    <li>• Energy efficiency considerations</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Dexter Partnership</h3>
                  <p className="mb-4">
                    Through our Aadvantage Laundry Systems partnership, access Dexter equipment with specialized financing options and industry support.
                  </p>
                  <div className="flex space-x-2">
                    <Check className="h-5 w-5 mt-0.5" />
                    <span className="text-sm">Parts in stock, no overseas wait times</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}