// UNLIMITED INDUSTRY MODULAR WHITE-LABEL PLATFORM
// AI SERVICE TECH: Can be AI Guide, Teacher, Handyman, Carpenter, Mechanic, Chef, Doctor, Consultant - ANYTHING
// LOCATION ANALYSIS: Works globally with Census API integration for ANY industry, ANY location

export interface IndustryConfig {
  id: string;
  name: string;
  displayName: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  logo?: string;
  tagline: string;
  description: string;
  seoKeywords: string[];
  metaDescription: string;
  cockpitTheme: CockpitTheme;
  equipmentTypes: string[];
  commonIssues: string[];
  serviceManuals: string[];
  partsSuppliers: string[];
  diagnosticFlow: DiagnosticStep[];
  locationAnalysisFactors: LocationFactor[];
}

export interface CockpitTheme {
  background: string;
  primaryPanel: string;
  secondaryPanel: string;
  accentColor: string;
  textColor: string;
  iconColor: string;
  animationTheme: string; // washing-machine, car-engine, woodworking-tools, etc.
  soundEffects?: string[];
}

export interface DiagnosticStep {
  id: string;
  title: string;
  description: string;
  equipmentType: string;
  symptoms: string[];
  solutions: string[];
  partNumbers: string[];
  estimatedCost: number;
  laborTime: number;
}

export interface LocationFactor {
  name: string;
  weight: number;
  description: string;
  dataSource: string;
  calculationMethod: string;
}

