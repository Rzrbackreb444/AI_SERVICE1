import { useEffect } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

interface GoogleAnalyticsProps {
  measurementId?: string;
}

export function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  useEffect(() => {
    // Use environment variable if no measurementId provided
    const gaId = measurementId || import.meta.env.VITE_GA_MEASUREMENT_ID;
    
    if (!gaId) {
      console.warn('Google Analytics: No measurement ID provided. Set VITE_GA_MEASUREMENT_ID environment variable.');
      return;
    }

    // Load Google Analytics script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script1);

    // Initialize gtag
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaId}', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    `;
    document.head.appendChild(script2);

    // Track page views for SPA
    const handleRouteChange = () => {
      if (window.gtag) {
        window.gtag('config', gaId, {
          page_title: document.title,
          page_location: window.location.href,
          page_path: window.location.pathname
        });
      }
    };

    // Listen for route changes
    window.addEventListener('popstate', handleRouteChange);
    
    // Track initial page view
    handleRouteChange();

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      // Cleanup scripts
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, [measurementId]);

  return null;
}

// Analytics event tracking functions
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

export function trackPageView(path: string, title?: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (gaId) {
      window.gtag('config', gaId, {
        page_title: title || document.title,
        page_location: window.location.origin + path,
        page_path: path
      });
    }
  }
}

export function trackConversion(conversionId: string, value?: number, currency: string = 'USD') {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: conversionId,
      value: value,
      currency: currency,
    });
  }
}

// Track LaundryIQ specific events
export function trackTrialSignup(planType: string) {
  trackEvent('trial_signup', 'engagement', planType);
}

export function trackDemo(demoType: string) {
  trackEvent('demo_request', 'engagement', demoType);
}

export function trackBlogRead(postTitle: string) {
  trackEvent('blog_read', 'content', postTitle);
}

export function trackServiceUse(serviceName: string) {
  trackEvent('service_use', 'tool_usage', serviceName);
}