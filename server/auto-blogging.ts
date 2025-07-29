import OpenAI from "openai";
import fs from "fs/promises";
import path from "path";

// Initialize OpenAI client
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// SEO-focused blog topics for laundromat industry
const BLOG_TOPICS = [
  {
    keyword: "laundromat equipment financing",
    title: "Complete Guide to Laundromat Equipment Financing in 2025",
    targetKeywords: ["laundromat financing", "commercial laundry loans", "equipment financing"],
    internalLinks: ["/funding-portal", "/location-analysis", "/service-guy-ai"]
  },
  {
    keyword: "commercial laundry equipment maintenance",
    title: "Preventive Maintenance for Commercial Laundry Equipment: Save $8,000+ Annually",
    targetKeywords: ["laundry equipment maintenance", "washer repair", "dryer maintenance"],
    internalLinks: ["/service-guy-ai", "/parts-ordering", "/equipment-diagnostics"]
  },
  {
    keyword: "laundromat business plan 2025",
    title: "How to Write a Winning Laundromat Business Plan (2025 Template)",
    targetKeywords: ["laundromat business plan", "laundromat startup", "laundry business model"],
    internalLinks: ["/location-analysis", "/funding-portal", "/industry-demos"]
  },
  {
    keyword: "laundromat POS system features",
    title: "Essential POS System Features Every Laundromat Needs in 2025",
    targetKeywords: ["laundromat POS", "laundry software", "point of sale"],
    internalLinks: ["/simple-home", "/enterprise", "/pricing"]
  },
  {
    keyword: "commercial washer troubleshooting",
    title: "Commercial Washer Troubleshooting Guide: Fix Common Issues Fast",
    targetKeywords: ["washer troubleshooting", "commercial laundry repair", "equipment problems"],
    internalLinks: ["/service-guy-ai", "/parts-ordering", "/equipment-diagnostics"]
  },
  {
    keyword: "laundromat location analysis",
    title: "How to Choose the Perfect Laundromat Location: Data-Driven Analysis",
    targetKeywords: ["laundromat location", "site selection", "demographic analysis"],
    internalLinks: ["/location-analysis", "/census-integration", "/market-research"]
  },
  {
    keyword: "laundromat industry trends 2025",
    title: "Top 10 Laundromat Industry Trends Reshaping Business in 2025",
    targetKeywords: ["laundromat trends", "industry insights", "commercial laundry"],
    internalLinks: ["/industry-demos", "/enterprise", "/white-label"]
  },
  {
    keyword: "AI equipment diagnostics",
    title: "How AI Equipment Diagnostics Save Laundromat Owners Thousands",
    targetKeywords: ["AI diagnostics", "equipment monitoring", "predictive maintenance"],
    internalLinks: ["/service-guy-ai", "/automated-revenue", "/platform-demo"]
  }
];

// High-authority external sites for backlinking
const EXTERNAL_LINK_TARGETS = [
  "https://www.coinlaundry.org/",
  "https://www.laundryday.com/",
  "https://www.americancoinop.com/",
  "https://www.laundromatresource.com/",
  "https://www.speedqueen.com/",
  "https://www.continentalgirbau.com/",
  "https://www.sba.gov/",
  "https://www.census.gov/"
];

export class AutoBlogPublisher {
  private static blogPosts: BlogPost[] = [];

  // Generate and automatically publish blog post
  static async generateAndPublishPost(topic: any): Promise<BlogPost> {
    try {
      const blogPost = await AutoBloggingEngine.generateBlogPost(topic);
      await this.publishToFileSystem(blogPost);
      await this.updateSitemap(blogPost);
      this.blogPosts.push(blogPost);
      
      console.log(`✅ Auto-published: ${blogPost.title}`);
      return blogPost;
    } catch (error) {
      console.error("Auto-publishing failed:", error);
      throw error;
    }
  }

  // Actually write blog post to file system as HTML
  static async publishToFileSystem(post: BlogPost): Promise<void> {
    const htmlContent = this.generateHTMLPage(post);
    const filePath = `client/src/pages/blog/${post.slug}.tsx`;
    
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, htmlContent);
    
