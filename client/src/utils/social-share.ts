export interface SocialShareConfig {
  title: string;
  description: string;
  url?: string;
  hashtags?: string[];
  image?: string;
}

export const SOCIAL_SHARE_CONFIGS = {
  home: {
    title: "Commercial Laundry Funding & AI Solutions - TLFG",
    description: "Expert funding solutions up to $500K and revolutionary Service Guy AI for the commercial laundry industry. Three generations of expertise.",
    hashtags: ["LaundryFunding", "CommercialLaundry", "TLFGSolutions", "StartupFunding"]
  },
  industryDemos: {
    title: "Auto-Detecting AI Platform - Live Industry Demos",
    description: "Watch AI instantly transform into the perfect expert for any industry. Live demos for automotive, restaurant, medical, and more!",
    hashtags: ["AutoDetectingAI", "PlatformDemo", "TLFGTech", "IndustryAI"]
  },
  whiteLabelLanding: {
    title: "White-Label AI Platform Licensing - Unlimited Industries",
    description: "License our revolutionary auto-detecting AI platform. $75K setup + $8K/month. Proven revenue potential across unlimited industries.",
    hashtags: ["WhiteLabelAI", "PlatformLicensing", "AITechnology", "BusinessOpportunity"]
  },
  whiteLabelPricing: {
    title: "Honest Revenue Projections - White-Label AI Platform",
    description: "Real numbers, no inflated promises. Complete platform licensing with honest $500K+ Year 1 revenue projections.",
    hashtags: ["RevenueProjections", "PlatformPricing", "WhiteLabelAI", "HonestBusiness"]
  },
  serviceGuyAI: {
    title: "Service Guy AI - Revolutionary Diagnostic Technology",
    description: "24/7 AI diagnostic expert for commercial laundry equipment. Instant problem detection and cost-effective solutions.",
    hashtags: ["ServiceGuyAI", "LaundryTech", "DiagnosticAI", "EquipmentSupport"]
  }
};

export function createFacebookShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const params = new URLSearchParams({
    u: url,
    t: config.title
  });
  
  if (config.hashtags?.length) {
    params.append('hashtag', '#' + config.hashtags[0]);
  }
  
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

export function createTwitterShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const text = config.description + (config.hashtags?.length ? ' ' + config.hashtags.map(h => '#' + h).join(' ') : '');
  
  const params = new URLSearchParams({
    url: url,
    text: text
  });
  
  return `https://twitter.com/intent/tweet?${params.toString()}`;
}

export function createLinkedInShareUrl(config: SocialShareConfig): string {
  const url = config.url || window.location.href;
  const params = new URLSearchParams({
    url: url,
    title: config.title,
    summary: config.description,
    source: getDomainName()
  });
  
  return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;
}

function getDomainName(): string {
  const hostname = window.location.hostname;
  return hostname === 'thelaundromatfinancialgroup.com' 
    ? 'The Laundromat Financial Group'
    : 'TLFG Auto-Detecting AI Platform';
}