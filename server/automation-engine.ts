import twilio from 'twilio';
import { EmailService } from './email-service';

// Twilio SMS/WhatsApp setup
const twilioClient = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN 
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

const OWNER_PHONE = process.env.OWNER_PHONE_NUMBER || '';  // Owner phone for alerts from env
const TWILIO_FROM_PHONE = process.env.TWILIO_PHONE_NUMBER || 'whatsapp:+14155238886';  // Twilio WhatsApp number
const OWNER_EMAIL = 'thelaundromatfb@gmail.com';

export class AutomationEngine {
  
  // Send multi-channel alerts to owner
  static async alertOwner(data: {
    type: 'new_signup' | 'payment_failed' | 'cancellation' | 'high_value_customer' | 'system_error';
    message: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    customerEmail?: string;
    amount?: number;
    subscriptionId?: string;
  }): Promise<void> {
    const { type, message, priority, customerEmail, amount } = data;
    
    console.log(`🚨 ${priority.toUpperCase()} ALERT [${type}]:`, message);
    
    // Email alert to owner (when SendGrid configured)
    await this.sendOwnerEmail({
      subject: `LaundryIQ Alert: ${type.replace('_', ' ').toUpperCase()}`,
      message,
      priority,
      customerInfo: customerEmail ? {
        email: customerEmail,
        amount: amount,
        subscriptionId: data.subscriptionId,
      } : undefined,
    });
    
    // WhatsApp for all important alerts (working perfectly)
    if (priority === 'medium' || priority === 'high' || priority === 'critical') {
      await this.sendOwnerWhatsApp(message);
    }
    
    // Skip SMS for now - WhatsApp provides reliable notifications
  }
  
  // Email alerts to owner
  private static async sendOwnerEmail(data: {
    subject: string;
    message: string;
    priority: string;
    customerInfo?: {
      email: string;
      amount?: number;
      subscriptionId?: string;
    };
  }): Promise<void> {
    const sendGridKey = process.env.SENDGRID_API_KEY;
    if (!sendGridKey || !sendGridKey.startsWith('SG.') || sendGridKey.length < 60) {
      console.log('Alert email credentials not configured');
      return;
    }

    // Test SendGrid and skip if forbidden (domain verification needed)
    const testResult = await EmailService.sendEmail({
      to: OWNER_EMAIL,
      from: 'support@laundryiq.solutions',
      subject: `[${data.priority.toUpperCase()}] ${data.subject}`,
      html: data.message,
      text: data.message
    });
    
    if (!testResult) {
      console.log('📧 SendGrid forbidden - domain verification needed. WhatsApp alerts active.');
      return;
    }
    
    const priorityColors = {
      low: '#10b981',
      medium: '#f59e0b', 
      high: '#ef4444',
      critical: '#dc2626'
    };
    
    const color = priorityColors[data.priority as keyof typeof priorityColors] || '#6b7280';
    
    await EmailService.sendEmail({
      to: OWNER_EMAIL,
      from: 'alerts@laundryiq.solutions',
      subject: `[${data.priority.toUpperCase()}] ${data.subject}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .alert { background: ${color}; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
            .content { background: #f8fafc; padding: 20px; border-radius: 8px; }
            .customer-info { background: white; padding: 15px; border-radius: 6px; margin-top: 15px; }
          </style>
        </head>
        <body>
          <div class="alert">
            <h2>🚨 LaundryIQ Alert</h2>
            <p><strong>Priority:</strong> ${data.priority.toUpperCase()}</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
          
          <div class="content">
            <h3>Alert Details:</h3>
            <p>${data.message}</p>
            
            ${data.customerInfo ? `
              <div class="customer-info">
                <h4>Customer Information:</h4>
                <p><strong>Email:</strong> ${data.customerInfo.email}</p>
                ${data.customerInfo.amount ? `<p><strong>Amount:</strong> $${data.customerInfo.amount}</p>` : ''}
                ${data.customerInfo.subscriptionId ? `<p><strong>Subscription:</strong> ${data.customerInfo.subscriptionId}</p>` : ''}
              </div>
            ` : ''}
            
            <p><strong>Action Required:</strong> Check LaundryIQ dashboard for details</p>
            <p><a href="https://laundryiq.solutions">View Dashboard →</a></p>
          </div>
        </body>
        </html>
      `,
      text: `
        LaundryIQ Alert [${data.priority.toUpperCase()}]
        Time: ${new Date().toLocaleString()}
        
        ${data.message}
        
        ${data.customerInfo ? `
        Customer: ${data.customerInfo.email}
        ${data.customerInfo.amount ? `Amount: $${data.customerInfo.amount}` : ''}
        ` : ''}
        
        Check dashboard: https://laundryiq.solutions
      `,
    });
  }
  
