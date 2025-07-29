import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Share2, Facebook, Twitter, Linkedin, Copy, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SocialSharingProps {
  url?: string;
  title?: string;
  description?: string;
  hashtags?: string[];
  className?: string;
}

export default function SocialSharing({
  url = window.location.href,
  title = "LaundryIQ™ - The Alpha and Omega of Laundry Software",
  description = "Revolutionary AI-powered commercial laundry management platform. Complete business solution with equipment monitoring, predictive maintenance, and automated operations. Start 3-day free trial!",
  hashtags = ["LaundryIQ", "CommercialLaundry", "LaundryBusiness", "AITechnology", "POS", "BusinessAutomation", "LaundryManagement", "StartupLife"],
  className = ""
}: SocialSharingProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const hashtagString = hashtags.map(tag => `#${tag}`).join(' ');

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}%20-%20${encodedDescription}%20${encodeURIComponent(hashtagString)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}%20-%20${encodedDescription}&hashtags=${hashtags.join(',')}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`,
  };

  const copyToClipboard = async () => {
    const shareText = `${title}\n\n${description}\n\n🔗 ${url}\n\n${hashtagString}`;
    try {
      await navigator.clipboard.writeText(shareText);
      toast({
        title: "Copied to clipboard!",
        description: "Share text copied successfully",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please copy the text manually",
        variant: "destructive"
      });
    }
  };

  const generateFacebookGroupPost = () => {
    return `🚀 GAME CHANGER ALERT! 🚀

After 30+ years in the laundry industry, I've finally built what we've ALL been waiting for...

💡 LaundryIQ™ - The Alpha and Omega of Laundry Software

This isn't just another POS system. This is THE complete business solution that does EVERYTHING:

✅ AI-powered equipment diagnostics (catches problems BEFORE they cost you thousands)
✅ Real-time monitoring of ALL your machines 
✅ Automated blog generation for marketing (7-14 posts per week!)
✅ Predictive maintenance alerts
✅ Complete POS with customer management
✅ Location analytics and demographic insights
✅ Staff management and scheduling
✅ Financial forecasting and profit optimization

💰 THE BEST PART: $149/month vs competitors charging $1,821/month for inferior tools!

🎯 Built specifically for US because I KNOW our pain points. No more:
- Surprise breakdowns costing $3,000+ in service calls
- Losing customers to poor machine uptime
- Struggling with marketing and customer acquisition
- Managing multiple expensive software subscriptions

⚡ 3-DAY FREE TRIAL - No credit card required!

This platform just saved Metro Laundromat $156K in their first year and increased Sunrise Coin Laundry's revenue by 45%.

Who's ready to transform their laundromat business? 👇

💻 Check it out: ${url}

${hashtagString}

P.S. - The AI literally predicts equipment failures 2-3 weeks in advance with 92% accuracy. This alone pays for itself!`;
  };

  const openShareWindow = (platform: keyof typeof shareLinks) => {
    window.open(shareLinks[platform], '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        size="sm"
        className={`flex items-center gap-2 ${className}`}
      >
        <Share2 className="w-4 h-4" />
        Share
      </Button>
    );
  }

  return (
    <Card className={`w-full max-w-md ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Share LaundryIQ™</h3>
          <Button
            onClick={() => setIsOpen(false)}
            variant="ghost"
            size="sm"
          >
            ×
          </Button>
        </div>
        
        <div className="space-y-3">
          <Button
            onClick={() => openShareWindow('facebook')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Facebook className="w-4 h-4 mr-2" />
            Share on Facebook
          </Button>
          
          <Button
            onClick={() => openShareWindow('twitter')}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white"
          >
            <Twitter className="w-4 h-4 mr-2" />
            Share on Twitter
          </Button>
          
          <Button
            onClick={() => openShareWindow('linkedin')}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white"
          >
            <Linkedin className="w-4 h-4 mr-2" />
            Share on LinkedIn
          </Button>
          
          <Button
            onClick={copyToClipboard}
            variant="outline"
            className="w-full"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy Share Text
          </Button>
          
          <div className="pt-3 border-t">
            <Button
              onClick={() => {
                const fbPost = generateFacebookGroupPost();
                navigator.clipboard.writeText(fbPost);
                toast({
                  title: "Facebook Group Post Copied!",
                  description: "Optimized post ready to paste in your group",
                });
              }}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Copy Facebook Group Post
            </Button>
          </div>
          
          <div className="text-xs text-gray-500 space-y-1">
            <div><strong>Hashtags:</strong> {hashtagString}</div>
            <div><strong>URL:</strong> {url}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Pre-built social sharing configurations
export const LaundryIQSocialConfig = {
  homepage: {
    title: "LaundryIQ™ - The Alpha and Omega of Laundry Software",
    description: "Revolutionary AI-powered commercial laundry management platform. Complete business solution with equipment monitoring, predictive maintenance, and automated operations. Start 3-day free trial!",
    hashtags: ["LaundryIQ", "CommercialLaundry", "LaundryBusiness", "AITechnology", "BusinessAutomation"]
  },
  pricing: {
    title: "LaundryIQ™ Pricing - $149/month vs Competitors' $1,821/month",
    description: "Why pay $1,821/month for multiple inferior tools when LaundryIQ™ gives you everything in one platform for just $149/month? AI diagnostics, real-time monitoring, automated marketing, and complete business management.",
    hashtags: ["LaundryIQ", "LaundryPricing", "BusinessSoftware", "CostSavings", "LaundryROI"]
  },
  aiDemo: {
    title: "LaundryIQ™ AI Demo - See Equipment Diagnostics in Action",
    description: "Watch our AI diagnose laundry equipment problems in real-time with 92% accuracy. Predict failures 2-3 weeks in advance and save thousands in service calls. Revolutionary technology for laundromat owners.",
    hashtags: ["LaundryIQ", "AIDemo", "EquipmentDiagnostics", "PredictiveMaintenance", "LaundryTech"]
  }
};