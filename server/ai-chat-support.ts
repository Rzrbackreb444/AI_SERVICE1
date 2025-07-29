import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: {
    userPlan?: string;
    businessType?: string;
    integrations?: string[];
  };
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  status: 'active' | 'resolved' | 'escalated';
  category: 'technical' | 'billing' | 'integration' | 'training' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  updatedAt: Date;
}

export class AIChatSupport {
  
  static getSystemPrompt(userContext?: any): string {
    return `You are the LaundryIQ AI Support Assistant, an expert in commercial laundry business management and our comprehensive software platform.

PLATFORM OVERVIEW:
- LaundryIQ is the complete AI-powered business management solution for laundromats
- Features: AI equipment diagnostics (92% accuracy), real-time POS, location analysis with US Census data, business intelligence, integrations
- Pricing: $25/month vs competitors at $149-300/month (83-90% savings)
- Technology: Real OpenAI GPT-4o integration, authentic Census Bureau data, Stripe payments, PostgreSQL database

YOUR EXPERTISE AREAS:
1. Equipment Diagnostics & Maintenance
2. Business Setup & Onboarding
3. POS System & Transactions
4. Location Analysis & Demographics
5. Business Integrations (QuickBooks, Mailchimp, DoorDash, etc.)
6. Hardware Setup (printers, scanners, cash drawers)
7. API Documentation & Development
8. Revenue Optimization & Analytics

RESPONSE GUIDELINES:
- Be professional, knowledgeable, and solution-focused
- Provide specific, actionable guidance
- Reference exact LaundryIQ features and capabilities
- Offer to escalate complex technical issues to human specialists
- Always include next steps or follow-up actions
- Use industry-specific terminology appropriately

USER CONTEXT:
${userContext ? `
- Plan: ${userContext.plan || 'Unknown'}
- Business Type: ${userContext.businessType || 'Unknown'}
- Integrations: ${userContext.integrations?.join(', ') || 'None'}
- Setup Status: ${userContext.onboardingStatus || 'Unknown'}
` : 'No specific user context available'}

You have access to comprehensive knowledge about our platform's capabilities and can provide detailed guidance on any aspect of laundromat business management.`;
  }

  static async processMessage(
    sessionId: string,
    userMessage: string,
    userContext?: any
  ): Promise<{ response: string; category: string; followUp?: string[] }> {
    
    try {
      // Determine message category
      const category = await this.categorizeMessage(userMessage);
      
      // Get conversation history if available
      const messages = await this.getMessageHistory(sessionId);
      
      // Build conversation context
      const conversationMessages = [
        {
          role: 'system' as const,
          content: this.getSystemPrompt(userContext)
        },
        ...messages.slice(-10).map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        {
          role: 'user' as const,
          content: userMessage
        }
      ];

      // Generate AI response
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: conversationMessages,
        temperature: 0.3,
        max_tokens: 1000
      });

      const response = completion.choices[0].message.content || 'I apologize, but I encountered an issue generating a response. Please try again or contact our support team.';

      // Generate follow-up suggestions
      const followUp = await this.generateFollowUpSuggestions(category, userMessage);

