import nodemailer from 'nodemailer';
import OpenAI from "openai";
import fetch from 'node-fetch';

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  category: 'openai' | 'stripe' | 'database' | 'integration' | 'system' | 'revenue';
  title: string;
  description: string;
  impact: string;
  suggestedAction: string;
  timestamp: Date;
  resolved: boolean;
  userId?: string;
  metadata?: any;
}

export interface MonitoringMetrics {
  openaiCredits: {
    remaining: number;
    threshold: number;
    dailyUsage: number;
    projectedDepletion: Date | null;
  };
  stripeHealth: {
    lastSuccessfulCharge: Date | null;
    failureRate: number;
    monthlyVolume: number;
  };
  databaseHealth: {
    connectionStatus: 'healthy' | 'degraded' | 'down';
    responseTime: number;
    errorRate: number;
  };
  integrationHealth: {
    quickbooks: 'connected' | 'error' | 'disabled';
    mailchimp: 'connected' | 'error' | 'disabled';
    doordash: 'connected' | 'error' | 'disabled';
  };
  systemHealth: {
    uptime: number;
    memoryUsage: number;
    cpuUsage: number;
    errorRate: number;
  };
}

export class AlertSystem {
  private static alerts: Alert[] = [];
  private static ownerContacts = {
    email: 'thelaundromatfb@gmail.com',
    phone: '+14798834314',
    whatsapp: '+14792623993'
  };
  
