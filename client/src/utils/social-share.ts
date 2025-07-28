export interface SocialShareConfig {
  title: string;
  description: string;
  url?: string;
  image?: string;
}

export function createFacebookShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const params = new URLSearchParams({
    u: url,
    quote: config.description
  });
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

export function createTwitterShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const params = new URLSearchParams({
    url: url,
    text: `${config.title} - ${config.description}`,
    hashtags: 'TLFG,CommercialLaundry,FundingSolutions,ServiceGuyAI'
  });
  return `https://twitter.com/intent/tweet?${params.toString()}`;
}

export function createLinkedInShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const params = new URLSearchParams({
    url: url,
    mini: 'true',
    title: config.title,
    summary: config.description
  });
  return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;
}

// Predefined sharing configurations for different pages
export const SOCIAL_SHARE_CONFIGS = {
  home: {
    title: "Commercial Laundry Funding & AI Solutions - TLFG",
    description: "Expert funding solutions up to $500K and revolutionary Service Guy AI for the commercial laundry industry. Three generations of expertise.",
    image: "/assets/tlfg social_1753661960023.png"
  },
  enterprise: {
    title: "Enterprise AI Platform | TLFG Enterprise Solutions",
    description: "Enterprise-grade AI platform with advanced security, compliance, and scalability. SOC 2 certified with 99.99% uptime SLA for Fortune 500 companies.",
    image: "/assets/tlfg social_1753661960023.png"
  },
  whiteLabel: {
    title: "White-Label AI Platform Licensing - Unlimited Industries",
    description: "License our revolutionary auto-detecting AI platform. $75K setup + $8K/month. Proven revenue potential across unlimited industries.",
    image: "/assets/tlfg social_1753661960023.png"
  },
  industryDemos: {
    title: "Auto-Detecting AI Platform - Live Industry Demos",
    description: "Watch AI instantly transform into the perfect expert for any industry. Live demos for automotive, restaurant, medical, and more!",
    image: "/assets/tlfg social_1753661960023.png"
  }
};