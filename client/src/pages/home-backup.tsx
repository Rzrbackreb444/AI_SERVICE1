import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket, TrendingUp, Handshake, Calculator, Building, CreditCard, Users, Shield, Star, Quote, ArrowRight, CheckCircle, Bot, MapPin, Wrench, DollarSign } from "lucide-react";
import SocialMedia from "@/components/social-media";
import ContactModal from "@/components/contact-modal";
import FootTrafficLogo from "@/components/foot-traffic-logo";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialShareButton from "@/components/social-share-button";
import { SOCIAL_SHARE_CONFIGS } from "@/utils/social-share";
import BrandHero from "@/components/brand-hero";
import FounderStory from "@/components/founder-story";
import LoanCalculator from "@/components/loan-calculator";
import laundromatHero from "@assets/Twin Cities Laundromat_1753641832379.jpg";
import aadvantageImage from "@assets/Aadvantage Marketing Material_1753609576134.jpg";
import laundromatInterior from "@assets/Dexter Laundromat_1753610326196.jpg";
import professionalLaundry from "@assets/AdobeStock_507641449_1753610310844.jpeg";
import { ReactNode } from "react";

// Enhanced Service Card with Brand Guidelines
function ServiceCard({ icon, title, description, price, features, comingSoon = false }: {
  icon: ReactNode;
  title: string;
  description: string;
  price?: string;
  features: string[];
  comingSoon?: boolean;
}) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:transform hover:-translate-y-1 h-full flex flex-col rounded-2xl bg-white border-0 shadow-[0px_4px_12px_rgba(0,0,0,0.1)]">
      <CardContent className="p-0 flex-1">
        <div className="flex items-center mb-4">
          <div className="p-3 rounded-xl bg-[#F5E9D3]">
            {icon}
          </div>
          {comingSoon && (
            <Badge className="ml-2 bg-[#FF6B6B] text-white">Coming Soon</Badge>
          )}
        </div>
        <h3 className="font-['Poppins'] text-xl font-semibold mb-2 text-[#0A1F44]">{title}</h3>
        <p className="font-['Roboto'] text-[#333333] mb-4 leading-relaxed">{description}</p>
        {price && (
          <div className="text-2xl font-bold text-[#00D4FF] mb-4">{price}</div>
        )}
        <ul className="space-y-2 flex-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="w-4 h-4 text-[#A8E6CF] mt-0.5 mr-2 flex-shrink-0" />
              <span className="text-sm font-['Roboto'] text-[#333333]">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ContactModal>
            <Button 
              className="w-full bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1"
              disabled={comingSoon}
            >
              {comingSoon ? "Notify Me" : "Get Started"}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </ContactModal>
        </div>
      </CardContent>
    </Card>
  );
}

