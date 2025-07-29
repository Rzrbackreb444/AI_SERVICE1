# Quick Google Integration Setup - Direct Links

## 🔗 Direct Setup Links

### Google Search Console
**Setup Link**: [https://search.google.com/search-console/](https://search.google.com/search-console/)
1. Click "Add Property" → "URL prefix"
2. Enter: `https://laundryiq.solutions`
3. Choose "HTML tag" verification method
4. Copy the content value from the meta tag (the part after content=")
5. Add to Replit Secrets: `VITE_GOOGLE_SITE_VERIFICATION=your_verification_code`

### Google Analytics
**Setup Link**: [https://analytics.google.com/](https://analytics.google.com/)
1. Create new GA4 property for "LaundryIQ"
2. Set up for "Website"
3. Copy your Measurement ID (format: G-XXXXXXXXXX)
4. Add to Replit Secrets: `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

## ⚡ Quick Actions

### Add Environment Variables in Replit
**Secrets Link**: Go to your Replit project → Left sidebar → "Secrets" tab
Add these two secrets:
```
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GOOGLE_SITE_VERIFICATION=your_verification_code
```

### Submit Sitemap to Search Console
After verification, submit this sitemap URL:
```
https://laundryiq.solutions/api/sitemap.xml
```

## ✅ What's Already Done
- ✅ Analytics tracking code integrated
- ✅ Search Console verification ready
- ✅ XML sitemap generated at `/api/sitemap.xml`
- ✅ SEO-optimized robots.txt at `/api/robots.txt`
- ✅ Custom event tracking functions ready

## 🚀 Expected Timeline
- **5 minutes**: Add environment variables
- **10 minutes**: Complete Google property setup
- **24-48 hours**: Start seeing data in Analytics
- **1-2 weeks**: Full Search Console indexing

The integration is complete and ready - just need your Google credentials!