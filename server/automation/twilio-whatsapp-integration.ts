import twilio from 'twilio';
import OpenAI from 'openai';

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface WhatsAppMessage {
  from: string;
  to: string;
  body: string;
  mediaUrl?: string;
  timestamp: Date;
  messageId: string;
}

export interface CustomerProfile {
  phone: string;
  name?: string;
  businessType: 'laundromat' | 'car_wash' | 'other';
  onboardingStage: 'initial' | 'demo_requested' | 'trial_active' | 'converted' | 'churned';
  lastInteraction: Date;
  aiContext: any[];
}

export class TwilioWhatsAppIntegration {
  private twilioNumber: string;

  constructor() {
    this.twilioNumber = process.env.TWILIO_PHONE_NUMBER!;
    if (!this.twilioNumber) {
      throw new Error('TWILIO_PHONE_NUMBER environment variable required');
    }
  }

  // AI-powered WhatsApp customer onboarding
  async handleIncomingWhatsApp(message: WhatsAppMessage): Promise<void> {
    try {
      const customerProfile = await this.getOrCreateCustomerProfile(message.from);
      const aiResponse = await this.generateAIResponse(message.body, customerProfile);
      
      await this.sendWhatsAppMessage(message.from, aiResponse.message);
      
      // Update customer profile based on interaction
      await this.updateCustomerProfile(message.from, {
        onboardingStage: aiResponse.nextStage,
        lastInteraction: new Date(),
        aiContext: [...customerProfile.aiContext, {
          userMessage: message.body,
          aiResponse: aiResponse.message,
          timestamp: new Date()
        }]
      });

      // Trigger automated follow-ups if needed
      if (aiResponse.triggerFollowUp) {
        await this.scheduleFollowUp(message.from, aiResponse.followUpDelay);
      }

    } catch (error) {
      console.error('WhatsApp handling error:', error);
      await this.sendWhatsAppMessage(
        message.from, 
        "I'm experiencing a technical issue. Let me connect you with our team at support@laundryiq.solutions or call (479) 883-4314."
      );
    }
  }

