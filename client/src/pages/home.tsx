import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Handshake, Calculator, Building, CreditCard, Users, Shield } from "lucide-react";
import SocialMedia from "@/components/social-media";
import ContactModal from "@/components/contact-modal";
import FootTrafficLogo from "@/components/foot-traffic-logo";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialShareButton from "@/components/social-share-button";
import { SOCIAL_SHARE_CONFIGS } from "@/utils/social-share";
import laundromatHero from "@assets/Twin Cities Laundromat_1753641832379.jpg";
import aadvantageImage from "@assets/Aadvantage Marketing Material_1753609576134.jpg";
import laundromatInterior from "@assets/Dexter Laundromat_1753610326196.jpg";
import professionalLaundry from "@assets/AdobeStock_507641449_1753610310844.jpeg";

export default function Home() {
  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <div>
      <OptimalSocialMeta 
        title="Commercial Laundry Funding & AI Solutions - TLFG"
        description="Expert funding solutions up to $500K and revolutionary Service Guy AI for the commercial laundry industry. Three generations of expertise."
        image={`${window.location.origin}/social-images/tlfg-facebook-optimized.svg`}
        url={window.location.href}
      />
      {/* Hero Section - Startup Funding Focus */}
      <section className="relative bg-gradient-to-r from-tlfg-primary to-tlfg-secondary min-h-screen flex items-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(29, 181, 132, 0.9), rgba(15, 118, 110, 0.9)), url(${laundromatHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white w-full">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold mb-6">
            <span className="text-yellow-300">Startup Funding</span><br />
            Up to $500K
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto">
            Personal credit-based funding for new laundromat ventures. No business credit required. 
            Three generations of industry expertise guiding your success.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">650+ Credit</h3>
                <p className="text-lg">Minimum Score</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Personal Credit</h3>
                <p className="text-lg">Based Funding</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Fast Approval</h3>
                <p className="text-lg">7-10 Days</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-lg mx-auto mb-8">
            <ContactModal defaultTab="funding">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold w-full sm:w-auto">
                Apply for Startup Funding
              </Button>
            </ContactModal>
            <Link href="/calculator">
              <Button variant="outline" className="bg-white/20 backdrop-blur-sm text-white border-white hover:bg-white hover:text-tlfg-primary px-8 py-4 text-lg font-bold w-full sm:w-auto">
                Calculate Payments
              </Button>
            </Link>
          </div>
          
          {/* Social Sharing */}
          <div className="flex justify-center gap-3">
            <SocialShareButton 
              config={SOCIAL_SHARE_CONFIGS.home} 
              platform="facebook" 
              className="text-sm"
            />
            <SocialShareButton 
              config={SOCIAL_SHARE_CONFIGS.home} 
              platform="twitter" 
              className="text-sm"
            />
            <SocialShareButton 
              config={SOCIAL_SHARE_CONFIGS.home} 
              platform="linkedin" 
              className="text-sm"
            />
          </div>
        </div>
      </section>

      {/* Funding Options Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Complete Funding Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive financing options for every stage of your laundromat business journey, backed by three generations of industry expertise.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <Link href="/startup-funding">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full border-2 border-tlfg-primary/20">
                <CardContent className="p-8">
                  <Rocket className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Startup Funding</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">Up to $500K</p>
                  <p className="text-gray-600 mb-4">Personal credit-based funding for new ventures. No business credit required.</p>
                  <div className="text-tlfg-primary font-semibold">Apply Now →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/business-financing">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <TrendingUp className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Business Financing</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">$10K - $5M</p>
                  <p className="text-gray-600 mb-4">ROK Financial partnership for established businesses with same-day funding.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/equipment-financing">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Building className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Equipment Financing</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">100% Financing</p>
                  <p className="text-gray-600 mb-4">Commercial laundry equipment loans with competitive rates and terms.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/commercial-real-estate">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Building className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Commercial Real Estate</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">75-80% LTV</p>
                  <p className="text-gray-600 mb-4">Property purchase and refinancing with SBA options available.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/acquisitions">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Handshake className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Business Acquisitions</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">Up to $5M</p>
                  <p className="text-gray-600 mb-4">Specialized funding for purchasing existing laundromat businesses.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/calculator">
              <Card className="hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Calculator className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Loan Calculator</h3>
                  <p className="text-2xl font-bold text-tlfg-primary mb-2">Estimate</p>
                  <p className="text-gray-600 mb-4">Interactive tool to calculate payments and make informed decisions.</p>
                  <div className="text-tlfg-primary font-semibold">Calculate Now →</div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-tlfg-dark mb-4">Industry Partners & Services</h2>
            <p className="text-xl text-gray-600">Complete business solutions beyond funding</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/aadvantage-partner">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48 w-full">
                  <img 
                    src={aadvantageImage} 
                    alt="Aadvantage Laundry Systems - Dexter & Continental Equipment" 
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Aadvantage Laundry Systems</h3>
                  <p className="text-gray-600 mb-4">Nationwide Dexter & Continental-Girbau equipment sales. USA-built, no tariff hikes, parts in stock.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/atm-depot-partner">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48 w-full">
                  <img 
                    src={laundromatInterior} 
                    alt="ATM Depot Partnership - Passive Income Opportunities" 
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">ATM Depot Partnership</h3>
                  <p className="text-gray-600 mb-4">Generate $200-1,500+ monthly passive income through strategic ATM placement in your locations.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/service-guy-ai">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48 w-full">
                  <img 
                    src={professionalLaundry} 
                    alt="Service Guy AI - Revolutionary Diagnostic Technology" 
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-2">Service Guy AI</h3>
                  <p className="text-gray-600 mb-4">Revolutionary 24/7 diagnostic system with 30+ years of embedded technician experience and 98.7% accuracy.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-tlfg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">30+</div>
              <div className="text-lg">Years Industry Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">$500K</div>
              <div className="text-lg">Maximum Startup Funding</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">Same Day</div>
              <div className="text-lg">Funding Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Connected</h2>
            <p className="text-lg text-gray-600">
              Follow us on Facebook for industry insights, funding tips, and success stories
            </p>
          </div>
          <SocialMedia className="max-w-lg mx-auto" />
        </div>
      </section>
    </div>
  );
}
