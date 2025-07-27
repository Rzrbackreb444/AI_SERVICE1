# Optimal Facebook Social Sharing Setup

## Overview
The platform is now configured for optimal Facebook sharing across both domains:
- **Replit Demo**: Shows platform technology and live demos
- **Custom Domain**: Shows business solutions and funding services

## Key Features

### 1. Dynamic Domain Detection
- Automatically detects if running on `thelaundromatfinancialgroup.com` vs Replit
- Customizes social sharing images, titles, and messaging accordingly

### 2. Facebook Open Graph Optimization
- **Title**: Optimized for each page type (platform demo vs business services)
- **Description**: Compelling copy that drives clicks and engagement
- **Images**: 1200x630 optimized images for each domain/page type
- **URL**: Canonical URLs for proper tracking
- **Site Name**: Domain-appropriate branding

### 3. Social Share Components
- `SocialShareButton`: Configurable sharing buttons for Facebook, Twitter, LinkedIn
- `OptimalSocialMeta`: Advanced meta tag management
- `social-share.ts`: Utility functions for generating share URLs

### 4. Pre-configured Share Configs
- Homepage: Revolutionary AI technology focus
- Industry Demos: Live demo and transformation focus
- White-Label Platform: Licensing and revenue opportunity focus
- Laundry Services: Business funding and solutions focus

## Implementation

### For Replit Demo Sharing:
```
Title: "Auto-Detecting AI Platform - Live Demo"
Description: "Watch AI instantly transform into industry experts. Try live demos!"
Image: Platform technology showcase
Hashtags: #AutoDetectingAI #PlatformDemo #TLFGTech
```

### For Custom Domain Sharing:
```
Title: "Commercial Laundry Funding & AI Solutions"
Description: "Expert funding solutions and revolutionary Service Guy AI"
Image: Professional business solutions showcase  
Hashtags: #LaundryFunding #CommercialLaundry #TLFGSolutions
```

## Usage

### Adding Social Sharing to Pages:
```tsx
import OptimalSocialMeta from "@/components/optimal-social-meta";

<OptimalSocialMeta
  title="Your Page Title"
  description="Compelling description"
  image="optional-custom-image.jpg"
  url="optional-custom-url"
/>
```

### Adding Share Buttons:
```tsx
import SocialShareButton from "@/components/social-share-button";
import { SOCIAL_SHARE_CONFIGS } from "@/utils/social-share";

<SocialShareButton 
  config={SOCIAL_SHARE_CONFIGS.industryDemos}
  platform="facebook"
/>
```

## Social Media Assets Needed

### For thelaundromatfinancialgroup.com:
- `/assets/tlfg-social-share.jpg` (1200x630) - Main business
- `/assets/white-label-social-share.jpg` (1200x630) - Platform licensing
- `/assets/industry-demos-social.jpg` (1200x630) - Industry demos

### For Replit Demo:
- `/assets/platform-demo-share.jpg` (1200x630) - Main platform
- `/assets/white-label-demo-share.jpg` (1200x630) - Demo licensing
- `/assets/industry-demos-share.jpg` (1200x630) - Demo features

## Facebook App Configuration
1. Create Facebook App at https://developers.facebook.com
2. Add App ID to `fb:app_id` meta tag in OptimalSocialMeta component
3. Submit app for review if using advanced features

## Testing
Use Facebook's Sharing Debugger: https://developers.facebook.com/tools/debug/
- Test both domains
- Verify images load correctly
- Check titles and descriptions display properly
- Clear cache when making updates

## Benefits
- **Higher Click Rates**: Optimized titles and descriptions
- **Better Visual Appeal**: Professional 1200x630 images
- **Domain-Specific Messaging**: Tailored for audience and purpose
- **Proper Attribution**: Correct site names and branding
- **SEO Benefits**: Rich meta data improves search results