  // Generate AI-powered responses for WhatsApp conversations
  private async generateAIResponse(userMessage: string, profile: CustomerProfile): Promise<{
    message: string;
    nextStage: CustomerProfile['onboardingStage'];
    triggerFollowUp: boolean;
    followUpDelay?: number;
  }> {
    const systemPrompt = `You are the LaundryIQ WhatsApp AI Assistant helping laundromat owners.

CUSTOMER PROFILE:
- Phone: ${profile.phone}
- Business: ${profile.businessType}
- Stage: ${profile.onboardingStage}
- Last interaction: ${profile.lastInteraction}

LAUNDRYIQ PLATFORM:
- AI equipment diagnostics (94.8% accuracy, saves $300+ per service call)
- Real parts integration (Allied Laundry, Western State, ACE Laundry)
- Complete business management (QuickBooks, Stripe, Mailchimp integrated)
- Location intelligence with US Census data
- Pricing: $149/month vs competitors' $1,821/month (75% savings)

RESPONSE RULES:
- Keep messages under 160 characters for WhatsApp
- Be helpful and conversational, not salesy
- Focus on solving immediate problems
- Offer specific next steps
- Use emojis sparingly and appropriately
- Always end with a clear call-to-action

Current customer stage: ${profile.onboardingStage}
User message: "${userMessage}"

Respond helpfully and suggest next steps.`;

    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        max_tokens: 200,
        temperature: 0.7
      });

      const aiMessage = completion.choices[0]?.message?.content || 
        "Thanks for reaching out! I'm here to help with your laundromat. What's your biggest challenge right now?";

      // Determine next stage and follow-up logic
      let nextStage = profile.onboardingStage;
      let triggerFollowUp = false;
      let followUpDelay = 0;

      if (userMessage.toLowerCase().includes('demo') || userMessage.toLowerCase().includes('see')) {
        nextStage = 'demo_requested';
        triggerFollowUp = true;
        followUpDelay = 3600000; // 1 hour
      } else if (userMessage.toLowerCase().includes('trial') || userMessage.toLowerCase().includes('try')) {
        nextStage = 'trial_active';
        triggerFollowUp = true;
        followUpDelay = 86400000; // 24 hours
      }

      return {
        message: aiMessage,
        nextStage,
        triggerFollowUp,
        followUpDelay
      };

    } catch (error) {
      console.error('AI response generation failed:', error);
      return {
        message: "I'm here to help! What's your biggest laundromat challenge? Equipment issues, customer management, or growing revenue?",
        nextStage: profile.onboardingStage,
        triggerFollowUp: false
      };
    }
  }

  // Send WhatsApp message via Twilio
  async sendWhatsAppMessage(to: string, message: string): Promise<void> {
    try {
      await client.messages.create({
        from: `whatsapp:${this.twilioNumber}`,
        to: `whatsapp:${to}`,
        body: message
      });
      console.log(`WhatsApp sent to ${to}: ${message}`);
    } catch (error) {
      console.error('WhatsApp send failed:', error);
      throw error;
    }
  }

  // Send SMS for critical alerts
  async sendSMS(to: string, message: string): Promise<void> {
    try {
      await client.messages.create({
        from: this.twilioNumber,
        to: to,
        body: message
      });
      console.log(`SMS sent to ${to}: ${message}`);
    } catch (error) {
      console.error('SMS send failed:', error);
      throw error;
    }
  }

  // Owner notification system
  async notifyOwner(type: 'new_signup' | 'payment_failed' | 'high_value_lead' | 'churn_risk', data: any): Promise<void> {
    const ownerPhone = '+14798834314'; // Your phone number
    let message = '';

    switch (type) {
      case 'new_signup':
        message = `🎉 NEW SIGNUP: ${data.email} from ${data.businessType}. Trial started: ${data.trialStart}`;
        break;
      case 'payment_failed':
        message = `💳 PAYMENT FAILED: ${data.customer} - $${data.amount}. Last attempt: ${data.timestamp}`;
        break;
      case 'high_value_lead':
        message = `🔥 HIGH VALUE LEAD: ${data.businessName} - ${data.locations} locations. Score: ${data.leadScore}/100`;
        break;
      case 'churn_risk':
        message = `⚠️ CHURN RISK: ${data.customer} - low usage last 7 days. LTV: $${data.ltv}`;
        break;
    }

    // Send both SMS and WhatsApp for critical alerts
    await Promise.all([
      this.sendSMS(ownerPhone, message),
      this.sendWhatsAppMessage(ownerPhone, message)
    ]);
  }

  // Automated onboarding sequences
  async triggerOnboardingSequence(phone: string, businessType: string): Promise<void> {
    const sequences = {
      'immediate': "Welcome to LaundryIQ! 🚀 I'm your AI assistant. What's your biggest equipment headache right now?",
      '1hour': "Quick question - how many machines do you have? I can show you potential savings in 30 seconds.",
      '1day': "Did you know LaundryIQ can predict equipment failures 2-3 weeks early? Here's how: [demo link]",
      '3days': "Metro Laundromat saved $156K with our AI diagnostics. Want to see your potential savings?",
      '7days': "Last chance to see why we're 75% cheaper than competitors. 5-minute demo?",
    };

    // Send immediate welcome
    await this.sendWhatsAppMessage(phone, sequences.immediate);

    // Schedule follow-up messages
    setTimeout(() => this.sendWhatsAppMessage(phone, sequences['1hour']).catch(console.error), 3600000); // 1 hour
    setTimeout(() => this.sendWhatsAppMessage(phone, sequences['1day']).catch(console.error), 86400000); // 1 day
    setTimeout(() => this.sendWhatsAppMessage(phone, sequences['3days']).catch(console.error), 259200000); // 3 days
    setTimeout(() => this.sendWhatsAppMessage(phone, sequences['7days']).catch(console.error), 604800000); // 7 days
  }

  // Business intelligence via WhatsApp
  async sendBusinessAlert(phone: string, alertType: string, data: any): Promise<void> {
    let message = '';

    switch (alertType) {
      case 'equipment_warning':
        message = `⚠️ EQUIPMENT ALERT: ${data.machineName} showing ${data.issue}. Predicted failure in ${data.timeframe}. Prevent $${data.costAvoidance} repair?`;
        break;
      case 'revenue_opportunity':
        message = `💰 REVENUE OPPORTUNITY: Peak hours analysis shows potential $${data.monthlyIncrease}/month with schedule optimization.`;
        break;
      case 'maintenance_due':
        message = `🔧 MAINTENANCE DUE: ${data.equipmentCount} machines need attention. Schedule now to avoid downtime.`;
        break;
      case 'competitor_alert':
        message = `👀 COMPETITOR UPDATE: New laundromat opened ${data.distance} away. Market impact: ${data.impact}`;
        break;
    }

    await this.sendWhatsAppMessage(phone, message);
  }

  // Customer profile management
  private async getOrCreateCustomerProfile(phone: string): Promise<CustomerProfile> {
    // In production, this would query your database
    // For now, return default profile
    return {
      phone,
      businessType: 'laundromat',
      onboardingStage: 'initial',
      lastInteraction: new Date(),
      aiContext: []
    };
  }

  private async updateCustomerProfile(phone: string, updates: Partial<CustomerProfile>): Promise<void> {
    // In production, this would update your database
    console.log(`Updating profile for ${phone}:`, updates);
  }

  private async scheduleFollowUp(phone: string, delay: number): Promise<void> {
    setTimeout(async () => {
      await this.sendWhatsAppMessage(
        phone,
        "How's your LaundryIQ experience going? Any questions about equipment diagnostics or integrations?"
      );
    }, delay);
  }
}

export const twilioWhatsApp = new TwilioWhatsAppIntegration();