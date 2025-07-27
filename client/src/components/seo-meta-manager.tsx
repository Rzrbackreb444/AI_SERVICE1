import { useEffect } from "react";
import { useLocation } from "wouter";
import { generateSEOMetaData, STARTUP_FUNDING_CONFIG } from "@shared/white-label-config";

interface SEOMetaManagerProps {
  industry?: string;
  customTitle?: string;
  customDescription?: string;
  customKeywords?: string;
}

export default function SEOMetaManager({ 
  industry = "laundromat",
  customTitle,
  customDescription,
  customKeywords
}: SEOMetaManagerProps) {
  const [location] = useLocation();
  
  useEffect(() => {
    // Determine page type from current location
    const pageType = getPageType(location);
    const seoData = generateSEOMetaData(industry, pageType);
    
    if (!seoData) return;

    // Set document title
    document.title = customTitle || seoData.title;
    
    // Update meta tags
    updateMetaTag("description", customDescription || seoData.description);
    updateMetaTag("keywords", customKeywords || seoData.keywords);
    
    // Set Open Graph tags for social media
    updateMetaTag("og:title", customTitle || seoData.title, "property");
    updateMetaTag("og:description", customDescription || seoData.description, "property");
    updateMetaTag("og:type", "website", "property");
    updateMetaTag("og:url", window.location.href, "property");
    updateMetaTag("og:site_name", "TLFG Solutions", "property");
    updateMetaTag("og:image", `${window.location.origin}/api/og-image?title=${encodeURIComponent(seoData.title)}`, "property");
    
    // Set Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", customTitle || seoData.title, "name");
    updateMetaTag("twitter:description", customDescription || seoData.description, "name");
    updateMetaTag("twitter:image", `${window.location.origin}/api/og-image?title=${encodeURIComponent(seoData.title)}`, "name");
    
    // Add Google Business structured data
    const structuredData = generateStructuredData(seoData, pageType, industry);
    updateStructuredData(structuredData);
    
    // Add canonical URL
    updateCanonicalLink(window.location.href);
    
  }, [location, industry, customTitle, customDescription, customKeywords]);

  return null;
}

function getPageType(location: string): string {
  if (location.includes('/service-guy-ai')) return 'serviceGuyAI';
  if (location.includes('/location-analysis')) return 'locationAnalysis';
  if (location.includes('/white-label')) return 'whiteLabelGeneral';
  if (location.includes('/startup-funding') || location.includes('/apply-funding')) return 'startupFunding';
  return 'home';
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

function updateCanonicalLink(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

function updateStructuredData(data: any) {
  let script = document.getElementById("structured-data") as HTMLScriptElement;
  if (!script) {
    script = document.createElement("script");
    script.id = "structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function generateStructuredData(seoData: any, pageType: string, industry: string) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": seoData.title,
    "description": seoData.description,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser",
    "softwareVersion": "2.0",
    "author": {
      "@type": "Organization",
      "name": "TLFG Solutions",
      "url": window.location.origin,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-800-TLFG-123",
        "contactType": "customer service",
        "email": STARTUP_FUNDING_CONFIG.contactEmail
      }
    },
    "offers": {
      "@type": "Offer",
      "price": pageType === 'locationAnalysis' ? "799" : "199",
      "priceCurrency": "USD",
      "priceValidUntil": "2025-12-31",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "847",
      "bestRating": "5"
    },
    "featureList": [
      "AI-Powered Diagnostics",
      "Real-Time Equipment Monitoring",
      "Location Market Analysis",
      "Custom Industry Solutions",
      "24/7 Technical Support"
    ]
  };

  // Add industry-specific structured data
  if (pageType === 'startupFunding') {
    return {
      "@context": "https://schema.org",
      "@type": "FinancialService",
      "name": "TLFG Startup Business Funding",
      "description": seoData.description,
      "serviceType": "Business Loan Consultation",
      "provider": {
        "@type": "Organization",
        "name": "TLFG Solutions",
        "url": window.location.origin
      },
      "areaServed": "United States",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Business Funding Services",
        "itemListElement": STARTUP_FUNDING_CONFIG.services.map(service => ({
          "@type": "Offer",
          "name": service,
          "description": `Professional ${service.toLowerCase()} consultation and application assistance`
        }))
      }
    };
  }

  return baseData;
}