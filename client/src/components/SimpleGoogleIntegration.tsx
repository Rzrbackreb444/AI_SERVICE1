import { useEffect } from 'react';
import { useLocation } from 'wouter';

// Simple Google Analytics integration without Helmet dependency
export function SimpleGoogleAnalytics() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Check both uppercase and lowercase versions due to Replit case sensitivity
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.Vite_ga_measurement_id;
    
    console.log('Debug GA ID check:', {
      uppercase: import.meta.env.VITE_GA_MEASUREMENT_ID,
      lowercase: import.meta.env.Vite_ga_measurement_id,
      final: gaId,
      allViteVars: Object.keys(import.meta.env).filter(key => key.toLowerCase().includes('vite'))
    });
    
    if (!gaId) {
      console.warn('Google Analytics: No measurement ID provided. Set VITE_GA_MEASUREMENT_ID environment variable.');
      return;
    }
    
    console.log('Google Analytics initializing with ID:', gaId);

    // Add Google Analytics script to head
    if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${gaId}"]`)) {
      const script1 = document.createElement('script');
      script1.async = true;
      script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      document.head.appendChild(script1);

      const script2 = document.createElement('script');
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaId}');
      `;
      document.head.appendChild(script2);
    }
  }, []);

  // Track page changes
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.Vite_ga_measurement_id;
      if (gaId) {
        window.gtag('config', gaId, {
          page_path: location
        });
      }
    }
  }, [location]);

  return null;
}

// Simple Search Console verification
export function SimpleSearchConsole() {
  useEffect(() => {
    // Check both uppercase and lowercase versions due to Replit case sensitivity
    const verificationCode = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || import.meta.env.Vite_google_site_verification;
    
    if (!verificationCode) {
      console.warn('Google Search Console: No verification code provided. Set VITE_GOOGLE_SITE_VERIFICATION environment variable.');
      return;
    }

    // Add meta tag to head
    if (!document.querySelector('meta[name="google-site-verification"]')) {
      const meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      meta.content = verificationCode;
      document.head.appendChild(meta);
    }
  }, []);

  return null;
}

// Utility functions for custom event tracking
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

export function trackTrialSignup(planType: string) {
  trackEvent('trial_signup', 'engagement', planType);
}

export function trackDemo(demoType: string) {
  trackEvent('demo_request', 'engagement', demoType);
}

export function trackServiceUse(serviceName: string) {
  trackEvent('service_use', 'tool_usage', serviceName);
}