  private static emailConfig = {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.ALERT_EMAIL_USER || 'alerts@laundryiq.solutions',
      pass: process.env.ALERT_EMAIL_PASS
    }
  };

  // Monitor OpenAI credits and usage
  static async checkOpenAIHealth(): Promise<Alert[]> {
    const alerts: Alert[] = [];
    
    try {
      if (!process.env.OPENAI_API_KEY) {
        alerts.push({
          id: `openai-missing-${Date.now()}`,
          type: 'critical',
          category: 'openai',
          title: 'OpenAI API Key Missing',
          description: 'OpenAI API key is not configured',
          impact: 'AI diagnostics and chat support are completely disabled',
          suggestedAction: 'Add OPENAI_API_KEY to environment variables',
          timestamp: new Date(),
          resolved: false
        });
        return alerts;
      }

      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      // Test API connectivity
      try {
        await openai.models.list();
      } catch (error: any) {
        if (error.status === 401) {
          alerts.push({
            id: `openai-auth-${Date.now()}`,
            type: 'critical',
            category: 'openai',
            title: 'OpenAI Authentication Failed',
            description: 'OpenAI API key is invalid or expired',
            impact: 'All AI features are non-functional',
            suggestedAction: 'Update OPENAI_API_KEY with valid credentials',
            timestamp: new Date(),
            resolved: false
          });
        } else if (error.status === 429) {
          alerts.push({
            id: `openai-quota-${Date.now()}`,
            type: 'critical',
            category: 'openai',
            title: 'OpenAI Rate Limit Exceeded',
            description: 'OpenAI API quota has been exceeded',
            impact: 'AI diagnostics temporarily unavailable',
            suggestedAction: 'Check OpenAI dashboard and increase quota limits',
            timestamp: new Date(),
            resolved: false
          });
        } else if (error.status === 402) {
          alerts.push({
            id: `openai-credits-${Date.now()}`,
            type: 'critical',
            category: 'openai',
            title: 'OpenAI Credits Depleted',
            description: 'OpenAI account has insufficient credits',
            impact: 'All AI features are disabled until credits are replenished',
            suggestedAction: 'Add credits to OpenAI account at platform.openai.com/account/billing',
            timestamp: new Date(),
            resolved: false
          });
        }
      }

      // Check usage patterns and predict credit depletion
      const dailyUsage = await this.estimateDailyOpenAIUsage();
      if (dailyUsage > 0) {
        const projectedDays = await this.getProjectedCreditDepletion(dailyUsage);
        
        if (projectedDays <= 3) {
          alerts.push({
            id: `openai-warning-${Date.now()}`,
            type: 'warning',
            category: 'openai',
            title: 'OpenAI Credits Running Low',
            description: `Projected to run out of OpenAI credits in ${projectedDays} days`,
            impact: 'AI features will become unavailable',
            suggestedAction: 'Add credits to OpenAI account to prevent service interruption',
            timestamp: new Date(),
            resolved: false,
            metadata: { projectedDays, dailyUsage }
          });
        }
      }

    } catch (error) {
      alerts.push({
        id: `openai-system-${Date.now()}`,
        type: 'warning',
        category: 'openai',
        title: 'OpenAI Health Check Failed',
        description: `Unable to verify OpenAI status: ${error}`,
        impact: 'Cannot determine AI service health',
        suggestedAction: 'Manual verification required',
        timestamp: new Date(),
        resolved: false
      });
    }

    return alerts;
  }

  // Monitor Stripe payment health
  static async checkStripeHealth(): Promise<Alert[]> {
    const alerts: Alert[] = [];
    
    try {
      if (!process.env.STRIPE_SECRET_KEY) {
        alerts.push({
          id: `stripe-missing-${Date.now()}`,
          type: 'critical',
          category: 'stripe',
          title: 'Stripe Secret Key Missing',
          description: 'Stripe secret key is not configured',
          impact: 'Payment processing is completely disabled',
          suggestedAction: 'Add STRIPE_SECRET_KEY to environment variables',
          timestamp: new Date(),
          resolved: false
        });
        return alerts;
      }

      // Test Stripe connectivity (simplified check)
      const testKey = process.env.STRIPE_SECRET_KEY;
      if (!testKey.startsWith('sk_')) {
        alerts.push({
          id: `stripe-invalid-${Date.now()}`,
          type: 'critical',
          category: 'stripe',
          title: 'Invalid Stripe Key Format',
          description: 'Stripe secret key format is invalid',
          impact: 'Payment processing will fail',
          suggestedAction: 'Verify Stripe secret key format (should start with sk_)',
          timestamp: new Date(),
          resolved: false
        });
      }

      // Check for test vs live keys in production
      if (process.env.NODE_ENV === 'production' && testKey.includes('test')) {
        alerts.push({
          id: `stripe-test-prod-${Date.now()}`,
          type: 'critical',
          category: 'stripe',
          title: 'Test Stripe Key in Production',
          description: 'Test Stripe key is being used in production environment',
          impact: 'Real payments cannot be processed',
          suggestedAction: 'Replace with live Stripe secret key',
          timestamp: new Date(),
          resolved: false
        });
      }

    } catch (error) {
      alerts.push({
        id: `stripe-system-${Date.now()}`,
        type: 'warning',
        category: 'stripe',
        title: 'Stripe Health Check Failed',
        description: `Unable to verify Stripe status: ${error}`,
        impact: 'Cannot determine payment system health',
        suggestedAction: 'Manual verification required',
        timestamp: new Date(),
        resolved: false
      });
    }

    return alerts;
  }

  // Monitor database health
  static async checkDatabaseHealth(): Promise<Alert[]> {
    const alerts: Alert[] = [];
    
    try {
      if (!process.env.DATABASE_URL) {
        alerts.push({
          id: `db-missing-${Date.now()}`,
          type: 'critical',
          category: 'database',
          title: 'Database URL Missing',
          description: 'Database connection string is not configured',
          impact: 'All data persistence is disabled',
          suggestedAction: 'Configure DATABASE_URL environment variable',
          timestamp: new Date(),
          resolved: false
        });
        return alerts;
      }

      // Test database connectivity (simplified)
      const startTime = Date.now();
      // In real implementation, test actual database connection
      const responseTime = Date.now() - startTime;
      
      if (responseTime > 5000) {
        alerts.push({
          id: `db-slow-${Date.now()}`,
          type: 'warning',
          category: 'database',
          title: 'Database Response Slow',
          description: `Database responding slowly (${responseTime}ms)`,
          impact: 'Application performance degraded',
          suggestedAction: 'Check database performance and connection',
          timestamp: new Date(),
          resolved: false
        });
      }

    } catch (error) {
      alerts.push({
        id: `db-error-${Date.now()}`,
        type: 'critical',
        category: 'database',
        title: 'Database Connection Failed',
        description: `Cannot connect to database: ${error}`,
        impact: 'Application cannot store or retrieve data',
        suggestedAction: 'Check database status and connection string',
        timestamp: new Date(),
        resolved: false
      });
    }

    return alerts;
  }

  // Monitor revenue-critical integrations
  static async checkIntegrationHealth(): Promise<Alert[]> {
    const alerts: Alert[] = [];

    // Check critical integrations that affect revenue
    const criticalIntegrations = [
      { name: 'QuickBooks', env: 'QUICKBOOKS_ACCESS_TOKEN' },
      { name: 'Mailchimp', env: 'MAILCHIMP_API_KEY' },
      { name: 'DoorDash', env: 'DOORDASH_ACCESS_TOKEN' }
    ];

    for (const integration of criticalIntegrations) {
      if (!process.env[integration.env]) {
        alerts.push({
          id: `integration-${integration.name.toLowerCase()}-${Date.now()}`,
          type: 'warning',
          category: 'integration',
          title: `${integration.name} Not Connected`,
          description: `${integration.name} integration is not configured`,
          impact: 'Reduced automation and business efficiency',
          suggestedAction: `Configure ${integration.name} integration in Settings`,
          timestamp: new Date(),
          resolved: false
        });
      }
    }

    return alerts;
  }

  // Revenue monitoring
  static async checkRevenueHealth(): Promise<Alert[]> {
    const alerts: Alert[] = [];
    
    try {
      // Monitor subscription metrics
      const today = new Date();
      const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      
      // In real implementation, query actual subscription data
      const dailySignups = 0; // Mock data
      const dailyChurn = 0;
      
      if (dailySignups === 0 && today.getDay() !== 0) { // Not Sunday
        alerts.push({
          id: `revenue-signups-${Date.now()}`,
          type: 'warning',
          category: 'revenue',
          title: 'No New Signups Today',
          description: 'Zero new subscriber signups in the past 24 hours',
          impact: 'Revenue growth stagnation',
          suggestedAction: 'Review marketing campaigns and conversion funnel',
          timestamp: new Date(),
          resolved: false
        });
      }

      // Monitor payment failures
      const paymentFailureRate = 0; // Mock data
      if (paymentFailureRate > 0.05) { // 5% threshold
        alerts.push({
          id: `revenue-failures-${Date.now()}`,
          type: 'warning',
          category: 'revenue',
          title: 'High Payment Failure Rate',
          description: `Payment failure rate is ${(paymentFailureRate * 100).toFixed(1)}%`,
          impact: 'Revenue loss from failed transactions',
          suggestedAction: 'Check Stripe dashboard and customer payment methods',
          timestamp: new Date(),
          resolved: false
        });
      }

    } catch (error) {
      alerts.push({
        id: `revenue-monitor-${Date.now()}`,
        type: 'info',
        category: 'revenue',
        title: 'Revenue Monitoring Error',
        description: `Unable to check revenue metrics: ${error}`,
        impact: 'Cannot monitor business health',
        suggestedAction: 'Manual revenue verification recommended',
        timestamp: new Date(),
        resolved: false
      });
    }

    return alerts;
  }

  // Run comprehensive health check
  static async runHealthCheck(): Promise<Alert[]> {
    const allAlerts: Alert[] = [];
    
    try {
      const [openaiAlerts, stripeAlerts, dbAlerts, integrationAlerts, revenueAlerts] = await Promise.all([
        this.checkOpenAIHealth(),
        this.checkStripeHealth(),
        this.checkDatabaseHealth(),
        this.checkIntegrationHealth(),
        this.checkRevenueHealth()
      ]);

      allAlerts.push(...openaiAlerts, ...stripeAlerts, ...dbAlerts, ...integrationAlerts, ...revenueAlerts);
      
      // Store alerts
      this.alerts.push(...allAlerts);
      
      // Send critical alerts immediately via multiple channels
      const criticalAlerts = allAlerts.filter(alert => alert.type === 'critical');
      if (criticalAlerts.length > 0) {
        await Promise.all([
          this.sendAlertEmail(criticalAlerts),
          this.sendAlertSMS(criticalAlerts),
          this.sendWhatsAppAlert(criticalAlerts)
        ]);
      }

    } catch (error) {
      console.error('Health check failed:', error);
      allAlerts.push({
        id: `system-health-${Date.now()}`,
        type: 'critical',
        category: 'system',
        title: 'Health Check System Failure',
        description: `Alert system encountered an error: ${error}`,
        impact: 'Cannot monitor platform health',
        suggestedAction: 'Manual system verification required immediately',
        timestamp: new Date(),
        resolved: false
      });
    }

    return allAlerts;
  }

  // Send alert emails
  static async sendAlertEmail(alerts: Alert[]): Promise<boolean> {
    try {
      if (!process.env.ALERT_EMAIL_USER || !process.env.ALERT_EMAIL_PASS) {
        console.warn('Alert email credentials not configured');
        return false;
      }

      const transporter = nodemailer.createTransport(this.emailConfig);
      
      const criticalCount = alerts.filter(a => a.type === 'critical').length;
      const warningCount = alerts.filter(a => a.type === 'warning').length;
      
      const emailHTML = `
        <h2>🚨 LaundryIQ Platform Alert</h2>
        <p><strong>Alert Summary:</strong> ${criticalCount} Critical, ${warningCount} Warnings</p>
        
        <h3>Critical Issues (Immediate Action Required):</h3>
        ${alerts.filter(a => a.type === 'critical').map(alert => `
          <div style="border-left: 4px solid #dc2626; padding: 12px; margin: 8px 0; background: #fef2f2;">
            <h4 style="color: #dc2626; margin: 0;">${alert.title}</h4>
            <p><strong>Impact:</strong> ${alert.impact}</p>
            <p><strong>Action:</strong> ${alert.suggestedAction}</p>
            <small>Category: ${alert.category} | Time: ${alert.timestamp.toLocaleString()}</small>
          </div>
        `).join('')}
        
        <h3>Warnings:</h3>
        ${alerts.filter(a => a.type === 'warning').map(alert => `
          <div style="border-left: 4px solid #f59e0b; padding: 12px; margin: 8px 0; background: #fffbeb;">
            <h4 style="color: #f59e0b; margin: 0;">${alert.title}</h4>
            <p><strong>Impact:</strong> ${alert.impact}</p>
            <p><strong>Action:</strong> ${alert.suggestedAction}</p>
            <small>Category: ${alert.category} | Time: ${alert.timestamp.toLocaleString()}</small>
          </div>
        `).join('')}
        
        <hr>
        <p><small>This alert was sent from LaundryIQ monitoring system. You will also receive SMS and WhatsApp notifications for critical issues.</small></p>
      `;

      await transporter.sendMail({
        from: process.env.ALERT_EMAIL_USER || 'alerts@laundryiq.solutions',
        to: this.ownerContacts.email,
        subject: `🚨 LaundryIQ Alert: ${criticalCount} Critical Issues`,
        html: emailHTML
      });

      console.log(`Alert email sent: ${criticalCount} critical, ${warningCount} warnings`);
      return true;

    } catch (error) {
      console.error('Failed to send alert email:', error);
      return false;
    }
  }

  // Utility functions
  static async estimateDailyOpenAIUsage(): Promise<number> {
    // In real implementation, track actual API usage
    // For now, return estimated usage based on platform activity
    return 50; // $50/day estimated
  }

  static async getProjectedCreditDepletion(dailyUsage: number): Promise<number> {
    // In real implementation, get actual credit balance from OpenAI API
    // For now, estimate based on typical startup credit allocation
    const estimatedBalance = 100; // $100 estimated balance
    return Math.floor(estimatedBalance / dailyUsage);
  }

  static getActiveAlerts(): Alert[] {
    return this.alerts.filter(alert => !alert.resolved);
  }

  static resolveAlert(alertId: string): boolean {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.resolved = true;
      return true;
    }
    return false;
  }

  static getHealthDashboard(): any {
    const active = this.getActiveAlerts();
    return {
      summary: {
        total: active.length,
        critical: active.filter(a => a.type === 'critical').length,
        warnings: active.filter(a => a.type === 'warning').length,
        info: active.filter(a => a.type === 'info').length
      },
      categories: {
        openai: active.filter(a => a.category === 'openai').length,
        stripe: active.filter(a => a.category === 'stripe').length,
        database: active.filter(a => a.category === 'database').length,
        integration: active.filter(a => a.category === 'integration').length,
        revenue: active.filter(a => a.category === 'revenue').length,
        system: active.filter(a => a.category === 'system').length
      },
      alerts: active.slice(0, 10) // Latest 10 alerts
    };
  }

  // Send SMS alerts via Twilio (if configured) or alternative service
  static async sendAlertSMS(alerts: Alert[]): Promise<boolean> {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
        console.warn('SMS alerts not configured - Twilio credentials missing');
        return false;
      }

      const criticalCount = alerts.filter(a => a.type === 'critical').length;
      const topAlert = alerts.find(a => a.type === 'critical') || alerts[0];
      
      const message = `🚨 LaundryIQ CRITICAL ALERT
${criticalCount} critical issue(s) detected

Primary: ${topAlert.title}
Impact: ${topAlert.impact}

Action: ${topAlert.suggestedAction}

Check email for full details.`;

      // Twilio SMS API call
      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          From: process.env.TWILIO_PHONE_NUMBER || '+18882345678',
          To: this.ownerContacts.phone,
          Body: message
        })
      });

      if (response.ok) {
        console.log('Critical alert SMS sent successfully');
        return true;
      } else {
        console.error('SMS send failed:', await response.text());
        return false;
      }

    } catch (error) {
      console.error('SMS alert failed:', error);
      return false;
    }
  }

  // Send WhatsApp alerts via Twilio WhatsApp API
  static async sendWhatsAppAlert(alerts: Alert[]): Promise<boolean> {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
        console.warn('WhatsApp alerts not configured - Twilio credentials missing');
        return false;
      }

      const criticalCount = alerts.filter(a => a.type === 'critical').length;
      const criticalAlerts = alerts.filter(a => a.type === 'critical').slice(0, 3);
      
      const message = `🚨 *LaundryIQ Critical Alert*

*${criticalCount} Critical Issues Detected*

${criticalAlerts.map((alert, i) => `
*${i + 1}. ${alert.title}*
📍 Impact: ${alert.impact}
🔧 Action: ${alert.suggestedAction}
⏰ ${alert.timestamp.toLocaleTimeString()}
`).join('')}

Check your email for complete details and resolution steps.

_Automated LaundryIQ Platform Monitoring_`;

      // Twilio WhatsApp API call
      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          From: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+14155238886'}`,
          To: `whatsapp:${this.ownerContacts.whatsapp}`,
          Body: message
        })
      });

      if (response.ok) {
        console.log('Critical alert WhatsApp sent successfully');
        return true;
      } else {
        console.error('WhatsApp send failed:', await response.text());
        return false;
      }

    } catch (error) {
      console.error('WhatsApp alert failed:', error);
      return false;
    }
  }

  // Test all notification channels
  static async testNotifications(): Promise<{ email: boolean; sms: boolean; whatsapp: boolean }> {
    const testAlert: Alert = {
      id: `test-${Date.now()}`,
      type: 'critical',
      category: 'system',
      title: 'Test Alert - System Check',
      description: 'This is a test alert to verify notification systems',
      impact: 'No actual impact - this is a test',
      suggestedAction: 'No action required - this is a test notification',
      timestamp: new Date(),
      resolved: false
    };

    const results = await Promise.allSettled([
      this.sendAlertEmail([testAlert]),
      this.sendAlertSMS([testAlert]),
      this.sendWhatsAppAlert([testAlert])
    ]);

    return {
      email: results[0].status === 'fulfilled' && results[0].value,
      sms: results[1].status === 'fulfilled' && results[1].value,
      whatsapp: results[2].status === 'fulfilled' && results[2].value
    };
  }

  // Get notification status
  static getNotificationStatus(): any {
    return {
      email: {
        configured: !!process.env.ALERT_EMAIL_USER && !!process.env.ALERT_EMAIL_PASS,
        recipient: this.ownerContacts.email
      },
      sms: {
        configured: !!process.env.TWILIO_ACCOUNT_SID && !!process.env.TWILIO_AUTH_TOKEN,
        recipient: this.ownerContacts.phone
      },
      whatsapp: {
        configured: !!process.env.TWILIO_ACCOUNT_SID && !!process.env.TWILIO_AUTH_TOKEN,
        recipient: this.ownerContacts.whatsapp
      }
    };
  }

  // Send new subscriber notification with tier details
  static async notifyNewSubscriber(subscriberData: any): Promise<boolean> {
    try {
      // Enhanced tier tracking with detailed information
      const tierDetails = {
        starter: { price: 149, features: "AI Diagnostics + Basic Intelligence", color: "#10b981" },
        professional: { price: 299, features: "Complete 8-Module Business Suite", color: "#3b82f6" },
        enterprise: { price: 599, features: "Multi-Location + Dedicated Support", color: "#8b5cf6" }
      };
      
      const currentTier = tierDetails[subscriberData.plan] || tierDetails.starter;
      const subscriptionValue = currentTier.price;
      
      const message = `🎉 NEW LAUNDRYIQ SUBSCRIBER!

Business: ${subscriberData.businessName || 'New Business'}
Tier: ${subscriberData.plan?.toUpperCase() || 'STARTER'} ($${subscriptionValue}/month)
Features: ${currentTier.features}
Owner: ${subscriberData.ownerName || subscriberData.email}
Email: ${subscriberData.email}
Phone: ${subscriberData.phone || 'Not provided'}
Locations: ${subscriberData.locations || 1}

💰 REVENUE IMPACT:
Monthly Revenue: +$${subscriptionValue}
Annual Value: +$${subscriptionValue * 12}
Tier Level: ${subscriberData.plan?.toUpperCase() || 'STARTER'}

🕐 Signed up: ${new Date().toLocaleString()}

🚀 Platform automatically onboarding new customer...`;

      // Send immediate notifications via all channels with tier details
      const results = await Promise.allSettled([
        this.sendSubscriberEmail(subscriberData, subscriptionValue, currentTier),
        this.sendSubscriberSMS(subscriberData, subscriptionValue, currentTier),
        this.sendSubscriberWhatsApp(subscriberData, subscriptionValue, currentTier)
      ]);

      console.log('🎉 New subscriber notifications sent:', {
        email: results[0].status === 'fulfilled',
        sms: results[1].status === 'fulfilled', 
        whatsapp: results[2].status === 'fulfilled'
      });

      return true;
    } catch (error) {
      console.error('Subscriber notification failed:', error);
      return false;
    }
  }

  // Send subscriber email notification with tier details
  static async sendSubscriberEmail(subscriberData: any, subscriptionValue: number, tierDetails: any): Promise<boolean> {
    try {
      if (!process.env.ALERT_EMAIL_USER && !process.env.ALERT_EMAIL_PASS) {
        console.warn('Subscriber email notification - credentials not configured');
        return false;
      }

      const transporter = nodemailer.createTransport(this.emailConfig);
      
      const emailHTML = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, ${tierDetails.color}, #1e40af); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">🎉 New LaundryIQ Subscriber!</h1>
            <p style="margin: 10px 0 0 0; font-size: 18px;">+$${subscriptionValue}/month revenue</p>
            <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 8px; margin-top: 15px;">
              <h2 style="margin: 0; font-size: 24px;">${subscriberData.plan?.toUpperCase() || 'STARTER'} TIER</h2>
              <p style="margin: 5px 0 0 0; font-size: 16px;">${tierDetails.features}</p>
            </div>
          </div>
          
          <div style="padding: 30px; background: #f8fafc;">
            <div style="background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #1e40af; margin-top: 0;">Customer Details</h2>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Business Name:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${subscriberData.businessName || 'New Business'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Tier:</td>
                  <td style="padding: 8px 0; color: #6b7280;"><span style="background: ${tierDetails.color}; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;">${subscriberData.plan?.toUpperCase() || 'STARTER'}</span> - $${subscriptionValue}/month</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Features:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${tierDetails.features}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Owner:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${subscriberData.ownerName || subscriberData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Email:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${subscriberData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Phone:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${subscriberData.phone || 'Not provided'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #374151;">Locations:</td>
                  <td style="padding: 8px 0; color: #6b7280;">${subscriberData.locations || 1}</td>
                </tr>
              </table>
            </div>
            
            <div style="background: #ecfdf5; border: 1px solid #d1fae5; padding: 20px; border-radius: 8px; margin-top: 20px;">
              <h3 style="color: #059669; margin-top: 0;">Revenue Impact</h3>
              <p style="margin: 5px 0;"><strong>Monthly Revenue:</strong> +$${subscriptionValue}</p>
              <p style="margin: 5px 0;"><strong>Annual Value:</strong> +$${subscriptionValue * 12}</p>
              <p style="margin: 5px 0;"><strong>Signup Time:</strong> ${new Date().toLocaleString()}</p>
            </div>
          </div>
          
          <div style="padding: 20px; text-align: center; background: #f1f5f9; color: #64748b; font-size: 14px;">
            <p>🚀 Platform automatically onboarding new customer with AI setup and welcome sequence</p>
            <p>LaundryIQ Enterprise Automation System</p>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: process.env.ALERT_EMAIL_USER || 'alerts@laundryiq.solutions',
        to: this.ownerContacts.email,
        subject: `🎉 ${subscriberData.plan?.toUpperCase() || 'STARTER'} TIER: +$${subscriptionValue}/month - ${subscriberData.businessName || subscriberData.email}`,
        html: emailHTML
      });

      return true;
    } catch (error) {
      console.error('Subscriber email notification failed:', error);
      return false;
    }
  }

  // Send subscriber SMS notification with tier details
  static async sendSubscriberSMS(subscriberData: any, subscriptionValue: number, tierDetails: any): Promise<boolean> {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
        console.warn('Subscriber SMS notification - Twilio credentials not configured');
        return false;
      }

      const message = `🎉 NEW LAUNDRYIQ SUBSCRIBER!

${subscriberData.businessName || 'New Business'}
TIER: ${subscriberData.plan?.toUpperCase() || 'STARTER'} 
Features: ${tierDetails.features}
Revenue: +$${subscriptionValue}/month

Owner: ${subscriberData.ownerName || subscriberData.email}
Email: ${subscriberData.email}

💰 TIER VALUE:
Monthly: +$${subscriptionValue}
Annual: +$${subscriptionValue * 12}

🕐 Time: ${new Date().toLocaleTimeString()}

Check email for full tier details!`;

      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          From: process.env.TWILIO_PHONE_NUMBER || '+18882345678',
          To: this.ownerContacts.phone,
          Body: message
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Subscriber SMS notification failed:', error);
      return false;
    }
  }

  // Send subscriber WhatsApp notification with tier details
  static async sendSubscriberWhatsApp(subscriberData: any, subscriptionValue: number, tierDetails: any): Promise<boolean> {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
        console.warn('Subscriber WhatsApp notification - Twilio credentials not configured');
        return false;
      }

      const message = `🎉 *NEW LAUNDRYIQ SUBSCRIBER!*

*${subscriberData.businessName || 'New Business'}*
🏆 *TIER:* ${subscriberData.plan?.toUpperCase() || 'STARTER'}
📋 *Features:* ${tierDetails.features}
💰 *Revenue:* +$${subscriptionValue}/month

👤 *Customer Details:*
• Owner: ${subscriberData.ownerName || subscriberData.email}
• Email: ${subscriberData.email}
• Phone: ${subscriberData.phone || 'Not provided'}
• Locations: ${subscriberData.locations || 1}

💵 *${subscriberData.plan?.toUpperCase() || 'STARTER'} TIER VALUE:*
• Monthly: +$${subscriptionValue}
• Annual: +$${subscriptionValue * 12}

⏰ *Signed up:* ${new Date().toLocaleString()}

🚀 _Platform automatically onboarding ${subscriberData.plan?.toUpperCase() || 'STARTER'} tier customer with AI setup and welcome sequence_

_LaundryIQ Enterprise Platform_`;

      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          From: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+14155238886'}`,
          To: `whatsapp:${this.ownerContacts.whatsapp}`,
          Body: message
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Subscriber WhatsApp notification failed:', error);
      return false;
    }
  }

  // Set up monitoring schedule (run every 5 minutes)
  static startMonitoring(): void {
    console.log('Starting LaundryIQ health monitoring...');
    
    // Run initial health check
    this.runHealthCheck();
    
    // Schedule regular health checks every 5 minutes
    setInterval(async () => {
      try {
        await this.runHealthCheck();
      } catch (error) {
        console.error('Scheduled health check failed:', error);
      }
    }, 5 * 60 * 1000); // 5 minutes

    console.log('Health monitoring active - checking every 5 minutes');
  }
}