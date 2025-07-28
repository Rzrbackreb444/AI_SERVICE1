// WORD USAGE OPTIMIZATION ENGINE
// Automatically converts technical language to market-relatable terms

export interface WordOptimization {
  original: string;
  optimized: string;
  industryContext: string;
  relatabilityScore: number;
  improvements: string[];
}

export interface IndustryVocabulary {
  industry: string;
  commonTerms: string[];
  avoidTerms: string[];
  preferredPhrasing: Record<string, string>;
  customerPainPoints: string[];
  businessGoals: string[];
}

// Industry-specific vocabulary optimization
export const INDUSTRY_VOCABULARIES: Record<string, IndustryVocabulary> = {
  restaurant: {
    industry: "Restaurant & Food Service",
    commonTerms: [
      "kitchen", "dinner rush", "customers", "orders", "food", "service",
      "busy", "fast", "hot", "fresh", "clean", "staff", "tables", "menu"
    ],
    avoidTerms: [
      "diagnostic", "algorithm", "optimization", "platform", "analytics",
      "comprehensive", "enterprise", "solution", "implementation"
    ],
    preferredPhrasing: {
      "diagnostic system": "kitchen helper",
      "failure analysis": "find problems before they happen",
      "predictive maintenance": "keep equipment running during rush",
      "optimization platform": "make your kitchen run smoother",
      "real-time monitoring": "watch your equipment 24/7",
      "comprehensive solution": "everything you need"
    },
    customerPainPoints: [
      "equipment breaks during dinner rush",
      "losing money when kitchen stops",
      "customers leave when service is slow",
      "unexpected repair costs",
      "staff stress when things break"
    ],
    businessGoals: [
      "keep customers happy",
      "serve food fast",
      "avoid emergency repairs",
      "make more money",
      "reduce stress"
    ]
  },

  automotive: {
    industry: "Auto Repair Shop",
    commonTerms: [
      "car", "fix", "repair", "customers", "fast", "parts", "service",
      "drive", "road", "mechanic", "tools", "garage", "engine", "brake"
    ],
    avoidTerms: [
      "diagnostic capabilities", "algorithmic", "comprehensive analysis",
      "platform integration", "enterprise solution", "optimization"
    ],
    preferredPhrasing: {
      "diagnostic capabilities": "find car problems fast",
      "predictive maintenance": "catch problems before they get expensive",
      "parts management system": "get the right parts when you need them",
      "customer workflow optimization": "get customers back on the road faster",
      "comprehensive analysis": "figure out exactly what's wrong",
      "real-time monitoring": "keep an eye on everything"
    },
    customerPainPoints: [
      "customers waiting too long",
      "can't find the right parts",
      "problems take forever to diagnose",
      "losing customers to other shops",
      "unexpected repair complications"
    ],
    businessGoals: [
      "fix cars faster",
      "keep customers happy",
      "get repeat business",
      "reduce diagnostic time",
      "increase profits"
    ]
  },

  laundromat: {
    industry: "Laundromat",
    commonTerms: [
      "washers", "dryers", "customers", "coins", "laundry", "clean",
      "running", "working", "busy", "quarters", "soap", "spin", "cycle"
    ],
    avoidTerms: [
      "commercial equipment monitoring", "performance analytics",
      "optimization platform", "predictive algorithms", "enterprise"
    ],
    preferredPhrasing: {
      "equipment monitoring": "keep machines running",
      "predictive maintenance": "fix problems before customers notice",
      "performance optimization": "make more money from your machines",
      "analytics platform": "see how your business is doing",
      "diagnostic system": "know when something's wrong",
      "comprehensive solution": "everything you need to succeed"
    },
    customerPainPoints: [
      "machines break when busy",
      "losing quarters when machines don't work",
      "customers go somewhere else",
      "repair bills are expensive",
      "don't know when machines need fixing"
    ],
    businessGoals: [
      "keep machines running",
      "make customers happy",
      "avoid expensive repairs",
      "increase revenue",
      "reduce downtime"
    ]
  },

  retail: {
    industry: "Retail Store",
    commonTerms: [
      "customers", "sales", "store", "products", "shopping", "busy",
      "inventory", "checkout", "staff", "shelves", "cash register"
    ],
    avoidTerms: [
      "customer flow analytics", "inventory optimization algorithms",
      "point-of-sale integration", "comprehensive retail platform"
    ],
    preferredPhrasing: {
      "customer flow analytics": "understand when customers shop",
      "inventory optimization": "always have what customers want",
      "point-of-sale integration": "checkout that actually works",
      "retail analytics platform": "see what's selling and what's not",
      "comprehensive solution": "everything your store needs"
    },
    customerPainPoints: [
      "running out of popular items",
      "long checkout lines",
      "not knowing what sells best",
      "cash register problems",
      "confused customers"
    ],
    businessGoals: [
      "sell more products",
      "keep customers happy",
      "reduce checkout time",
      "stock the right items",
      "increase profits"
    ]
  },

  healthcare: {
    industry: "Healthcare Practice",
    commonTerms: [
      "patients", "care", "health", "safe", "clean", "fast", "accurate",
      "comfortable", "professional", "reliable", "trusted"
    ],
    avoidTerms: [
      "healthcare optimization platform", "patient flow algorithms",
      "medical equipment analytics", "comprehensive healthcare solution"
    ],
    preferredPhrasing: {
      "patient flow optimization": "help patients get seen faster",
      "medical equipment monitoring": "keep medical equipment working perfectly",
      "healthcare analytics": "understand how to serve patients better",
      "compliance tracking": "stay up to date with regulations",
      "comprehensive platform": "everything your practice needs"
    },
    customerPainPoints: [
      "patients waiting too long",
      "equipment not working when needed",
      "compliance paperwork",
      "scheduling conflicts",
      "unexpected equipment failures"
    ],
    businessGoals: [
      "provide excellent patient care",
      "reduce wait times",
      "stay compliant",
      "operate efficiently",
      "focus on patients, not problems"
    ]
  }
};

