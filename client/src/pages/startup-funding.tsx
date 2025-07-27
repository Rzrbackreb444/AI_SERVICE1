import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Download } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import professionalLaundry from "@assets/AdobeStock_824530835_1753641819463.jpeg";
import startupHeroImage from "@assets/AdobeStock_111864759_1753641809765.jpeg";

export default function StartupFunding() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-primary to-tlfg-secondary text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(29, 181, 132, 0.85), rgba(15, 118, 110, 0.85)), url(${professionalLaundry})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Startup Funding</h1>
            <p className="text-xl mb-8">
              Personal credit-based funding up to $500,000 for new laundromat ventures. No business credit required.
            </p>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-8">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Key Benefits</h3>
                <div className="grid md:grid-cols-2 gap-3 text-lg">
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Up to $500,000 funding
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Personal credit based
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    No business history required
                  </div>
                  <div className="flex items-center">
                    <Check className="h-6 w-6 text-yellow-300 mr-3" />
                    Fast approval process
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <ContactModal defaultTab="funding">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Apply for Startup Funding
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
              <h2 className="text-3xl font-bold text-tlfg-dark mb-6">Minimum Requirements</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Credit Score</h3>
                  <p className="text-gray-600">Personal credit score requirements vary by funding amount:</p>
                  <ul className="mt-2 space-y-1 text-gray-600">
                    <li>• $50K-$100K: 650+ credit score</li>
                    <li>• $100K-$250K: 680+ credit score</li>
                    <li>• $250K-$500K: 720+ credit score</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Required Documents</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Last 2 years personal tax returns</li>
                    <li>• MyFICO.com credit report</li>
                    <li>• Personal financial statement</li>
                    <li>• Business plan (recommended)</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Funding Timeline</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Application review: 24-48 hours</li>
                    <li>• Document verification: 3-5 days</li>
                    <li>• Funding decision: 7-10 days</li>
                    <li>• Fund disbursement: 1-3 days</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern laundromat equipment" 
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Get Your Credit Report</h3>
                  <p className="text-gray-600 mb-4">
                    Before applying, obtain your official credit report from MyFICO.com to ensure accuracy and prepare for the application process.
                  </p>
                  <a
                    href="https://preferredfundinggroup.com/credit-report/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-tlfg-primary font-semibold hover:underline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Credit Report Instructions
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