    console.log(`📝 Published to: ${filePath}`);
  }

  // Generate full HTML page for blog post
  static generateHTMLPage(post: BlogPost): string {
    return `import { Helmet } from 'react-helmet-async';

export default function ${post.slug.replace(/-/g, '')}() {
  return (
    <>
      <Helmet>
        <title>${post.title} | LaundryIQ</title>
        <meta name="description" content="${post.metaDescription}" />
        <meta property="og:title" content="${post.title}" />
        <meta property="og:description" content="${post.metaDescription}" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">${post.title}</h1>
              <div className="text-gray-600 mb-4">
                Published on ${post.publishDate} | SEO Score: ${post.seoScore}%
              </div>
            </header>
            
            <div className="prose prose-lg max-w-none">
              ${post.content}
            </div>
            
            <footer className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                Want to revolutionize your laundromat operations? 
                <a href="/simple-home" className="text-blue-600 hover:underline ml-1">
                  Try LaundryIQ free for 3 days
                </a>
              </p>
            </footer>
          </article>
        </div>
      </div>
    </>
  );
}`;
  }

  // Update sitemap with new blog post
  static async updateSitemap(post: BlogPost): Promise<void> {
    const sitemapPath = 'public/sitemap.xml';
    let sitemap = '';
    
    try {
      sitemap = await fs.readFile(sitemapPath, 'utf-8');
    } catch {
      sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`;
    }
    
    const newUrl = `
  <url>
    <loc>https://laundryiq.solutions/blog/${post.slug}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    
    const updatedSitemap = sitemap.replace('</urlset>', newUrl + '\n</urlset>');
    await fs.writeFile(sitemapPath, updatedSitemap);
  }

  // Schedule automatic publishing
  static scheduleAutoPublishing(postsPerWeek: number = 3): void {
    const interval = Math.floor((7 * 24 * 60 * 60 * 1000) / postsPerWeek); // milliseconds between posts
    
    setInterval(async () => {
      const randomTopic = BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)];
      try {
        await this.generateAndPublishPost(randomTopic);
        console.log(`🤖 Auto-published scheduled post: ${randomTopic.title}`);
      } catch (error) {
        console.error("Scheduled publishing failed:", error);
      }
    }, interval);
    
    console.log(`📅 Auto-publishing scheduled: ${postsPerWeek} posts per week`);
  }

interface BlogPost {
  title: string;
  content: string;
  metaDescription: string;
  keywords: string[];
  slug: string;
  publishDate: string;
  status: 'draft' | 'published';
  seoScore: number;
  internalLinks: string[];
  externalLinks: string[];
  keywords: string[];
  slug: string;
  publishDate: string;
  internalLinks: string[];
  externalLinks: string[];
}

