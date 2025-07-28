import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ArrowRight, CheckCircle, Bot, MapPin, Wrench } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import SocialMedia from "@/components/social-media";
import BrandHero from "@/components/brand-hero";
import LoanCalculator from "@/components/loan-calculator";
import SocialShareButton from "@/components/social-share-button";
import { ReactNode } from "react";
import tlfgLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";
import serviceGuyAILogo from "@assets/service guy ai_1753665639958.png";
import CaseStudiesSection from "@/components/case-studies-section";
import DemoVideosSection from "@/components/demo-videos-section";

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
  const handleClick = () => {
    if (linkTo) {
      window.location.href = linkTo;
    }
  };

  return (
    <Card className="p-8 hover:shadow-2xl transition-all duration-700 hover:transform hover:-translate-y-3 h-full flex flex-col rounded-3xl bg-gradient-to-br from-white via-gray-50 to-white border-0 shadow-[0px_12px_32px_rgba(0,0,0,0.15)] hover:shadow-[0px_24px_60px_rgba(0,0,0,0.25)] relative overflow-hidden group">
      {/* Premium Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <CardContent className="p-0 flex-1 relative z-10">
        <div className="flex items-center mb-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#F5E9D3] to-[#E8D5B7] shadow-lg">
            {icon}
          </div>
          {comingSoon && (
            <Badge className="ml-3 bg-gradient-to-r from-[#FF6B6B] to-[#FF5252] text-white px-3 py-1 rounded-full font-semibold">Coming Soon</Badge>
          )}
        </div>
        <h3 className="font-['Poppins'] text-2xl font-black mb-4 text-[#0A1F44] leading-tight">{title}</h3>
        <p className="font-['Roboto'] text-[#555555] mb-6 leading-relaxed text-lg">{description}</p>
        {price && (
          <div className="text-4xl font-black text-transparent bg-gradient-to-r from-[#00D4FF] to-[#0099CC] bg-clip-text mb-8 tracking-tight">{price}</div>
        )}
        <ul className="space-y-4 flex-1 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#A8E6CF] to-[#90E4B8] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-['Roboto'] text-[#333333] leading-relaxed font-medium">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          {linkTo ? (
            <Button 
              onClick={handleClick}
              className="w-full bg-gradient-to-r from-[#FF6B6B] to-[#FF5252] hover:from-[#A8E6CF] hover:to-[#90E4B8] text-white font-['Poppins'] font-black text-xl py-6 px-8 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 shadow-2xl hover:shadow-3xl"
              disabled={comingSoon}
            >
              {comingSoon ? "Notify Me" : "🚀 Launch TLFG Tool"}
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          ) : (
            <ContactModal>
              <Button 
                className="w-full bg-gradient-to-r from-[#FF6B6B] to-[#FF5252] hover:from-[#A8E6CF] hover:to-[#90E4B8] text-white font-['Poppins'] font-black text-xl py-6 px-8 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 shadow-2xl hover:shadow-3xl"
                disabled={comingSoon}
              >
                {comingSoon ? "Notify Me" : "🎯 Get Started Now"}
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </ContactModal>
          )}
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
      
      {/* AI Tools Revenue Section */}
      <section className="py-24 bg-gradient-to-br from-[#F5E9D3] via-[#E8D5B7] to-[#F5E9D3] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 bg-[#0A1F44] rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-[#00D4FF] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#A8E6CF] rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            {/* Premium Logo Integration */}
            <div className="flex justify-center mb-12">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] rounded-2xl blur-lg opacity-30 scale-110"></div>
                <img 
                  src={tlfgLogo} 
                  alt="TLFG - The Laundromat Financial Group - Nick Kremers' Legacy" 
                  className="relative h-32 w-auto rounded-2xl shadow-2xl border-4 border-white/50 hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <div className="inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r from-[#0A1F44] to-[#1A2F54] text-white text-xl font-bold mb-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
              <div className="flex items-center gap-3 mr-4">
                <img 
                  src={tlfgLogo} 
                  alt="TLFG Logo" 
                  className="w-12 h-12 rounded-lg border-2 border-white/30"
                />
                <div className="w-8 h-8 bg-white/20 rounded-lg p-1">
                  <img 
                    src={serviceGuyAILogo} 
                    alt="Service Guy AI" 
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
              </div>
              Enterprise AI Platform
            </div>
            <h2 className="font-['Montserrat'] text-5xl lg:text-7xl font-black text-[#0A1F44] mb-6 leading-tight">
              Enterprise AI Tools
              <br />
              <span className="text-transparent bg-gradient-to-r from-[#00D4FF] to-[#0099CC] bg-clip-text">
                Simple as iPhone
              </span>
            </h2>
            <p className="font-['Lato'] text-2xl text-[#555555] max-w-4xl mx-auto leading-relaxed">
              Advanced AI tools with consumer-grade simplicity. One-click deployment, instant alerts, voice commands. Complete automation that maximizes profitability.
            </p>
            
            {/* Platform Stats Badge */}
            <div className="mt-12 inline-flex items-center px-10 py-6 rounded-3xl bg-gradient-to-r from-white via-[#F5E9D3] to-white border-3 border-[#0A1F44]/30 shadow-2xl hover:shadow-3xl transition-all duration-300">
              <img 
                src={tlfgLogo} 
                alt="TLFG Platform" 
                className="w-14 h-14 rounded-xl mr-4 shadow-lg"
              />
              <div className="text-xl font-black text-[#0A1F44]">
                Industry Leader • 65K+ Community Members • Proven Enterprise Solutions
              </div>
            </div>
            
            {/* Revenue Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-5xl font-black text-[#00D4FF] mb-3">60 sec</div>
                <div className="text-lg font-bold text-[#0A1F44]">Setup Time</div>
                <div className="text-sm text-gray-600 mt-2">One-click deployment</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-5xl font-black text-[#A8E6CF] mb-3">99.9%</div>
                <div className="text-lg font-bold text-[#0A1F44]">Uptime SLA</div>
                <div className="text-sm text-gray-600 mt-2">Enterprise reliability</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-5xl font-black text-[#FF6B6B] mb-3">$50K+</div>
                <div className="text-lg font-bold text-[#0A1F44]">Annual Savings</div>
                <div className="text-sm text-gray-600 mt-2">Guaranteed ROI</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-5xl font-black text-[#333333] mb-3">24/7</div>
                <div className="text-lg font-bold text-[#0A1F44]">AI Support</div>
                <div className="text-sm text-gray-600 mt-2">Never sleep again</div>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <ServiceCard
                icon={
                  <div className="w-20 h-20 bg-gradient-to-br from-[#00D4FF] to-[#0099CC] rounded-2xl p-3 shadow-2xl">
                    <img 
                      src={serviceGuyAILogo} 
                      alt="Service Guy AI" 
                      className="w-full h-full object-contain filter brightness-0 invert"
                    />
                  </div>
                }
                title="Service Guy AI™"
                description="Enterprise-grade diagnostic AI that instantly identifies and resolves equipment issues. Advanced machine learning eliminates downtime and reduces repair costs by 85%."
                price="$299-1,299/mo"
                linkTo="/service-guy-ai"
                features={[
                  "🎯 AI-powered diagnostics with 92% accuracy (validated)",
                  "💰 Eliminates $50K+ annual technician costs", 
                  "🔮 Predictive maintenance prevents 88% of failures",
                  "📱 Instant alerts and solutions via SMS/WhatsApp",
                  "🚀 Automated parts ordering with supply chain optimization",
                  "📊 Real-time profit optimization and efficiency monitoring",
                  "⚡ Emergency resolution in under 60 seconds"
                ]}
              />
            </div>
            
            <div className="lg:col-span-2">
              <ServiceCard
              icon={
                <div className="relative w-16 h-16">
                  {/* Main magnifying glass with glow effect */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#A8E6CF] via-[#7DE3B7] to-[#52D9A7] rounded-2xl flex items-center justify-center shadow-2xl ring-4 ring-[#A8E6CF]/30 hover:ring-[#A8E6CF]/50 transition-all duration-300">
                    <div className="relative">
                      {/* Magnifying glass lens with reflection */}
                      <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="9.5" cy="9.5" r="6.5" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.8"/>
                        <circle cx="9.5" cy="9.5" r="4" fill="currentColor" opacity="0.1"/>
                        <path d="M16 16l4.35 4.35" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        {/* Lens reflection */}
                        <circle cx="7.5" cy="7.5" r="1.5" fill="white" opacity="0.6"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Animated footprint trail */}
                  <div className="absolute -bottom-3 -right-3 flex items-center gap-1">
                    <div className="animate-pulse">
                      <svg className="w-4 h-4 text-[#A8E6CF] drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2c-3.31 0-6 2.69-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.31-2.69-6-6-6zm0 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
                      </svg>
                    </div>
                    <div className="animate-pulse delay-200">
                      <svg className="w-3 h-3 text-[#A8E6CF] opacity-75 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2c-3.31 0-6 2.69-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.31-2.69-6-6-6zm0 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
                      </svg>
                    </div>
                    <div className="animate-pulse delay-500">
                      <svg className="w-2 h-2 text-[#A8E6CF] opacity-50 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2c-3.31 0-6 2.69-6 6 0 4.5 6 11 6 11s6-6.5 6-11c0-3.31-2.69-6-6-6zm0 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Search scanning beam effect */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-ping"></div>
                  </div>
                </div>
              }
              title="Location Intelligence AI"
              description="Enterprise foot traffic analytics that identifies $500K+ profit opportunities. Magnifying glass precision meets real-world footprint data."
              price="$499-4,999"
              linkTo="/location-analysis"
              features={[
                "🔍 Upload address - get foot traffic analysis instantly",
                "👣 Real footprint patterns & demographic flow mapping",
                "💎 Identifies $100K-500K profit gaps in foot traffic",
                "📈 Real-time pedestrian & demographic monitoring",
                "🏆 89% accuracy in foot traffic revenue predictions (validated)", 
                "🗺️ Competition weakness & foot traffic heat maps",
                "💰 ROI calculations based on actual foot traffic data"
              ]}
            />
            </div>
            
            <div className="lg:col-span-2">
              <ServiceCard
              icon={<Wrench className="w-12 h-12 text-[#FF6B6B]" />}
              title="Smart Parts AI System"
              description="Enterprise procurement AI that cuts parts costs by 40%. Amazon-level automation with laundromat expertise."
              linkTo="/parts-catalog"
              features={[
                "🎯 Voice ordering - 'Order washer belt'",
                "💰 40% cost reduction guaranteed",
                "⚡ Same-day emergency delivery",
                "🤖 Zero inventory management needed",
                "📦 Bulk purchasing optimization",
                "🛡️ Automatic warranty claims",
                "📱 Mobile app for instant ordering"
              ]}
              />
            </div>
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
      
      {/* Demo Videos Section */}
      <DemoVideosSection />
      
      {/* Case Studies Section */}
      <CaseStudiesSection />

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#00D4FF] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold mb-6">
            Ready to Launch Your Empire?
          </h2>
          <p className="font-['Lato'] text-xl mb-8 max-w-3xl mx-auto text-gray-200">
            Join 1,200+ successful laundromat owners who transformed their businesses with our proven funding and AI solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <ContactModal defaultTab="consultation">
              <Button className="bg-gradient-to-r from-[#FF6B6B] to-[#FF5252] hover:from-[#A8E6CF] hover:to-[#90E4B8] text-white font-['Poppins'] font-bold text-xl px-10 py-5 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl w-full sm:w-auto">
                Get Your Free Consultation
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </ContactModal>
            
            <ContactModal defaultTab="funding">
              <Button 
                variant="outline" 
                className="border-3 border-white text-white hover:bg-white hover:text-[#0A1F44] font-['Poppins'] font-bold text-xl px-10 py-5 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl w-full sm:w-auto backdrop-blur-sm bg-white/10"
              >
                Apply for Funding
                <ArrowRight className="ml-3 w-6 h-6" />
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
              <SocialShareButton
                platform="facebook"
                config={{
                  url: window.location.href,
                  title: "Launch Your Laundromat Empire with Smart Funding + AI Power",
                  description: "Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
                }}
              />
              <SocialShareButton
                platform="twitter"
                config={{
                  url: window.location.href,
                  title: "Launch Your Laundromat Empire with Smart Funding + AI Power",
                  description: "Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
                }}
              />
              <SocialShareButton
                platform="linkedin"
                config={{
                  url: window.location.href,
                  title: "Launch Your Laundromat Empire with Smart Funding + AI Power",
                  description: "Get up to $500K in startup capital with zero business credit needed. Plus AI tools that automate everything."
                }}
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