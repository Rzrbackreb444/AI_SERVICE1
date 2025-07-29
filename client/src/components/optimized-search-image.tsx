import React from 'react';

interface OptimizedSearchImageProps {
  title?: string;
  subtitle?: string;
  features?: string[];
  ctaText?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
}

export default function OptimizedSearchImage({
  title = "LaundryIQ™",
  subtitle = "The Alpha & Omega of Laundry Software",
  features = [
    "AI Equipment Diagnostics",
    "Real-Time Monitoring", 
    "Predictive Maintenance",
    "Complete POS System",
    "Automated Marketing"
  ],
  ctaText = "3-Day Free Trial • No Credit Card Required",
  backgroundColor = "#1e40af",
  textColor = "#ffffff",
  accentColor = "#fbbf24"
}: OptimizedSearchImageProps) {
  
  // Generate SVG for social media sharing (1200x630 optimal)
  const svgContent = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <!-- Background Gradient -->
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${backgroundColor};stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1e3a8a;stop-opacity:1" />
        </linearGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="rgba(0,0,0,0.3)"/>
        </filter>
      </defs>
      
      <rect width="1200" height="630" fill="url(#bgGradient)"/>
      
      <!-- Main Title -->
      <text x="600" y="150" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="72" 
            font-weight="bold" 
            fill="${textColor}" 
            text-anchor="middle"
            filter="url(#shadow)">
        ${title}
      </text>
      
      <!-- Subtitle -->
      <text x="600" y="200" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="32" 
            font-weight="300" 
            fill="${accentColor}" 
            text-anchor="middle">
        ${subtitle}
      </text>
      
      <!-- Features List -->
      <g transform="translate(200, 260)">
        ${features.map((feature, index) => `
          <!-- Feature ${index + 1} -->
          <circle cx="15" cy="${index * 45 + 15}" r="6" fill="${accentColor}"/>
          <text x="35" y="${index * 45 + 22}" 
                font-family="Arial, Helvetica, sans-serif" 
                font-size="24" 
                font-weight="500" 
                fill="${textColor}">
            ${feature}
          </text>
        `).join('')}
      </g>
      
      <!-- Pricing Highlight -->
      <rect x="750" y="280" width="350" height="120" rx="15" fill="${accentColor}" opacity="0.9"/>
      <text x="925" y="320" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="28" 
            font-weight="bold" 
            fill="${backgroundColor}" 
            text-anchor="middle">
        $149/month
      </text>
      <text x="925" y="350" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="20" 
            font-weight="300" 
            fill="${backgroundColor}" 
            text-anchor="middle">
        vs Competitors' $1,821
      </text>
      <text x="925" y="380" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="18" 
            font-weight="bold" 
            fill="${backgroundColor}" 
            text-anchor="middle">
        91% Cost Savings!
      </text>
      
      <!-- Call to Action -->
      <rect x="300" y="520" width="600" height="60" rx="30" fill="${accentColor}"/>
      <text x="600" y="560" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="28" 
            font-weight="bold" 
            fill="${backgroundColor}" 
            text-anchor="middle">
        ${ctaText}
      </text>
      
      <!-- URL -->
      <text x="600" y="610" 
            font-family="Arial, Helvetica, sans-serif" 
            font-size="24" 
            font-weight="300" 
            fill="${textColor}" 
            text-anchor="middle"
            opacity="0.8">
        laundryiq.solutions
      </text>
    </svg>
  `;

  // Convert SVG to data URL for immediate use
  const svgDataUrl = `data:image/svg+xml;base64,${btoa(svgContent)}`;

  return (
    <div className="flex flex-col items-center space-y-4 p-6">
      <div className="w-full max-w-4xl">
        <img 
          src={svgDataUrl} 
          alt="LaundryIQ Social Media Preview" 
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-gray-900">
          Optimized Social Media Image (1200x630)
        </h3>
        <p className="text-sm text-gray-600">
          Perfect for Facebook, Twitter, LinkedIn sharing
        </p>
        
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => {
              const link = document.createElement('a');
              link.download = 'laundryiq-social-image.svg';
              link.href = svgDataUrl;
              link.click();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            Download SVG
          </button>
          
          <button
            onClick={() => {
              navigator.clipboard.writeText(svgDataUrl);
            }}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 text-sm"
          >
            Copy Data URL
          </button>
        </div>
      </div>
    </div>
  );
}

// Pre-configured social images for different use cases
export const SocialImageConfigs = {
  homepage: {
    title: "LaundryIQ™",
    subtitle: "The Alpha & Omega of Laundry Software",
    features: [
      "AI Equipment Diagnostics",
      "Real-Time Monitoring", 
      "Predictive Maintenance",
      "Complete POS System",
      "Automated Marketing"
    ],
    ctaText: "3-Day Free Trial • No Credit Card Required"
  },
  
  pricing: {
    title: "LaundryIQ™ Pricing",
    subtitle: "91% Cost Savings vs Competitors",
    features: [
      "$149/month vs $1,821/month",
      "All Features Included",
      "No Setup Fees",
      "Cancel Anytime",
      "3-Day Free Trial"
    ],
    ctaText: "Start Saving Today • Free Trial"
  },
  
  aiDemo: {
    title: "LaundryIQ™ AI Demo",
    subtitle: "See Equipment Diagnostics in Action",
    features: [
      "92% Diagnostic Accuracy",
      "Predict Failures 2-3 Weeks Early",
      "Save $3,000+ Per Service Call",
      "Real-Time Monitoring",
      "Automated Alerts"
    ],
    ctaText: "Watch Free Demo • No Registration Required"
  },
  
  facebookGroup: {
    title: "LaundryIQ™",
    subtitle: "Built BY Laundromat Owners FOR Laundromat Owners",
    features: [
      "30+ Years Industry Experience",
      "Complete Business Solution",
      "AI-Powered Intelligence",
      "Real Customer Results",
      "3-Day Free Trial"
    ],
    ctaText: "Join 65K+ Laundromat Owners • Try Free"
  }
};