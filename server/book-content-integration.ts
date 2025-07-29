import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Extract key story elements from the book outline for content generation
export const BOOK_STORY_ELEMENTS = {
  // Early Life & Background
  earlyLife: {
    athletics: "Baseball, basketball, football, soccer - size defined me but sports were my outlet",
    education: "Arkansas Tech University business administration, roomed with childhood friends",
    family: "Kremers Laundry Equipment Company - learning commercial laundry industry",
    personality: "Smart all around, friends with everyone, competitive bond with Ted"
  },

  // The Stroke Event (December 3, 2018)
  strokeEvent: {
    moment: "The sudden pop in my head, collapse, confusion - life changed in an instant",
    diagnosis: "Massive hemorrhagic stroke, craniotomy, 50 staples, left-side paralysis",
    initial: "Doctors' warnings about limitations, the feeling that life was over",
    hospital: "Month-long ICU stay, morphine hallucinations, pureed food diet"
  },

  // Recovery Journey
  recovery: {
    wheelchair: "2.5 years in wheelchair, full-time dependency, bathroom autonomy battles",
    therapy: "Michael my unlikely savior, gait training, Bioness robotic walker",
    breakthrough: "First whispers of arm movement, ankle weakness, AFO use",
    techniques: "Mirror therapy - thinking movement into existence, negative pressure therapy",
    equipment: "Hemiplegia hand robot, baseball bat therapy, pushup attempts, AFO braces"
  },

  // Family & Motivation
  family: {
    son: "Nicholas Junior's arrival - new purpose, balancing fatherhood and recovery",
    wife: "Lisa's support and care, marriage dynamics during crisis",
    mission: "Building AI empire for my son - father's ultimate motivation",
    bookTitle: "The Affected Hand That Rocked the Cradle - powerful metaphor for disabled parenting"
  },

  // Business Evolution
  business: {
    background: "30+ years commercial laundry industry experience, family business roots",
    stroke: "Insurance abandonment led to self-directed recovery innovation",
    tiktok: "TikTok creator beta program, 1000+ followers, digital monetization",
    nonprofit: "StrokeLyfe Inc. for stroke survivors - financial aid, vehicle modifications",
    laundryiq: "AI platform born from industry knowledge + enhanced cognitive processing"
  },

  // Key Recovery Insights
  philosophy: {
    formula: "Take what stroke gives you + learn from therapists + experiment + combine + apply",
    progression: "From flinch to function - flinch to exhaustion to small movements to complexity",
    persistence: "A body in motion stays in motion - battling depression through movement",
    breakthrough: "Processing speed tripled post-stroke due to neuroplasticity"
  }
};

// Generate highly detailed, authentic blog posts using book content
export class BookIntegratedBlogger {
  
