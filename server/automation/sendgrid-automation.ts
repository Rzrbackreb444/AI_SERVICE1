import sgMail from '@sendgrid/mail';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

if (!process.env.SENDGRID_API_KEY) {
  throw new Error('SENDGRID_API_KEY environment variable required');
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export interface EmailSequence {
  trigger: 'signup' | 'trial_start' | 'payment_failed' | 'churn_risk' | 'upgrade_opportunity';
  emails: EmailTemplate[];
  delays: number[]; // in milliseconds
}

export interface EmailTemplate {
  subject: string;
  htmlContent: string;
  textContent: string;
  personalization?: any;
}

export class SendGridAutomation {
  
  // AI-generated personalized emails
  async generatePersonalizedEmail(
    customerData: any, 
    emailType: string, 
    businessContext: any
  ): Promise<EmailTemplate> {
    
    const systemPrompt = `You are an expert email marketer for LaundryIQ, the AI-powered laundromat management platform.

CUSTOMER DATA:
- Name: ${customerData.name || 'Valued Customer'}
- Business: ${customerData.businessType || 'laundromat'}
- Stage: ${customerData.stage || 'new'}
- Equipment Count: ${customerData.equipmentCount || 'unknown'}
- Monthly Revenue: ${customerData.monthlyRevenue || 'unknown'}

LAUNDRYIQ VALUE PROPS:
- 94.8% accurate AI equipment diagnostics (saves $300+ per service call)
- Real parts integration with Allied Laundry, Western State, ACE Laundry  
- Complete business management replacing 5-8 competitor systems
- 75% cost savings vs competitors ($149 vs $1,821/month)
- US Census location intelligence for optimization
- Predictive maintenance 2-3 weeks in advance

EMAIL TYPE: ${emailType}

Create a compelling, personalized email that:
1. Addresses specific pain points for their business type
2. Highlights relevant ROI and cost savings
3. Includes specific next steps
4. Feels personal and authentic, not generic
5. Subject line under 50 characters
6. Body under 300 words but impactful

Return JSON with: subject, htmlContent, textContent`;

    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Generate ${emailType} email for this customer profile.` }
        ],
        response_format: { type: 'json_object' },
        max_tokens: 800,
        temperature: 0.3
      });

      const emailData = JSON.parse(completion.choices[0]?.message?.content || '{}');
      
      return {
        subject: emailData.subject || `Important update for your ${customerData.businessType}`,
        htmlContent: emailData.htmlContent || this.getDefaultHTMLContent(emailType),
        textContent: emailData.textContent || this.getDefaultTextContent(emailType),
        personalization: customerData
      };

    } catch (error) {
      console.error('AI email generation failed:', error);
      return this.getDefaultEmailTemplate(emailType, customerData);
    }
  }

  // Send welcome email sequence for new signups
  async triggerWelcomeSequence(customerEmail: string, customerData: any): Promise<void> {
    const sequence: EmailSequence = {
      trigger: 'signup',
      emails: [
        await this.generatePersonalizedEmail(customerData, 'welcome', {}),
        await this.generatePersonalizedEmail(customerData, 'quick_wins', {}),
        await this.generatePersonalizedEmail(customerData, 'demo_invitation', {}),
        await this.generatePersonalizedEmail(customerData, 'success_stories', {}),
        await this.generatePersonalizedEmail(customerData, 'conversion_offer', {})
      ],
      delays: [0, 3600000, 86400000, 259200000, 604800000] // immediate, 1hr, 1day, 3days, 7days
    };

    // Send first email immediately
    await this.sendEmail(customerEmail, sequence.emails[0]);

    // Schedule the rest
    sequence.emails.slice(1).forEach((email, index) => {
      setTimeout(async () => {
        await this.sendEmail(customerEmail, email);
      }, sequence.delays[index + 1]);
    });
  }

  // Payment recovery automation
  async triggerPaymentRecovery(customerEmail: string, customerData: any, failureReason: string): Promise<void> {
    const recoveryEmail = await this.generatePersonalizedEmail(
      { ...customerData, failureReason }, 
      'payment_recovery', 
      {}
    );

    await this.sendEmail(customerEmail, recoveryEmail);

    // Schedule follow-up if not resolved
    setTimeout(async () => {
      const followUpEmail = await this.generatePersonalizedEmail(
        customerData, 
        'payment_final_notice', 
        {}
      );
      await this.sendEmail(customerEmail, followUpEmail);
    }, 172800000); // 48 hours
  }

  // Business intelligence email reports
  async sendBusinessIntelligenceReport(customerEmail: string, businessData: any): Promise<void> {
    const reportEmail = await this.generatePersonalizedEmail(
      businessData,
      'monthly_business_report',
      {
        revenue: businessData.monthlyRevenue,
        savings: businessData.costSavings,
        equipmentHealth: businessData.equipmentHealth,
        recommendations: businessData.recommendations
      }
    );

    await this.sendEmail(customerEmail, reportEmail);
  }

  // Owner notification emails
  async notifyOwner(
    notificationType: 'new_customer' | 'high_value_lead' | 'churn_alert' | 'revenue_milestone',
    data: any
  ): Promise<void> {
    const ownerEmail = 'thelaundromatfb@gmail.com';
    
    let subject = '';
    let content = '';

    switch (notificationType) {
      case 'new_customer':
        subject = `🎉 New Customer: ${data.customerName}`;
        content = `
          <h2>New Customer Signup!</h2>
          <p><strong>Customer:</strong> ${data.customerName}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Business Type:</strong> ${data.businessType}</p>
          <p><strong>Equipment Count:</strong> ${data.equipmentCount || 'Unknown'}</p>
          <p><strong>Estimated Monthly Revenue:</strong> $${data.monthlyRevenue || 'Unknown'}</p>
          <p><strong>Lead Score:</strong> ${data.leadScore}/100</p>
          <p><strong>Signup Time:</strong> ${new Date().toLocaleString()}</p>
        `;
        break;

      case 'high_value_lead':
        subject = `🔥 High Value Lead: ${data.businessName}`;
        content = `
          <h2>High Value Lead Alert!</h2>
          <p><strong>Business:</strong> ${data.businessName}</p>
          <p><strong>Contact:</strong> ${data.contactName} (${data.email})</p>
          <p><strong>Location Count:</strong> ${data.locationCount}</p>
          <p><strong>Estimated Monthly Revenue:</strong> $${data.estimatedRevenue}</p>
          <p><strong>Lead Score:</strong> ${data.leadScore}/100</p>
          <p><strong>Interest Level:</strong> ${data.interestLevel}</p>
          <p><strong>Next Action:</strong> ${data.nextAction}</p>
        `;
        break;

      case 'churn_alert':
        subject = `⚠️ Churn Risk: ${data.customerName}`;
        content = `
          <h2>Customer Churn Risk Alert</h2>
          <p><strong>Customer:</strong> ${data.customerName}</p>
          <p><strong>Account Value:</strong> $${data.monthlyValue}/month</p>
          <p><strong>Risk Factors:</strong> ${data.riskFactors.join(', ')}</p>
          <p><strong>Last Login:</strong> ${data.lastLogin}</p>
          <p><strong>Usage Trend:</strong> ${data.usageTrend}</p>
          <p><strong>Recommended Action:</strong> ${data.recommendedAction}</p>
        `;
        break;

      case 'revenue_milestone':
        subject = `🎯 Revenue Milestone: $${data.milestone}`;
        content = `
          <h2>Revenue Milestone Achieved!</h2>
          <p><strong>Monthly Recurring Revenue:</strong> $${data.currentMRR}</p>
          <p><strong>Milestone Reached:</strong> $${data.milestone}</p>
          <p><strong>Customer Count:</strong> ${data.customerCount}</p>
          <p><strong>Growth Rate:</strong> ${data.growthRate}%</p>
          <p><strong>Next Milestone:</strong> $${data.nextMilestone}</p>
          <p><strong>Projected Date:</strong> ${data.projectedDate}</p>
        `;
        break;
    }

    await this.sendEmail(ownerEmail, {
      subject,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          ${content}
          <hr>
          <p style="color: #666; font-size: 12px;">
            LaundryIQ Automated Notification System<br>
            Generated at ${new Date().toLocaleString()}
          </p>
        </div>
      `,
      textContent: content.replace(/<[^>]*>/g, '')
    });
  }

  // Core email sending function
  private async sendEmail(to: string, template: EmailTemplate): Promise<void> {
    try {
      const msg = {
        to,
        from: {
          email: 'support@laundryiq.solutions',
          name: 'LaundryIQ Support'
        },
        subject: template.subject,
        text: template.textContent,
        html: template.htmlContent
      };

      await sgMail.send(msg);
      console.log(`Email sent to ${to}: ${template.subject}`);

    } catch (error) {
      console.error('SendGrid email failed:', error);
      throw error;
    }
  }

  // Default email templates for fallback
  private getDefaultEmailTemplate(emailType: string, customerData: any): EmailTemplate {
    const templates = {
      welcome: {
        subject: "Welcome to LaundryIQ - Your AI Assistant is Ready!",
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #0891b2;">Welcome to LaundryIQ!</h1>
            <p>Hi ${customerData.name || 'there'},</p>
            <p>Your AI-powered laundromat management platform is ready to help you save money and optimize operations.</p>
            <p><strong>What's next?</strong></p>
            <ul>
              <li>Connect your first machine for diagnostics</li>
              <li>Set up equipment monitoring alerts</li>
              <li>Explore location intelligence features</li>
            </ul>
            <p>Need help? Just reply to this email or use our AI chat support.</p>
            <p>Best regards,<br>The LaundryIQ Team</p>
          </div>
        `,
        textContent: "Welcome to LaundryIQ! Your AI assistant is ready to help optimize your laundromat operations."
      }
    };

    return templates[emailType as keyof typeof templates] || templates.welcome;
  }

  private getDefaultHTMLContent(emailType: string): string {
    return `<p>Thank you for using LaundryIQ. Our team will be in touch soon.</p>`;
  }

  private getDefaultTextContent(emailType: string): string {
    return `Thank you for using LaundryIQ. Our team will be in touch soon.`;
  }
}

export const sendGridAutomation = new SendGridAutomation();