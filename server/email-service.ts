import sgMail from '@sendgrid/mail';

// Initialize SendGrid if API key is available
const sendGridKey = process.env.SENDGRID_API_KEY;
if (sendGridKey && sendGridKey.startsWith('SG.') && sendGridKey.length > 60) {
  sgMail.setApiKey(sendGridKey);
  console.log('✅ SendGrid email service initialized');
} else {
  console.log('⚠️ SendGrid API key not configured - email service disabled');
}

export interface EmailTemplate {
  to: string;
  from: string;
  subject: string;
  html: string;
  text?: string;
}

export class EmailService {
  private static fromEmail = 'support@laundryiq.solutions';
  
  static async sendEmail(template: EmailTemplate): Promise<boolean> {
    const sendGridKey = process.env.SENDGRID_API_KEY;
    if (!sendGridKey || !sendGridKey.startsWith('SG.') || sendGridKey.length < 60) {
      console.log('📧 Email would be sent:', template.subject, 'to', template.to);
      return false;
    }

    try {
      await sgMail.send({
        ...template,
        from: template.from || this.fromEmail,
      });
      console.log('✅ Email sent successfully to:', template.to);
      return true;
    } catch (error: any) {
      console.error('❌ Email send failed:', error.message);
      return false;
    }
  }

