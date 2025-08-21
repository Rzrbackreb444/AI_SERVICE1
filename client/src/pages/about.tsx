import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HeartIcon, UserGroupIcon, CheckBadgeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';
import maaLogo from '@assets/maa logo 1_1755754876644.png';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
      {/* Hero Section */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center">
            <img src={maaLogo} alt="MeetAnAmerican" className="h-16 w-16 rounded-full mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-white mb-6">
              About MeetAnAmerican
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              The premier international dating platform connecting people worldwide with verified American singles. 
              Where cultural curiosity meets authentic connections.
            </p>
            <Badge className="bg-yellow-400 text-yellow-900 px-6 py-2 text-lg font-bold">
              #1 Platform for Dating Americans
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        
        {/* Mission Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            To bridge cultures and create meaningful connections between international singles and Americans, 
            fostering relationships that celebrate diversity while building understanding across borders.
          </p>
        </div>

        {/* Why Americans Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Why Americans?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">🇺🇸</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Cultural Diversity</h3>
                <p className="text-gray-600 text-sm">
                  America's melting pot culture creates open-minded individuals ready for international relationships
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Career Opportunities</h3>
                <p className="text-gray-600 text-sm">
                  Connect with ambitious Americans in thriving career markets and innovation hubs
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Adventure Spirit</h3>
                <p className="text-gray-600 text-sm">
                  Americans love exploring new cultures and are excited about international connections
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardContent className="text-center py-8">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Innovation Mindset</h3>
                <p className="text-gray-600 text-sm">
                  Partner with forward-thinking individuals from the world's innovation capital
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Platform Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What Makes Us Different</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardHeader>
                <CheckBadgeIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <CardTitle className="text-center text-gray-800">Verified Profiles</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Every American profile is verified through our rigorous authentication process, 
                  ensuring you connect with real, genuine people.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardHeader>
                <GlobeAmericasIcon className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <CardTitle className="text-center text-gray-800">Cultural Matching</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Our AI understands cultural compatibility and matches based on shared values, 
                  interests, and relationship goals across cultures.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
              <CardHeader>
                <HeartIcon className="h-12 w-12 text-pink-500 mx-auto mb-4" />
                <CardTitle className="text-center text-gray-800">Success Stories</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Over 10,000 international couples have found love through our platform, 
                  with many leading to marriage and family.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-16">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 border-2">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold text-white text-center mb-12">Our Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-yellow-400 mb-2">500K+</div>
                  <div className="text-white/90">Active Members</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-400 mb-2">10K+</div>
                  <div className="text-white/90">Success Stories</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">195</div>
                  <div className="text-white/90">Countries Served</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-pink-400 mb-2">85%</div>
                  <div className="text-white/90">Match Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-pink-500/20 to-yellow-500/20 backdrop-blur-md border-pink-400/30 border-2">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold text-white mb-6">
                Ready to Meet Your American Match?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of international singles who have found love with Americans. 
                Your perfect match is waiting.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 text-lg font-semibold"
                  onClick={() => window.location.href = '/meetanamerican'}
                >
                  <HeartIcon className="h-5 w-5 mr-2" />
                  Start Dating Now
                </Button>
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-pink-600 px-8 py-3 text-lg font-semibold"
                  onClick={() => window.location.href = '/pricing'}
                >
                  View Premium Plans
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;