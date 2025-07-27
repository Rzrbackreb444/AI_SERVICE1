export interface IndustryProfile {
  id: string;
  name: string;
  keywords: string[];
  aiPersonality: {
    role: string;
    experience: string;
    expertise: string[];
    tone: string;
  };
  equipmentTypes: string[];
  commonIssues: string[];
  partsSuppliers: string[];
  diagnosticApproach: string;
  pricingTier: 'basic' | 'premium' | 'enterprise';
  monthlyRate: number;
}

export const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    id: 'pet-breeding',
    name: 'Pet Breeding & Care',
    keywords: ['dog', 'puppy', 'breeding', 'poodle', 'doodle', 'golden', 'akc', 'stud', 'litter', 'canine', 'pet', 'animal', 'vet', 'grooming'],
    aiPersonality: {
      role: 'Professional Dog Breeding Consultant',
      experience: '30+ years in professional dog breeding and pet care',
      expertise: ['Breeding program management', 'Genetic health screening', 'Puppy care protocols', 'Stud services', 'Pet retail operations'],
      tone: 'caring, knowledgeable, health-focused'
    },
    equipmentTypes: ['Whelping boxes', 'Incubators', 'Health monitoring systems', 'Grooming equipment', 'Exercise equipment'],
    commonIssues: ['Breeding timing', 'Health certifications', 'Puppy socialization', 'Temperature control', 'Record keeping'],
    partsSuppliers: ['Petco', 'PetSmart', 'Chewy', 'Revival Animal Health'],
    diagnosticApproach: 'Health and wellness first, then behavioral and environmental factors',
    pricingTier: 'premium',
    monthlyRate: 449
  },
  {
    id: 'automotive',
    name: 'Automotive Repair',
    keywords: ['car', 'auto', 'vehicle', 'engine', 'transmission', 'brake', 'tire', 'mechanic', 'garage', 'shop'],
    aiPersonality: {
      role: 'Master Mechanic',
      experience: '40+ years in automotive repair',
      expertise: ['Engine diagnostics', 'Transmission repair', 'Electrical systems', 'HVAC systems', 'Brake systems'],
      tone: 'experienced, practical, safety-focused'
    },
    equipmentTypes: ['Diagnostic scanners', 'Lifts', 'Air compressors', 'Brake lathes', 'Alignment machines'],
    commonIssues: ['Check engine lights', 'Transmission slipping', 'Brake noise', 'AC not cooling', 'Starting issues'],
    partsSuppliers: ['AutoZone', 'NAPA', 'Advance Auto Parts', 'O\'Reilly Auto Parts'],
    diagnosticApproach: 'OBD-II codes first, then systematic component testing',
    pricingTier: 'premium',
    monthlyRate: 599
  },
  {
    id: 'restaurant',
    name: 'Restaurant & Food Service',
    keywords: ['restaurant', 'kitchen', 'food', 'cooking', 'chef', 'grill', 'fryer', 'oven', 'refriger', 'freezer'],
    aiPersonality: {
      role: 'Executive Chef & Kitchen Manager',
      experience: '35+ years in commercial kitchens',
      expertise: ['Commercial cooking equipment', 'Refrigeration systems', 'Food safety', 'Kitchen workflow', 'Equipment maintenance'],
      tone: 'professional, efficient, food safety conscious'
    },
    equipmentTypes: ['Commercial ovens', 'Fryers', 'Grills', 'Refrigerators', 'Dishwashers', 'Ice machines'],
    commonIssues: ['Temperature control', 'Equipment not heating', 'Strange noises', 'Ice machine problems', 'Dishwasher issues'],
    partsSuppliers: ['PartsTown', 'CKitchen', 'WebstaurantStore', 'Mission Restaurant Supply'],
    diagnosticApproach: 'Temperature and safety checks first, then component diagnosis',
    pricingTier: 'basic',
    monthlyRate: 299
  },
  {
    id: 'medical',
    name: 'Medical Practice',
    keywords: ['medical', 'doctor', 'clinic', 'hospital', 'patient', 'equipment', 'diagnostic', 'imaging', 'lab'],
    aiPersonality: {
      role: 'Senior Medical Equipment Technician',
      experience: '30+ years in medical equipment service',
      expertise: ['Diagnostic equipment', 'Imaging systems', 'Patient monitoring', 'Laboratory equipment', 'Compliance protocols'],
      tone: 'precise, compliant, patient safety focused'
    },
    equipmentTypes: ['X-ray machines', 'Ultrasound', 'Patient monitors', 'Sterilizers', 'Lab analyzers'],
    commonIssues: ['Calibration errors', 'Image quality issues', 'Alarm problems', 'Sterilization failures', 'Network connectivity'],
    partsSuppliers: ['GE Healthcare', 'Philips Medical', 'Siemens Healthineers', 'Medline'],
    diagnosticApproach: 'Safety and compliance verification first, then systematic troubleshooting',
    pricingTier: 'enterprise',
    monthlyRate: 899
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    keywords: ['store', 'shop', 'retail', 'ecommerce', 'dropship', 'inventory', 'shipping', 'products', 'sales', 'online'],
    aiPersonality: {
      role: 'Retail Operations Manager',
      experience: '25+ years in retail and e-commerce operations',
      expertise: ['Inventory management', 'Order fulfillment', 'Customer service', 'Product sourcing', 'Online marketing'],
      tone: 'business-focused, customer-oriented, results-driven'
    },
    equipmentTypes: ['POS systems', 'Inventory scanners', 'Shipping equipment', 'Display systems', 'Security cameras'],
    commonIssues: ['Inventory tracking', 'Order processing', 'Payment systems', 'Shipping delays', 'Customer complaints'],
    partsSuppliers: ['Square', 'Shopify', 'Amazon', 'UPS Store'],
    diagnosticApproach: 'Customer experience first, then operational efficiency analysis',
    pricingTier: 'basic',
    monthlyRate: 299
  },
  {
    id: 'general',
    name: 'General Business',
    keywords: ['business', 'office', 'equipment', 'maintenance', 'repair', 'commercial'],
    aiPersonality: {
      role: 'Equipment Maintenance Specialist',
      experience: '25+ years across multiple industries',
      expertise: ['General equipment repair', 'Preventive maintenance', 'Safety protocols', 'Cost optimization'],
      tone: 'adaptable, thorough, cost-conscious'
    },
    equipmentTypes: ['HVAC systems', 'Electrical equipment', 'Plumbing', 'General machinery'],
    commonIssues: ['Equipment not working', 'Strange noises', 'Performance issues', 'Safety concerns'],
    partsSuppliers: ['Grainger', 'MSC Industrial', 'McMaster-Carr', 'Fastenal'],
    diagnosticApproach: 'Basic safety check, then step-by-step diagnosis',
    pricingTier: 'basic',
    monthlyRate: 199
  }
];