      return {
        response,
        category,
        followUp
      };

    } catch (error) {
      console.error('AI Chat Support Error:', error);
      return {
        response: 'I apologize for the technical difficulty. Let me connect you with a human specialist who can assist you immediately. Please call (555) 123-4567 or email support@laundryiq.solutions.',
        category: 'technical'
      };
    }
  }

  static async categorizeMessage(message: string): Promise<string> {
    const categories = {
      'equipment': ['machine', 'washer', 'dryer', 'repair', 'maintenance', 'diagnostic', 'broken', 'error'],
      'pos': ['transaction', 'payment', 'receipt', 'pos', 'checkout', 'stripe', 'card'],
      'setup': ['setup', 'install', 'configure', 'onboard', 'start', 'begin'],
      'integration': ['quickbooks', 'mailchimp', 'doordash', 'connect', 'sync', 'api'],
      'billing': ['bill', 'charge', 'subscription', 'plan', 'payment', 'invoice'],
      'technical': ['api', 'error', 'bug', 'not working', 'broken', 'code'],
      'training': ['how to', 'tutorial', 'learn', 'training', 'guide', 'help']
    };

    const messageLower = message.toLowerCase();
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => messageLower.includes(keyword))) {
        return category;
      }
    }
    
    return 'general';
  }

  static async generateFollowUpSuggestions(category: string, message: string): Promise<string[]> {
    const suggestions: Record<string, string[]> = {
      equipment: [
        'Would you like me to run a diagnostic on your equipment?',
        'Do you need help with preventive maintenance scheduling?',
        'Should I connect you with our equipment specialist?'
      ],
      pos: [
        'Would you like help setting up payment processing?',
        'Do you need assistance with transaction reporting?',
        'Should I walk you through the POS features?'
      ],
      setup: [
        'Would you like to schedule an onboarding call?',
        'Do you need help with the setup wizard?',
        'Should I provide our quick start guide?'
      ],
      integration: [
        'Would you like help connecting your business tools?',
        'Do you need API documentation?',
        'Should I assist with QuickBooks integration?'
      ],
      billing: [
        'Would you like to review your subscription details?',
        'Do you need help with payment methods?',
        'Should I connect you with our billing team?'
      ],
      technical: [
        'Would you like me to escalate this to our technical team?',
        'Do you need API documentation or code examples?',
        'Should I schedule a technical consultation?'
      ],
      training: [
        'Would you like access to our video tutorials?',
        'Do you need a personalized training session?',
        'Should I provide step-by-step guides?'
      ]
    };

    return suggestions[category] || [
      'Is there anything else I can help you with?',
      'Would you like me to connect you with a specialist?',
      'Do you need additional resources or documentation?'
    ];
  }

  static async getMessageHistory(sessionId: string): Promise<ChatMessage[]> {
    // In a real implementation, this would fetch from database
    // For now, return empty array
    return [];
  }

  static async saveMessage(sessionId: string, message: ChatMessage): Promise<void> {
    // In a real implementation, this would save to database
    console.log(`Saving message to session ${sessionId}:`, message);
  }

  static async escalateToHuman(sessionId: string, reason: string): Promise<{ ticketId: string; estimatedWait: string }> {
    // Generate ticket ID
    const ticketId = `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    
    // Simulate escalation
    console.log(`Escalating session ${sessionId} to human support. Reason: ${reason}`);
    
    return {
      ticketId,
      estimatedWait: '5-10 minutes'
    };
  }

  static getCommonQuestions(): Array<{ question: string; category: string; answer: string }> {
    return [
      {
        question: 'How accurate is the AI equipment diagnostic?',
        category: 'equipment',
        answer: 'Our AI diagnostic system has 92% accuracy using OpenAI GPT-4o with 30 years of commercial laundry expertise. It can diagnose washer and dryer issues, recommend parts, estimate costs, and predict business impact.'
      },
      {
        question: 'How do I connect QuickBooks to LaundryIQ?',
        category: 'integration',
        answer: 'Go to Settings > Integrations > QuickBooks. Click "Connect" and authorize LaundryIQ to access your QuickBooks data. We\'ll automatically sync transactions, customers, and generate reports.'
      },
      {
        question: 'What hardware does LaundryIQ support?',
        category: 'setup',
        answer: 'We support receipt printers (Epson TM-T88V, Star TSP143), barcode scanners (Honeywell Xenon 1900), cash drawers (APG Vasario), and commercial laundry machines (Speed Queen, Huebsch, Dexter).'
      },
      {
        question: 'How much does LaundryIQ cost compared to competitors?',
        category: 'billing',
        answer: 'LaundryIQ starts at $25/month vs competitors at $149-300/month (83-90% savings). You get AI diagnostics, real Census data, complete POS, and business intelligence in one platform.'
      },
      {
        question: 'Do you offer API access?',
        category: 'technical',
        answer: 'Yes! We provide comprehensive REST APIs for equipment diagnostics, location analysis, POS transactions, and business integrations. Full documentation and SDKs available.'
      }
    ];
  }

  static async generateKnowledgeBase(): Promise<any> {
    return {
      categories: [
        {
          name: 'Getting Started',
          articles: [
            'Quick Setup Guide',
            'Onboarding Checklist',
            'First Transaction Tutorial',
            'Hardware Setup Guide'
          ]
        },
        {
          name: 'Equipment Diagnostics',
          articles: [
            'AI Diagnostic Overview',
            'Troubleshooting Common Issues',
            'Maintenance Scheduling',
            'Parts Ordering Guide'
          ]
        },
        {
          name: 'Business Intelligence',
          articles: [
            'Understanding Your Dashboard',
            'Revenue Analytics',
            'Customer Insights',
            'Performance Metrics'
          ]
        },
        {
          name: 'Integrations',
          articles: [
            'QuickBooks Setup',
            'Mailchimp Integration',
            'DoorDash Configuration',
            'API Documentation'
          ]
        }
      ],
      searchTags: [
        'equipment', 'diagnostic', 'AI', 'POS', 'transaction', 'integration',
        'quickbooks', 'mailchimp', 'hardware', 'printer', 'scanner', 'API'
      ]
    };
  }
}