  // Professional welcome email template
  static async sendWelcomeEmail(data: {
    email: string;
    name: string;
    tier: string;
    trialEnd: Date;
  }): Promise<boolean> {
    const template: EmailTemplate = {
      to: data.email,
      from: this.fromEmail,
      subject: `Welcome to LaundryIQ ${data.tier} - Your Trial is Active!`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to LaundryIQ</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: white; padding: 30px; border: 1px solid #e1e5e9; }
            .button { display: inline-block; background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
            .trial-info { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; margin: 20px 0; }
            .trust-section { background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 6px; padding: 20px; margin: 20px 0; }
            .footer { background: #f8fafc; padding: 20px; text-align: center; color: #6b7280; font-size: 14px; border-radius: 0 0 8px 8px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 Welcome to LaundryIQ ${data.tier}!</h1>
              <p>Your 10-day free trial is now active</p>
            </div>
            
            <div class="content">
              <p>Hi ${data.name},</p>
              
              <p>Congratulations! Your LaundryIQ ${data.tier} trial is now active and ready to help you save money and optimize your laundromat operations.</p>
              
              <div class="trial-info">
                <h3>📅 Your Trial Details</h3>
                <ul>
                  <li><strong>Plan:</strong> LaundryIQ ${data.tier}</li>
                  <li><strong>Trial Ends:</strong> ${data.trialEnd.toLocaleDateString()}</li>
                  <li><strong>Next Steps:</strong> Explore all features risk-free</li>
                </ul>
              </div>
              
              <a href="https://laundryiq.solutions" class="button">Access Your Dashboard →</a>
              
              <h3>🎯 What to Try First:</h3>
              <ol>
                <li><strong>Service Guy AI:</strong> Test equipment diagnostics with 92% accuracy</li>
                <li><strong>Location Scout:</strong> Analyze demographics and foot traffic</li>
                <li><strong>Business Intelligence:</strong> Get AI-powered recommendations</li>
                <li><strong>POS System:</strong> Process transactions and manage customers</li>
              </ol>
              
              <div class="trust-section">
                <h3>🔒 Easy Cancellation Promise</h3>
                <p><strong>No Surprises:</strong> Your card will only be charged after your trial ends on ${data.trialEnd.toLocaleDateString()}.</p>
                <p><strong>Cancel Anytime:</strong> Visit <a href="https://laundryiq.solutions/subscription">laundryiq.solutions/subscription</a> to cancel with one click.</p>
                <p><strong>Trial Reminders:</strong> We'll email you 3 days and 1 day before your trial ends.</p>
              </div>
              
              <h3>💬 Need Help?</h3>
              <p>Our team is here to ensure your success:</p>
              <ul>
                <li><strong>Email:</strong> support@laundryiq.solutions</li>
                <li><strong>Phone:</strong> (479) 883-4314</li>
                <li><strong>Response Time:</strong> Within 2 hours during business hours</li>
              </ul>
              
              <p>We're excited to help you transform your laundromat operations!</p>
              
              <p>Best regards,<br>
              The LaundryIQ Team</p>
            </div>
            
            <div class="footer">
              <p>LaundryIQ - AI-Powered Laundromat Management</p>
              <p>This email was sent to ${data.email} because you started a trial.</p>
              <p><a href="https://laundryiq.solutions/subscription">Manage Subscription</a> | <a href="mailto:support@laundryiq.solutions">Contact Support</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Welcome to LaundryIQ ${data.tier}!
        
        Hi ${data.name},
        
        Your 10-day free trial is now active until ${data.trialEnd.toLocaleDateString()}.
        
        🔒 Easy Cancellation: Visit laundryiq.solutions/subscription anytime to cancel with one click.
        📧 Trial Reminders: We'll email you before your trial ends.
        🤝 No Surprises: Your card will only be charged after your trial ends.
        
        Get Started: https://laundryiq.solutions
        
        Need help? Email support@laundryiq.solutions or call (479) 883-4314.
        
        Best regards,
        The LaundryIQ Team
      `,
    };

    return this.sendEmail(template);
  }

  // Trial reminder email (3 days before)
  static async sendTrialReminderEmail(data: {
    email: string;
    name: string;
    tier: string;
    trialEnd: Date;
    amount: number;
  }): Promise<boolean> {
    const template: EmailTemplate = {
      to: data.email,
      from: this.fromEmail,
      subject: `Your LaundryIQ trial ends in 3 days - ${data.trialEnd.toLocaleDateString()}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Trial Ending Soon</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: white; padding: 30px; border: 1px solid #e1e5e9; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
            .keep-button { background: #059669; }
            .billing-info { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 6px; padding: 20px; margin: 20px 0; }
            .footer { background: #f8fafc; padding: 20px; text-align: center; color: #6b7280; font-size: 14px; border-radius: 0 0 8px 8px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>⏰ Trial Ending Soon</h1>
              <p>3 days left in your LaundryIQ trial</p>
            </div>
            
            <div class="content">
              <p>Hi ${data.name},</p>
              
              <p>Your LaundryIQ ${data.tier} trial ends on <strong>${data.trialEnd.toLocaleDateString()}</strong> (3 days from now).</p>
              
              <div class="billing-info">
                <h3>💳 What Happens Next?</h3>
                <p><strong>Your card will be charged $${data.amount} on ${data.trialEnd.toLocaleDateString()}</strong> unless you cancel before then.</p>
              </div>
              
              <h3>Choose Your Path:</h3>
              
              <a href="https://laundryiq.solutions" class="button keep-button">✅ Keep LaundryIQ - Do Nothing</a>
              <br>
              <a href="https://laundryiq.solutions/subscription" class="button">❌ Cancel Subscription (30 seconds)</a>
              
              <h3>🎯 What You've Accomplished So Far:</h3>
              <ul>
                <li>Explored AI equipment diagnostics</li>
                <li>Analyzed location demographics</li>
                <li>Reviewed business intelligence insights</li>
                <li>Tested the comprehensive POS system</li>
              </ul>
              
              <h3>💬 Questions?</h3>
              <p>Reply to this email or call (479) 883-4314. We're here to help!</p>
              
              <p>Thank you for trying LaundryIQ!</p>
              
              <p>Best regards,<br>
              The LaundryIQ Team</p>
            </div>
            
            <div class="footer">
              <p>LaundryIQ - AI-Powered Laundromat Management</p>
              <p><a href="https://laundryiq.solutions/subscription">Manage Subscription</a> | <a href="mailto:support@laundryiq.solutions">Contact Support</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Hi ${data.name},
        
        Your LaundryIQ ${data.tier} trial ends ${data.trialEnd.toLocaleDateString()} (3 days from now).
        
        Your card will be charged $${data.amount} unless you cancel.
        
        ✅ Keep LaundryIQ: Do nothing - you're all set!
        ❌ Cancel: Visit laundryiq.solutions/subscription (takes 30 seconds)
        
        Questions? Reply to this email or call (479) 883-4314.
        
        Thank you for trying LaundryIQ!
      `,
    };

    return this.sendEmail(template);
  }

  // Payment failed email
  static async sendPaymentFailedEmail(data: {
    email: string;
    name: string;
    amount: number;
  }): Promise<boolean> {
    const template: EmailTemplate = {
      to: data.email,
      from: this.fromEmail,
      subject: `Payment Issue - Update Your Card for LaundryIQ`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Payment Update Needed</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: white; padding: 30px; border: 1px solid #e1e5e9; }
            .button { display: inline-block; background: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
            .warning { background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 20px; margin: 20px 0; }
            .footer { background: #f8fafc; padding: 20px; text-align: center; color: #6b7280; font-size: 14px; border-radius: 0 0 8px 8px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💳 Payment Update Needed</h1>
              <p>We couldn't process your payment</p>
            </div>
            
            <div class="content">
              <p>Hi ${data.name},</p>
              
              <p>We had trouble processing your $${data.amount} payment for LaundryIQ.</p>
              
              <div class="warning">
                <h3>⚠️ Action Required</h3>
                <p>Your LaundryIQ service will be suspended in <strong>3 days</strong> unless you update your payment method.</p>
              </div>
              
              <a href="https://laundryiq.solutions/subscription" class="button">🔧 Update Payment Method</a>
              
              <h3>Common Reasons for Payment Failure:</h3>
              <ul>
                <li>Expired credit card</li>
                <li>Insufficient funds</li>
                <li>Card was replaced by your bank</li>
                <li>Billing address changed</li>
              </ul>
              
              <h3>💬 Need Help?</h3>
              <p>Our team is standing by to assist you:</p>
              <ul>
                <li><strong>Email:</strong> support@laundryiq.solutions</li>
                <li><strong>Phone:</strong> (479) 883-4314</li>
                <li><strong>Priority:</strong> Payment issues resolved within 1 hour</li>
              </ul>
              
              <p>We value your business and want to keep you using LaundryIQ!</p>
              
              <p>Best regards,<br>
              The LaundryIQ Team</p>
            </div>
            
            <div class="footer">
              <p>LaundryIQ - AI-Powered Laundromat Management</p>
              <p><a href="https://laundryiq.solutions/subscription">Update Payment</a> | <a href="mailto:support@laundryiq.solutions">Contact Support</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Hi ${data.name},
        
        We couldn't process your $${data.amount} payment for LaundryIQ.
        
        🔧 Fix Payment: Update your card at laundryiq.solutions/subscription
        ⏰ Account Access: You have 3 days before service is suspended
        
        Questions? Reply to this email or call (479) 883-4314.
        
        We're here to help!
      `,
    };

    return this.sendEmail(template);
  }
}