import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Facebook, ExternalLink, Users, MessageCircle, Share2 } from "lucide-react";

interface SocialMediaProps {
  className?: string;
}

export default function SocialMedia({ className = "" }: SocialMediaProps) {
  const facebookPageUrl = "https://www.facebook.com/TheLaundromatFinancialGroup/";
  const facebookGroupUrl = "https://facebook.com/groups/thelaundromat";
  const pageTitle = "The Laundromat Financial Group";
  const pageDescription = "Commercial financing specialists for laundromat and commercial businesses. SBA loans, equipment financing, real estate loans, and working capital solutions.";

  const handleFacebookPageClick = () => {
    window.open(facebookPageUrl, '_blank', 'noopener,noreferrer');
  };

  const handleFacebookGroupClick = () => {
    window.open(facebookGroupUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShareClick = () => {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  return (
    <Card className={`bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 ${className}`}>
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-blue-800">
          <Facebook className="h-6 w-6" />
          Connect With Us
        </CardTitle>
        <CardDescription className="text-blue-600">
          Join our community for industry insights and funding updates
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-800 text-white rounded-full text-sm font-medium mb-4">
            <Users className="h-4 w-4" />
            65K+ Group Members
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Button 
            onClick={handleFacebookPageClick}
            className="bg-[#1877F2] hover:bg-[#166FE5] text-white flex items-center gap-2"
          >
            <Facebook className="h-4 w-4" />
            Follow Business Page
          </Button>
          
          <Button 
            onClick={handleFacebookGroupClick}
            className="bg-[#42B883] hover:bg-[#369870] text-white flex items-center gap-2"
          >
            <Users className="h-4 w-4" />
            Join "The Laundromat" Group
          </Button>
          
          <Button 
            onClick={handleShareClick}
            variant="outline" 
            className="border-blue-300 text-blue-700 hover:bg-blue-50 flex items-center gap-2"
          >
            <Share2 className="h-4 w-4" />
            Share Page
          </Button>
        </div>

        <div className="text-center">
          <p className="text-sm text-blue-600 mb-2">
            <strong>@TheLaundromatFinancialGroup</strong>
          </p>
          <p className="text-xs text-blue-500">
            Located in Lavaca, Arkansas • Commercial Finance Specialists
          </p>
        </div>

        <div className="bg-white/70 rounded-lg p-3 text-center">
          <p className="text-sm text-gray-700 mb-2">
            <strong>Get industry insights and funding tips</strong>
          </p>
          <p className="text-xs text-gray-600">
            "We specialize in all kinds of Commercial Finance, not JUST laundromats, offering SBA Loans, Equipment Financing, Real Estate Loans, Working Capital and MORE!"
          </p>
        </div>
      </CardContent>
    </Card>
  );
}