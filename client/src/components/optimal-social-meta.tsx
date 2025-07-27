import { useEffect } from "react";

export interface OptimalSocialMetaProps {
  title: string;
  description: string;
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
    const currentDomain = window.location.hostname;
    const isCustomDomain = currentDomain === 'thelaundromatfinancialgroup.com';
    
    // Domain-specific defaults
    const defaultImage = isCustomDomain 
      ? 'https://thelaundromatfinancialgroup.com/assets/tlfg-social-share.jpg'
      : `${window.location.origin}/assets/platform-demo-share.jpg`;
    
    const siteName = isCustomDomain 
      ? "The Laundromat Financial Group" 
      : "TLFG Auto-Detecting AI Platform";
    
    const finalImage = image || defaultImage;
    const finalUrl = url || window.location.href;
    
    // Facebook Open Graph
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:image", finalImage, "property");
    setMetaTag("og:image:width", "1200", "property");
    setMetaTag("og:image:height", "630", "property");
    setMetaTag("og:image:alt", title, "property");
    setMetaTag("og:url", finalUrl, "property");
    setMetaTag("og:type", type, "property");
    setMetaTag("og:site_name", siteName, "property");
    setMetaTag("og:locale", "en_US", "property");
    
    // Twitter Card
    setMetaTag("twitter:card", "summary_large_image", "name");
    setMetaTag("twitter:title", title, "name");
    setMetaTag("twitter:description", description, "name");
    setMetaTag("twitter:image", finalImage, "name");
    setMetaTag("twitter:site", "@TLFGSolutions", "name");
    setMetaTag("twitter:creator", "@TLFGSolutions", "name");
    
    // LinkedIn specific
    setMetaTag("linkedin:owner", "", "name");
    
    // Additional Facebook optimization
    setMetaTag("fb:app_id", "YOUR_FACEBOOK_APP_ID", "property");
    
    // SEO basics
    setMetaTag("description", description);
    document.title = title;
    
  }, [title, description, image, url, type]);

  return null;
}

function setMetaTag(name: string, content: string, attribute: string = "name") {
  if (!content) return;
  
  let tag = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}