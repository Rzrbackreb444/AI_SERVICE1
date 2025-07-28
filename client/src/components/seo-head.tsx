import { useEffect } from "react";
import { generateSEOMetaData, INDUSTRY_CONFIGS } from "@shared/white-label-config";
import { TLFG_SOCIAL_CONFIG } from "@/utils/social-meta-defaults";

interface SEOHeadProps {
  industry?: string;
  page?: string;
  customTitle?: string;
  customDescription?: string;
  customKeywords?: string;
  customImage?: string;
  customUrl?: string;
}

export default function SEOHead({ 
  industry = "laundromat", 
  page = "home",
  customTitle,
  customDescription,
  customKeywords,
  customImage,
  customUrl
}: SEOHeadProps) {
  
  useEffect(() => {
    const seoData = generateSEOMetaData(industry, page);
    const config = INDUSTRY_CONFIGS[industry];
    
    if (!seoData || !config) return;

    // Set title
    document.title = customTitle || seoData.title;
    
    // Set meta description
    updateMetaTag("description", customDescription || seoData.description);
    
    // Set meta keywords
    updateMetaTag("keywords", customKeywords || seoData.keywords);
    
    // Use optimized images: larger for social sharing, smaller SVG for search results
    const searchResultImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8IS0tIFdhc2hpbmcgbWFjaGluZSBpY29uIC0tPgogIDxyZWN0IHg9IjIwIiB5PSIzMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjMDU5NjY5IiByeD0iNCIvPgogIDxjaXJjbGUgY3g9IjQ1IiBjeT0iNTUiIHI9IjE1IiBmaWxsPSIjZmZmZmZmIi8+CiAgPGNpcmNsZSBjeD0iNDUiIGN5PSI1NSIgcj0iOCIgZmlsbD0iIzFhMzY1ZCIvPgogIDxjaXJjbGUgY3g9IjM1IiBjeT0iNDAiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz4KICA8Y2lyY2xlIGN4PSI1NSIgY3k9IjQwIiByPSIyIiBmaWxsPSIjZmZmZmZmIi8+CiAgCiAgPCEtLSBUZXh0IC0tPgogIDx0ZXh0IHg9IjgwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzFhMzY1ZCI+CiAgICBUSEUgTEFVTkRST01BVAogIDwvdGV4dD4KICA8dGV4dCB4PSI4MCIgeT0iNzUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxYTM2NWQiPgogICAgRklOQU5DSUFMIEdST1VQCiAgPC90ZXh0Pgo8L3N2Zz4=";
    const socialImage = TLFG_SOCIAL_CONFIG.getImageUrl();
    const currentDomain = window.location.hostname;
    const isCustomDomain = currentDomain === 'thelaundromatfinancialgroup.com';
    
    // Set Open Graph tags for Facebook
    updateMetaTag("og:title", customTitle || seoData.title, "property");
    updateMetaTag("og:description", customDescription || seoData.description, "property");
    updateMetaTag("og:type", "website", "property");
    updateMetaTag("og:url", customUrl || window.location.href, "property");
    updateMetaTag("og:site_name", isCustomDomain ? "The Laundromat Financial Group" : "TLFG Platform Demo", "property");
    updateMetaTag("og:image", customImage || socialImage, "property");
    updateMetaTag("og:image:width", "1200", "property");
    updateMetaTag("og:image:height", "630", "property");
    updateMetaTag("og:image:alt", customTitle || seoData.title, "property");
    
    // Facebook App ID (if you have one)
    updateMetaTag("fb:app_id", "YOUR_FACEBOOK_APP_ID", "property");
    
    // Set Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", customTitle || seoData.title, "name");
    updateMetaTag("twitter:description", customDescription || seoData.description, "name");
    updateMetaTag("twitter:image", customImage || socialImage, "name");
    
    // Set smaller image for search results (better performance)
    updateMetaTag("image", searchResultImage);
    updateMetaTag("twitter:site", "@TLFGSolutions", "name");
    
    // Industry-specific structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": customTitle || seoData.title,
      "description": customDescription || seoData.description,
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "price": "199",
        "priceCurrency": "USD",
        "priceValidUntil": "2025-12-31"
      },
      "provider": {
        "@type": "Organization",
        "name": "TLFG Solutions",
        "url": window.location.origin
      }
    };
    
    // Add structured data
    let structuredDataScript = document.getElementById("structured-data") as HTMLScriptElement;
    if (!structuredDataScript) {
      structuredDataScript = document.createElement("script");
      structuredDataScript.id = "structured-data";
      structuredDataScript.type = "application/ld+json";
      document.head.appendChild(structuredDataScript);
    }
    structuredDataScript.textContent = JSON.stringify(structuredData);
    
  }, [industry, page, customTitle, customDescription, customKeywords, customImage, customUrl]);

  return null;
}

function updateMetaTag(name: string, content: string, attribute: string = "name") {
  let tag = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}