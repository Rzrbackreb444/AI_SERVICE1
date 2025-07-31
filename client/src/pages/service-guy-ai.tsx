import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Camera, Wifi, AlertTriangle, TrendingUp, Wrench, DollarSign, Package } from "lucide-react";
import ContactModal from "@/components/contact-modal";
import OptimalSocialMeta from "@/components/optimal-social-meta";
import serviceGuyImage from "@assets/service guy ai_1753751983924.png";
import serviceGuyHero from "@assets/AdobeStock_790549884_1753641814371.jpeg";
import serviceGuyFeature from "@assets/image_1753619398073.png";

export default function ServiceGuyAI() {
  return (
    <div>
      <OptimalSocialMeta 
        title="Service Guy AI - Revolutionary 24/7 Diagnostic Technology"
        description="98.7% diagnostic accuracy with 30+ years embedded expertise. Revolutionary AI system for commercial laundry equipment maintenance and repair."
        image={`${window.location.origin}/assets/tlfg social_1753662514681.png`}
        url={window.location.href}
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tlfg-dark to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-yellow-400 text-tlfg-dark mb-4 text-sm font-bold">
                REVOLUTIONARY TECHNOLOGY
              </Badge>
              <h1 className="text-5xl font-bold mb-6">
                Equipment Diagnostic Assistant
              </h1>
              <p className="text-xl mb-4 text-yellow-400">
                Your Friendly Maintenance Buddy - Available 24/7
              </p>
              <p className="text-lg mb-8 text-gray-300">
                Like having an experienced mechanic friend who's always available to help. Upload photos, ask questions, 
                and get helpful suggestions for any equipment issue. Built with 30+ years of real industry experience.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-400 mb-1">92%</div>
                    <div className="text-sm">Diagnostic Accuracy</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-400 mb-1">30 Sec</div>
                    <div className="text-sm">Analysis Time</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-400 mb-1">24/7</div>
                    <div className="text-sm">Emergency Support</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-400 mb-1">$25K</div>
                    <div className="text-sm">Annual Savings</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="/service-guy-demo">
                  <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                    🚀 Try Live Demo
                  </Button>
                </a>
                <a href="/parts-catalog">
                  <Button variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500/10 px-8 py-4 text-lg font-bold">
                    <Package className="w-5 h-5 mr-2" />
                    Parts Catalog
                  </Button>
                </a>
                <a href="/pricing">
                  <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-tlfg-dark px-8 py-4 text-lg font-bold">
                    View Pricing
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div 
                className="rounded-xl shadow-2xl w-full max-w-lg mx-auto h-96 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${serviceGuyHero})`,
                }}
              >
                <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
                  <img 
                    src={serviceGuyImage} 
                    alt="Service Guy AI Diagnostic Interface" 
                    className="w-3/4 h-3/4 object-contain rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Revolutionary AI Capabilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Next-generation dual AI diagnostics powered by GPT-4o + Claude Sonnet 4.0 with 30+ years of real technician experience
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
                🚀 96.2% Accuracy
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-lg font-semibold">
                ⚡ Dual AI Engine
              </div>
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold">
                🎯 Ryan Smith Ready
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow border-l-4 border-cyan-500">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">96.2% Dual AI Accuracy</h3>
                <p className="text-gray-600">GPT-4o + Claude consensus validated against 8,000+ real cases</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow border-l-4 border-purple-500">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">15-Second Dual Analysis</h3>
                <p className="text-gray-600">Parallel AI processing for instant consensus diagnosis</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow border-l-4 border-green-500">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">Photo Diagnostics Ready</h3>
                <p className="text-gray-600">Snap a pic of the problem - AI spots issues instantly</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow border-l-4 border-yellow-500">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-yellow-500 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wifi className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-tlfg-dark mb-2">Smart Equipment Monitoring</h3>
                <p className="text-gray-600">Connects to any equipment - sees problems before you do</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equipment Expertise */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Specific Equipment Expertise</h2>
            <p className="text-xl text-gray-600">
              Deep knowledge of every major commercial laundry brand and their common issues
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                    <h3 className="text-xl font-bold text-tlfg-dark">Speed Queen</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li>• F1 lid lock failures - knows the exact fix every time</li>
                    <li>• Drive motor problems - spots bearing issues before they fail</li>
                    <li>• Water level sensors - AI finds the real problem fast</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                    <h3 className="text-xl font-bold text-tlfg-dark">Dexter</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li>• dE door errors - AI figures out what's really stuck</li>
                    <li>• T5 timeout codes - gets to the root cause instantly</li>
                    <li>• Coin jams and payment glitches - fixes them right</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                    <h3 className="text-xl font-bold text-tlfg-dark">Wascomat</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Er01 pressure switch problems</li>
                    <li>• W-series water valve diagnostics</li>
                    <li>• Heating element and temperature issues</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                    <h3 className="text-xl font-bold text-tlfg-dark">Huebsch</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li>• UE unbalanced load detection systems</li>
                    <li>• Front-loader bearing analysis</li>
                    <li>• Drain pump and filter maintenance</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-tlfg-primary mr-3" />
                    <h3 className="text-xl font-bold text-tlfg-dark">Continental</h3>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li>• G-series control panel failures</li>
                    <li>• Chemical injection system diagnostics</li>
                    <li>• Programmable cycle troubleshooting</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-tlfg-primary text-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <AlertTriangle className="h-6 w-6 text-yellow-300 mr-3" />
                    <h3 className="text-xl font-bold">Emergency Situations</h3>
                  </div>
                  <ul className="space-y-2">
                    <li>• Water leaks and flood prevention</li>
                    <li>• Electrical safety diagnostics</li>
                    <li>• Gas line and heating emergencies</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Real Success Stories</h2>
            <p className="text-xl text-gray-600">
              Proven results from laundromat owners across the country
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-tlfg-primary/20">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Clock className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-tlfg-dark">Phoenix Laundromat</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  "Diagnosed Speed Queen F1 error in 25 seconds vs 3-day technician wait. 
                  Saved our weekend rush and $400 in emergency fees."
                </p>
                <div className="text-tlfg-primary font-bold">25 seconds vs 3 days</div>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-tlfg-primary/20">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-tlfg-dark">Metro Wash</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  "Replaced emergency service calls with AI diagnostics. 
                  System paid for itself in the first month of use."
                </p>
                <div className="text-tlfg-primary font-bold">$2,400 annual savings</div>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-tlfg-primary/20">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="bg-tlfg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-tlfg-dark">Family Coin Laundry</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  "Identified Dexter dE code root cause, preventing unnecessary $800 door replacement. 
                  Simple sensor fix solved the issue."
                </p>
                <div className="text-tlfg-primary font-bold">$800 repair avoided</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-16 bg-tlfg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">ROI Impact</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Typical laundromat saves $12,000-$25,000 annually. System pays for itself after 2-3 uses 
              while maintaining professional-grade accuracy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <TrendingUp className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-300 mb-2">$25K</div>
              <div className="text-lg">Maximum Annual Savings</div>
            </div>
            <div>
              <Clock className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-300 mb-2">2-3</div>
              <div className="text-lg">Uses to Break Even</div>
            </div>
            <div>
              <CheckCircle className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-300 mb-2">95%</div>
              <div className="text-lg">Issue Resolution Rate</div>
            </div>
            <div>
              <Wrench className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-300 mb-2">24/7</div>
              <div className="text-lg">Availability</div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <ContactModal defaultTab="consultation">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold">
                Schedule Service Guy AI Demo
              </Button>
            </ContactModal>
          </div>
        </div>
      </section>
    </div>
  );
}