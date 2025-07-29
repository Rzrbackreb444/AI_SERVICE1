export interface BusinessIntegration {
  id: string;
  name: string;
  category: 'accounting' | 'marketing' | 'delivery' | 'payment' | 'communication' | 'hr' | 'analytics';
  description: string;
  businessSizes: ('single' | 'chain' | 'enterprise')[];
  priority: 'essential' | 'high' | 'medium' | 'low';
  setupComplexity: 'easy' | 'moderate' | 'complex';
  monthlyValue: number;
  connectionStatus: 'connected' | 'available' | 'coming_soon';
  features: string[];
  credentials?: {
    required: string[];
    optional: string[];
  };
}

export class BusinessIntegrations {
  
  static getAllIntegrations(): BusinessIntegration[] {
    return [
      // Essential Accounting
      {
        id: 'quickbooks',
        name: 'QuickBooks Online',
        category: 'accounting',
        description: 'Complete accounting and financial management',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'essential',
        setupComplexity: 'easy',
        monthlyValue: 750,
        connectionStatus: 'connected',
        features: ['Auto transaction sync', 'Tax reporting', 'Expense tracking', 'P&L statements'],
        credentials: {
          required: ['access_token', 'company_id'],
          optional: ['refresh_token']
        }
      },
      
      // Payment Processing
      {
        id: 'stripe',
        name: 'Stripe Payments',
        category: 'payment',
        description: 'Complete payment processing and subscriptions',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'essential',
        setupComplexity: 'easy',
        monthlyValue: 500,
        connectionStatus: 'connected',
        features: ['Credit card processing', 'Mobile payments', 'Recurring billing', 'Analytics'],
        credentials: {
          required: ['secret_key', 'public_key'],
          optional: ['webhook_secret']
        }
      },
      
      // Marketing Automation
      {
        id: 'mailchimp',
        name: 'Mailchimp',
        category: 'marketing',
        description: 'Email marketing and customer engagement',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'high',
        setupComplexity: 'easy',
        monthlyValue: 300,
        connectionStatus: 'available',
        features: ['Email campaigns', 'Customer segmentation', 'Automation workflows', 'Analytics'],
        credentials: {
          required: ['api_key'],
          optional: ['server_prefix']
        }
      },
      
      // Delivery Services
      {
        id: 'doordash',
        name: 'DoorDash Drive',
        category: 'delivery',
        description: 'On-demand pickup and delivery service',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'medium',
        setupComplexity: 'moderate',
        monthlyValue: 400,
        connectionStatus: 'available',
        features: ['Same-day delivery', 'Real-time tracking', 'Driver management', 'Customer notifications'],
        credentials: {
          required: ['access_token', 'developer_id'],
          optional: ['webhook_secret']
        }
      },
      
      // Communication
      {
        id: 'twilio',
        name: 'Twilio SMS & Voice',
        category: 'communication',
        description: 'SMS notifications and voice communications',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'high',
        setupComplexity: 'easy',
        monthlyValue: 200,
        connectionStatus: 'connected',
        features: ['SMS notifications', 'Voice calls', 'WhatsApp messaging', 'Two-way messaging'],
        credentials: {
          required: ['account_sid', 'auth_token', 'phone_number'],
          optional: ['whatsapp_number']
        }
      },
      
      // Analytics - Single Location
      {
        id: 'google_analytics',
        name: 'Google Analytics',
        category: 'analytics',
        description: 'Website and customer behavior analytics',
        businessSizes: ['single', 'chain', 'enterprise'],
        priority: 'medium',
        setupComplexity: 'easy',
        monthlyValue: 150,
        connectionStatus: 'available',
        features: ['Website analytics', 'Customer insights', 'Traffic analysis', 'Goal tracking'],
        credentials: {
          required: ['tracking_id'],
          optional: ['service_account_key']
        }
      },
      
      // Chain/Enterprise Level
      {
        id: 'hubspot',
        name: 'HubSpot CRM',
        category: 'marketing',
        description: 'Advanced CRM and marketing automation',
        businessSizes: ['chain', 'enterprise'],
        priority: 'high',
        setupComplexity: 'moderate',
        monthlyValue: 800,
        connectionStatus: 'available',
        features: ['Lead management', 'Sales pipeline', 'Marketing automation', 'Reporting'],
        credentials: {
          required: ['api_key'],
          optional: ['portal_id']
        }
      },
      
      {
        id: 'when2work',
        name: 'When2Work Scheduling',
        category: 'hr',
        description: 'Employee scheduling and time tracking',
        businessSizes: ['chain', 'enterprise'],
        priority: 'medium',
        setupComplexity: 'moderate',
        monthlyValue: 250,
        connectionStatus: 'available',
        features: ['Employee scheduling', 'Time tracking', 'Payroll integration', 'Mobile app'],
        credentials: {
          required: ['api_key', 'username'],
          optional: ['password']
        }
      },
      
      // Enterprise Level
      {
        id: 'netsuite',
        name: 'NetSuite ERP',
        category: 'accounting',
        description: 'Complete enterprise resource planning',
        businessSizes: ['enterprise'],
        priority: 'essential',
        setupComplexity: 'complex',
        monthlyValue: 2000,
        connectionStatus: 'available',
        features: ['Full ERP', 'Multi-location', 'Advanced reporting', 'Supply chain'],
        credentials: {
          required: ['account_id', 'consumer_key', 'consumer_secret', 'token_id', 'token_secret'],
          optional: ['script_id']
        }
      },
      
      {
        id: 'salesforce',
        name: 'Salesforce CRM',
        category: 'marketing',
        description: 'Enterprise-grade customer relationship management',
        businessSizes: ['enterprise'],
        priority: 'high',
        setupComplexity: 'complex',
        monthlyValue: 1500,
        connectionStatus: 'available',
        features: ['Advanced CRM', 'Lead scoring', 'Custom workflows', 'AI insights'],
        credentials: {
          required: ['client_id', 'client_secret', 'username', 'password', 'security_token'],
          optional: ['instance_url']
        }
      },
      
      {
        id: 'adp',
        name: 'ADP Workforce Now',
        category: 'hr',
        description: 'Complete HR and payroll management',
        businessSizes: ['enterprise'],
        priority: 'essential',
        setupComplexity: 'complex',
        monthlyValue: 1200,
        connectionStatus: 'available',
        features: ['Payroll processing', 'Benefits administration', 'HR compliance', 'Reporting'],
        credentials: {
          required: ['client_id', 'client_secret', 'certificate'],
          optional: ['private_key']
        }
      },
      
      // Additional Useful Integrations
      {
        id: 'wordpress',
        name: 'WordPress Website',
        category: 'marketing',
        description: 'Website content management and SEO',
        businessSizes: ['single', 'chain'],
        priority: 'medium',
        setupComplexity: 'easy',
        monthlyValue: 200,
        connectionStatus: 'available',
        features: ['Content management', 'SEO optimization', 'Blog publishing', 'Customer portal'],
        credentials: {
          required: ['site_url', 'username', 'application_password'],
          optional: ['api_key']
        }
      }
    ];
  }

