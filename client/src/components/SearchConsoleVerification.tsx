import { Helmet } from 'react-helmet-async';

interface SearchConsoleVerificationProps {
  verificationCode?: string;
}

export function SearchConsoleVerification({ verificationCode }: SearchConsoleVerificationProps) {
  // Use environment variable if no code provided
  const code = verificationCode || import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;

  if (!code) {
    console.warn('Google Search Console: No verification code provided. Set VITE_GOOGLE_SITE_VERIFICATION environment variable.');
    return null;
  }

  return (
    <Helmet>
      <meta name="google-site-verification" content={code} />
    </Helmet>
  );
}

// Structured data for better Search Console indexing
export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://laundryiq.solutions/#organization",
        "name": "LaundryIQ",
        "alternateName": "The Laundromat Financial Group",
        "description": "THE definitive all-in-one commercial laundry business solution. Complete POS, AI-powered diagnostics, equipment monitoring, and business intelligence.",
        "url": "https://laundryiq.solutions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://laundryiq.solutions/brainwash-logo.png",
          "width": 300,
          "height": 300
        },
        "sameAs": [
          "https://www.facebook.com/groups/1757789454825433",
          "https://www.linkedin.com/company/laundryiq"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-479-883-4314",
          "contactType": "Customer Service",
          "email": "thelaundromatfb@gmail.com"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://laundryiq.solutions/#website",
        "url": "https://laundryiq.solutions",
        "name": "LaundryIQ - Complete Commercial Laundry Operations Platform",
        "description": "AI-powered laundromat management platform with equipment diagnostics, business intelligence, and comprehensive operations management.",
        "publisher": {
          "@id": "https://laundryiq.solutions/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://laundryiq.solutions/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "LaundryIQ Platform",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web Browser",
        "description": "Complete AI-powered commercial laundry management platform with equipment diagnostics, predictive maintenance, and business intelligence.",
        "offers": {
          "@type": "Offer",
          "price": "149",
          "priceCurrency": "USD",
          "priceValidUntil": "2025-12-31",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "ratingCount": "127",
          "bestRating": "5",
          "worstRating": "1"
        }
      }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}