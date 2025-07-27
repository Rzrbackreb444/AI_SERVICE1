import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import { createFacebookShareUrl, createTwitterShareUrl, createLinkedInShareUrl, SocialShareConfig } from "@/utils/social-share";

interface SocialShareButtonProps {
  config: SocialShareConfig;
  platform?: 'facebook' | 'twitter' | 'linkedin' | 'all';
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
}

export default function SocialShareButton({ 
  config, 
  platform = 'all', 
  variant = 'outline', 
  size = 'default' 
}: SocialShareButtonProps) {
  
  const handleShare = (shareUrl: string) => {
    window.open(shareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  if (platform === 'facebook') {
    return (
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createFacebookShareUrl(config))}
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        <Facebook className="w-4 h-4 mr-2" />
        Share on Facebook
      </Button>
    );
  }

  if (platform === 'twitter') {
    return (
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createTwitterShareUrl(config))}
        className="bg-blue-400 hover:bg-blue-500 text-white"
      >
        <Twitter className="w-4 h-4 mr-2" />
        Share on Twitter
      </Button>
    );
  }

  if (platform === 'linkedin') {
    return (
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createLinkedInShareUrl(config))}
        className="bg-blue-700 hover:bg-blue-800 text-white"
      >
        <Linkedin className="w-4 h-4 mr-2" />
        Share on LinkedIn
      </Button>
    );
  }

  // All platforms
  return (
    <div className="flex gap-2">
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createFacebookShareUrl(config))}
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        <Facebook className="w-4 h-4 mr-2" />
        Facebook
      </Button>
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createTwitterShareUrl(config))}
        className="bg-blue-400 hover:bg-blue-500 text-white"
      >
        <Twitter className="w-4 h-4 mr-2" />
        Twitter
      </Button>
      <Button 
        variant={variant} 
        size={size}
        onClick={() => handleShare(createLinkedInShareUrl(config))}
        className="bg-blue-700 hover:bg-blue-800 text-white"
      >
        <Linkedin className="w-4 h-4 mr-2" />
        LinkedIn
      </Button>
    </div>
  );
}