class AutoBloggingEngine {
  private async generateBlogPost(topic: typeof BLOG_TOPICS[0]): Promise<BlogPost> {
    const prompt = `
Write a comprehensive, SEO-optimized blog post about "${topic.title}".

Requirements:
- 2000+ words of high-quality, informative content
- Target keywords: ${topic.targetKeywords.join(", ")}
- Include practical tips, industry insights, and actionable advice
- Write for laundromat owners and industry professionals
- Use clear headings (H2, H3) for SEO structure
- Include data, statistics, and expert insights where relevant
- Naturally incorporate target keywords without stuffing
- End with a strong call-to-action mentioning TLFG services

Format as JSON with these fields:
{
  "title": "SEO-optimized title",
  "content": "Full blog post content in markdown",
  "metaDescription": "150-character meta description",
  "keywords": ["primary", "secondary", "long-tail keywords"],
  "sections": ["Section 1", "Section 2", "etc"]
}

Focus on providing genuine value and establishing expertise in the commercial laundry industry.
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 4000
      });

      const blogData = JSON.parse(response.choices[0].message.content!);
      
      // Generate slug from title
      const slug = blogData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();

      // Add strategic internal and external links
      const enhancedContent = this.addLinksToContent(
        blogData.content,
        topic.internalLinks,
        EXTERNAL_LINK_TARGETS
      );

      return {
        title: blogData.title,
        content: enhancedContent,
        metaDescription: blogData.metaDescription,
        keywords: blogData.keywords,
        slug,
        publishDate: new Date().toISOString(),
        internalLinks: topic.internalLinks,
        externalLinks: EXTERNAL_LINK_TARGETS.slice(0, 3) // Include 3 external links
      };
    } catch (error) {
      console.error("Error generating blog post:", error);
      throw error;
    }
  }

  private addLinksToContent(content: string, internalLinks: string[], externalLinks: string[]): string {
    let enhancedContent = content;

    // Add internal links strategically
    const internalLinkTexts = [
      { text: "AI-powered diagnostics", url: "/service-guy-ai" },
      { text: "location analysis", url: "/location-analysis" },
      { text: "funding solutions", url: "/funding-portal" },
      { text: "parts ordering system", url: "/parts-ordering" },
      { text: "equipment diagnostics", url: "/equipment-diagnostics" },
      { text: "enterprise solutions", url: "/enterprise" }
    ];

    // Add external links for authority
    const externalLinkTexts = [
      { text: "Coin Laundry Association", url: "https://www.coinlaundry.org/" },
      { text: "American Coin-Op", url: "https://www.americancoinop.com/" },
      { text: "SBA funding guidelines", url: "https://www.sba.gov/" }
    ];

    // Inject internal links
    internalLinkTexts.forEach(link => {
      const regex = new RegExp(`\\b${link.text}\\b`, 'i');
      if (regex.test(enhancedContent) && !enhancedContent.includes(`[${link.text}]`)) {
        enhancedContent = enhancedContent.replace(regex, `[${link.text}](${link.url})`);
      }
    });

    // Inject external links
    externalLinkTexts.forEach(link => {
      const regex = new RegExp(`\\b${link.text}\\b`, 'i');
      if (regex.test(enhancedContent) && !enhancedContent.includes(`[${link.text}]`)) {
        enhancedContent = enhancedContent.replace(regex, `[${link.text}](${link.url})`);
      }
    });

    return enhancedContent;
  }

  public async generateDailyBlog(): Promise<BlogPost> {
    // Select random topic for variety
    const randomTopic = BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)];
    return await this.generateBlogPost(randomTopic);
  }

  public async saveBlogPost(post: BlogPost): Promise<void> {
    const blogDir = path.join(process.cwd(), 'public', 'blogs');
    
    // Ensure directory exists
    await fs.mkdir(blogDir, { recursive: true });

    // Save as markdown file
    const filename = `${post.slug}.md`;
    const filepath = path.join(blogDir, filename);

    const frontMatter = `---
title: "${post.title}"
description: "${post.metaDescription}"
keywords: ${JSON.stringify(post.keywords)}
publishDate: "${post.publishDate}"
slug: "${post.slug}"
internalLinks: ${JSON.stringify(post.internalLinks)}
externalLinks: ${JSON.stringify(post.externalLinks)}
---

${post.content}
`;

    await fs.writeFile(filepath, frontMatter, 'utf-8');
    console.log(`Blog post saved: ${filename}`);
  }

  public async generateBacklinks(): Promise<void> {
    // Generate outreach email templates for backlink acquisition
    const backlinkPrompt = `
Generate professional outreach email templates for acquiring backlinks from laundromat industry websites.

Include templates for:
1. Guest posting offers
2. Resource page inclusion requests
3. Industry collaboration proposals
4. Expert interview requests

Format as JSON with template names and email content.
Make emails personal, value-focused, and industry-specific.
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [{ role: "user", content: backlinkPrompt }],
        response_format: { type: "json_object" }
      });

      const templates = JSON.parse(response.choices[0].message.content!);
      
      // Save backlink templates
      const templatesDir = path.join(process.cwd(), 'marketing');
      await fs.mkdir(templatesDir, { recursive: true });
      
      await fs.writeFile(
        path.join(templatesDir, 'backlink-templates.json'),
        JSON.stringify(templates, null, 2),
        'utf-8'
      );

      console.log("Backlink outreach templates generated and saved");
    } catch (error) {
      console.error("Error generating backlink templates:", error);
    }
  }

  public async initializeContentCalendar(): Promise<void> {
    // Generate 30-day content calendar
    const calendar = BLOG_TOPICS.map((topic, index) => ({
      date: new Date(Date.now() + index * 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Every 3 days
      topic: topic.title,
      keywords: topic.targetKeywords,
      status: 'scheduled'
    }));

    const calendarDir = path.join(process.cwd(), 'marketing');
    await fs.mkdir(calendarDir, { recursive: true });
    
    await fs.writeFile(
      path.join(calendarDir, 'content-calendar.json'),
      JSON.stringify(calendar, null, 2),
      'utf-8'
    );

    console.log("30-day content calendar initialized");
  }
}

// Automated blog generation function
export async function runDailyBlogGeneration(): Promise<void> {
  const engine = new AutoBloggingEngine();
  
  try {
    console.log("Starting daily blog generation...");
    
    // Generate and save new blog post
    const post = await engine.generateDailyBlog();
    await engine.saveBlogPost(post);
    
    console.log(`Generated blog post: ${post.title}`);
    
    // Initialize systems on first run
    await engine.generateBacklinks();
    await engine.initializeContentCalendar();
    
  } catch (error) {
    console.error("Error in daily blog generation:", error);
  }
}

// Export the engine for manual use
export { AutoBloggingEngine };