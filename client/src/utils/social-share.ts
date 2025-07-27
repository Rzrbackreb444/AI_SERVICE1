// Social sharing utilities for optimal Facebook and Twitter engagement

export interface SocialShareConfig {
  title: string;
  description: string;
  url: string;
  image?: string;
  hashtags?: string[];
}

export function generateOptimalSocialShare(config: SocialShareConfig) {
  const currentDomain = window.location.hostname;
  const isCustomDomain = currentDomain === 'thelaundromatfinancialgroup.com';
  
  // Domain-specific messaging
  const baseConfig = isCustomDomain ? {
    siteName: "The Laundromat Financial Group",
    defaultImage: "https://thelaundromatfinancialgroup.com/assets/tlfg-social-share.jpg",
    brandHashtags: ["#LaundryFinancing", "#CommercialLaundry", "#TLFGSolutions"]
  } : {
    siteName: "TLFG Auto-Detecting AI Platform - Live Demo",
    defaultImage: `${window.location.origin}/assets/ai-platform-demo-share.jpg`,
    brandHashtags: ["#AutoDetectingAI", "#PlatformDemo", "#TLFGTech"]
  };

  return {
    // Facebook optimized
    facebook: {
      title: config.title,
      description: config.description,
      url: config.url,
      image: config.image || baseConfig.defaultImage,
      siteName: baseConfig.siteName
    },
    
    // Twitter optimized
    twitter: {
      text: `${config.title}\n\n${config.description}`,
      url: config.url,
      hashtags: [...(config.hashtags || []), ...baseConfig.brandHashtags].join(',')
    },
    
    // LinkedIn optimized
    linkedin: {
      title: config.title,
      summary: config.description,
      url: config.url
    }
  };
}

export function createFacebookShareUrl(config: SocialShareConfig): string {
  const social = generateOptimalSocialShare(config);
  const params = new URLSearchParams({
    u: social.facebook.url,
    quote: `${social.facebook.title} - ${social.facebook.description}`
  });
  
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

export function createTwitterShareUrl(config: SocialShareConfig): string {
  const social = generateOptimalSocialShare(config);
  const params = new URLSearchParams({
    text: social.twitter.text,
    url: social.twitter.url,
    hashtags: social.twitter.hashtags
  });
  
  return `https://twitter.com/intent/tweet?${params.toString()}`;
}

export function createLinkedInShareUrl(config: SocialShareConfig): string {
  const social = generateOptimalSocialShare(config);
  const params = new URLSearchParams({
    mini: 'true',
    url: social.linkedin.url,
    title: social.linkedin.title,
    summary: social.linkedin.summary
  });
  
  return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;
}

// Pre-configured sharing for key pages
export const SOCIAL_SHARE_CONFIGS = {
  homepage: {
    title: "Revolutionary Auto-Detecting AI Platform",
    description: "Watch AI instantly transform into the perfect expert for ANY industry. Live demos available!",
    url: window.location.origin,
    hashtags: ["AutoDetectingAI", "AITransformation", "IndustryExpert"]
  },
  
  industryDemos: {
    title: "Live Industry Detection Demos - AI Magic in Action",
    description: "Click any industry to see AI become Master Mechanic, Executive Chef, Medical Technician, and more!",
    url: `${window.location.origin}/industry-demos`,
    hashtags: ["LiveDemo", "AIDetection", "IndustryExpert"]
  },
  
  whiteLabelPlatform: {
    title: "White-Label AI Platform Licensing - $75K Setup",
    description: "License our auto-detecting AI platform. Honest $500K+ Year 1 revenue projections for partners.",
    url: `${window.location.origin}/white-label`,
    hashtags: ["WhiteLabel", "PlatformLicensing", "AIRevenue"]
  },
  
  laundryServices: {
    title: "Commercial Laundry Funding & AI Diagnostics",
    description: "Funding solutions, location analysis, and revolutionary Service Guy AI for commercial laundromats.",
    url: window.location.origin,
    hashtags: ["LaundryFunding", "CommercialLaundry", "ServiceAI"]
  }
};