import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LocationAnalysisCockpitPremium } from "@/components/location-analysis-cockpit-premium";
import LocationAnalysisLogo from "@/components/location-analysis-logo";
import FootTrafficLogo from "@/components/foot-traffic-logo";
import { MapPin, DollarSign, TrendingUp, Database } from "lucide-react";

const LocationAnalysisPage = () => {
  const [showDemo, setShowDemo] = useState(false);

  // Set page meta data
  useEffect(() => {
    document.title = "Premium Location Intelligence - $5K Professional Analysis | TLFG";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional laundromat location analysis using real Census Bureau data. Replace $5K+ human consulting with AI-powered intelligence. 47 data sources, instant results.');
    }

    // Add Open Graph tags for social sharing
    const ogTags = [
      { property: 'og:title', content: 'Premium Location Intelligence - TLFG' },
      { property: 'og:description', content: 'Professional laundromat location analysis with real Census Bureau data. $5K+ value, instant results.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://thelaundromatfinancialgroup.com/location-analysis' }
    ];

    ogTags.forEach(tag => {
      const existingTag = document.querySelector(`meta[property="${tag.property}"]`);
      if (existingTag) {
        existingTag.setAttribute('content', tag.content);
      } else {
        const metaTag = document.createElement('meta');
        metaTag.setAttribute('property', tag.property);
        metaTag.setAttribute('content', tag.content);
        document.head.appendChild(metaTag);
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <FootTrafficLogo className="justify-center mb-8" size={150} showText={false} />
          <h1 className="text-6xl font-bold text-white mb-6">
            Premium Location Intelligence
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
            Replace $5,000+ human consulting with AI-powered location analysis. 
            Real Census Bureau data, 47 authenticated sources, instant results.
          </p>
          <div className="flex justify-center space-x-4 mb-8">
            <div className="bg-green-500/20 text-green-300 px-6 py-3 rounded-lg border border-green-500/30">
              <Database className="h-6 w-6 inline mr-2" />
              Census Bureau Certified
            </div>
            <div className="bg-blue-500/20 text-blue-300 px-6 py-3 rounded-lg border border-blue-500/30">
              <TrendingUp className="h-6 w-6 inline mr-2" />
              2.3M Data Points
            </div>
            <div className="bg-purple-500/20 text-purple-300 px-6 py-3 rounded-lg border border-purple-500/30">
              <DollarSign className="h-6 w-6 inline mr-2" />
              $5K+ Value
            </div>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-gray-900/50 border-gray-700/50">
            <CardHeader className="text-center">
              <MapPin className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <CardTitle className="text-2xl text-white">Authentic Data</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-300">
                Real US Census Bureau API integration with verified demographic data, 
                not estimates or outdated reports.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700/50">
            <CardHeader className="text-center">
              <TrendingUp className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <CardTitle className="text-2xl text-white">Proven ROI</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-300">
                Our analysis prevents $100K+ location mistakes and identifies 
                high-profit opportunities others miss.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700/50">
            <CardHeader className="text-center">
              <DollarSign className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <CardTitle className="text-2xl text-white">Instant Results</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-300">
                Get comprehensive $5K+ analysis in minutes, not weeks of 
                expensive human consulting delays.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Demo Section */}
        {!showDemo ? (
          <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/30 mb-16">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-6">
                See The $5,000 Analysis in Action
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Experience our premium location intelligence system with real Census Bureau data
              </p>
              <Button 
                onClick={() => setShowDemo(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold px-12 py-4 text-xl"
              >
                Start Live Demo Analysis
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="mb-16">
            <LocationAnalysisCockpitPremium 
              onAnalysisComplete={(results) => {
                console.log('Analysis completed:', results);
              }}
            />
          </div>
        )}

        {/* Pricing CTA */}
        <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-500/30">
          <CardContent className="p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Get Your Location Analysis?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Professional-grade location intelligence starting at just $299 per location
            </p>
            <div className="flex justify-center space-x-6">
              <Button 
                onClick={() => window.location.href = '/pricing'}
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold px-8 py-4 text-lg"
              >
                View Pricing Plans
              </Button>
              <Button 
                onClick={() => window.open('mailto:thelaundromatfb@gmail.com?subject=Premium Location Analysis Inquiry&body=I need a premium location analysis for my laundromat investment. Please send me details and pricing.', '_blank')}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 font-bold px-8 py-4 text-lg"
              >
                Contact for Custom Analysis
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default LocationAnalysisPage;