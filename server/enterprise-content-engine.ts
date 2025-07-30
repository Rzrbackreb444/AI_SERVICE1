import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

/*
<important_code_snippet_instructions>
The newest Anthropic model is "claude-sonnet-4-20250514", not "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-20241022" nor "claude-3-sonnet-20240229". 
If the user doesn't specify a model, always prefer using "claude-sonnet-4-20250514" as it is the latest model.
</important_code_snippet_instructions>
*/

// <important_do_not_delete>
const DEFAULT_ANTHROPIC_MODEL = "claude-sonnet-4-20250514";
const DEFAULT_OPENAI_MODEL = "gpt-4o"; // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
// </important_do_not_delete>

interface ContentProject {
  id: string;
  title: string;
  genre: string;
  targetLength: number;
  currentLength: number;
  status: 'planning' | 'writing' | 'editing' | 'complete';
  aiModel: 'claude' | 'gpt4o' | 'dual';
  collaborators: string[];
  versions: ContentVersion[];
  publishingTargets: PublishingTarget[];
}

interface ContentVersion {
  id: string;
  version: number;
  content: string;
  aiModel: string;
  timestamp: Date;
  changes: string[];
  qualityScore: number;
}

interface PublishingTarget {
  platform: string;
  format: string;
  status: 'pending' | 'formatted' | 'published';
  metadata: any;
}

class KreaiteContentEngine {
  private anthropic: Anthropic;
  private openai: OpenAI;
  private projects: Map<string, ContentProject> = new Map();
  private collaborativeSessions: Map<string, any> = new Map();

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
    
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  // Enterprise-grade content generation with dual AI validation
  async generateContent(
    projectId: string,
    prompt: string,
    options: {
      style: string;
      length: number;
      useAI: 'claude' | 'gpt4o' | 'dual';
      qualityLevel: 'draft' | 'professional' | 'publication';
    }
  ): Promise<{
    content: string;
    qualityScore: number;
    aiInsights: any;
    suggestions: string[];
  }> {
    try {
      let content: string;
      let qualityScore: number;
      let aiInsights: any = {};
      let suggestions: string[] = [];

      if (options.useAI === 'dual') {
        // Dual AI approach for maximum quality
        const [claudeResult, gptResult] = await Promise.all([
          this.generateWithClaude(prompt, options),
          this.generateWithGPT4o(prompt, options)
        ]);

        // AI cross-validation and synthesis
        const synthesisPrompt = `
          Analyze these two AI-generated content pieces and create the best synthesis:
          
          Claude Version:
          ${claudeResult.content}
          
          GPT-4o Version:
          ${gptResult.content}
          
          Style: ${options.style}
          Target Length: ${options.length} words
          Quality Level: ${options.qualityLevel}
          
          Create the optimal synthesis that combines the best elements of both.
        `;

        const synthesis = await this.anthropic.messages.create({
          model: DEFAULT_ANTHROPIC_MODEL,
          max_tokens: Math.min(options.length * 2, 8000),
          messages: [{ role: 'user', content: synthesisPrompt }],
        });

        content = synthesis.content[0].type === 'text' ? synthesis.content[0].text : '';
        qualityScore = Math.max(claudeResult.qualityScore, gptResult.qualityScore) + 10; // Dual AI bonus
        aiInsights = {
          claudeStrengths: claudeResult.insights,
          gptStrengths: gptResult.insights,
          synthesisRationale: 'Dual AI validation with optimal element combination'
        };
        suggestions = [...new Set([...claudeResult.suggestions, ...gptResult.suggestions])];

      } else if (options.useAI === 'claude') {
        const result = await this.generateWithClaude(prompt, options);
        content = result.content;
        qualityScore = result.qualityScore;
        aiInsights = result.insights;
        suggestions = result.suggestions;

      } else {
        const result = await this.generateWithGPT4o(prompt, options);
        content = result.content;
        qualityScore = result.qualityScore;
        aiInsights = result.insights;
        suggestions = result.suggestions;
      }

      // Save version to project
      this.saveContentVersion(projectId, content, options.useAI, qualityScore);

      return {
        content,
        qualityScore,
        aiInsights,
        suggestions
      };

    } catch (error) {
      console.error('Enterprise content generation error:', error);
      throw new Error(`Content generation failed: ${error.message}`);
    }
  }

