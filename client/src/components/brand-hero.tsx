import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, DollarSign, Brain, Users, CheckCircle } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import { LaundryIQLogo } from "./LaundryIQLogo";

export default function BrandHero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0A1F44] via-[#1a365d] to-[#00D4FF] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            {/* LaundryIQ Brand Logo */}
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <LaundryIQLogo variant="white" className="scale-125" />
            </div>
            
            {/* Brand Tagline */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF6B6B] text-white text-sm font-bold">
              🚀 Intelligent Operations Platform
            </div>
            
            {/* Main Headline - Using Brand Typography */}
            <h1 className="font-['Montserrat'] text-5xl lg:text-6xl font-bold leading-tight">
              Smart Funding +{" "}
              <span className="text-[#00D4FF]">AI Intelligence</span>
            </h1>
            
            {/* Subheadline */}
            <p className="font-['Lato'] text-xl text-gray-200 leading-relaxed max-w-xl">
              Get up to <strong className="text-[#A8E6CF]">$500K in startup capital</strong> with zero business credit needed. 
              Plus AI tools that automate everything from customer service to maintenance.
            </p>
            
            {/* Key Value Props */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-8 h-8 text-[#A8E6CF] mx-auto mb-2" />
                  <div className="font-bold text-lg">Up to $500K</div>
                  <div className="text-sm text-gray-300">No Business Credit</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-4 text-center">
                  <Brain className="w-8 h-8 text-[#00D4FF] mx-auto mb-2" />
                  <div className="font-bold text-lg">AI Automation</div>
                  <div className="text-sm text-gray-300">24/7 Operations</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-[#FF6B6B] mx-auto mb-2" />
                  <div className="font-bold text-lg">1,200+</div>
                  <div className="text-sm text-gray-300">Success Stories</div>
                </CardContent>
              </Card>
            </div>
            
            {/* CTA Buttons - Following Brand Guidelines */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <ContactModal>
                <Button 
                  className="bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold text-lg px-8 py-6 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                >
                  Get Pre-Qualified <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </ContactModal>
              
              <Button 
                variant="outline" 
                className="border-2 border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF] hover:text-white font-['Poppins'] font-bold text-lg px-8 py-6 rounded-lg transition-all duration-300"
              >
                See Success Stories
              </Button>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 rounded-2xl">
              <div className="space-y-6">
                <h3 className="font-['Poppins'] text-2xl font-bold text-center">Proven Blueprint</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-[#A8E6CF]" />
                    <span className="font-['Roboto']">Zero business credit required</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-[#A8E6CF]" />
                    <span className="font-['Roboto']">AI handles customer service</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-[#A8E6CF]" />
                    <span className="font-['Roboto']">Automated pricing optimization</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-[#A8E6CF]" />
                    <span className="font-['Roboto']">24/7 maintenance monitoring</span>
                  </div>
                </div>
                
                <div className="bg-[#F5E9D3]/20 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#A8E6CF]">$1,200/month</div>
                  <div className="text-sm text-gray-300">Average AI savings in staffing</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" fill="none" className="w-full h-20">
          <path 
            d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" 
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}