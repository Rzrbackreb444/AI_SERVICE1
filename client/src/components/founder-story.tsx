import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Award, Users } from "lucide-react";
import nickKremersPhoto from "@assets/460672100_531600456183583_4302237929172513944_n_1753613127753.jpg";
import ContactModal from "@/components/contact-modal";

export default function FounderStory() {
  return (
    <section className="py-20 bg-[#F5E9D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <img 
                src={nickKremersPhoto} 
                alt="Nick Kremers - LaundryIQ Founder and stroke survivor" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <Card className="absolute -bottom-6 -right-6 bg-white shadow-xl border-0">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-[#0A1F44]">43</div>
                <div className="text-sm text-[#333333] font-medium">Years Old</div>
                <div className="text-xs text-[#FF6B6B] font-bold">Stroke Survivor</div>
              </CardContent>
            </Card>
          </div>
          
          {/* Story Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#0A1F44] text-white text-sm font-bold">
              <Heart className="w-4 h-4 mr-2 text-[#FF6B6B]" />
              Founder Story
            </div>
            
            {/* Headline */}
            <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-[#0A1F44] leading-tight">
              Three Generations of 
              <span className="text-[#00D4FF]"> Laundromat Expertise</span>
            </h2>
            
            {/* Story */}
            <div className="space-y-4 font-['Roboto'] text-lg text-[#333333] leading-relaxed">
              <p>
                <strong className="text-[#0A1F44]">Nick Kremers</strong> is a 43-year-old stroke survivor from Fort Smith, Arkansas, 
                who has been immersed in the laundromat industry his entire life.
              </p>
              
              <p>
                His journey began in childhood, accompanying his grandfather—a Speed Queen distributor who owned several laundromats—to empty coin boxes and count quarters the old-fashioned way.
              </p>
              
              <p>
                Nick's father, <strong className="text-[#0A1F44]">Guy Kremers</strong>, owns Kremers Laundry Equipment Company, Inc., 
                a successful Dexter distributor. This three-generation legacy uniquely positions Nick to understand every aspect of the laundromat business.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 py-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-[#A8E6CF] rounded-full mx-auto mb-2">
                  <Users className="w-6 h-6 text-[#0A1F44]" />
                </div>
                <div className="text-2xl font-bold text-[#0A1F44]">3</div>
                <div className="text-sm text-[#333333]">Generations</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-[#00D4FF] rounded-full mx-auto mb-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0A1F44]">1,200+</div>
                <div className="text-sm text-[#333333]">Success Stories</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-[#FF6B6B] rounded-full mx-auto mb-2">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0A1F44]">100%</div>
                <div className="text-sm text-[#333333]">Dedicated</div>
              </div>
            </div>
            
            {/* CTA */}
            <ContactModal>
              <Button className="bg-[#FF6B6B] hover:bg-[#A8E6CF] text-white font-['Poppins'] font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1">
                Get Your Funding Consultation
              </Button>
            </ContactModal>
          </div>
        </div>
      </div>
    </section>
  );
}