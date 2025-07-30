import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Share2, Facebook, Twitter, Linkedin, Copy, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SocialImage {
  id: string;
  title: string;
  description: string;
  dimensions: string;
  platform: string[];
  imageUrl: string;
  ctaText: string;
}

export default function OptimalSocialImages() {
  const { toast } = useToast();
  const [copied, setCopied] = useState<string>('');

  const socialImages: SocialImage[] = [
    {
      id: 'hero-savings',
      title: 'LaundryIQ Cost Savings Hero',
      description: 'Professional graphic showing $149/month vs $1,821 competitor pricing',
      dimensions: '1200x630',
      platform: ['Facebook', 'LinkedIn', 'Twitter'],
      imageUrl: '/assets/tlfg social_1753662514681.png',
      ctaText: 'Start 10-Day Free Trial - Save 91% vs Competitors'
    },
    {
      id: 'ai-diagnostics',
      title: 'AI Equipment Diagnostics',
      description: 'Professional showcase of AI-powered maintenance buddy features',
      dimensions: '1200x630', 
      platform: ['Facebook', 'LinkedIn'],
      imageUrl: '/assets/service guy ai_1753751983924.png',
      ctaText: 'Try Your Maintenance Buddy - Upload Equipment Photos Now'
    },
    {
      id: 'business-intelligence',
      title: 'Business Intelligence Dashboard',
      description: 'Clean dashboard showing real-time business metrics and insights',
      dimensions: '1200x630',
      platform: ['LinkedIn', 'Twitter'],
      imageUrl: '/assets/AdobeStock_790549884_1753845467744.jpeg',
      ctaText: 'See Your Business Intelligence - Start Free Trial Today'
    },
    {
      id: 'founder-story',
      title: 'Founder Recovery Story',
      description: 'Professional headshot with stroke recovery entrepreneurship angle',
      dimensions: '1080x1080',
      platform: ['Instagram', 'Facebook'],
      imageUrl: '/assets/Nick_1753844331359.jpg',
      ctaText: 'Built by Stroke Survivor for Real Business Results'
    },
    {
      id: 'location-analysis',
      title: 'Location Intelligence Preview',
      description: 'Professional demographic analysis showcase with Census data',
      dimensions: '1200x630',
      platform: ['Facebook', 'LinkedIn'],
      imageUrl: '/assets/AdobeStock_111864759_1753641809765.jpeg',
      ctaText: 'Analyze Your Market - Get Location Intelligence Report'
    },
    {
      id: 'automation-center',
      title: 'Automation Command Center',
      description: 'Professional automation dashboard with realistic metrics',
      dimensions: '1200x630',
      platform: ['LinkedIn', 'Twitter'],
      imageUrl: '/assets/AdobeStock_824530835_1753641819463.jpeg',
      ctaText: 'Full Business Automation - Set and Forget Operations'
    }
  ];

  const handleCopyLink = (image: SocialImage) => {
    const shareText = `${image.ctaText}\n\n🧠 LaundryIQ - Your AI-Powered Laundromat Management Platform\n\n✓ 92% AI Diagnostic Accuracy\n✓ $149/month vs $1,821 Competitors\n✓ 10-Day Free Trial\n✓ No Credit Card Required\n\nTry LaundryIQ: https://laundryiq.solutions\n\n#LaundryIQ #CommercialLaundry #LaundryBusiness #AITechnology #BusinessAutomation`;
    
    navigator.clipboard.writeText(shareText);
    setCopied(image.id);
    toast({
      title: "Content Copied!",
      description: "Social media post content copied to clipboard",
    });
    
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSocialShare = (platform: string, image: SocialImage) => {
    const url = encodeURIComponent('https://laundryiq.solutions');
    const text = encodeURIComponent(image.ctaText);
    const hashtags = encodeURIComponent('LaundryIQ,CommercialLaundry,AITechnology');
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}&hashtags=${hashtags}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Optimal Social Media Images
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Professional graphics optimized for maximum engagement and conversion
          </p>
          <Badge className="bg-blue-100 text-blue-800">
            Ready for Facebook Group Launch
          </Badge>
        </div>

        {/* Social Images Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {socialImages.map((image) => (
            <Card key={image.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{image.title}</CardTitle>
                <p className="text-sm text-gray-600">{image.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Image Preview */}
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <img 
                    src={image.imageUrl} 
                    alt={image.title}
                    className="w-full h-32 object-cover rounded mx-auto"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/tlfg social_1753662514681.png';
                    }}
                  />
                  <div className="mt-2 text-xs text-gray-500">
                    {image.dimensions} • Optimized for {image.platform.join(', ')}
                  </div>
                </div>

                {/* CTA Preview */}
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-sm font-semibold text-blue-800 mb-1">Call to Action:</div>
                  <div className="text-sm text-blue-700">{image.ctaText}</div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  {/* Copy Content Button */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleCopyLink(image)}
                  >
                    {copied === image.id ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Post Content
                      </>
                    )}
                  </Button>
                  
                  {/* Social Share Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSocialShare('facebook', image)}
                      className="text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      <Facebook className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSocialShare('twitter', image)}
                      className="text-blue-500 border-blue-200 hover:bg-blue-50"
                    >
                      <Twitter className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSocialShare('linkedin', image)}
                      className="text-blue-700 border-blue-200 hover:bg-blue-50"
                    >
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Facebook Group Strategy */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Facebook Group Launch Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Engagement Post Template</h4>
                <div className="bg-gray-50 p-4 rounded-lg text-sm">
                  <p className="font-semibold mb-2">🧠 GAME CHANGER ALERT!</p>
                  <p className="mb-2">After 30+ years in the industry, I've finally built THE solution we've all been waiting for...</p>
                  <p className="mb-2">LaundryIQ uses AI to diagnose equipment issues instantly (92% accuracy), predict failures weeks ahead, and automate your entire operation.</p>
                  <p className="mb-2">✓ Upload equipment photos → Get instant diagnosis<br/>
                  ✓ $149/month vs competitors' $1,821/month<br/>
                  ✓ 10-day free trial, no credit card required</p>
                  <p className="font-semibold">Who else is tired of $300 service calls just to find out what's wrong? 🙋‍♂️</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Success Metrics to Track</h4>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>• Post engagement rate (target: 8-12%)</li>
                  <li>• Click-through rate to platform (target: 3-5%)</li>
                  <li>• Trial signups from social (target: 50-100/month)</li>
                  <li>• Comments and shares (target: 50+ interactions)</li>
                  <li>• Brand awareness and recall improvement</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use These Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-2">1. Copy Content</h4>
                <p className="text-sm text-gray-600">
                  Click "Copy Post Content" to get optimized social media text with hashtags and call-to-action.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">2. Download Images</h4>
                <p className="text-sm text-gray-600">
                  Right-click images to save locally, then upload to your social media posts for optimal engagement.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3. Track Results</h4>
                <p className="text-sm text-gray-600">
                  Monitor engagement rates, click-throughs, and trial signups to optimize future social media campaigns.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}