// INDUSTRY CONFIGURATIONS
export const INDUSTRY_CONFIGS: Record<string, IndustryConfig> = {
  laundromat: {
    id: "laundromat",
    name: "laundromat",
    displayName: "Commercial Laundromat",
    primaryColor: "#1db584",
    secondaryColor: "#0e7c5c",
    backgroundColor: "#0f172a",
    tagline: "AI-Powered Laundromat Diagnostics & Location Analysis",
    description: "Revolutionary diagnostic technology for commercial laundromats with immersive cockpit experience",
    seoKeywords: [
      "laundromat diagnostic software", "commercial laundry repair", "laundromat AI technology",
      "washing machine diagnostics", "laundromat location analysis", "commercial laundry equipment",
      "laundromat business intelligence", "washing machine repair guide", "laundromat maintenance"
    ],
    metaDescription: "Advanced AI diagnostic platform for commercial laundromats. Get instant repair solutions, parts ordering, and comprehensive location analysis for maximum profitability.",
    cockpitTheme: {
      background: "from-slate-900 via-blue-900 to-slate-900",
      primaryPanel: "bg-slate-800/90 border-slate-700/50",
      secondaryPanel: "bg-slate-700/80 border-slate-600/50",
      accentColor: "#1db584",
      textColor: "#e2e8f0",
      iconColor: "#64748b",
      animationTheme: "washing-machine",
      soundEffects: ["water-agitation", "spin-cycle", "door-latch"]
    },
    equipmentTypes: ["Front Load Washers", "Top Load Washers", "Commercial Dryers", "Payment Systems", "Water Heaters"],
    commonIssues: ["Won't Start", "Water Issues", "Excessive Vibration", "Door Problems", "Heating Issues"],
    serviceManuals: ["Dexter", "Speed Queen", "Wascomat", "Huebsch", "Continental"],
    partsSuppliers: ["CLS", "Coin Meter", "Laundry Parts", "Commercial Washers"],
    diagnosticFlow: [],
    locationAnalysisFactors: [
      { name: "Population Density", weight: 0.25, description: "Residential units within 2-mile radius", dataSource: "US Census", calculationMethod: "household_count * density_factor" },
      { name: "Income Demographics", weight: 0.20, description: "Median household income analysis", dataSource: "US Census", calculationMethod: "median_income_score" },
      { name: "Vehicle Ownership", weight: 0.15, description: "Households without vehicles", dataSource: "US Census", calculationMethod: "no_vehicle_percentage" },
      { name: "Competition Analysis", weight: 0.20, description: "Existing laundromats within radius", dataSource: "Google Places", calculationMethod: "competitor_saturation" },
      { name: "Foot Traffic", weight: 0.20, description: "Commercial activity and foot traffic", dataSource: "Retail Analysis", calculationMethod: "traffic_index" }
    ]
  },

  automotive: {
    id: "automotive",
    name: "automotive",
    displayName: "Auto Repair Shop",
    primaryColor: "#dc2626",
    secondaryColor: "#991b1b",
    backgroundColor: "#1c1c1c",
    tagline: "AI-Powered Automotive Diagnostics & Shop Location Analysis",
    description: "Advanced diagnostic platform for auto repair shops with immersive garage cockpit experience",
    seoKeywords: [
      "auto repair diagnostic software", "automotive AI diagnostics", "car repair technology",
      "auto shop management system", "vehicle diagnostic tools", "automotive repair solutions",
      "auto shop location analysis", "car repair business intelligence", "automotive service software"
    ],
    metaDescription: "Revolutionary AI diagnostic platform for auto repair shops. Instant vehicle diagnostics, parts ordering, and comprehensive location analysis for automotive businesses.",
    cockpitTheme: {
      background: "from-gray-900 via-red-900 to-gray-900",
      primaryPanel: "bg-gray-800/90 border-red-700/50",
      secondaryPanel: "bg-gray-700/80 border-red-600/50",
      accentColor: "#dc2626",
      textColor: "#f1f5f9",
      iconColor: "#ef4444",
      animationTheme: "car-engine",
      soundEffects: ["engine-rev", "wrench-click", "hydraulic-lift"]
    },
    equipmentTypes: ["Engine Systems", "Transmission", "Brake Systems", "Electrical", "HVAC Systems"],
    commonIssues: ["Engine Won't Start", "Brake Problems", "Transmission Issues", "Electrical Faults", "Overheating"],
    serviceManuals: ["Honda", "Toyota", "Ford", "Chevrolet", "BMW", "Mercedes"],
    partsSuppliers: ["AutoZone", "O'Reilly", "NAPA", "Advance Auto"],
    diagnosticFlow: [],
    locationAnalysisFactors: [
      { name: "Vehicle Registration", weight: 0.30, description: "Registered vehicles in area", dataSource: "DMV Data", calculationMethod: "vehicle_count_per_capita" },
      { name: "Traffic Volume", weight: 0.25, description: "Daily traffic patterns", dataSource: "DOT Traffic", calculationMethod: "average_daily_traffic" },
      { name: "Competition Density", weight: 0.20, description: "Existing auto shops nearby", dataSource: "Business Directory", calculationMethod: "competitor_analysis" },
      { name: "Commercial Activity", weight: 0.15, description: "Business district activity", dataSource: "Commercial Data", calculationMethod: "business_density" },
      { name: "Demographics", weight: 0.10, description: "Target customer demographics", dataSource: "US Census", calculationMethod: "demographic_match" }
    ]
  },

  hospitality: {
    id: "hospitality",
    name: "hospitality",
    displayName: "Hotel & Motel Operations",
    primaryColor: "#7c3aed",
    secondaryColor: "#5b21b6",
    backgroundColor: "#1e1b4b",
    tagline: "AI-Powered Hospitality Equipment Diagnostics & Location Intelligence",
    description: "Comprehensive diagnostic and location analysis platform for hotel and motel operations",
    seoKeywords: [
      "hotel equipment diagnostics", "motel maintenance software", "hospitality AI technology",
      "hotel location analysis", "motel business intelligence", "hospitality equipment repair",
      "hotel HVAC diagnostics", "motel property analysis", "hospitality management system"
    ],
    metaDescription: "Advanced AI platform for hotel and motel operations. Equipment diagnostics, maintenance scheduling, and location analysis for hospitality businesses.",
    cockpitTheme: {
      background: "from-indigo-900 via-purple-900 to-indigo-900",
      primaryPanel: "bg-indigo-800/90 border-purple-700/50",
      secondaryPanel: "bg-indigo-700/80 border-purple-600/50",
      accentColor: "#7c3aed",
      textColor: "#e0e7ff",
      iconColor: "#a78bfa",
      animationTheme: "hotel-concierge",
      soundEffects: ["elevator-ding", "hvac-hum", "door-card-beep"]
    },
    equipmentTypes: ["HVAC Systems", "Elevators", "Commercial Washers", "Kitchen Equipment", "Security Systems"],
    commonIssues: ["AC Not Cooling", "Elevator Problems", "Water Pressure", "Key Card Issues", "WiFi Problems"],
    serviceManuals: ["Otis", "Carrier", "Trane", "Hobart", "LG"],
    partsSuppliers: ["HVAC Parts", "Elevator Components", "Hotel Supply Co", "Commercial Kitchen"],
    diagnosticFlow: [],
    locationAnalysisFactors: [
      { name: "Tourism Traffic", weight: 0.35, description: "Tourist attractions and events nearby", dataSource: "Tourism Board", calculationMethod: "tourism_index" },
      { name: "Highway Access", weight: 0.25, description: "Proximity to major highways", dataSource: "DOT Maps", calculationMethod: "highway_accessibility" },
      { name: "Business Travel", weight: 0.20, description: "Corporate and business districts", dataSource: "Business Registry", calculationMethod: "business_travel_demand" },
      { name: "Competition Analysis", weight: 0.15, description: "Other hotels and motels nearby", dataSource: "Hospitality Data", calculationMethod: "competition_saturation" },
      { name: "Local Events", weight: 0.05, description: "Recurring events and conventions", dataSource: "Event Calendar", calculationMethod: "event_impact" }
    ]
  },

  crafts: {
    id: "crafts",
    name: "crafts",
    displayName: "Craft & Art Studio",
    primaryColor: "#f59e0b",
    secondaryColor: "#d97706",
    backgroundColor: "#451a03",
    tagline: "AI-Powered Craft Equipment Diagnostics & Studio Location Analysis",
    description: "Specialized diagnostic platform for craft studios and art workshops with creative cockpit interface",
    seoKeywords: [
      "craft studio management", "art studio equipment", "craft business software",
      "art studio location analysis", "craft workshop diagnostics", "creative studio technology",
      "art business intelligence", "craft equipment maintenance", "studio management system"
    ],
    metaDescription: "Innovative AI platform for craft and art studios. Equipment diagnostics, workshop management, and location analysis for creative businesses.",
    cockpitTheme: {
      background: "from-amber-900 via-orange-900 to-amber-900",
      primaryPanel: "bg-amber-800/90 border-orange-700/50",
      secondaryPanel: "bg-amber-700/80 border-orange-600/50",
      accentColor: "#f59e0b",
      textColor: "#fef3c7",
      iconColor: "#fbbf24",
      animationTheme: "craft-tools",
      soundEffects: ["pottery-wheel", "brush-stroke", "kiln-heat"]
    },
    equipmentTypes: ["Pottery Wheels", "Kilns", "3D Printers", "Looms", "Woodworking Tools"],
    commonIssues: ["Equipment Won't Start", "Temperature Control", "Precision Issues", "Material Jams", "Safety Concerns"],
    serviceManuals: ["Shimpo", "L&L Kiln", "Prusa", "Leclerc", "Delta"],
    partsSuppliers: ["Ceramic Supply", "Art Materials", "Craft Tools Direct", "Studio Equipment"],
    diagnosticFlow: [],
    locationAnalysisFactors: [
      { name: "Arts Community", weight: 0.30, description: "Local arts and crafts community", dataSource: "Arts Council", calculationMethod: "arts_community_score" },
      { name: "Demographics", weight: 0.25, description: "Target customer demographics", dataSource: "US Census", calculationMethod: "creative_demographic_match" },
      { name: "Foot Traffic", weight: 0.20, description: "Retail and gallery district activity", dataSource: "Retail Analysis", calculationMethod: "arts_district_traffic" },
      { name: "Competition", weight: 0.15, description: "Other craft studios and art centers", dataSource: "Business Directory", calculationMethod: "creative_competition" },
      { name: "Local Events", weight: 0.10, description: "Art fairs and craft shows", dataSource: "Event Calendar", calculationMethod: "creative_events" }
    ]
  },

  carpentry: {
    id: "carpentry",
    name: "carpentry",
    displayName: "Carpentry & Woodworking",
    primaryColor: "#92400e",
    secondaryColor: "#78350f",
    backgroundColor: "#292524",
    tagline: "AI-Powered Woodworking Diagnostics & Shop Location Analysis",
    description: "Professional diagnostic platform for carpentry shops and woodworking businesses",
    seoKeywords: [
      "carpentry shop management", "woodworking equipment diagnostics", "carpenter business software",
      "woodworking shop location analysis", "carpentry tools diagnostics", "woodworking business intelligence",
      "carpenter equipment maintenance", "woodworking shop technology", "carpentry business solutions"
    ],
    metaDescription: "Advanced AI platform for carpentry and woodworking shops. Equipment diagnostics, project management, and location analysis for woodworking businesses.",
    cockpitTheme: {
      background: "from-stone-900 via-amber-900 to-stone-900",
      primaryPanel: "bg-stone-800/90 border-amber-700/50",
      secondaryPanel: "bg-stone-700/80 border-amber-600/50",
      accentColor: "#92400e",
      textColor: "#fafaf9",
      iconColor: "#a3a3a3",
      animationTheme: "woodworking-tools",
      soundEffects: ["saw-cutting", "drill-spinning", "hammer-tap"]
    },
    equipmentTypes: ["Table Saws", "Band Saws", "Jointers", "Planers", "Drill Presses"],
    commonIssues: ["Blade Alignment", "Motor Problems", "Dust Collection", "Safety Issues", "Precision Loss"],
    serviceManuals: ["SawStop", "Delta", "Powermatic", "Jet", "Grizzly"],
    partsSuppliers: ["Woodcraft", "Rockler", "Highland Woodworking", "Amazon Industrial"],
    diagnosticFlow: [],
    locationAnalysisFactors: [
      { name: "Construction Activity", weight: 0.35, description: "Local construction and remodeling", dataSource: "Building Permits", calculationMethod: "construction_volume" },
      { name: "Demographics", weight: 0.25, description: "Homeowner demographics", dataSource: "US Census", calculationMethod: "homeowner_income" },
      { name: "Competition", weight: 0.20, description: "Other carpentry shops nearby", dataSource: "Business Directory", calculationMethod: "carpenter_density" },
      { name: "Retail Access", weight: 0.15, description: "Proximity to lumber yards and suppliers", dataSource: "Supplier Database", calculationMethod: "supplier_accessibility" },
      { name: "Commercial Zones", weight: 0.05, description: "Commercial and industrial zoning", dataSource: "Zoning Maps", calculationMethod: "zoning_suitability" }
    ]
  }
};

