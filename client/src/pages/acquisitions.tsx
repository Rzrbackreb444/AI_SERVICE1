import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import acquisitionImage from "@assets/hottie in laundromat_1753610334526.jpg";

export default function Acquisitions() {
  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-dark to-gray-900 text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.85), rgba(17, 24, 39, 0.85)), url(${acquisitionImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Business Acquisition Funding</h1>
            <p className="text-xl mb-8">
              Specialized funding solutions for purchasing existing laundromat businesses. Expert guidance through National.biz partnership and TLFG industry expertise.
            </p>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-8">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Acquisition Advantages</h3>
                <div className="grid md:grid-cols-2 gap-3 text-lg">
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Established customer base
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Proven revenue streams
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Existing equipment
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Faster ROI potential
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <ContactModal defaultTab="funding">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Get Acquisition Consultation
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
              <h2 className="text-3xl font-bold text-tlfg-dark mb-6">Acquisition Funding Requirements</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">General Requirements</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• <strong>Credit Score:</strong> 650+ preferred (some options at 580+)</li>
                    <li>• <strong>Down Payment:</strong> 10-25% of purchase price</li>
                    <li>• <strong>Business Experience:</strong> Industry knowledge preferred</li>
                    <li>• <strong>Cash Flow:</strong> Ability to service debt payments</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Required Documentation</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• 3 years business & personal bank statements</li>
                    <li>• Personal and business credit reports</li>
                    <li>• Letter of Intent with seller</li>
                    <li>• Target business financial statements</li>
                    <li>• Business valuation report</li>
                    <li>• Personal financial statement</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">SBA 7(a) Options</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Up to $5 million maximum</li>
                    <li>• 5% minimum down payment</li>
                    <li>• Longer repayment terms</li>
                    <li>• Competitive interest rates</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional laundromat business" 
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">TLFG Acquisition Expertise</h3>
                  <p className="text-gray-600 mb-4">
                    With three generations of laundromat industry experience, Nick Kremers provides invaluable guidance on:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Business valuation assessment</li>
                    <li>• Equipment condition evaluation</li>
                    <li>• Market analysis and competition</li>
                    <li>• Cash flow optimization strategies</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">National.biz Partnership</h3>
                  <p className="mb-4">
                    Our partnership with National.biz provides access to specialized acquisition funding programs designed specifically for business purchases.
                  </p>
                  <p className="text-sm">
                    Contact LaundryIQ for personalized consultation and National.biz introduction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