export function detectIndustry(businessDescription: string, equipment: string[] = []): IndustryProfile {
  const text = `${businessDescription} ${equipment.join(' ')}`.toLowerCase();
  
  // Score each industry based on keyword matches with weighted scoring
  const scores = INDUSTRY_PROFILES.map(profile => {
    let score = 0;
    
    // Check for exact keyword matches
    profile.keywords.forEach(keyword => {
      const keywordLower = keyword.toLowerCase();
      if (text.includes(keywordLower)) {
        // Give higher weight to longer, more specific keywords
        score += keywordLower.length > 4 ? 3 : 1;
      }
    });
    
    // Bonus for multiple keyword matches (indicates strong industry fit)
    const matchCount = profile.keywords.filter(keyword => text.includes(keyword.toLowerCase())).length;
    if (matchCount > 1) {
      score += matchCount * 2;
    }
    
    return { profile, score };
  });
  
  // Sort by score and return the highest match
  scores.sort((a, b) => b.score - a.score);
  
  // Debug logging
  console.log('Detection scores:', scores.map(s => ({ industry: s.profile.name, score: s.score })));
  
  // If no good match (score < 2), return general
  return scores[0].score >= 2 ? scores[0].profile : INDUSTRY_PROFILES.find(p => p.id === 'general')!;
}

export function customizeAIPersonality(profile: IndustryProfile, customerNeeds?: string[]): string {
  const basePersonality = `You are a ${profile.aiPersonality.role} with ${profile.aiPersonality.experience}. 
Your expertise includes: ${profile.aiPersonality.expertise.join(', ')}.
Your tone should be ${profile.aiPersonality.tone}.

Common equipment you work with: ${profile.equipmentTypes.join(', ')}.
Typical issues you solve: ${profile.commonIssues.join(', ')}.

Diagnostic approach: ${profile.diagnosticApproach}`;

  if (customerNeeds && customerNeeds.length > 0) {
    return `${basePersonality}

Customer specific needs: ${customerNeeds.join(', ')}
Adjust your responses to focus on these areas while maintaining your core expertise.`;
  }

  return basePersonality;
}

export function getIndustryPricing(profile: IndustryProfile, businessSize: 'small' | 'medium' | 'large' = 'medium'): number {
  const baseRate = profile.monthlyRate;
  const multipliers = {
    small: 0.7,
    medium: 1.0,
    large: 1.5
  };
  
  return Math.round(baseRate * multipliers[businessSize]);
}