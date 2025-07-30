import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Brain, Target, Users } from 'lucide-react';
import nickKremersPhoto from "@assets/460672100_531600456183583_4302237929172513944_n_1753613127753.jpg";

export default function FounderStorySection() {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
          <Heart className="w-4 h-4 mr-2" />
          Founder Story
        </Badge>
        <h2 className="text-4xl font-bold">Built by a Dad Who Needed More Time</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Engineered for owners who deserve better than reactive maintenance and sleepless nights
        </p>
      </div>

      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="relative">
                <img 
                  src={nickKremersPhoto} 
                  alt="Nick Kremers - LaundryIQ Founder" 
                  className="rounded-2xl shadow-lg w-full max-w-md mx-auto lg:mx-0"
                />
                <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-3 rounded-lg shadow-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold">65K+</div>
                    <div className="text-xs">Community</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                <Badge className="bg-blue-100 text-blue-800">30+ Years Industry</Badge>
                <Badge className="bg-green-100 text-green-800">Stroke Survivor</Badge>
                <Badge className="bg-purple-100 text-purple-800">Father First</Badge>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">Why I Built LaundryIQ</h3>
                <div className="prose prose-lg text-gray-700 space-y-4">
                  <p>
                    After 30 years in the commercial laundry service industry, I witnessed an entire 
                    industry stuck in reactive mode. Owners working 60+ hour weeks, losing sleep over 
                    equipment failures, missing their kids' games.
                  </p>
                  
                  <p>
                    In 2018, a stroke at 36 changed my perspective. Instead of slowing me down, it 
                    enhanced my pattern recognition and gave me laser focus on what this industry 
                    truly needed: <strong>predictive intelligence that gives owners their lives back</strong>.
                  </p>
                  
                  <p>
                    LaundryIQ isn't just software – it's freedom. Freedom from emergency service calls. 
                    Freedom from equipment anxiety. Freedom to be present for your family while your 
                    business runs itself.
                  </p>
                </div>
              </div>

              <Card className="border-green-200 bg-green-50/50">
                <CardContent className="p-6">
                  <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    The Mission
                  </h4>
                  <div className="space-y-2 text-green-700">
                    <div>• Transform the industry from reactive to predictive</div>
                    <div>• Give owners 40+ hours weekly back to their families</div>
                    <div>• Prove that AI creates freedom, not complexity</div>
                    <div>• Build the next generation of tech-enabled owners</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-blue-50/50">
                <CardContent className="p-6">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    The Enhanced Clarity
                  </h4>
                  <p className="text-blue-700 text-sm">
                    "The stroke enhanced my pattern recognition abilities. I can see problems 
                    and solutions in ways I never could before. That enhanced clarity became 
                    LaundryIQ's AI prediction engine."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center border-purple-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-purple-600" />
            </div>
            <h4 className="font-bold mb-2">Father First</h4>
            <p className="text-sm text-gray-600">
              Building technology that gives dads time with their kids, not more screen time
            </p>
          </CardContent>
        </Card>

        <Card className="text-center border-blue-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="font-bold mb-2">Enhanced Vision</h4>
            <p className="text-sm text-gray-600">
              Using neuroplasticity advantages to see industry patterns others miss
            </p>
          </CardContent>
        </Card>

        <Card className="text-center border-green-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="font-bold mb-2">Community Builder</h4>
            <p className="text-sm text-gray-600">
              Leading 65,000+ laundromat owners toward technology adoption and success
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 p-8 rounded-lg text-white">
        <h3 className="text-2xl font-bold mb-4">
          "I built this for every owner who deserves to watch their kids grow up"
        </h3>
        <p className="text-lg opacity-90 mb-6">
          LaundryIQ gives you the freedom to be present for what matters most
        </p>
        <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
          Start Your Freedom Trial
        </Button>
      </div>
    </div>
  );
}