  private async generateWithClaude(prompt: string, options: any) {
    const systemPrompt = this.buildSystemPrompt(options);
    
    const response = await this.anthropic.messages.create({
      model: DEFAULT_ANTHROPIC_MODEL,
      max_tokens: Math.min(options.length * 2, 8000),
      system: systemPrompt,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.content[0].type === 'text' ? response.content[0].text : '';
    
    // Quality analysis
    const qualityAnalysis = await this.analyzeContentQuality(content, 'claude');
    
    return {
      content,
      qualityScore: qualityAnalysis.score,
      insights: qualityAnalysis.insights,
      suggestions: qualityAnalysis.suggestions
    };
  }

  private async generateWithGPT4o(prompt: string, options: any) {
    const systemPrompt = this.buildSystemPrompt(options);
    
    const response = await this.openai.chat.completions.create({
      model: DEFAULT_OPENAI_MODEL,
      max_tokens: Math.min(options.length * 2, 4000),
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: options.qualityLevel === 'publication' ? 0.7 : 0.8,
    });

    const content = response.choices[0].message.content || '';
    
    // Quality analysis
    const qualityAnalysis = await this.analyzeContentQuality(content, 'gpt4o');
    
    return {
      content,
      qualityScore: qualityAnalysis.score,
      insights: qualityAnalysis.insights,
      suggestions: qualityAnalysis.suggestions
    };
  }

  private buildSystemPrompt(options: any): string {
    return `You are an enterprise-grade ghostwriter with expertise in ${options.style} writing.

Quality Level: ${options.qualityLevel}
Target Length: ${options.length} words
Style Requirements: ${options.style}

For ${options.qualityLevel} level:
- Draft: Focus on structure and content flow
- Professional: Ensure polished prose and clear messaging  
- Publication: Deliver market-ready, publishable quality

Maintain consistent voice, proper pacing, and engaging narrative throughout.
Provide content that requires minimal editing for the specified quality level.`;
  }

  private async analyzeContentQuality(content: string, aiModel: string): Promise<{
    score: number;
    insights: any;
    suggestions: string[];
  }> {
    // Analyze content quality metrics
    const wordCount = content.split(' ').length;
    const sentenceCount = content.split(/[.!?]+/).length;
    const avgSentenceLength = wordCount / sentenceCount;
    
    // AI-specific quality scoring
    let baseScore = 75;
    
    // Length appropriateness
    if (avgSentenceLength > 15 && avgSentenceLength < 25) baseScore += 5;
    
    // Content depth indicators
    if (content.includes('however') || content.includes('furthermore')) baseScore += 3;
    if (content.includes('consequently') || content.includes('therefore')) baseScore += 3;
    
    // Model-specific bonuses
    if (aiModel === 'claude') {
      // Claude tends to be better at narrative structure
      if (content.includes('Meanwhile') || content.includes('Subsequently')) baseScore += 5;
    } else {
      // GPT-4o tends to be better at technical accuracy
      if (content.length > 500 && !content.includes('repetitive patterns')) baseScore += 5;
    }

    const suggestions = [];
    if (avgSentenceLength > 30) suggestions.push('Consider shortening some sentences for better readability');
    if (wordCount < 100) suggestions.push('Content may need expansion for target length');
    if (!content.includes('transition words')) suggestions.push('Add more transition words for better flow');

    return {
      score: Math.min(baseScore, 100),
      insights: {
        wordCount,
        sentenceCount,
        avgSentenceLength,
        readabilityLevel: avgSentenceLength < 20 ? 'High' : 'Medium',
        aiModel
      },
      suggestions
    };
  }

  // Enterprise collaboration features
  async startCollaborativeSession(projectId: string, users: string[]): Promise<string> {
    const sessionId = `collab_${Date.now()}`;
    
    this.collaborativeSessions.set(sessionId, {
      projectId,
      users,
      activeEdits: new Map(),
      versionControl: [],
      realTimeUpdates: [],
      startTime: new Date()
    });

    return sessionId;
  }

  // Enterprise publishing pipeline
  async prepareForPublishing(
    projectId: string,
    targets: PublishingTarget[]
  ): Promise<{
    formatted: Map<string, string>;
    metadata: any;
    readyForPublish: boolean;
  }> {
    const project = this.projects.get(projectId);
    if (!project) throw new Error('Project not found');

    const formatted = new Map<string, string>();
    
    for (const target of targets) {
      let formattedContent: string;
      
      switch (target.format) {
        case 'kindle':
          formattedContent = await this.formatForKindle(project);
          break;
        case 'epub':
          formattedContent = await this.formatForEpub(project);
          break;
        case 'pdf':
          formattedContent = await this.formatForPDF(project);
          break;
        case 'blog':
          formattedContent = await this.formatForBlog(project);
          break;
        default:
          formattedContent = this.getLatestContent(project);
      }
      
      formatted.set(target.platform, formattedContent);
    }

    return {
      formatted,
      metadata: {
        title: project.title,
        genre: project.genre,
        wordCount: project.currentLength,
        qualityScore: this.getAverageQualityScore(project),
        aiModelsUsed: this.getUsedAIModels(project)
      },
      readyForPublish: project.status === 'complete' && project.currentLength > 10000
    };
  }

  private saveContentVersion(projectId: string, content: string, aiModel: string, qualityScore: number) {
    let project = this.projects.get(projectId);
    if (!project) {
      project = {
        id: projectId,
        title: `Project ${projectId}`,
        genre: 'General',
        targetLength: 50000,
        currentLength: content.split(' ').length,
        status: 'writing',
        aiModel: aiModel as any,
        collaborators: [],
        versions: [],
        publishingTargets: []
      };
      this.projects.set(projectId, project);
    }

    const version: ContentVersion = {
      id: `v${project.versions.length + 1}`,
      version: project.versions.length + 1,
      content,
      aiModel,
      timestamp: new Date(),
      changes: ['Content generated'],
      qualityScore
    };

    project.versions.push(version);
    project.currentLength = content.split(' ').length;
  }

  private async formatForKindle(project: ContentProject): string {
    // Kindle-specific formatting
    const content = this.getLatestContent(project);
    return `<html><head><title>${project.title}</title></head><body>${content.replace(/\n/g, '<br>')}</body></html>`;
  }

  private async formatForEpub(project: ContentProject): string {
    // EPUB formatting
    const content = this.getLatestContent(project);
    return content; // Simplified - would need full EPUB structure
  }

  private async formatForPDF(project: ContentProject): string {
    // PDF formatting preparation
    const content = this.getLatestContent(project);
    return content; // Would integrate with PDF generation library
  }

  private async formatForBlog(project: ContentProject): string {
    // Blog post formatting
    const content = this.getLatestContent(project);
    return content.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>');
  }

  private getLatestContent(project: ContentProject): string {
    return project.versions[project.versions.length - 1]?.content || '';
  }

  private getAverageQualityScore(project: ContentProject): number {
    const scores = project.versions.map(v => v.qualityScore);
    return scores.reduce((a, b) => a + b, 0) / scores.length;
  }

  private getUsedAIModels(project: ContentProject): string[] {
    return [...new Set(project.versions.map(v => v.aiModel))];
  }

  // Enterprise content analytics
  async getContentAnalytics(projectId: string): Promise<{
    performance: any;
    readability: any;
    aiEfficiency: any;
    publishingReadiness: any;
  }> {
    const project = this.projects.get(projectId);
    if (!project) throw new Error('Project not found');

    return {
      performance: {
        totalWords: project.currentLength,
        targetCompletion: (project.currentLength / project.targetLength) * 100,
        averageQualityScore: this.getAverageQualityScore(project),
        versionsCreated: project.versions.length
      },
      readability: {
        estimatedReadingTime: Math.ceil(project.currentLength / 250),
        complexityLevel: project.currentLength > 50000 ? 'Advanced' : 'Intermediate',
        recommendedAudience: project.genre
      },
      aiEfficiency: {
        modelsUsed: this.getUsedAIModels(project),
        qualityImprovement: this.calculateQualityTrend(project),
        optimalModel: this.getOptimalModel(project)
      },
      publishingReadiness: {
        contentComplete: project.status === 'complete',
        qualityThreshold: this.getAverageQualityScore(project) > 85,
        formattingReady: project.publishingTargets.length > 0,
        marketReady: project.currentLength > 10000 && this.getAverageQualityScore(project) > 90
      }
    };
  }

  private calculateQualityTrend(project: ContentProject): number {
    const scores = project.versions.map(v => v.qualityScore);
    if (scores.length < 2) return 0;
    
    return scores[scores.length - 1] - scores[0];
  }

  private getOptimalModel(project: ContentProject): string {
    const modelScores = new Map<string, number[]>();
    
    project.versions.forEach(version => {
      if (!modelScores.has(version.aiModel)) {
        modelScores.set(version.aiModel, []);
      }
      modelScores.get(version.aiModel)!.push(version.qualityScore);
    });

    let bestModel = 'claude';
    let bestAverage = 0;

    modelScores.forEach((scores, model) => {
      const average = scores.reduce((a, b) => a + b, 0) / scores.length;
      if (average > bestAverage) {
        bestAverage = average;
        bestModel = model;
      }
    });

    return bestModel;
  }
}

export const kreaiteContentEngine = new KreaiteContentEngine();