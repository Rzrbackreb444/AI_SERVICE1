import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ArrowRight, CheckCircle, Bot, MapPin, Wrench } from "lucide-react";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialMedia from "@/components/social-media";
import BrandHero from "@/components/brand-hero";
import FounderStory from "@/components/founder-story";
import LoanCalculator from "@/components/loan-calculator";
import SocialShareButton from "@/components/social-share-button";
import { useContact } from "@/contexts/contact-context";
import { ReactNode } from "react";

// Enhanced Service Card with Brand Guidelines
function ServiceCard({ icon, title, description, price, features, linkTo, comingSoon = false }: {
  icon: ReactNode;
  title: string;
  description: string;
  price?: string;
  features: string[];
  linkTo?: string;
  comingSoon?: boolean;
}) {
  const { openModal } = useContact();

  const handleClick = () => {
    if (linkTo) {
      window.location.href = linkTo;
    } else {
      openModal("consultation");
    }
  };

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
          <Button 
            onClick={handleClick}
            className="w-full bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1"
            disabled={comingSoon}
          >
            {comingSoon ? "Notify Me" : "Get Started"}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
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
  const { openModal } = useContact();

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
              linkTo="/service-guy-ai"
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
              linkTo="/location-analysis"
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
              linkTo="/parts-catalog"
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
            <Button 
              onClick={() => openModal("consultation")}
              className="bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 w-full sm:w-auto"
            >
              Get Your Free Consultation
            </Button>
            
            <Button 
              onClick={() => openModal("funding")}
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A1F44] font-['Poppins'] font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 w-full sm:w-auto"
            >
              Apply for Funding
            </Button>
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
              <SocialShareButton
                platform="facebook"
                url={window.location.href}
                title="Launch Your Laundromat Empire with Smart Funding + AI Power"
                description="Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
              />
              <SocialShareButton
                platform="twitter"
                url={window.location.href}
                title="Launch Your Laundromat Empire with Smart Funding + AI Power"
                description="Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
              />
              <SocialShareButton
                platform="linkedin"
                url={window.location.href}
                title="Launch Your Laundromat Empire with Smart Funding + AI Power"
                description="Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
              />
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