  // SMS alerts to owner phone
  private static async sendOwnerSMS(message: string): Promise<void> {
    if (!twilioClient) {
      console.log('📱 Would send SMS:', message.substring(0, 100) + '...');
      return;
    }
    
    try {
      await twilioClient.messages.create({
        body: `LaundryIQ Alert: ${message.substring(0, 140)}`,
        from: TWILIO_FROM_PHONE,
        to: OWNER_PHONE,
      });
      console.log('✅ SMS alert sent to owner');
    } catch (error: any) {
      console.error('❌ SMS alert failed:', error.message);
    }
  }
  
  // WhatsApp alerts to owner
  private static async sendOwnerWhatsApp(message: string): Promise<void> {
    if (!twilioClient) {
      console.log('📱 Would send WhatsApp:', message.substring(0, 100) + '...');
      return;
    }
    
    try {
      await twilioClient.messages.create({
        body: `🚨 CRITICAL LaundryIQ Alert: ${message}`,
        from: `whatsapp:${TWILIO_FROM_PHONE}`,
        to: `whatsapp:${OWNER_PHONE}`,
      });
      console.log('✅ WhatsApp alert sent to owner');
    } catch (error: any) {
      console.error('❌ WhatsApp alert failed:', error.message);
    }
  }
  
  // Automated customer success workflows
  static async triggerCustomerWorkflow(data: {
    type: 'new_trial' | 'trial_day_3' | 'trial_day_7' | 'trial_ending' | 'payment_success' | 'cancellation';
    customerEmail: string;
    customerName: string;
    tier?: string;
    amount?: number;
    trialEnd?: Date;
  }): Promise<void> {
    const { type, customerEmail, customerName } = data;
    
    console.log(`🤖 Triggering workflow: ${type} for ${customerEmail}`);
    
    switch (type) {
      case 'new_trial':
        // Send welcome email (already handled in webhook)
        await this.alertOwner({
          type: 'new_signup',
          message: `New trial signup: ${customerName} (${customerEmail}) - ${data.tier} tier`,
          priority: 'medium',
          customerEmail,
          subscriptionId: `trial_${Date.now()}`,
        });
        break;
        
      case 'trial_day_3':
        // Send engagement email with tips
        await this.sendEngagementEmail(data);
        break;
        
      case 'trial_day_7':
        // Send trial reminder (3 days left)
        await EmailService.sendTrialReminderEmail({
          email: customerEmail,
          name: customerName,
          tier: data.tier || 'Professional',
          trialEnd: data.trialEnd || new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          amount: data.amount || 149,
        });
        break;
        
      case 'payment_success':
        await this.alertOwner({
          type: 'new_signup',
          message: `Payment successful: ${customerName} - $${data.amount}/month`,
          priority: 'high',
          customerEmail,
          amount: data.amount,
        });
        break;
        
      case 'cancellation':
        await this.alertOwner({
          type: 'cancellation',
          message: `Subscription canceled: ${customerName} (${customerEmail})`,
          priority: 'medium',
          customerEmail,
        });
        break;
    }
  }
  