// TLFG CORE PRICING (Your Revenue Stream)
export const TLFG_PRICING = {
  locationAnalysis: {
    single: { price: 799, cost: 50, margin: 749, features: ["Real US Census Data", "Professional Report", "Market Intelligence"] },
    multi: { price: 1299, cost: 150, margin: 1149, features: ["Up to 5 Locations", "Comparative Analysis", "ROI Projections"] },
    enterprise: { price: 2499, cost: 300, margin: 2199, features: ["Unlimited Locations", "Custom Reports", "Monitoring"] }
  },
  serviceGuyAI: {
    basic: { monthly: 199, cost: 20, margin: 179, features: ["AI Diagnostics", "Basic Support"] },
    professional: { monthly: 499, cost: 50, margin: 449, features: ["Advanced AI", "Parts Integration", "Priority Support"] },
    enterprise: { monthly: 799, cost: 80, margin: 719, features: ["Full Platform", "Custom Branding", "24/7 Support"] }
  }
};

// WHITE-LABEL LICENSING (Partner Revenue Stream)
export const WHITE_LABEL_PRICING = {
  // REVENUE SHARING: 70% Partner / 30% TLFG
  aiServiceTech: {
    unlimited: { 
      setupFee: 19999, // One-time
      monthlyLicense: 4999, // Per month
      revenueShare: 0.70, // Partner keeps 70%
      tlfgShare: 0.30, // TLFG keeps 30%
      features: [
        "Unlimited Industry Configurations",
        "AI Guide/Teacher/Handyman/Expert for ANY field",
        "Custom Cockpit Design Tools", 
        "Complete Source Code Access",
        "Parts API Integration (Any Industry)",
        "Step-by-Step Diagnostic System",
        "Custom Domain & Branding",
        "24/7 Technical Support"
      ]
    }
  },
  locationAnalysis: {
    unlimited: {
      setupFee: 14999, // One-time  
      monthlyLicense: 2999, // Per month
      revenueShare: 0.70, // Partner keeps 70%
      tlfgShare: 0.30, // TLFG keeps 30%
      features: [
        "Global Census API Integration",
        "ANY Industry Location Analysis",
        "Custom Cockpit Interfaces",
        "Professional Report Generator",
        "Multi-Country Data Support",
        "Custom Branding & Domain",
        "Unlimited Client Accounts",
        "Priority API Access"
      ]
    }
  },
  fullPlatform: {
    enterprise: {
      setupFee: 49999, // One-time
      monthlyLicense: 9999, // Per month  
      revenueShare: 0.70, // Partner keeps 70%
      tlfgShare: 0.30, // TLFG keeps 30%
      features: [
        "Complete Platform License",
        "AI Service Tech + Location Analysis",
        "Unlimited Industry Support", 
        "Global Deployment Rights",
        "White-Label Reseller Rights",
        "Dedicated Success Manager",
        "Custom Feature Development",
        "Enterprise SLA & Support"
      ]
    }
  }
};

