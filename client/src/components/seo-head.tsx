import { useEffect } from "react";
import { generateSEOMetaData, INDUSTRY_CONFIGS } from "@shared/white-label-config";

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
    
    // Dynamic domain detection for Facebook sharing
    const currentDomain = window.location.hostname;
    const isCustomDomain = currentDomain === 'thelaundromatfinancialgroup.com';
    const defaultImage = isCustomDomain 
      ? 'https://thelaundromatfinancialgroup.com/assets/social-share-custom.jpg'
      : `${window.location.origin}/assets/social-share-replit.jpg`;
    
    // Set Open Graph tags for Facebook
    updateMetaTag("og:title", customTitle || seoData.title, "property");
    updateMetaTag("og:description", customDescription || seoData.description, "property");
    updateMetaTag("og:type", "website", "property");
    updateMetaTag("og:url", customUrl || window.location.href, "property");
    updateMetaTag("og:site_name", isCustomDomain ? "The Laundromat Financial Group" : "TLFG Platform Demo", "property");
    updateMetaTag("og:image", customImage || defaultImage, "property");
    updateMetaTag("og:image:width", "1200", "property");
    updateMetaTag("og:image:height", "630", "property");
    updateMetaTag("og:image:alt", customTitle || seoData.title, "property");
    
    // Facebook App ID (if you have one)
    updateMetaTag("fb:app_id", "YOUR_FACEBOOK_APP_ID", "property");
    
    // Set Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", customTitle || seoData.title, "name");
    updateMetaTag("twitter:description", customDescription || seoData.description, "name");
    updateMetaTag("twitter:image", customImage || defaultImage, "name");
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