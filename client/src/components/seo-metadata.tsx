import { useEffect } from 'react';

interface SEOMetadataProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  twitterCard?: string;
  structuredData?: object;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export default function SEOMetadata({
  title,
  description,
  keywords = "LaundryIQ, commercial laundry software, laundromat POS, AI diagnostics, equipment monitoring, laundry business management",
  canonicalUrl,
  ogType = "website",
  ogImage = "https://laundryiq.solutions/og-image.jpg",
  twitterCard = "summary_large_image",
  structuredData,
  author = "LaundryIQ Solutions",
  publishedTime,
  modifiedTime
}: SEOMetadataProps) {
  
  useEffect(() => {
    // Set document title
    document.title = title;
    
    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property?: boolean) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic SEO meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    if (author) updateMetaTag('author', author);
    updateMetaTag('robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0');
    
    // Open Graph meta tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('og:url', canonicalUrl || window.location.href, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:image:width', '1200', true);
    updateMetaTag('og:image:height', '630', true);
    updateMetaTag('og:site_name', 'LaundryIQ™ - The Alpha and Omega of Laundry Software', true);
    updateMetaTag('og:locale', 'en_US', true);
    
    // Twitter Card meta tags
    updateMetaTag('twitter:card', twitterCard);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);
    updateMetaTag('twitter:site', '@LaundryIQ');
    updateMetaTag('twitter:creator', '@LaundryIQ');
    
    // Article meta tags (if applicable)
    if (publishedTime) updateMetaTag('article:published_time', publishedTime, true);
    if (modifiedTime) updateMetaTag('article:modified_time', modifiedTime, true);
    updateMetaTag('article:author', author, true);
    
    // Additional SEO meta tags
    updateMetaTag('theme-color', '#3b82f6');
    updateMetaTag('application-name', 'LaundryIQ™');
    updateMetaTag('apple-mobile-web-app-title', 'LaundryIQ™');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'default');
    updateMetaTag('format-detection', 'telephone=no');
    
    // Canonical URL
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }
    
    // Structured Data (JSON-LD)
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
    
  }, [title, description, keywords, canonicalUrl, ogType, ogImage, twitterCard, structuredData, author, publishedTime, modifiedTime]);

  return null;
}

// Predefined structured data schemas
export const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "LaundryIQ™",
  "description": "The Alpha and Omega of Laundry Software - Complete AI-powered business management platform for commercial laundry operations",
  "url": "https://laundryiq.solutions",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://laundryiq.solutions/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
});

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "LaundryIQ Solutions",
  "description": "Leading provider of AI-powered commercial laundry business management software",
  "url": "https://laundryiq.solutions",
  "logo": "https://laundryiq.solutions/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "thelaundromatfb@gmail.com",
    "contactType": "customer service"
  },
  "sameAs": [
    "https://facebook.com/laundryiq",
    "https://twitter.com/laundryiq",
    "https://linkedin.com/company/laundryiq"
  ]
});

export const generateSoftwareSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "LaundryIQ™",
  "description": "AI-powered commercial laundry business management platform with equipment monitoring, predictive maintenance, and automated operations",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "149",
    "priceCurrency": "USD",
    "priceValidUntil": "2025-12-31",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "247",
    "bestRating": "5",
    "worstRating": "1"
  }
});

export const generateArticleSchema = (title: string, description: string, publishedTime?: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": title,
  "description": description,
  "author": {
    "@type": "Organization",
    "name": "LaundryIQ Solutions"
  },
  "publisher": {
    "@type": "Organization",
    "name": "LaundryIQ Solutions",
    "logo": {
      "@type": "ImageObject",
      "url": "https://laundryiq.solutions/logo.png"
    }
  },
  "datePublished": publishedTime || new Date().toISOString(),
  "dateModified": new Date().toISOString(),
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": window.location.href
  }
});