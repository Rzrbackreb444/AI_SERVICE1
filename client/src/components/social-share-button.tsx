import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import { createFacebookShareUrl, createTwitterShareUrl, createLinkedInShareUrl, type SocialShareConfig } from "@/utils/social-share";

interface SocialShareButtonProps {
  config: SocialShareConfig;
  platform: 'facebook' | 'twitter' | 'linkedin' | 'native';
  className?: string;
}

export default function SocialShareButton({ config, platform, className = "" }: SocialShareButtonProps) {
  const handleShare = () => {
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = createFacebookShareUrl(config);
        break;
      case 'twitter':
        shareUrl = createTwitterShareUrl(config);
        break;
      case 'linkedin':
        shareUrl = createLinkedInShareUrl(config);
        break;
      case 'native':
        if (navigator.share) {
          navigator.share({
            title: config.title,
            text: config.description,
            url: config.url || window.location.href
          });
          return;
        } else {
          // Fallback to copying URL
          navigator.clipboard.writeText(config.url || window.location.href);
          return;
        }
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  const getIcon = () => {
    switch (platform) {
      case 'facebook':
        return <Facebook className="w-4 h-4" />;
      case 'twitter':
        return <Twitter className="w-4 h-4" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'native':
        return <Share2 className="w-4 h-4" />;
    }
  };

  const getLabel = () => {
    switch (platform) {
      case 'facebook':
        return 'Share on Facebook';
      case 'twitter':
        return 'Share on Twitter';
      case 'linkedin':
        return 'Share on LinkedIn';
      case 'native':
        return 'Share';
    }
  };

  const getButtonStyle = () => {
    switch (platform) {
      case 'facebook':
        return 'bg-blue-600 hover:bg-blue-700 text-white';
      case 'twitter':
        return 'bg-sky-500 hover:bg-sky-600 text-white';
      case 'linkedin':
        return 'bg-blue-700 hover:bg-blue-800 text-white';
      case 'native':
        return 'bg-gray-600 hover:bg-gray-700 text-white';
    }
  };

  return (
    <Button
      onClick={handleShare}
      className={`${getButtonStyle()} ${className}`}
      size="sm"
    >
      {getIcon()}
      <span className="ml-2">{getLabel()}</span>
    </Button>
  );
}