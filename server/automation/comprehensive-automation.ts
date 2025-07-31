import { sendGridAutomation } from './sendgrid-automation';
import { twilioWhatsApp } from './twilio-whatsapp-integration';

export interface AutomationTrigger {
  event: 'customer_signup' | 'payment_failed' | 'trial_expired' | 'equipment_alert' | 'high_value_lead';
  customer: {
    email?: string;
    phone?: string;
    name?: string;
    businessType?: string;
    monthlyRevenue?: number;
    equipmentCount?: number;
    leadScore?: number;
  };
  eventData?: any;
}

export class ComprehensiveAutomation {
  
  // Master automation orchestrator
  async triggerAutomation(trigger: AutomationTrigger): Promise<void> {
    const { event, customer, eventData } = trigger;
    
    console.log(`🤖 Triggering automation: ${event} for ${customer.email || customer.phone}`);

    try {
      switch (event) {
        case 'customer_signup':
          await this.handleCustomerSignup(customer);
          break;
          
        case 'payment_failed':
          await this.handlePaymentFailed(customer, eventData);
          break;
          
        case 'trial_expired':
          await this.handleTrialExpired(customer);
          break;
          
        case 'equipment_alert':
          await this.handleEquipmentAlert(customer, eventData);
          break;
          
        case 'high_value_lead':
          await this.handleHighValueLead(customer, eventData);
          break;
          
        default:
          console.warn(`Unknown automation event: ${event}`);
      }
    } catch (error) {
      console.error(`Automation failed for ${event}:`, error);
      
      // Notify owner of automation failure
      await this.notifyOwnerOfFailure(event, customer, error);
    }
  }

  // Customer signup automation flow
  private async handleCustomerSignup(customer: any): Promise<void> {
    const automationPromises = [];

    // 1. Send welcome email sequence
    if (customer.email) {
      automationPromises.push(
        sendGridAutomation.triggerWelcomeSequence(customer.email, customer)
      );
    }

    // 2. Start WhatsApp onboarding if phone provided
    if (customer.phone) {
      automationPromises.push(
        twilioWhatsApp.triggerOnboardingSequence(customer.phone, customer.businessType || 'laundromat')
      );
    }

    // 3. Notify owner of new signup
    automationPromises.push(
      sendGridAutomation.notifyOwner('new_customer', {
        customerName: customer.name || 'New Customer',
        email: customer.email || 'No email',
        phone: customer.phone || 'No phone',
        businessType: customer.businessType || 'Unknown',
        equipmentCount: customer.equipmentCount || 'Unknown',
        monthlyRevenue: customer.monthlyRevenue || 'Unknown',
        leadScore: customer.leadScore || 50,
        signupTime: new Date().toISOString()
      })
    );

    // 4. Schedule follow-up automation
    setTimeout(() => {
      this.sendCustomerCheckIn(customer).catch(console.error);
    }, 86400000); // 24 hours

    await Promise.all(automationPromises);
    console.log(`✅ Customer signup automation completed for ${customer.email || customer.phone}`);
  }

  // Payment failure recovery automation
  private async handlePaymentFailed(customer: any, paymentData: any): Promise<void> {
    const automationPromises = [];

    // 1. Send payment recovery email
    if (customer.email) {
      automationPromises.push(
        sendGridAutomation.triggerPaymentRecovery(
          customer.email, 
          customer, 
          paymentData?.failure_reason || 'Card declined'
        )
      );
    }

    // 2. Send WhatsApp payment alert
    if (customer.phone) {
      const message = `Hi ${customer.name || 'there'}, your LaundryIQ payment didn't go through. Update your payment method to keep your AI diagnostics active: [payment link]`;
      automationPromises.push(
        twilioWhatsApp.sendWhatsAppMessage(customer.phone, message)
      );
    }

    // 3. Notify owner of payment failure
    automationPromises.push(
      twilioWhatsApp.notifyOwner('payment_failed', {
        customer: customer.name || customer.email,
        amount: paymentData?.amount || 'Unknown',
        timestamp: new Date().toISOString(),
        failureReason: paymentData?.failure_reason || 'Unknown'
      })
    );

    await Promise.all(automationPromises);
    console.log(`💳 Payment recovery automation triggered for ${customer.email}`);
  }

  // Trial expiration automation
  private async handleTrialExpired(customer: any): Promise<void> {
    const automationPromises = [];

    // 1. Send conversion email
    if (customer.email) {
      const conversionEmail = await sendGridAutomation.generatePersonalizedEmail(
        customer,
        'trial_expired_conversion',
        {
          savings: '$156K like Metro Laundromat',
          features: 'AI diagnostics + business intelligence',
          urgency: 'Last chance to save 75% vs competitors'
        }
      );
      automationPromises.push(
        sendGridAutomation.sendEmail(customer.email, conversionEmail)
      );
    }

    // 2. Send WhatsApp follow-up
    if (customer.phone) {
      const message = `Your LaundryIQ trial expired! Don't lose AI diagnostics that could save $300+ per service call. Upgrade now for just $149/month: [upgrade link]`;
      automationPromises.push(
        twilioWhatsApp.sendWhatsAppMessage(customer.phone, message)
      );
    }

    await Promise.all(automationPromises);
  }