  // Send engagement email with usage tips
  private static async sendEngagementEmail(data: {
    customerEmail: string;
    customerName: string;
    tier?: string;
  }): Promise<void> {
    await EmailService.sendEmail({
      to: data.customerEmail,
      from: 'support@laundryiq.solutions',
      subject: 'Getting the most from your LaundryIQ trial',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .tip { background: #f0f9ff; border: 1px solid #0ea5e9; border-radius: 6px; padding: 15px; margin: 15px 0; }
            .button { display: inline-block; background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <h2>Hi ${data.customerName},</h2>
            
            <p>You're 3 days into your LaundryIQ trial! Here are some power features to try:</p>
            
            <div class="tip">
              <h3>🔧 Service Guy AI</h3>
              <p>Test our 92% accurate equipment diagnostics. Enter symptoms like "washer not draining" to see instant diagnosis and repair estimates.</p>
            </div>
            
            <div class="tip">
              <h3>📍 Location Scout</h3>
              <p>Analyze demographics around any address. Perfect for evaluating new locations or understanding your current market.</p>
            </div>
            
            <div class="tip">
              <h3>💰 Business Intelligence</h3>
              <p>Get AI-powered recommendations for increasing revenue and reducing costs. Most customers save $300+ in the first month.</p>
            </div>
            
            <a href="https://laundryiq.solutions" class="button">Explore More Features →</a>
            
            <p>Questions? Reply to this email or call (479) 883-4314.</p>
            
            <p>Best regards,<br>The LaundryIQ Team</p>
          </div>
        </body>
        </html>
      `,
      text: `
        Hi ${data.customerName},
        
        You're 3 days into your LaundryIQ trial! Here are some features to try:
        
        🔧 Service Guy AI: 92% accurate equipment diagnostics
        📍 Location Scout: Demographic analysis for any address  
        💰 Business Intelligence: AI revenue optimization
        
        Questions? Reply to this email or call (479) 883-4314.
        
        Explore more: https://laundryiq.solutions
      `,
    });
  }
  
  // Monitor system health and alert on issues
  static async systemHealthCheck(): Promise<void> {
    const issues: string[] = [];
    
    // Check email service
    if (!process.env.SENDGRID_API_KEY) {
      issues.push('SendGrid API key missing');
    }
    
    // Check Stripe connection
    if (!process.env.STRIPE_SECRET_KEY) {
      issues.push('Stripe secret key missing');
    }
    
    // Check database connection (would implement actual check)
    // if (!database.isConnected) issues.push('Database connection failed');
    
    // Alert on critical issues
    if (issues.length > 0) {
      await this.alertOwner({
        type: 'system_error',
        message: `System health check failed: ${issues.join(', ')}`,
        priority: 'critical',
      });
    }
  }
  
  // Revenue tracking and alerts
  static async trackRevenue(data: {
    type: 'new_subscription' | 'upgrade' | 'downgrade' | 'cancellation';
    amount: number;
    previousAmount?: number;
    customerEmail: string;
  }): Promise<void> {
    const { type, amount, previousAmount, customerEmail } = data;
    
    let message = '';
    let priority: 'low' | 'medium' | 'high' = 'medium';
    
    switch (type) {
      case 'new_subscription':
        message = `New subscription: +$${amount}/month from ${customerEmail}`;
        priority = amount >= 299 ? 'high' : 'medium';
        break;
        
      case 'upgrade':
        const upgradeIncrease = amount - (previousAmount || 0);
        message = `Upgrade: +$${upgradeIncrease}/month (${customerEmail})`;
        priority = 'high';
        break;
        
      case 'cancellation':
        message = `Cancellation: -$${amount}/month (${customerEmail})`;
        priority = amount >= 299 ? 'high' : 'medium';
        break;
    }
    
    await this.alertOwner({
      type: type === 'new_subscription' ? 'new_signup' : 'cancellation',
      message,
      priority,
      customerEmail,
      amount,
    });
  }
}