  static getIntegrationsByBusinessSize(businessSize: 'single' | 'chain' | 'enterprise'): BusinessIntegration[] {
    return this.getAllIntegrations().filter(integration => 
      integration.businessSizes.includes(businessSize)
    ).sort((a, b) => {
      // Sort by priority, then by setup complexity
      const priorityOrder = { essential: 0, high: 1, medium: 2, low: 3 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      const complexityOrder = { easy: 0, moderate: 1, complex: 2 };
      return complexityOrder[a.setupComplexity] - complexityOrder[b.setupComplexity];
    });
  }

  static getEssentialIntegrations(businessSize: 'single' | 'chain' | 'enterprise'): BusinessIntegration[] {
    const sizeMap = {
      single: ['quickbooks', 'stripe', 'mailchimp', 'google_analytics'],
      chain: ['quickbooks', 'stripe', 'hubspot', 'when2work', 'twilio'],
      enterprise: ['netsuite', 'stripe', 'salesforce', 'adp', 'twilio']
    };
    
    const essentialIds = sizeMap[businessSize] || sizeMap.single;
    return this.getAllIntegrations().filter(integration => 
      essentialIds.includes(integration.id)
    );
  }

  static async testIntegration(integrationId: string, credentials: any): Promise<{ success: boolean; message: string }> {
    const integration = this.getAllIntegrations().find(i => i.id === integrationId);
    
    if (!integration) {
      return { success: false, message: 'Integration not found' };
    }

    // Validate required credentials
    if (integration.credentials) {
      const missing = integration.credentials.required.filter(field => !credentials[field]);
      if (missing.length > 0) {
        return { 
          success: false, 
          message: `Missing required credentials: ${missing.join(', ')}` 
        };
      }
    }

    // Simulate connection test based on integration type
    try {
      switch (integrationId) {
        case 'quickbooks':
          // In real implementation, test QuickBooks API connection
          if (!credentials.access_token?.startsWith('QB')) {
            return { success: false, message: 'Invalid QuickBooks access token format' };
          }
          break;
          
        case 'stripe':
          // In real implementation, test Stripe API connection
          if (!credentials.secret_key?.startsWith('sk_')) {
            return { success: false, message: 'Invalid Stripe secret key format' };
          }
          break;
          
        case 'mailchimp':
          // In real implementation, test Mailchimp API connection
          if (!credentials.api_key?.includes('-')) {
            return { success: false, message: 'Invalid Mailchimp API key format' };
          }
          break;
          
        case 'twilio':
          // In real implementation, test Twilio API connection
          if (!credentials.account_sid?.startsWith('AC')) {
            return { success: false, message: 'Invalid Twilio Account SID format' };
          }
          break;
          
        default:
          // Generic validation for other integrations
          break;
      }
      
      return { 
        success: true, 
        message: `${integration.name} connected successfully` 
      };
      
    } catch (error) {
      return { 
        success: false, 
        message: `Connection failed: ${error}` 
      };
    }
  }

  static getIntegrationHealth(): any {
    const integrations = this.getAllIntegrations();
    const connected = integrations.filter(i => i.connectionStatus === 'connected');
    const available = integrations.filter(i => i.connectionStatus === 'available');
    
    return {
      total: integrations.length,
      connected: connected.length,
      available: available.length,
      totalValue: connected.reduce((sum, i) => sum + i.monthlyValue, 0),
      categories: {
        accounting: integrations.filter(i => i.category === 'accounting').length,
        marketing: integrations.filter(i => i.category === 'marketing').length,
        payment: integrations.filter(i => i.category === 'payment').length,
        delivery: integrations.filter(i => i.category === 'delivery').length,
        communication: integrations.filter(i => i.category === 'communication').length,
        hr: integrations.filter(i => i.category === 'hr').length,
        analytics: integrations.filter(i => i.category === 'analytics').length
      },
      priorityBreakdown: {
        essential: integrations.filter(i => i.priority === 'essential').length,
        high: integrations.filter(i => i.priority === 'high').length,
        medium: integrations.filter(i => i.priority === 'medium').length,
        low: integrations.filter(i => i.priority === 'low').length
      }
    };
  }

  static getSetupRecommendations(businessSize: 'single' | 'chain' | 'enterprise'): any {
    const essential = this.getEssentialIntegrations(businessSize);
    const allForSize = this.getIntegrationsByBusinessSize(businessSize);
    
    const setupOrder = essential.concat(
      allForSize.filter(i => 
        !essential.find(e => e.id === i.id) && 
        i.priority === 'high' && 
        i.setupComplexity === 'easy'
      )
    );

    return {
      businessSize,
      phase1: setupOrder.slice(0, 3).map(i => ({
        id: i.id,
        name: i.name,
        priority: i.priority,
        estimatedSetupTime: i.setupComplexity === 'easy' ? '15 min' : 
                           i.setupComplexity === 'moderate' ? '1 hour' : '2-4 hours',
        monthlyValue: i.monthlyValue
      })),
      phase2: setupOrder.slice(3, 6).map(i => ({
        id: i.id,
        name: i.name,
        priority: i.priority,
        estimatedSetupTime: i.setupComplexity === 'easy' ? '15 min' : 
                           i.setupComplexity === 'moderate' ? '1 hour' : '2-4 hours',
        monthlyValue: i.monthlyValue
      })),
      totalValue: setupOrder.reduce((sum, i) => sum + i.monthlyValue, 0),
      estimatedTimeToValue: businessSize === 'single' ? '2-3 hours' :
                           businessSize === 'chain' ? '1-2 days' : '1-2 weeks'
    };
  }
}