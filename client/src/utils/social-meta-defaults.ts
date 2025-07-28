// Universal TLFG Social Media Configuration
export const TLFG_SOCIAL_CONFIG = {
  // Professional TLFG social image for all sharing
  defaultImage: "/assets/tlfg social_1753661960023.png",
  
  // Default social meta configuration
  siteName: "The Laundromat Financial Group",
  twitterHandle: "@TLFGSolutions",
  facebookAppId: "YOUR_FACEBOOK_APP_ID",
  
  // Image specifications
  imageWidth: "1200",
  imageHeight: "630",
  
  // Domain detection
  getIsCustomDomain: () => window.location.hostname === 'thelaundromatfinancialgroup.com',
  
  // Generate full image URL
  getImageUrl: () => `${window.location.origin}/assets/tlfg social_1753661960023.png`,
  
  // Get search-optimized logo (transparent background SVG)
  getSearchImageUrl: () => "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8IS0tIFdhc2hpbmcgbWFjaGluZSBpY29uIC0tPgogIDxyZWN0IHg9IjIwIiB5PSIzMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjMDU5NjY5IiByeD0iNCIvPgogIDxjaXJjbGUgY3g9IjQ1IiBjeT0iNTUiIHI9IjE1IiBmaWxsPSIjZmZmZmZmIi8+CiAgPGNpcmNsZSBjeD0iNDUiIGN5PSI1NSIgcj0iOCIgZmlsbD0iIzFhMzY1ZCIvPgogIDxjaXJjbGUgY3g9IjM1IiBjeT0iNDAiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz4KICA8Y2lyY2xlIGN4PSI1NSIgY3k9IjQwIiByPSIyIiBmaWxsPSIjZmZmZmZmIi8+CiAgCiAgPCEtLSBUZXh0IC0tPgogIDx0ZXh0IHg9IjgwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzFhMzY1ZCI+CiAgICBUSEUgTEFVTkRST01BVAogIDwvdGV4dD4KICA8dGV4dCB4PSI4MCIgeT0iNzUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxYTM2NWQiPgogICAgRklOQU5DSUFMIEdST1VQCiAgPC90ZXh0Pgo8L3N2Zz4=",
  
  // Page-specific configurations
  pageConfigs: {
    home: {
      title: "Commercial Laundry Funding & AI Solutions - TLFG",
      description: "Expert funding solutions up to $500K and revolutionary Service Guy AI for the commercial laundry industry. Three generations of expertise.",
    },
    about: {
      title: "About TLFG - Three Generations of Laundromat Expertise",
      description: "Meet Nick Kremers and learn about three generations of commercial laundry expertise. Founded by a stroke survivor dedicated to helping entrepreneurs succeed.",
    },
    calculator: {
      title: "Loan Calculator - Estimate Your Laundromat Funding",
      description: "Calculate loan payments and funding needs for your laundromat investment. Interactive calculator with expert recommendations and financing options.",
    },
    serviceGuyAI: {
      title: "Service Guy AI - Revolutionary 24/7 Diagnostic Technology",
      description: "98.7% diagnostic accuracy with 30+ years embedded expertise. Revolutionary AI system for commercial laundry equipment maintenance and repair.",
    },
    enterprise: {
      title: "Enterprise AI Platform | TLFG Enterprise Solutions",
      description: "Enterprise-grade AI platform with advanced security, compliance, and scalability. SOC 2 certified with 99.99% uptime SLA for Fortune 500 companies.",
    },
    whiteLabel: {
      title: "White-Label AI Platform Licensing - Unlimited Industries",
      description: "License our revolutionary auto-detecting AI platform. $75K setup + $8K/month. Proven revenue potential across unlimited industries.",
    },
    industryDemos: {
      title: "Auto-Detecting AI Platform - Live Industry Demos",
      description: "Watch AI instantly transform into the perfect expert for any industry. Live demos for automotive, restaurant, medical, and more!",
    },
    locationAnalysis: {
      title: "Location Analysis - Find Your Perfect Laundromat Site",
      description: "Professional location analysis with demographic data, competition mapping, and revenue projections for your laundromat investment.",
    },
    partsCatalog: {
      title: "Commercial Laundry Parts Catalog - 14 Major Brands",
      description: "Comprehensive parts catalog for commercial laundry equipment. Real-time pricing and availability from trusted suppliers.",
    }
  }
};

// Helper function to get page configuration
export function getPageSocialConfig(pageKey: string) {
  const config = TLFG_SOCIAL_CONFIG.pageConfigs[pageKey as keyof typeof TLFG_SOCIAL_CONFIG.pageConfigs];
  if (!config) {
    return TLFG_SOCIAL_CONFIG.pageConfigs.home; // Fallback to home
  }
  return config;
}

// Helper function to generate complete social meta object
export function generateSocialMeta(pageKey: string, customTitle?: string, customDescription?: string) {
  const pageConfig = getPageSocialConfig(pageKey);
  return {
    title: customTitle || pageConfig.title,
    description: customDescription || pageConfig.description,
    image: TLFG_SOCIAL_CONFIG.getImageUrl(),
    url: window.location.href,
    siteName: TLFG_SOCIAL_CONFIG.siteName,
    imageWidth: TLFG_SOCIAL_CONFIG.imageWidth,
    imageHeight: TLFG_SOCIAL_CONFIG.imageHeight,
  };
}