  static async generateStoryDrivenBlogPost(topic: any): Promise<any> {
    const relevantElements = this.selectRelevantStoryElements(topic);
    
    const prompt = `Write a deeply personal, comprehensive blog post about "${topic.title}" using authentic details from Nick Kremers' recovery story.

AUTHENTIC STORY DETAILS TO INCORPORATE:
${relevantElements}

WRITING REQUIREMENTS:
- 2500+ words of compelling, authentic content
- Target keywords: ${topic.targetKeywords.join(", ")}
- Use first-person narrative with specific details from Nick's journey
- Include exact details: December 3, 2018 stroke, 50 staples, 2.5 years wheelchair
- Reference specific equipment: Bioness, AFO braces, hemiplegia hand robot
- Mention family: Nicholas Jr., Lisa, commercial laundry background
- Include medical specifics: hemorrhagic stroke, craniotomy, left-side paralysis
- Reference business evolution: Kremers Laundry → TikTok → StrokeLyfe → LaundryIQ
- Use authentic personality: "The Stroked Out Sasquatch" brand
- Include recovery philosophy and specific techniques
- End with strong LaundryIQ connection and call-to-action

TONE: Authentic, inspiring, raw honesty about struggles, triumph over adversity
AUDIENCE: ${this.getTargetAudience(topic.category)}

Format as JSON:
{
  "title": "Compelling, SEO-optimized title with main keyword",
  "content": "Full blog post in HTML format with proper headings and story integration",
  "metaDescription": "Compelling 150-character description highlighting the authentic story",
  "keywords": ["primary", "secondary", "long-tail keywords including story elements"]
}`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_tokens: 4000
      });

      return JSON.parse(response.choices[0].message.content!);
    } catch (error) {
      console.error("Story-driven blog generation failed:", error);
      throw error;
    }
  }

  static selectRelevantStoryElements(topic: any): string {
    const category = topic.category;
    let elements = [];

    // Always include basic stroke facts
    elements.push(`STROKE EVENT: ${BOOK_STORY_ELEMENTS.strokeEvent.moment}`);
    elements.push(`MEDICAL: ${BOOK_STORY_ELEMENTS.strokeEvent.diagnosis}`);

    switch (category) {
      case 'recovery':
        elements.push(`RECOVERY JOURNEY: ${BOOK_STORY_ELEMENTS.recovery.wheelchair}`);
        elements.push(`THERAPY: ${BOOK_STORY_ELEMENTS.recovery.therapy}`);
        elements.push(`TECHNIQUES: ${BOOK_STORY_ELEMENTS.recovery.techniques}`);
        elements.push(`EQUIPMENT: ${BOOK_STORY_ELEMENTS.recovery.equipment}`);
        elements.push(`PHILOSOPHY: ${BOOK_STORY_ELEMENTS.philosophy.formula}`);
        break;
        
      case 'business':
        elements.push(`BACKGROUND: ${BOOK_STORY_ELEMENTS.business.background}`);
        elements.push(`EVOLUTION: ${BOOK_STORY_ELEMENTS.business.stroke}`);
        elements.push(`INNOVATION: ${BOOK_STORY_ELEMENTS.business.laundryiq}`);
        elements.push(`NONPROFIT: ${BOOK_STORY_ELEMENTS.business.nonprofit}`);
        break;
        
      case 'founder-story':
        elements.push(`EARLY LIFE: ${BOOK_STORY_ELEMENTS.earlyLife.athletics}`);
        elements.push(`FAMILY BUSINESS: ${BOOK_STORY_ELEMENTS.earlyLife.family}`);
        elements.push(`TRANSFORMATION: ${BOOK_STORY_ELEMENTS.philosophy.breakthrough}`);
        elements.push(`MISSION: ${BOOK_STORY_ELEMENTS.family.mission}`);
        break;
        
      case 'inspiration':
        elements.push(`FAMILY: ${BOOK_STORY_ELEMENTS.family.son}`);
        elements.push(`TIKTOK SUCCESS: ${BOOK_STORY_ELEMENTS.business.tiktok}`);
        elements.push(`PERSISTENCE: ${BOOK_STORY_ELEMENTS.philosophy.persistence}`);
        break;

      case 'technology':
        elements.push(`COGNITIVE ENHANCEMENT: ${BOOK_STORY_ELEMENTS.philosophy.breakthrough}`);
        elements.push(`INDUSTRY KNOWLEDGE: ${BOOK_STORY_ELEMENTS.business.background}`);
        elements.push(`AI PLATFORM: ${BOOK_STORY_ELEMENTS.business.laundryiq}`);
        break;
    }

    return elements.join('\n');
  }

  static getTargetAudience(category: string): string {
    switch (category) {
      case 'recovery': return 'Stroke survivors, caregivers, medical professionals, rehabilitation specialists';
      case 'business': return 'Entrepreneurs, laundromat owners, bootstrap founders, commercial laundry industry';
      case 'founder-story': return 'Startup founders, disability advocates, entrepreneurship community, media';
      case 'inspiration': return 'Stroke survivors, disability community, parents, motivational content consumers';
      case 'technology': return 'AI enthusiasts, commercial laundry operators, technology adopters, industry professionals';
      default: return 'General audience interested in recovery and entrepreneurship stories';
    }
  }
}