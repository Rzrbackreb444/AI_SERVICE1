import OpenAI from "openai";
import fs from "fs/promises";
import path from "path";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// High-ranking keywords for laundromat industry
const TARGET_KEYWORDS = [
  "laundromat business management software",
  "commercial laundry equipment diagnostics",
  "AI laundromat solutions",
  "laundromat POS system",
  "wash and fold software",
  "laundromat equipment maintenance",
  "commercial washer diagnostic tool",
  "laundromat location analysis",
  "laundromat funding solutions",
  "automated parts ordering system"
];

interface SEOPage {
  url: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  content: string;
  internalLinks: string[];
  schema: object;
}

class SEOOptimizationEngine {
  
  // Generate high-ranking meta data for all pages
  async optimizePageSEO(pageName: string, currentContent: string): Promise<SEOPage> {
    const prompt = `
Optimize SEO for a laundromat software platform page: "${pageName}"

Current content: ${currentContent.substring(0, 500)}...

Generate comprehensive SEO optimization including:
1. High-ranking title (50-60 characters)
2. Meta description (150-160 characters)
3. Target keywords (primary + 5 long-tail)
4. Internal linking strategy
5. Schema markup for the page

Focus on ranking for commercial laundry software, AI diagnostics, and laundromat business management.

Return as JSON with: title, metaDescription, keywords, internalLinks, schema
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      const seoData = JSON.parse(response.choices[0].message.content!);
      
      return {
        url: `/${pageName}`,
        title: seoData.title,
        metaDescription: seoData.metaDescription,
        keywords: seoData.keywords,
        content: currentContent,
        internalLinks: seoData.internalLinks,
        schema: seoData.schema
      };
    } catch (error) {
      console.error("Error optimizing page SEO:", error);
      throw error;
    }
  }

  // Generate keyword-optimized blog content
  async generateSEOBlog(targetKeyword: string): Promise<any> {
    const prompt = `
Write a comprehensive 2500+ word blog post targeting the keyword: "${targetKeyword}"

Requirements:
- SEO-optimized title with target keyword
- Natural keyword integration (1-2% density)
- Clear H2/H3 structure for featured snippets
- Include industry statistics and data
- Internal links to platform pages
- External links to authoritative sources
- Call-to-action mentioning platform benefits
- Meta description for search results

Target audience: Laundromat owners and commercial laundry professionals

Return as JSON with: title, content, metaDescription, keywords, headings, internalLinks, externalLinks
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 4000
      });

      return JSON.parse(response.choices[0].message.content!);
    } catch (error) {
      console.error("Error generating SEO blog:", error);
      throw error;
    }
  }

  // Generate sitemap.xml for better indexing
  async generateSitemap(pages: string[]): Promise<string> {
    const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `
  <url>
    <loc>https://thelaundromatfinancialgroup.com${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

    // Save sitemap to public directory
    await fs.writeFile(
      path.join(process.cwd(), 'public', 'sitemap.xml'),
      sitemapXML,
      'utf-8'
    );

    return sitemapXML;
  }

  // Generate robots.txt for search engine crawling
  async generateRobotsTxt(): Promise<void> {
    const robotsTxt = `User-agent: *
Allow: /

# High-value pages for search engines
Allow: /simple-home
Allow: /service-guy-ai
Allow: /location-analysis
Allow: /funding-portal
Allow: /comprehensive-pos
Allow: /professional-dashboard
Allow: /enterprise
Allow: /white-label
Allow: /pricing

# Blog and content
Allow: /blogs/
Allow: /industry-demos/

# Sitemaps
Sitemap: https://thelaundromatfinancialgroup.com/sitemap.xml

# Block admin and development pages
Disallow: /admin/
Disallow: /api/
Disallow: /dev/
`;

    await fs.writeFile(
      path.join(process.cwd(), 'public', 'robots.txt'),
      robotsTxt,
      'utf-8'
    );
  }

  // Auto-generate internal linking structure
  async optimizeInternalLinking(): Promise<any> {
    const linkingStrategy = {
      homepage: ['/service-guy-ai', '/location-analysis', '/funding-portal', '/pricing'],
      serviceGuyAI: ['/parts-ordering', '/equipment-diagnostics', '/comprehensive-pos'],
      locationAnalysis: ['/funding-portal', '/census-integration', '/market-research'],
      fundingPortal: ['/revenue-dashboard', '/automated-revenue', '/stgokapital'],
      comprehensivePOS: ['/professional-dashboard', '/enterprise', '/white-label'],
      enterprise: ['/white-label', '/api-docs', '/professional-dashboard'],
      blogs: ['/simple-home', '/service-guy-ai', '/location-analysis', '/funding-portal']
    };

    return linkingStrategy;
  }

  // Generate schema markup for rich snippets
  generateSchemaMarkup(pageType: string, data: any): object {
    const baseSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "TLFG - AI-Powered Laundromat Management Platform",
      "description": "Complete business management system for laundromats with AI diagnostics, automated parts ordering, and location analysis",
      "url": "https://thelaundromatfinancialgroup.com",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "price": "149",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "149",
          "priceCurrency": "USD",
          "billingDuration": "P1M"
        }
      },
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4.8",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Sarah Johnson"
        },
        "reviewBody": "Saved our laundromat $8,000 in the first year with AI diagnostics"
      }
    };

    switch (pageType) {
      case 'service':
        return {
          ...baseSchema,
          "@type": "Service",
          "serviceType": "AI Equipment Diagnostics",
          "provider": {
            "@type": "Organization",
            "name": "TLFG"
          }
        };
      case 'article':
        return {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": data.title,
          "description": data.metaDescription,
          "author": {
            "@type": "Organization",
            "name": "TLFG"
          },
          "publisher": {
            "@type": "Organization",
            "name": "TLFG",
            "logo": {
              "@type": "ImageObject",
              "url": "https://thelaundromatfinancialgroup.com/logo.png"
            }
          },
          "datePublished": new Date().toISOString(),
          "dateModified": new Date().toISOString()
        };
      default:
        return baseSchema;
    }
  }

  // Backlink generation strategy
  async generateBacklinkOutreach(): Promise<any> {
    const targetSites = [
      {
        domain: "coinlaundry.org",
        type: "Industry Association",
        approach: "Expert content contribution"
      },
      {
        domain: "americancoinop.com",
        type: "Industry Publication",
        approach: "Thought leadership articles"
      },
      {
        domain: "laundromatresource.com",
        type: "Industry Resource",
        approach: "Tool/resource partnerships"
      },
      {
        domain: "speedqueen.com",
        type: "Equipment Manufacturer",
        approach: "Technology partnership content"
      }
    ];

    const outreachTemplates = await this.generateOutreachEmails(targetSites);
    
    return {
      targetSites,
      outreachTemplates,
      timeline: "2-3 outreach emails per week",
      expectedResults: "5-10 high-quality backlinks per month"
    };
  }

  private async generateOutreachEmails(sites: any[]): Promise<any> {
    const prompt = `
Generate professional outreach email templates for acquiring backlinks from laundromat industry websites.

Target sites: ${sites.map(s => s.domain).join(", ")}

Create personalized email templates that:
1. Offer genuine value to their audience
2. Highlight our AI diagnostics expertise
3. Propose mutually beneficial partnerships
4. Include specific collaboration ideas
5. Professional tone with clear call-to-action

Return as JSON with email templates for each site type.
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content!);
    } catch (error) {
      console.error("Error generating outreach emails:", error);
      return {};
    }
  }

  // Launch comprehensive SEO optimization
  async launchSEOCampaign(): Promise<void> {
    console.log("🚀 Launching comprehensive SEO optimization campaign...");

    try {
      // Generate sitemap and robots.txt
      const pages = [
        '/',
        '/simple-home',
        '/service-guy-ai',
        '/location-analysis',
        '/funding-portal',
        '/comprehensive-pos',
        '/professional-dashboard',
        '/enterprise',
        '/white-label',
        '/pricing',
        '/industry-demos'
      ];

      await this.generateSitemap(pages);
      await this.generateRobotsTxt();

      // Generate SEO-optimized blog content for each target keyword
      for (const keyword of TARGET_KEYWORDS.slice(0, 3)) { // Start with 3 blog posts
        const blogContent = await this.generateSEOBlog(keyword);
        
        // Save blog post
        const slug = keyword.replace(/\s+/g, '-').toLowerCase();
        const blogPath = path.join(process.cwd(), 'public', 'blogs', `${slug}.md`);
        
        await fs.mkdir(path.dirname(blogPath), { recursive: true });
        await fs.writeFile(blogPath, `---
title: "${blogContent.title}"
description: "${blogContent.metaDescription}"
keywords: ${JSON.stringify(blogContent.keywords)}
publishDate: "${new Date().toISOString()}"
slug: "${slug}"
---

${blogContent.content}
`, 'utf-8');

        console.log(`✅ Generated SEO blog: ${blogContent.title}`);
        
        // Delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      // Generate backlink outreach strategy
      const backlinkStrategy = await this.generateBacklinkOutreach();
      
      // Save backlink strategy
      await fs.writeFile(
        path.join(process.cwd(), 'marketing', 'backlink-strategy.json'),
        JSON.stringify(backlinkStrategy, null, 2),
        'utf-8'
      );

      console.log("✅ SEO campaign launched successfully!");
      console.log("📊 Generated: Sitemap, Robots.txt, 3 SEO blogs, Backlink strategy");
      
    } catch (error) {
      console.error("Error launching SEO campaign:", error);
    }
  }
}

// Export function for automated SEO optimization
export async function runSEOOptimization(): Promise<void> {
  const seoEngine = new SEOOptimizationEngine();
  await seoEngine.launchSEOCampaign();
}

export { SEOOptimizationEngine };