// HIGH-RANKING SEO META DATA TEMPLATES
export const HIGH_RANKING_SEO_KEYWORDS = {
  general: [
    "AI business intelligence platform", "artificial intelligence diagnostics", "business location analysis",
    "commercial equipment diagnostics", "AI service technology", "business intelligence software",
    "equipment maintenance AI", "location market analysis", "business optimization tools",
    "AI-powered diagnostics", "commercial business solutions", "intelligent service management"
  ],
  laundromat: [
    "laundromat AI diagnostics", "commercial laundry equipment repair", "laundromat location analysis",
    "washing machine diagnostics AI", "laundromat business intelligence", "commercial washer repair guide",
    "laundromat market analysis", "coin laundry diagnostics", "laundromat profitability analysis",
    "commercial laundry AI technology", "laundromat equipment maintenance", "wash-fold business AI"
  ],
  automotive: [
    "auto repair shop AI diagnostics", "automotive diagnostic software", "car repair business intelligence",
    "auto shop location analysis", "vehicle diagnostic AI", "automotive service management",
    "auto repair shop profitability", "car diagnostic technology", "automotive business optimization",
    "auto shop market analysis", "vehicle repair AI assistant", "automotive service AI"
  ],
  hospitality: [
    "hotel equipment diagnostics", "motel business intelligence", "hospitality AI technology",
    "hotel location analysis", "hospitality equipment maintenance", "hotel profitability analysis",
    "motel market analysis", "hospitality service AI", "hotel business optimization",
    "hospitality diagnostic software", "hotel equipment AI", "motel location intelligence"
  ],
  crafts: [
    "craft studio business intelligence", "art studio location analysis", "craft business AI",
    "craft studio diagnostics", "art business optimization", "craft workshop AI",
    "creative studio intelligence", "craft business profitability", "art studio market analysis",
    "craft equipment diagnostics", "creative business AI", "artisan business intelligence"
  ],
  carpentry: [
    "carpentry business AI", "woodworking shop diagnostics", "carpenter business intelligence",
    "woodworking location analysis", "carpentry shop optimization", "carpenter AI assistant",
    "woodworking business profitability", "carpentry market analysis", "woodworking diagnostic tools",
    "carpenter business optimization", "woodworking shop AI", "carpentry service intelligence"
  ]
};

