import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Heart, Zap, Target, Award } from "lucide-react";
import { Link } from "wouter";

export default function TheStrokedOutSasquatch() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-6 text-lg px-6 py-2 bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100">
            The Stroked Out Sasquatch
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
            The One Armed Entrepreneur
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            From craniotomy to AI empire: The most powerful entrepreneurship story of 2025
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg">
              Read My Story <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
              Watch the Journey
            </Button>
          </div>
        </div>
      </section>

      {/* The Story Timeline */}
      <section className="py-16 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">The Journey</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Age 36: The Stroke</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Skull sawed almost in half for craniotomy. 2.5 years in wheelchair. Had completely given up.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">The Moment</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Watching my son born from wheelchair. Found my purpose. We've been inseparable since.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Age 43: The Mission</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Absolute mission to leave my mark on this earth. Building AI empire for my son's future.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">The Revolution</h3>
              <p className="text-slate-600 dark:text-slate-300">
                LaundryIQ: AI platform saving customers $2,400+ annually. 92% diagnostic accuracy.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* The Impact */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Building Empire with Son in My Arms</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                It took seeing my son to find my purpose, and we've been inseparable since. Even now, 
                as I build this AI empire, he's right here with me - a constant reminder of why I fight, 
                why I innovate, why I refuse to quit.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                Every customer we save thousands of dollars for, every business we help optimize, 
                every problem we solve with AI - it's all fuel for the mission to leave my mark 
                on this earth for my son's future.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">92%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">AI Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">$2,400+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">Annual Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">65K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">Community</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">$5B</div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">Industry Size</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">The Stroked Out Sasquatch</h3>
              <p className="text-lg mb-6 opacity-90">
                From wheelchair to revolutionizing a $5 billion industry. This isn't just a comeback story - 
                it's a father's love turning into an unstoppable force.
              </p>
              <Button size="lg" variant="secondary" className="w-full">
                Experience LaundryIQ
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Media Magnetism</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12">
            The story journalists dream about and audiences can't forget
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Viral Headlines</h3>
              <ul className="text-left space-y-2 text-slate-600 dark:text-slate-300">
                <li>"The Stroked Out Sasquatch Building AI Empire"</li>
                <li>"From Craniotomy to AI Revolution"</li>
                <li>"Father's Love Fuels $5B Industry Revolution"</li>
                <li>"Building Empire with Son in His Arms"</li>
              </ul>
            </Card>
            
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Perfect For</h3>
              <ul className="text-left space-y-2 text-slate-600 dark:text-slate-300">
                <li>60 Minutes segments</li>
                <li>Good Morning America features</li>
                <li>Forbes cover stories</li>
                <li>Joe Rogan podcast</li>
              </ul>
            </Card>
            
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Viral Elements</h3>
              <ul className="text-left space-y-2 text-slate-600 dark:text-slate-300">
                <li>Impossible to replicate story</li>
                <li>Universal father's love appeal</li>
                <li>Memorable character branding</li>
                <li>Authentic humor + inspiration</li>
              </ul>
            </Card>
          </div>
          
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            <Link href="/contact">Media Inquiries Welcome</Link>
          </Button>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience the Revolution?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join the AI-powered transformation that's helping laundromat owners 
            save thousands while building generational wealth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
              <Link href="/laundryiq">Try LaundryIQ Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/the-stroked-out-sasquatch">Share My Story</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}