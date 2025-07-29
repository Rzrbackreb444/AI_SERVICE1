import type { Express } from "express";

// Generate XML sitemap for Google Search Console
export function registerSitemapRoutes(app: Express) {
  // API route for sitemap (accessible via /api/sitemap.xml)
  app.get('/api/sitemap.xml', (req, res) => {
    const baseUrl = 'https://laundryiq.solutions';
    
    const pages = [
      { url: '/', priority: '1.0', changefreq: 'weekly' },
      { url: '/pricing', priority: '0.9', changefreq: 'monthly' },
      { url: '/service-guy-ai', priority: '0.9', changefreq: 'weekly' },
      { url: '/location-scout', priority: '0.8', changefreq: 'weekly' },
      { url: '/blog', priority: '0.8', changefreq: 'daily' },
      { url: '/magic-login', priority: '0.7', changefreq: 'monthly' },
      { url: '/instant-value', priority: '0.7', changefreq: 'monthly' },
      { url: '/quick-wins', priority: '0.7', changefreq: 'monthly' },
      { url: '/value-pricing', priority: '0.8', changefreq: 'monthly' },
      { url: '/startup-funding', priority: '0.6', changefreq: 'monthly' },
      { url: '/business-financing', priority: '0.6', changefreq: 'monthly' },
      { url: '/acquisitions', priority: '0.6', changefreq: 'monthly' },
      { url: '/calculator', priority: '0.7', changefreq: 'monthly' },
      { url: '/commercial-real-estate', priority: '0.5', changefreq: 'monthly' },
      { url: '/equipment-financing', priority: '0.6', changefreq: 'monthly' },
      { url: '/complete-pos', priority: '0.7', changefreq: 'weekly' },
      { url: '/wash-fold-pos', priority: '0.7', changefreq: 'weekly' },
      { url: '/business-intelligence', priority: '0.8', changefreq: 'weekly' },
      { url: '/industry-demos', priority: '0.6', changefreq: 'monthly' },
      { url: '/professional-dashboard', priority: '0.7', changefreq: 'weekly' },
      { url: '/premium-showcase', priority: '0.6', changefreq: 'monthly' },
      { url: '/bootstrap-strategy', priority: '0.5', changefreq: 'monthly' },
      { url: '/location-intelligence', priority: '0.7', changefreq: 'weekly' },
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>`).join('\n')}
</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  // API route for robots.txt (accessible via /api/robots.txt)
  app.get('/api/robots.txt', (req, res) => {
    const robotsTxt = `
User-agent: *
Allow: /

# Sitemap location
Sitemap: https://laundryiq.solutions/api/sitemap.xml

# LaundryIQ Blog Content
Allow: /blog/
Allow: /pricing
Allow: /service-guy-ai
Allow: /location-scout
Allow: /magic-login

# Disallow sensitive areas
Disallow: /admin/
Disallow: /api/
Disallow: /analytics/
Disallow: /dashboard/
Disallow: /revenue-dashboard

# Allow all images and assets
Allow: /images/
Allow: /assets/
Allow: /*.css
Allow: /*.js
Allow: /*.png
Allow: /*.jpg
Allow: /*.jpeg
Allow: /*.gif
Allow: /*.svg
Allow: /*.webp

# Crawl-delay for respectful crawling
Crawl-delay: 1
`.trim();

    res.set('Content-Type', 'text/plain');
    res.send(robotsTxt);
  });
}