// Main optimization function
export function optimizeWordUsage(
  text: string, 
  industry: string, 
  context: 'marketing' | 'interface' | 'support' = 'marketing'
): WordOptimization {
  const vocab = INDUSTRY_VOCABULARIES[industry.toLowerCase()];
  if (!vocab) {
    return {
      original: text,
      optimized: text,
      industryContext: industry,
      relatabilityScore: 50,
      improvements: ["Industry not recognized - using generic language"]
    };
  }

  let optimized = text;
  const improvements: string[] = [];
  let relatabilityScore = 60;

  // Replace technical terms with industry-friendly alternatives
  Object.entries(vocab.preferredPhrasing).forEach(([technical, friendly]) => {
    if (optimized.toLowerCase().includes(technical.toLowerCase())) {
      optimized = optimized.replace(new RegExp(technical, 'gi'), friendly);
      improvements.push(`Changed "${technical}" to "${friendly}"`);
      relatabilityScore += 8;
    }
  });

  // Check for avoided terms and suggest alternatives
  vocab.avoidTerms.forEach(term => {
    if (optimized.toLowerCase().includes(term.toLowerCase())) {
      improvements.push(`Suggested replacing technical term: "${term}"`);
      relatabilityScore -= 5;
    }
  });

  // Bonus points for using common industry terms
  vocab.commonTerms.forEach(term => {
    if (optimized.toLowerCase().includes(term.toLowerCase())) {
      relatabilityScore += 3;
    }
  });

  // Cap the score at 100
  relatabilityScore = Math.min(100, relatabilityScore);

  return {
    original: text,
    optimized,
    industryContext: vocab.industry,
    relatabilityScore,
    improvements
  };
}

// Generate industry-specific marketing copy
export function generateMarketingCopy(
  industry: string,
  service: 'diagnostic' | 'location' | 'parts' | 'general'
): string {
  const vocab = INDUSTRY_VOCABULARIES[industry.toLowerCase()];
  if (!vocab) return "AI-powered business solutions that help you succeed";

  const templates = {
    diagnostic: {
      restaurant: "Fix kitchen problems before they ruin your dinner rush",
      automotive: "Find car problems fast so customers get back on the road happy",
      laundromat: "Keep your washers and dryers running so customers keep coming back",
      retail: "Spot problems before they affect your customers or sales",
      healthcare: "Keep medical equipment working perfectly for patient safety"
    },
    location: {
      restaurant: "Find the perfect spot where hungry customers will find you",
      automotive: "Choose a location where car owners need your services most",
      laundromat: "Pick the right neighborhood where people need clean laundry",
      retail: "Discover where your customers are and what they're buying",
      healthcare: "Find locations where patients need your care most"
    },
    parts: {
      restaurant: "Get kitchen parts fast when equipment breaks during rush hour",
      automotive: "Find the right car parts quickly so repairs don't take forever",
      laundromat: "Order washer and dryer parts before your machines break down",
      retail: "Keep checkout and display equipment running smoothly",
      healthcare: "Get medical equipment parts when patient care depends on it"
    },
    general: {
      restaurant: "Keep your kitchen running smooth so customers stay happy",
      automotive: "Fix cars faster and keep customers coming back for more",
      laundromat: "Run a successful laundromat that customers love and trust",
      retail: "Sell more products with a store that runs like clockwork",
      healthcare: "Provide excellent patient care with equipment that always works"
    }
  };

  return templates[service][industry] || templates[service].restaurant;
}