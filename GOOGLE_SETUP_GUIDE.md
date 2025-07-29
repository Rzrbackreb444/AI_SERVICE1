# Google Search Console & Analytics Setup Guide

## Overview
Complete setup guide for integrating Google Search Console and Google Analytics with LaundryIQ platform.

## ✅ Files Created
- `/public/google-site-verification.html` - Verification file for Search Console
- `/public/robots.txt` - Search engine crawling instructions
- `/server/routes/sitemap.ts` - Dynamic XML sitemap generation
- `/client/src/components/GoogleAnalytics.tsx` - Analytics tracking component
- `/client/src/components/SearchConsoleVerification.tsx` - Search Console verification

## Step 1: Google Search Console Setup

### 1.1 Create Search Console Property
1. Visit [Google Search Console](https://search.google.com/search-console/)
2. Click "Add Property" → "URL prefix"
3. Enter: `https://laundryiq.solutions`
4. Click "Continue"

### 1.2 Domain Verification
Choose **HTML file method**:
1. Download the verification file (e.g., `google1234567890abcdef.html`)
2. Upload to `/public/` directory with exact filename
3. Test access: `https://laundryiq.solutions/google1234567890abcdef.html`
4. Click "Verify" in Search Console

### 1.3 Alternative: Meta Tag Verification
1. Copy the verification meta tag content
2. Set environment variable: `VITE_GOOGLE_SITE_VERIFICATION=your_verification_code`
3. The SearchConsoleVerification component will automatically add the meta tag

## Step 2: Google Analytics Setup

### 2.1 Create Analytics Property
1. Visit [Google Analytics](https://analytics.google.com/)
2. Create new account/property for LaundryIQ
3. Set up GA4 property for "Website"
4. Copy your Measurement ID (format: G-XXXXXXXXXX)

### 2.2 Add Analytics to Platform
1. Set environment variable: `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
2. The GoogleAnalytics component is already integrated in App.tsx
3. Automatic page view tracking for all routes
4. Custom event tracking available

## Step 3: Environment Variables Required

Add these to your Replit Secrets:

```
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GOOGLE_SITE_VERIFICATION=your_verification_code
```

## Step 4: Verify Integration

### 4.1 Test Search Console
- Access sitemap: `https://laundryiq.solutions/sitemap.xml`
- Access robots.txt: `https://laundryiq.solutions/robots.txt`
- Verify HTML file loads correctly

### 4.2 Test Analytics
- Check browser developer tools for gtag events
- Real-time reports in Google Analytics should show activity
- Page views should register automatically

## Step 5: Submit to Search Console

### 5.1 Submit Sitemap
1. In Search Console → Sitemaps
2. Add sitemap URL: `https://laundryiq.solutions/sitemap.xml`
3. Click "Submit"

### 5.2 Request Indexing
1. Use URL Inspection tool for key pages:
   - https://laundryiq.solutions/
   - https://laundryiq.solutions/pricing
   - https://laundryiq.solutions/service-guy-ai
   - https://laundryiq.solutions/blog
2. Click "Request Indexing" for each

## Custom Event Tracking Examples

The platform includes pre-built tracking for:

```javascript
// Trial signups
trackTrialSignup('starter'); // or 'professional', 'enterprise'

// Demo requests  
trackDemo('service-guy-ai');

// Blog engagement
trackBlogRead('Post Title');

// Service usage
trackServiceUse('location-scout');
```

## Structured Data Features

The platform automatically includes:
- Organization schema
- Website schema  
- SoftwareApplication schema
- Breadcrumb navigation
- Article schema for blog posts

## Monitoring & Analytics

### Key Metrics to Track:
1. **Organic Traffic Growth** - Search Console Performance
2. **Page Indexing Status** - Search Console Coverage
3. **User Behavior** - Analytics Behavior reports
4. **Conversion Tracking** - Analytics Goals/Events
5. **Technical Issues** - Search Console Core Web Vitals

### Expected Timeline:
- **Week 1**: Verification and basic setup
- **Week 2-4**: Initial indexing and crawling
- **Month 2-3**: Organic traffic growth begins
- **Month 6+**: Substantial organic presence

## Troubleshooting

### Search Console Not Verifying:
- Ensure verification file is in `/public/` directory
- Check file is accessible via direct URL
- Verify domain spelling matches exactly

### Analytics Not Tracking:
- Check VITE_GA_MEASUREMENT_ID is set correctly
- Verify browser dev tools show gtag events
- Ensure no ad blockers interfering

### Sitemap Issues:
- Test sitemap at `/sitemap.xml` loads properly
- Verify all URLs in sitemap are accessible
- Check for any 404 errors in Search Console

## Next Steps

1. Set up Google Ads account for conversion tracking
2. Connect Analytics to Search Console for enhanced data
3. Set up Google Tag Manager for advanced tracking
4. Configure enhanced ecommerce for subscription tracking
5. Implement Google Optimize for A/B testing

This integration provides comprehensive SEO foundation and detailed analytics for optimizing LaundryIQ's online presence and conversion performance.