// Testimonial Component with Brand Guidelines
function TestimonialCard({ quote, author, location, business }: {
  quote: string;
  author: string;
  location: string;
  business: string;
}) {
  return (
    <Card className="p-6 bg-[#F5E9D3] border-0 rounded-2xl shadow-[0px_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0px_8px_24px_rgba(0,0,0,0.15)] transition-all duration-300">
      <CardContent className="p-0">
        <div className="flex items-center mb-4">
          <Quote className="w-8 h-8 text-[#0A1F44] mr-3" />
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-[#FF6B6B] fill-current" />
            ))}
          </div>
        </div>
        <p className="font-['Roboto'] text-[#333333] mb-4 italic leading-relaxed">"{quote}"</p>
        <div className="border-t border-[#0A1F44]/10 pt-4">
          <div className="font-['Poppins'] font-semibold text-[#0A1F44]">{author}</div>
          <div className="text-sm text-[#333333]">{business} • {location}</div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <div>
      <OptimalSocialMeta 
        title="Launch Your Laundromat Empire with Smart Funding + AI Power - TLFG"
        description="Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything from customer service to maintenance."
        image={`${window.location.origin}/assets/tlfg social_1753662514681.png`}
        url={window.location.href}
      />
      
      {/* Brand Hero Section */}
      <BrandHero />
      
      {/* Founder Story Section */}
      <FounderStory />
      
      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-[#0A1F44] mb-4">
              Success Stories
            </h2>
            <p className="font-['Lato'] text-xl text-[#333333] max-w-3xl mx-auto">
              Real stories from laundromat owners who transformed their businesses with our funding and AI solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard 
              quote="I opened my first store with zero business credit. Now I own three locations and the AI handles everything."
              author="Jasmine Rodriguez"
              location="Miami, FL"
              business="Sunshine Laundromat Chain"
            />
            
            <TestimonialCard 
              quote="The AI tools saved me $1,200 per month in staffing costs. It's like having a 24/7 manager."
              author="Leo Chen"
              location="San Francisco, CA"
              business="Tech Wash"
            />
            
            <TestimonialCard 
              quote="From zero to $500K funding in 30 days. Nick's expertise made it possible when banks said no."
              author="Maria Santos"
              location="Austin, TX"
              business="Clean Start Laundromat"
            />
          </div>
        </div>
      </section>
      
      {/* AI Tools Overview Section */}
      <section className="py-20 bg-[#F5E9D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#0A1F44] text-white text-sm font-bold mb-6">
              🤖 AI-Powered Solutions
            </div>
            <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-[#0A1F44] mb-4">
              Revolutionary AI Tools
            </h2>
            <p className="font-['Lato'] text-xl text-[#333333] max-w-3xl mx-auto">
              Automate your laundromat operations with cutting-edge AI technology. Save money, increase efficiency, and focus on growing your business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Bot className="w-8 h-8 text-[#00D4FF]" />}
              title="Service Guy AI"
              description="24/7 AI diagnostics and maintenance support. Identify issues before they become problems."
              price="$199-799/mo"
              features={[
                "Real-time equipment monitoring",
                "Predictive maintenance alerts",
                "Emergency diagnostic support",
                "Parts ordering automation",
                "Comprehensive reporting dashboard"
              ]}
            />
            
            <ServiceCard
              icon={<MapPin className="w-8 h-8 text-[#A8E6CF]" />}
              title="Location Analysis"
              description="AI-powered demographic and market analysis to find the perfect laundromat location."
              price="$299-2,499"
              features={[
                "Census data integration",
                "Foot traffic analysis", 
                "Competition mapping",
                "Revenue projections",
                "Site scoring algorithm"
              ]}
            />
            
            <ServiceCard
              icon={<Wrench className="w-8 h-8 text-[#FF6B6B]" />}
              title="Parts System"
              description="Comprehensive parts ordering with real-time inventory and cost optimization."
              price="15-25% markup"
              features={[
                "14 major brand compatibility",
                "8 supplier network",
                "Real-time pricing",
                "Emergency parts delivery",
                "Warranty tracking"
              ]}
            />
          </div>
        </div>
      </section>
      
      {/* Funding Calculator Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-[#0A1F44] mb-4">
              Funding Calculator
            </h2>
            <p className="font-['Lato'] text-xl text-[#333333] max-w-3xl mx-auto">
              Get an instant estimate of your funding potential and monthly payments.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 rounded-2xl shadow-[0px_4px_12px_rgba(0,0,0,0.1)] bg-[#A8E6CF]/10">
              <LoanCalculator />
            </Card>
          </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#00D4FF] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold mb-6">
            Ready to Launch Your Empire?
          </h2>
          <p className="font-['Lato'] text-xl mb-8 max-w-3xl mx-auto text-gray-200">
            Join 1,200+ successful laundromat owners who transformed their businesses with our proven funding and AI solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
            <ContactModal defaultTab="consultation">
              <Button className="bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 w-full sm:w-auto">
                Get Your Free Consultation
              </Button>
            </ContactModal>
            
            <ContactModal defaultTab="funding">
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-[#0A1F44] font-['Poppins'] font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 w-full sm:w-auto"
              >
                Apply for Funding
              </Button>
            </ContactModal>
          </div>
        </div>
      </section>
      
      {/* Social Media Section */}
      <section className="py-20 bg-[#F5E9D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-['Montserrat'] text-3xl lg:text-4xl font-bold text-[#0A1F44] mb-4">
              Share the Success
            </h2>
            <p className="font-['Lato'] text-lg text-[#333333] max-w-2xl mx-auto mb-8">
              Help others discover the power of smart funding and AI-powered laundromat solutions.
            </p>
            
            <div className="flex justify-center gap-4 mb-8">
              {Object.entries(SOCIAL_SHARE_CONFIGS).map(([platform, config]) => (
                <SocialShareButton
                  key={platform}
                  platform={platform as keyof typeof SOCIAL_SHARE_CONFIGS}
                  url={window.location.href}
                  title="Launch Your Laundromat Empire with Smart Funding + AI Power"
                  description="Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
                />
              ))}
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <SocialMedia />
          </div>
        </div>
      </section>
    </div>
  );
}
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
