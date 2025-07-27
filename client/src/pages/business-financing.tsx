import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function BusinessFinancing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-tlfg-secondary to-tlfg-dark text-white">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(15, 118, 110, 0.85), rgba(30, 41, 59, 0.85)), url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">Business Financing</h1>
            <p className="text-xl mb-8">
              ROK Financial partnership providing $10,000 to $5 million for established laundromat businesses with same-day funding options.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-yellow-300 mb-2">$10K-$5M</div>
                  <div className="text-lg">Funding Range</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-yellow-300 mb-2">Same Day</div>
                  <div className="text-lg">Funding Available</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-yellow-300 mb-2">4.9/5</div>
                  <div className="text-lg">Trustpilot Rating</div>
                </CardContent>
              </Card>
            </div>
            
            <a
              href="https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Apply for Business Financing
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
              <h2 className="text-3xl font-bold text-tlfg-dark mb-6">ROK Financial Requirements</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Basic Qualifications</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• <strong>Time in Business:</strong> 3+ months minimum</li>
                    <li>• <strong>Monthly Revenue:</strong> $5,000+ monthly gross sales</li>
                    <li>• <strong>Annual Revenue:</strong> $60,000+ annually</li>
                    <li>• <strong>Credit Score:</strong> No minimum FICO required</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Funding Options</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Working Capital: $10K-$5M</li>
                    <li>• Equipment Financing: Specialized rates</li>
                    <li>• Line of Credit: Flexible access</li>
                    <li>• SBA Loans: Government-backed options</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-tlfg-primary pl-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Terms & Benefits</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Terms: 6 months to 10 years</li>
                    <li>• 15-second online application</li>
                    <li>• Same-day funding available</li>
                    <li>• All credit profiles accepted</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Business consultation meeting" 
                className="rounded-xl shadow-lg w-full h-auto mb-6"
              />
              
              <Card className="bg-gray-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Industry Specialization</h3>
                  <p className="text-gray-600">
                    Our ROK Financial partnership includes specialized knowledge of the laundromat industry, ensuring you get funding solutions tailored to your business model and cash flow patterns.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Trustpilot Verified</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-300 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <span className="font-bold">4.9/5</span>
                  </div>
                  <p>Based on 1,063 verified reviews from successful business owners.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
