import { useEffect } from "react";

interface OptimalSocialMetaProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function OptimalSocialMeta({
  title,
  description,
  image,
  url,
  type = "website"
}: OptimalSocialMetaProps) {
  useEffect(() => {
    const hostname = window.location.hostname;
    const isCustomDomain = hostname === 'thelaundromatfinancialgroup.com';
    
    // Default values based on domain
    const defaultTitle = isCustomDomain 
      ? "Commercial Laundry Funding & AI Solutions - TLFG"
      : "Revolutionary Auto-Detecting AI Platform - TLFG";
    
    const defaultDescription = isCustomDomain
      ? "Expert funding solutions up to $500K and revolutionary Service Guy AI for the commercial laundry industry. Three generations of expertise."
      : "Watch AI instantly transform into the perfect expert for any industry. Live demos and white-label licensing available.";
    
    const defaultImage = isCustomDomain
      ? `${window.location.origin}/social-images/tlfg-facebook-optimized.svg`
      : `${window.location.origin}/social-images/tlfg-social-card.svg`;
    
    const defaultUrl = window.location.href;
    
    // Update meta tags
    const metaTags = [
      // Basic meta tags
      { property: "og:title", content: title || defaultTitle },
      { property: "og:description", content: description || defaultDescription },
      { property: "og:image", content: image || defaultImage },
      { property: "og:url", content: url || defaultUrl },
      { property: "og:type", content: type },
      { property: "og:site_name", content: isCustomDomain ? "The Laundromat Financial Group" : "TLFG Auto-Detecting AI Platform" },
      
      // Facebook specific
      { property: "fb:app_id", content: "your-facebook-app-id" },
      
      // Twitter/X specific
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title || defaultTitle },
      { name: "twitter:description", content: description || defaultDescription },
      { name: "twitter:image", content: image || defaultImage },
      
      // LinkedIn specific
      { property: "linkedin:owner", content: "tlfg-company-page" },
      
      // Additional social meta
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title || defaultTitle },
    ];
    
    // Remove existing meta tags and add new ones
    metaTags.forEach(({ property, name, content }) => {
      const selector = property ? `meta[property="${property}"]` : `meta[name="${name}"]`;
      const existingTag = document.querySelector(selector);
      
      if (existingTag) {
        existingTag.setAttribute('content', content);
      } else {
        const metaTag = document.createElement('meta');
        if (property) metaTag.setAttribute('property', property);
        if (name) metaTag.setAttribute('name', name);
        metaTag.setAttribute('content', content);
        document.head.appendChild(metaTag);
      }
    });
    
    // Update page title
    document.title = title || defaultTitle;
    
  }, [title, description, image, url, type]);

  return null;
}