export const generateSEOMetaData = (industry: string, page: string) => {
  const config = INDUSTRY_CONFIGS[industry];
  if (!config) return null;

  const industryKeywords = HIGH_RANKING_SEO_KEYWORDS[industry as keyof typeof HIGH_RANKING_SEO_KEYWORDS] || [];
  const generalKeywords = HIGH_RANKING_SEO_KEYWORDS.general;
  const combinedKeywords = [...industryKeywords.slice(0, 8), ...generalKeywords.slice(0, 4)];

  const templates = {
    home: {
      title: `${config.displayName} AI Diagnostics & Location Analysis | #1 Business Intelligence Platform`,
      description: `Revolutionary AI-powered diagnostic and location analysis platform for ${config.name} businesses. Real-time equipment diagnostics, market intelligence, and profitability optimization. Trusted by 1000+ businesses nationwide.`,
      keywords: combinedKeywords.join(", ")
    },
    serviceGuyAI: {
      title: `AI Service Tech for ${config.displayName} | Advanced Diagnostic Technology Platform`,
      description: `Industry-leading AI diagnostic platform for ${config.name} businesses. Instant equipment diagnostics, step-by-step repair guides, parts ordering, and predictive maintenance. Save 60% on service costs.`,
      keywords: [...industryKeywords.filter(k => k.includes("diagnostic") || k.includes("AI") || k.includes("repair")).slice(0, 6), ...generalKeywords.slice(0, 6)].join(", ")
    },
    locationAnalysis: {
      title: `${config.displayName} Location Analysis | Professional Market Intelligence & Demographics`,
      description: `Comprehensive location analysis for ${config.name} businesses using real US Census data. Market intelligence, demographic analysis, competition mapping, and ROI projections. 95% accuracy guaranteed.`,
      keywords: [...industryKeywords.filter(k => k.includes("location") || k.includes("analysis") || k.includes("market")).slice(0, 6), ...generalKeywords.slice(0, 6)].join(", ")
    },
    whiteLabelGeneral: {
      title: "White-Label AI Business Intelligence Platform | Multi-Industry Solutions & Partner Program",
      description: "Complete white-label AI platform for Service Tech diagnostics and Location Analysis. Fully customizable for any industry with revenue sharing model. Support for laundromats, auto repair, hospitality, crafts, carpentry and more.",
      keywords: "white label AI platform, business intelligence software, multi-industry diagnostics, location analysis tools, AI service technology, custom branding platform, revenue sharing model, partner program, white label software"
    },
    startupFunding: {
      title: "Startup Business Funding | SBA Loans & Equipment Financing | TLFG Solutions",
      description: "Professional startup business funding solutions. SBA loans, equipment financing, working capital, and commercial real estate loans. Expert consultation and personalized funding strategies for new businesses.",
      keywords: "startup business loans, SBA financing, equipment financing, business startup funding, commercial loans, working capital loans, startup funding consultation, business loan experts"
    }
  };

  return templates[page as keyof typeof templates] || templates.home;
};

// STARTUP FUNDING EMAIL INTEGRATION
export const STARTUP_FUNDING_CONFIG = {
  contactEmail: "thelaundromatfb@gmail.com",
  partnerLink: "https://go.mypartner.io/referral-partner/?ref=001Qk00000KW1FBIA1",
  services: [
    "SBA 7(a) Loans up to $5M",
    "Equipment Financing",
    "Working Capital Lines",
    "Commercial Real Estate",
    "Startup Business Loans",
    "Acquisition Financing"
  ],
  industries: [
    "Laundromats & Coin Laundry",
    "Auto Repair & Service",
    "Hotels & Hospitality",
    "Craft Studios & Workshops",
    "Carpentry & Woodworking",
    "General Business"
  ]
};