  // Equipment alert automation
  private async handleEquipmentAlert(customer: any, alertData: any): Promise<void> {
    const automationPromises = [];

    // 1. Send equipment alert via email
    if (customer.email) {
      const alertEmail = await sendGridAutomation.generatePersonalizedEmail(
        customer,
        'equipment_alert',
        alertData
      );
      automationPromises.push(
        sendGridAutomation.sendEmail(customer.email, alertEmail)
      );
    }

    // 2. Send immediate WhatsApp alert
    if (customer.phone) {
      automationPromises.push(
        twilioWhatsApp.sendBusinessAlert(customer.phone, 'equipment_warning', alertData)
      );
    }

    // 3. Send SMS for critical alerts
    if (alertData.priority === 'critical' && customer.phone) {
      const criticalMessage = `🚨 CRITICAL: ${alertData.machineName} failure predicted in ${alertData.timeframe}. Take action now to prevent $${alertData.costAvoidance} loss.`;
      automationPromises.push(
        twilioWhatsApp.sendSMS(customer.phone, criticalMessage)
      );
    }

    await Promise.all(automationPromises);
  }

  // High-value lead automation
  private async handleHighValueLead(customer: any, leadData: any): Promise<void> {
    const automationPromises = [];

    // 1. Notify owner immediately
    automationPromises.push(
      twilioWhatsApp.notifyOwner('high_value_lead', {
        businessName: leadData.businessName || customer.name,
        contactName: customer.name,
        email: customer.email,
        phone: customer.phone,
        locationCount: leadData.locationCount || 1,
        estimatedRevenue: leadData.estimatedRevenue || customer.monthlyRevenue,
        leadScore: customer.leadScore || 85,
        interestLevel: leadData.interestLevel || 'High',
        nextAction: 'Personal outreach within 2 hours'
      })
    );

    // 2. Send personalized welcome for high-value prospects
    if (customer.email) {
      const vipEmail = await sendGridAutomation.generatePersonalizedEmail(
        { ...customer, isVIP: true },
        'high_value_welcome',
        leadData
      );
      automationPromises.push(
        sendGridAutomation.sendEmail(customer.email, vipEmail)
      );
    }

    // 3. Schedule personal follow-up
    setTimeout(() => {
      this.schedulePersonalOutreach(customer, leadData).catch(console.error);
    }, 7200000); // 2 hours

    await Promise.all(automationPromises);
  }

  // Customer check-in automation
  private async sendCustomerCheckIn(customer: any): Promise<void> {
    if (customer.email) {
      const checkInEmail = await sendGridAutomation.generatePersonalizedEmail(
        customer,
        'customer_checkin',
        {
          daysSinceSignup: 1,
          features: 'AI diagnostics, parts integration, location intelligence'
        }
      );
      await sendGridAutomation.sendEmail(customer.email, checkInEmail);
    }

    if (customer.phone) {
      const checkInMessage = `How's your first day with LaundryIQ going? Any questions about equipment diagnostics or integrations? Reply for instant help!`;
      await twilioWhatsApp.sendWhatsAppMessage(customer.phone, checkInMessage);
    }
  }

  // Schedule personal outreach for VIP leads
  private async schedulePersonalOutreach(customer: any, leadData: any): Promise<void> {
    // Notify owner to make personal contact
    await twilioWhatsApp.notifyOwner('high_value_lead', {
      urgentAction: true,
      customer: customer.name,
      email: customer.email,
      phone: customer.phone,
      valueIndicators: [
        `${leadData.locationCount || 1} locations`,
        `$${leadData.estimatedRevenue || customer.monthlyRevenue || '10K+'}/month revenue`,
        `Lead score: ${customer.leadScore || 85}/100`
      ].join(', '),
      recommendedApproach: 'Direct phone call within next 2 hours while lead is hot'
    });
  }

  // Automation failure notification
  private async notifyOwnerOfFailure(event: string, customer: any, error: any): Promise<void> {
    try {
      await twilioWhatsApp.notifyOwner('automation_failure' as any, {
        event,
        customer: customer.email || customer.phone || 'Unknown',
        error: error.message || 'Unknown error',
        timestamp: new Date().toISOString(),
        action: 'Manual intervention required'
      });
    } catch (notificationError) {
      console.error('Failed to notify owner of automation failure:', notificationError);
    }
  }

  // Test automation system
  async testAutomationFlow(testCustomer: any): Promise<void> {
    console.log('🧪 Testing automation flow with:', testCustomer);
    
    await this.triggerAutomation({
      event: 'customer_signup',
      customer: {
        email: testCustomer.email || 'test@laundryiq.solutions',
        phone: testCustomer.phone || '+14798834314',
        name: testCustomer.name || 'Test Customer',
        businessType: 'laundromat',
        equipmentCount: 5,
        monthlyRevenue: 15000,
        leadScore: 75
      }
    });
    
    console.log('✅ Test automation completed');
  }
}

export const comprehensiveAutomation = new ComprehensiveAutomation();