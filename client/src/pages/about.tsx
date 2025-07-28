import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Award, TrendingUp, MessageCircle, Facebook, Star, Mail } from "lucide-react";
import SocialMedia from "@/components/social-media";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import nickKremersPhoto from "@assets/460672100_531600456183583_4302237929172513944_n_1753613127753.jpg";

export default function About() {
  return (
    <div>
      <OptimalSocialMeta 
        title="About TLFG - Three Generations of Laundromat Expertise"
        description="Meet Nick Kremers and learn about three generations of commercial laundry expertise. Founded by a stroke survivor dedicated to helping entrepreneurs succeed."
        image={`${window.location.origin}/assets/tlfg social_1753662514681.png`}
        url={window.location.href}
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tlfg-secondary to-tlfg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About TLFG</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Three generations of laundromat industry expertise dedicated to helping entrepreneurs 
            succeed in the commercial laundry business.
          </p>
        </div>
      </section>

      {/* Nick's Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={nickKremersPhoto} 
                alt="Nick Kremers - LaundryIQ Founder and 43-year stroke survivor" 
                className="rounded-xl shadow-lg w-full max-w-md mx-auto"
              />
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-tlfg-dark mb-6">Nick Kremers</h2>
              <p className="text-xl text-gray-600 mb-6">Founder & Industry Consultant</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-100 px-4 py-2 rounded-full">
                  <span className="text-blue-800 font-semibold">65K+ Facebook Group Owner</span>
                </div>
                <div className="bg-green-100 px-4 py-2 rounded-full">
                  <span className="text-green-800 font-semibold">Stroke Survivor</span>
                </div>
              </div>
              
              <div className="prose prose-lg text-gray-700 space-y-4">
                <p>
                  Nick Kremers is a 43-year-old stroke survivor from Fort Smith, Arkansas, who has been immersed in the laundromat and commercial laundry equipment industries his entire life.
                </p>
                
                <p>
                  His journey began in childhood, accompanying his grandfather—a Speed Queen distributor who owned several laundromats—to empty coin boxes and count quarters the old-fashioned way using coin sleeves. His grandfather also co-founded Midsouth Appliance Parts, now known as Midsouth Distribution.
                </p>
                
                <p>
                  Nick's father, Guy Kremers, owns the successful Kremers Laundry Equipment Company, Inc., which originated in Fort Smith and is now based in Lavaca, Arkansas. As a Dexter distributor, Guy also owned laundromats, further surrounding Nick with commercial laundry equipment service and coin laundry operations.
                </p>
                
                <p>
                  This three-generation legacy of industry expertise uniquely positions Nick to understand every aspect of the laundromat business—from equipment selection and maintenance to operational efficiency and financial planning.
                </p>
              </div>
              
              <Card className="bg-tlfg-primary/10 mt-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-tlfg-dark mb-3">Industry Expertise</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 30+ years industry experience across three generations</li>
                    <li>• Deep knowledge of equipment manufacturers and distributors</li>
                    <li>• Understanding of laundromat operations and profitability</li>
                    <li>• Expertise in business valuation and acquisition strategies</li>
                    <li>• Comprehensive network within the commercial laundry industry</li>
                    <li>• Owner of 65K+ member Facebook group "The Laundromat"</li>
                  </ul>
                </CardContent>
              </Card>
              
              <div className="mt-6 p-6 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-bold text-tlfg-dark mb-3">Connect with Nick</h3>
                <div className="space-y-3">
                  <a 
                    href="mailto:thelaundromatfb@gmail.com"
                    className="flex items-center text-tlfg-primary hover:text-tlfg-secondary transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    thelaundromatfb@gmail.com
                  </a>
                  <a 
                    href="https://facebook.com/groups/thelaundromat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-green-600 hover:text-green-700 transition-colors"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Join "The Laundromat" Facebook Group
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Three Generations of Excellence</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The Kremers family legacy in the commercial laundry industry spans over three decades, 
              building trust and expertise that benefits today's entrepreneurs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">First Generation</h3>
                <p className="text-gray-600">
                  Nick's grandfather established the foundation as a Speed Queen distributor and laundromat owner, co-founding Midsouth Appliance Parts.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">Second Generation</h3>
                <p className="text-gray-600">
                  Guy Kremers built Kremers Laundry Equipment Company, Inc. into a successful Dexter distributor, expanding the family's industry presence.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-3">Third Generation</h3>
                <p className="text-gray-600">
                  Nick Kremers now leverages this deep industry knowledge to help others secure funding and succeed in the laundromat business.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-tlfg-dark mb-4">Industry Partnerships</h2>
            <p className="text-xl text-gray-600">
              Working with leading names in commercial laundry equipment and business financing.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-tlfg-primary mb-2">Dexter</div>
                <p className="text-gray-600">Commercial Equipment</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-tlfg-primary mb-2">Speed Queen</div>
                <p className="text-gray-600">Industry Leader</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-tlfg-primary mb-2">ROK Financial</div>
                <p className="text-gray-600">Business Financing</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-tlfg-primary mb-2">National.biz</div>
                <p className="text-gray-600">Acquisition Funding</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect With Nick & TLFG</h2>
            <p className="text-lg text-gray-600">
              Stay updated with industry insights, funding opportunities, and success stories
            </p>
          </div>
          <SocialMedia className="max-w-lg mx-auto" />
        </div>
      </section>
    </div>
  );
}
