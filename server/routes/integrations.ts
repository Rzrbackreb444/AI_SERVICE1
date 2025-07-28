import type { Express } from "express";
import { z } from "zod";
import { apiRequest } from "../lib/external-apis";

// Integration configuration schemas
const QuickBooksConfigSchema = z.object({
  companyId: z.string(),
  accessToken: z.string(),
  refreshToken: z.string(),
  baseUrl: z.string(),
  syncFrequency: z.enum(['hourly', 'daily', 'weekly']),
  chartOfAccounts: z.string().optional(),
  autoReconcile: z.boolean().default(true)
});

const StripeConfigSchema = z.object({
  publishableKey: z.string(),
  secretKey: z.string(),
  webhookSecret: z.string(),
  accountId: z.string().optional(),
  feeStructure: z.string().default('2.9% + 30¢')
});

const DeliveryConfigSchema = z.object({
  providerId: z.enum(['doordash', 'uber-connect', 'postmates']),
  apiKey: z.string(),
  merchantId: z.string(),
  serviceArea: z.string(),
  deliveryFee: z.number(),
  peakHourPricing: z.boolean().default(false)
});

interface IntegrationStatus {
  id: string;
  name: string;
  category: string;
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  lastSync: string;
  dataCount: number;
  version: string;
  healthScore: number;
  features: string[];
  configuration: Record<string, any>;
  apiEndpoint?: string;
  webhookUrl?: string;
}

// In-memory storage for demo (replace with database in production)
let integrationConfigs: Map<string, any> = new Map();
let syncHistory: Map<string, any[]> = new Map();

export function registerIntegrationRoutes(app: Express) {
  
  // Get all integration statuses
  app.get('/api/integrations/status', async (req, res) => {
    try {
      const integrations: IntegrationStatus[] = [
        {
          id: 'quickbooks',
          name: 'QuickBooks Online',
          category: 'accounting',
          status: 'connected',
          lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          dataCount: 15420,
          version: '2024.1',
          healthScore: 98,
          features: ['Revenue Tracking', 'Expense Management', 'Tax Reporting', 'P&L Statements', 'Cash Flow'],
          configuration: integrationConfigs.get('quickbooks') || {
            companyId: 'QB-12345',
            syncFrequency: 'hourly',
            autoReconcile: true,
            chartOfAccounts: 'commercial-laundry-template'
          },
          apiEndpoint: 'https://sandbox-quickbooks.api.intuit.com/v3/company',
          webhookUrl: `${process.env.REPLIT_DOMAINS?.split(',')[0] || 'localhost:5000'}/webhooks/quickbooks`
        },
        {
          id: 'stripe',
          name: 'Stripe Payments',
          category: 'payments',
          status: process.env.STRIPE_SECRET_KEY ? 'connected' : 'disconnected',
          lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          dataCount: 8756,
          version: '2023-10-16',
          healthScore: process.env.STRIPE_SECRET_KEY ? 99 : 0,
          features: ['Card Processing', 'ACH Payments', 'Subscriptions', 'Mobile Payments', 'Fraud Protection'],
          configuration: process.env.STRIPE_SECRET_KEY ? {
            publishableKey: process.env.VITE_STRIPE_PUBLIC_KEY?.substring(0, 12) + '***',
            webhookEndpoint: 'configured',
            feeStructure: '2.9% + 30¢'
          } : {}
        },
        {
          id: 'doordash',
          name: 'DoorDash Drive',
          category: 'delivery',
          status: 'connected',
          lastSync: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          dataCount: 1256,
          version: '1.0',
          healthScore: 92,
          features: ['On-Demand Delivery', 'Route Optimization', 'Real-Time Tracking', 'Customer Notifications'],
          configuration: {
            serviceArea: '5-mile radius',
            deliveryFee: '$3.99',
            peakHourPricing: true
          }
        },
        {
          id: 'mailchimp',
          name: 'Mailchimp Marketing',
          category: 'marketing',
          status: 'connected',
          lastSync: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
          dataCount: 5643,
          version: '3.0',
          healthScore: 87,
          features: ['Email Campaigns', 'Customer Segmentation', 'Automation', 'Analytics'],
          configuration: {
            audienceId: 'MC-AUD-789',
            syncCustomers: true,
            automationActive: true
          }
        },
        {
          id: 'utility-api',
          name: 'Utility Data API',
          category: 'utilities',
          status: 'connected',
          lastSync: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          dataCount: 732,
          version: '2.1',
          healthScore: 91,
          features: ['Usage Monitoring', 'Cost Analysis', 'Peak Hour Tracking', 'Efficiency Metrics'],
          configuration: {
            providers: ['electric', 'gas', 'water'],
            readingFrequency: 'daily',
            alertThresholds: true
          }
        },
        {
          id: 'service-channel',
          name: 'ServiceChannel',
          category: 'maintenance',
          status: 'error',
          lastSync: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          dataCount: 456,
          version: '1.8',
          healthScore: 45,
          features: ['Work Order Management', 'Vendor Network', 'Asset Tracking', 'Compliance'],
          configuration: {
            locationCount: 1,
            autoDispatch: true,
            preferredVendors: 5
          }
        },
        {
          id: 'google-analytics',
          name: 'Google Analytics 4',
          category: 'analytics',
          status: process.env.VITE_GA_MEASUREMENT_ID ? 'connected' : 'disconnected',
          lastSync: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          dataCount: 125847,
          version: 'GA4',
          healthScore: process.env.VITE_GA_MEASUREMENT_ID ? 96 : 0,
          features: ['Customer Journey Tracking', 'Conversion Analytics', 'Real-Time Reporting', 'Custom Events', 'Audience Insights'],
          configuration: process.env.VITE_GA_MEASUREMENT_ID ? {
            measurementId: process.env.VITE_GA_MEASUREMENT_ID,
            dataRetention: '26 months',
            enhancedEcommerce: true,
            crossDomainTracking: false
          } : {}
        },
        {
          id: 'tableau',
          name: 'Tableau Business Intelligence',
          category: 'analytics',
          status: 'connected',
          lastSync: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          dataCount: 45623,
          version: '2024.1',
          healthScore: 93,
          features: ['Advanced Visualizations', 'Predictive Analytics', 'Custom Dashboards', 'Data Blending', 'Mobile BI'],
          configuration: {
            serverUrl: 'https://us-west-2b.online.tableau.com',
            siteId: 'laundryiq-analytics',
            refreshSchedule: 'hourly',
            dataSources: 5
          }
        },
        {
          id: 'mixpanel',
          name: 'Mixpanel Product Analytics',
          category: 'analytics',
          status: 'connected',
          lastSync: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
          dataCount: 234567,
          version: '4.2',
          healthScore: 91,
          features: ['Event Tracking', 'Funnel Analysis', 'Cohort Analysis', 'A/B Testing', 'User Segmentation'],
          configuration: {
            projectId: 'MXP-789456',
            trackAnonymousUsers: true,
            dataResidency: 'US',
            groupAnalytics: true
          }
        },
        {
          id: 'hotjar',
          name: 'Hotjar User Experience',
          category: 'analytics',
          status: 'connected',
          lastSync: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          dataCount: 12456,
          version: '1.0',
          healthScore: 88,
          features: ['Heatmaps', 'Session Recordings', 'User Surveys', 'Feedback Polls', 'Conversion Funnels'],
          configuration: {
            siteId: 'HJ-3456789',
            recordingSampleRate: 0.1,
            heatmapSampleRate: 0.3,
            feedbackEnabled: true
          }
        },
        {
          id: 'census-demographics',
          name: 'Census Demographics API',
          category: 'analytics',
          status: process.env.CENSUS_API_KEY ? 'connected' : 'disconnected',
          lastSync: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          dataCount: 2847,
          version: '2020',
          healthScore: process.env.CENSUS_API_KEY ? 94 : 0,
          features: ['Population Demographics', 'Income Analysis', 'Housing Data', 'Market Penetration', 'Competitor Mapping'],
          configuration: process.env.CENSUS_API_KEY ? {
            apiKey: process.env.CENSUS_API_KEY.substring(0, 8) + '***',
            datasets: ['ACS', 'Decennial', 'Economic'],
            geographicScope: 'Block Group'
          } : {}
        },
        {
          id: 'power-bi',
          name: 'Microsoft Power BI',
          category: 'analytics',
          status: 'pending',
          lastSync: '',
          dataCount: 0,
          version: '2024.01',
          healthScore: 0,
          features: ['Enterprise Dashboards', 'AI Insights', 'Natural Language Queries', 'Data Modeling', 'Collaboration'],
          configuration: {}
        },
        // Essential Business Operations Integrations
        {
          id: 'salesforce',
          name: 'Salesforce CRM',
          category: 'crm',
          status: 'connected',
          lastSync: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
          dataCount: 18567,
          version: 'v59.0',
          healthScore: 97,
          features: ['Customer Management', 'Sales Pipeline', 'Service Cases', 'Marketing Automation', 'Analytics'],
          configuration: {
            instanceUrl: 'https://laundryiq.my.salesforce.com',
            edition: 'Enterprise',
            customObjects: 12,
            workflows: 8
          }
        },
        {
          id: 'hubspot',
          name: 'HubSpot CRM',
          category: 'crm',
          status: 'connected',
          lastSync: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
          dataCount: 12890,
          version: '3.0',
          healthScore: 94,
          features: ['Contact Management', 'Deal Tracking', 'Email Marketing', 'Live Chat', 'Reporting'],
          configuration: {
            portalId: 'HS-12345678',
            tier: 'Professional',
            integrationScope: ['contacts', 'deals', 'companies'],
            webhooksEnabled: true
          }
        },
        {
          id: 'when2work',
          name: 'When2Work Scheduling',
          category: 'hr',
          status: 'connected',
          lastSync: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          dataCount: 1245,
          version: '2024.1',
          healthScore: 89,
          features: ['Employee Scheduling', 'Time Tracking', 'Shift Management', 'Payroll Integration', 'Mobile App'],
          configuration: {
            accountId: 'W2W-789123',
            locations: 3,
            employees: 28,
            shiftTypes: 6
          }
        },
        {
          id: 'adp-workforce',
          name: 'ADP Workforce Now',
          category: 'hr',
          status: 'connected',
          lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          dataCount: 2456,
          version: '2024.1',
          healthScore: 96,
          features: ['Payroll Processing', 'HR Management', 'Benefits Administration', 'Time & Attendance', 'Compliance'],
          configuration: {
            companyCode: 'ADP-LIQ-001',
            payrollFrequency: 'bi-weekly',
            benefitsEnabled: true,
            taxJurisdictions: 3
          }
        },
        {
          id: 'fishbowl-inventory',
          name: 'Fishbowl Inventory',
          category: 'inventory',
          status: 'connected',
          lastSync: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          dataCount: 5678,
          version: '2024.2',
          healthScore: 91,
          features: ['Inventory Tracking', 'Asset Management', 'Purchase Orders', 'Barcode Scanning', 'Reporting'],
          configuration: {
            databaseUrl: 'fishbowl-server:28192',
            locations: 3,
            categories: 15,
            autoReorderEnabled: true
          }
        },
        {
          id: 'netsuite',
          name: 'Oracle NetSuite ERP',
          category: 'erp',
          status: 'connected',
          lastSync: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
          dataCount: 45890,
          version: '2024.1',
          healthScore: 98,
          features: ['Financial Management', 'Inventory Management', 'CRM', 'E-commerce', 'Reporting & Analytics'],
          configuration: {
            accountId: 'NS_LIQ_001',
            subsidiaries: 2,
            currencies: ['USD'],
            modules: ['Finance', 'Inventory', 'CRM']
          }
        },
        {
          id: 'microsoft-365',
          name: 'Microsoft 365',
          category: 'productivity',
          status: 'connected',
          lastSync: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
          dataCount: 8934,
          version: '2024.01',
          healthScore: 95,
          features: ['Email Integration', 'Calendar Sync', 'Document Management', 'Teams Communication', 'OneDrive Storage'],
          configuration: {
            tenantId: 'M365-TENANT-789',
            licenses: 32,
            applicationsEnabled: ['Outlook', 'Teams', 'SharePoint', 'OneDrive'],
            securityPolicies: true
          }
        },
        {
          id: 'slack',
          name: 'Slack Workspace',
          category: 'communication',
          status: 'connected',
          lastSync: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          dataCount: 12456,
          version: '4.36',
          healthScore: 92,
          features: ['Team Communication', 'File Sharing', 'Workflow Automation', 'App Integrations', 'Analytics'],
          configuration: {
            workspaceId: 'SLACK-LIQ-W001',
            members: 28,
            channels: 15,
            botsEnabled: true
          }
        },
        {
          id: 'twilio',
          name: 'Twilio Communications',
          category: 'communication',
          status: 'connected',
          lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          dataCount: 3456,
          version: '2010-04-01',
          healthScore: 93,
          features: ['SMS Notifications', 'Voice Calls', 'WhatsApp Business', 'Verify API', 'Studio Workflows'],
          configuration: {
            accountSid: 'TWILIO-AC-***',
            phoneNumbers: 3,
            messagingServices: 2,
            verifyEnabled: true
          }
        },
        {
          id: 'docusign',
          name: 'DocuSign eSignature',
          category: 'documents',
          status: 'connected',
          lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          dataCount: 789,
          version: 'v2.1',
          healthScore: 88,
          features: ['Electronic Signatures', 'Document Management', 'Workflow Automation', 'Compliance', 'Mobile Signing'],
          configuration: {
            accountId: 'DS-ACCOUNT-456',
            templates: 12,
            envelopes: 156,
            complianceEnabled: true
          }
        },
        // Website & Marketing Integrations
        {
          id: 'wordpress',
          name: 'WordPress Website',
          category: 'website',
          status: 'connected',
          lastSync: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
          dataCount: 2456,
          version: '6.4.2',
          healthScore: 92,
          features: ['Content Management', 'SEO Optimization', 'Customer Reviews', 'Online Booking', 'Blog Management'],
          configuration: {
            siteUrl: 'https://laundryiqclient.com',
            theme: 'LaundryPro Business',
            plugins: 15,
            wpApiEnabled: true,
            seoRank: 'Good'
          }
        },
        {
          id: 'woocommerce',
          name: 'WooCommerce Store',
          category: 'website',
          status: 'connected',
          lastSync: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          dataCount: 1234,
          version: '8.5.1',
          healthScore: 90,
          features: ['Online Store', 'Product Catalog', 'Payment Processing', 'Inventory Sync', 'Customer Accounts'],
          configuration: {
            storeUrl: 'https://laundryiqclient.com/shop',
            products: 45,
            orders: 156,
            paymentGateways: ['Stripe', 'PayPal'],
            inventorySync: true
          }
        },
        {
          id: 'shopify',
          name: 'Shopify Store',
          category: 'website',
          status: 'pending',
          lastSync: '',
          dataCount: 0,
          version: '2024.01',
          healthScore: 0,
          features: ['E-commerce Platform', 'Multi-Channel Selling', 'App Ecosystem', 'Mobile Commerce', 'Analytics'],
          configuration: {}
        },
        {
          id: 'squarespace',
          name: 'Squarespace Website',
          category: 'website',
          status: 'disconnected',
          lastSync: '',
          dataCount: 0,
          version: '7.1',
          healthScore: 0,
          features: ['Website Builder', 'Template Library', 'Mobile Optimization', 'SEO Tools', 'Analytics'],
          configuration: {}
        },
        {
          id: 'elementor',
          name: 'Elementor Page Builder',
          category: 'website',
          status: 'connected',
          lastSync: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
          dataCount: 456,
          version: '3.18.3',
          healthScore: 87,
          features: ['Drag & Drop Builder', 'Template Library', 'Responsive Design', 'Pop-up Builder', 'Form Builder'],
          configuration: {
            license: 'Pro',
            templates: 12,
            forms: 8,
            popups: 3
          }
        },
        {
          id: 'google-my-business-enhanced',
          name: 'Google Business Profile',
          category: 'local-seo',
          status: 'connected',
          lastSync: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          dataCount: 890,
          version: '2024.1',
          healthScore: 95,
          features: ['Business Listings', 'Customer Reviews', 'Local SEO', 'Google Posts', 'Insights Analytics'],
          configuration: {
            locations: 3,
            averageRating: 4.7,
            totalReviews: 284,
            monthlyViews: 15420,
            autoPostEnabled: true
          }
        },
        {
          id: 'yelp-business',
          name: 'Yelp for Business',
          category: 'local-seo',
          status: 'connected',
          lastSync: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
          dataCount: 567,
          version: '2024.1',
          healthScore: 89,
          features: ['Business Profile', 'Review Management', 'Advertising', 'Analytics', 'Customer Messaging'],
          configuration: {
            businessId: 'YELP-BIZ-789',
            averageRating: 4.5,
            totalReviews: 167,
            adCampaigns: 2,
            messagesEnabled: true
          }
        },
        {
          id: 'facebook-business',
          name: 'Facebook Business Manager',
          category: 'social-media',
          status: 'connected',
          lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          dataCount: 3456,
          version: '2024.1',
          healthScore: 93,
          features: ['Business Pages', 'Ad Campaigns', 'Audience Insights', 'Messenger Integration', 'Event Management'],
          configuration: {
            pageId: 'FB-PAGE-12345',
            followers: 8940,
            adAccountId: 'AD-ACC-789',
            activeCampaigns: 3,
            messengerEnabled: true
          }
        },
        {
          id: 'instagram-business',
          name: 'Instagram Business',
          category: 'social-media',
          status: 'connected',
          lastSync: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
          dataCount: 2345,
          version: '2024.1',
          healthScore: 91,
          features: ['Business Profile', 'Instagram Shopping', 'Stories & Reels', 'Analytics', 'Direct Messages'],
          configuration: {
            accountId: 'IG-BIZ-456',
            followers: 5670,
            posts: 234,
            shoppingEnabled: true,
            businessCategory: 'Service'
          }
        },
        {
          id: 'google-ads',
          name: 'Google Ads',
          category: 'advertising',
          status: 'connected',
          lastSync: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
          dataCount: 1890,
          version: '2024.01',
          healthScore: 94,
          features: ['Search Ads', 'Display Ads', 'Local Campaigns', 'Performance Max', 'Smart Bidding'],
          configuration: {
            accountId: 'GA-ACC-12345',
            activeCampaigns: 5,
            monthlyBudget: '$2,500',
            conversionTracking: true,
            smartBiddingEnabled: true
          }
        },
        {
          id: 'semrush',
          name: 'SEMrush Marketing',
          category: 'seo',
          status: 'connected',
          lastSync: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          dataCount: 4567,
          version: '2024.1',
          healthScore: 96,
          features: ['Keyword Research', 'Competitor Analysis', 'Site Audit', 'Backlink Analysis', 'Content Optimization'],
          configuration: {
            projectUrl: 'laundryiqclient.com',
            keywordsTracked: 150,
            organicKeywords: 892,
            backlinks: 234,
            domainAuthority: 42
          }
        }
      ];

      // Add scalability metadata for different business sizes
      const integrationsWithMetadata = integrations.map(integration => ({
        ...integration,
        scalability: getScalabilityInfo(integration.id),
        easeOfUse: getEaseOfUse(integration.id),
        businessSize: getRecommendedBusinessSize(integration.id),
        priority: getPriorityByBusinessSize(integration.id, req.query.businessSize as string || 'single')
      }));

      res.json(integrationsWithMetadata);
    } catch (error) {
      console.error('Error fetching integration status:', error);
      res.status(500).json({ error: 'Failed to fetch integration status' });
    }
  });

  // Helper functions for business scalability
  function getScalabilityInfo(integrationId: string) {
    const scalabilityMap: Record<string, { singleLocation: string; multiLocation: string; enterprise: string }> = {
      'quickbooks': { singleLocation: 'perfect', multiLocation: 'excellent', enterprise: 'excellent' },
      'stripe': { singleLocation: 'perfect', multiLocation: 'excellent', enterprise: 'excellent' },
      'wordpress': { singleLocation: 'perfect', multiLocation: 'good', enterprise: 'fair' },
      'salesforce': { singleLocation: 'complex', multiLocation: 'excellent', enterprise: 'perfect' },
      'netsuite': { singleLocation: 'overkill', multiLocation: 'good', enterprise: 'perfect' },
      'when2work': { singleLocation: 'simple', multiLocation: 'perfect', enterprise: 'excellent' },
      'hubspot': { singleLocation: 'good', multiLocation: 'excellent', enterprise: 'excellent' },
      'google-my-business-enhanced': { singleLocation: 'perfect', multiLocation: 'excellent', enterprise: 'excellent' },
      'facebook-business': { singleLocation: 'perfect', multiLocation: 'excellent', enterprise: 'excellent' }
    };
    return scalabilityMap[integrationId] || { singleLocation: 'good', multiLocation: 'good', enterprise: 'good' };
  }

  function getEaseOfUse(integrationId: string) {
    const easeMap: Record<string, string> = {
      'quickbooks': 'easy',
      'stripe': 'easy', 
      'wordpress': 'easy',
      'salesforce': 'moderate',
      'netsuite': 'complex',
      'when2work': 'easy',
      'hubspot': 'easy',
      'microsoft-365': 'easy',
      'google-analytics': 'easy',
      'google-my-business-enhanced': 'easy',
      'facebook-business': 'easy',
      'instagram-business': 'easy'
    };
    return easeMap[integrationId] || 'moderate';
  }

  function getRecommendedBusinessSize(integrationId: string) {
    const sizeMap: Record<string, string[]> = {
      'quickbooks': ['single', 'chain', 'enterprise'],
      'stripe': ['single', 'chain', 'enterprise'],
      'wordpress': ['single', 'chain'],
      'salesforce': ['chain', 'enterprise'],
      'netsuite': ['enterprise'],
      'when2work': ['single', 'chain', 'enterprise'],
      'hubspot': ['single', 'chain', 'enterprise'],
      'fishbowl-inventory': ['chain', 'enterprise'],
      'adp-workforce': ['chain', 'enterprise'],
      'google-my-business-enhanced': ['single', 'chain', 'enterprise'],
      'facebook-business': ['single', 'chain', 'enterprise']
    };
    return sizeMap[integrationId] || ['single', 'chain', 'enterprise'];
  }

  function getPriorityByBusinessSize(integrationId: string, businessSize: string) {
    const priorityMap: Record<string, Record<string, string>> = {
      single: {
        'quickbooks': 'essential',
        'stripe': 'essential',
        'google-my-business-enhanced': 'essential',
        'wordpress': 'high',
        'facebook-business': 'high',
        'mailchimp': 'medium',
        'salesforce': 'low',
        'netsuite': 'not-recommended'
      },
      chain: {
        'quickbooks': 'essential',
        'stripe': 'essential',
        'when2work': 'essential',
        'hubspot': 'high',
        'google-analytics': 'high',
        'salesforce': 'high',
        'microsoft-365': 'medium',
        'netsuite': 'medium'
      },
      enterprise: {
        'netsuite': 'essential',
        'salesforce': 'essential',
        'adp-workforce': 'essential',
        'microsoft-365': 'high',
        'tableau': 'high',
        'quickbooks': 'medium'
      }
    };
    return priorityMap[businessSize]?.[integrationId] || 'medium';
  }

  // Get sync status for all integrations
  app.get('/api/integrations/sync-status', async (req, res) => {
    try {
      const syncStatuses = [
        {
          integration: 'quickbooks',
          lastRun: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          status: 'success',
          recordsProcessed: 234,
          errors: [],
          nextScheduled: new Date(Date.now() + 30 * 60 * 1000).toISOString()
        },
        {
          integration: 'stripe',
          lastRun: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          status: 'success',
          recordsProcessed: 89,
          errors: [],
          nextScheduled: new Date(Date.now() + 55 * 60 * 1000).toISOString()
        },
        {
          integration: 'service-channel',
          lastRun: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          status: 'error',
          recordsProcessed: 0,
          errors: ['Authentication failed', 'Connection timeout'],
          nextScheduled: new Date(Date.now() + 60 * 60 * 1000).toISOString()
        }
      ];

      res.json(syncStatuses);
    } catch (error) {
      console.error('Error fetching sync status:', error);
      res.status(500).json({ error: 'Failed to fetch sync status' });
    }
  });

  // Sync specific integration
  app.post('/api/integrations/:integrationId/sync', async (req, res) => {
    try {
      const { integrationId } = req.params;
      
      console.log(`Starting sync for integration: ${integrationId}`);
      
      let syncResult;
      
      switch (integrationId) {
        case 'quickbooks':
          syncResult = await syncQuickBooks();
          break;
        case 'stripe':
          syncResult = await syncStripe();
          break;
        case 'doordash':
          syncResult = await syncDoorDash();
          break;
        case 'mailchimp':
          syncResult = await syncMailchimp();
          break;
        case 'google-analytics':
          syncResult = await syncGoogleAnalytics();
          break;
        case 'tableau':
          syncResult = await syncTableau();
          break;
        case 'mixpanel':
          syncResult = await syncMixpanel();
          break;
        case 'census-demographics':
          syncResult = await syncCensusDemographics();
          break;
        default:
          return res.status(400).json({ error: 'Unknown integration' });
      }

      // Store sync history
      if (!syncHistory.has(integrationId)) {
        syncHistory.set(integrationId, []);
      }
      
      const history = syncHistory.get(integrationId)!;
      history.unshift({
        timestamp: new Date().toISOString(),
        status: 'success',
        recordsProcessed: syncResult.recordsProcessed,
        duration: syncResult.duration
      });
      
      // Keep only last 10 sync records
      if (history.length > 10) {
        history.splice(10);
      }

      res.json({
        success: true,
        message: `${integrationId} sync completed successfully`,
        recordsProcessed: syncResult.recordsProcessed,
        duration: syncResult.duration
      });
    } catch (error: any) {
      console.error(`Sync error for ${req.params.integrationId}:`, error);
      res.status(500).json({ 
        error: 'Sync failed', 
        message: error.message 
      });
    }
  });

  // Configure integration
  app.put('/api/integrations/:integrationId/configure', async (req, res) => {
    try {
      const { integrationId } = req.params;
      const config = req.body;

      // Validate configuration based on integration type
      let validatedConfig;
      
      switch (integrationId) {
        case 'quickbooks':
          validatedConfig = QuickBooksConfigSchema.parse(config);
          break;
        case 'stripe':
          validatedConfig = StripeConfigSchema.parse(config);
          break;
        case 'doordash':
        case 'uber-connect':
          validatedConfig = DeliveryConfigSchema.parse(config);
          break;
        default:
          validatedConfig = config; // Allow flexible config for other integrations
      }

      // Store configuration
      integrationConfigs.set(integrationId, validatedConfig);
      
      console.log(`Configuration updated for ${integrationId}:`, validatedConfig);

      res.json({
        success: true,
        message: `${integrationId} configuration updated successfully`,
        config: validatedConfig
      });
    } catch (error: any) {
      console.error(`Configuration error for ${req.params.integrationId}:`, error);
      res.status(400).json({ 
        error: 'Configuration failed', 
        message: error.message 
      });
    }
  });

  // Get integration configuration
  app.get('/api/integrations/:integrationId/config', async (req, res) => {
    try {
      const { integrationId } = req.params;
      const config = integrationConfigs.get(integrationId);
      
      if (!config) {
        return res.status(404).json({ error: 'Configuration not found' });
      }

      // Remove sensitive data before sending
      const sanitizedConfig = { ...config };
      if (sanitizedConfig.accessToken) sanitizedConfig.accessToken = '***';
      if (sanitizedConfig.secretKey) sanitizedConfig.secretKey = '***';
      if (sanitizedConfig.apiKey) sanitizedConfig.apiKey = '***';

      res.json(sanitizedConfig);
    } catch (error) {
      console.error(`Error fetching config for ${req.params.integrationId}:`, error);
      res.status(500).json({ error: 'Failed to fetch configuration' });
    }
  });

  // Get sync history for integration
  app.get('/api/integrations/:integrationId/history', async (req, res) => {
    try {
      const { integrationId } = req.params;
      const history = syncHistory.get(integrationId) || [];
      
      res.json(history);
    } catch (error) {
      console.error(`Error fetching history for ${req.params.integrationId}:`, error);
      res.status(500).json({ error: 'Failed to fetch sync history' });
    }
  });

  // Webhook endpoints for integrations
  app.post('/webhooks/quickbooks', async (req, res) => {
    try {
      console.log('QuickBooks webhook received:', req.body);
      
      // Process QuickBooks webhook data
      const webhookData = req.body;
      
      // Handle different webhook events
      if (webhookData.eventNotifications) {
        for (const notification of webhookData.eventNotifications) {
          console.log(`Processing ${notification.name} event for company ${notification.realmId}`);
          
          // Update local data based on webhook
          // This would typically trigger a selective sync
        }
      }

      res.status(200).json({ received: true });
    } catch (error) {
      console.error('QuickBooks webhook error:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  });

  app.post('/webhooks/stripe', async (req, res) => {
    try {
      const sig = req.headers['stripe-signature'];
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
      
      if (!webhookSecret) {
        console.log('Stripe webhook received (no secret configured):', req.body.type);
      } else {
        // In production, verify the webhook signature
        console.log('Stripe webhook received:', req.body.type);
      }

      // Process different Stripe events
      const event = req.body;
      
      switch (event.type) {
        case 'payment_intent.succeeded':
          console.log('Payment succeeded:', event.data.object.id);
          break;
        case 'customer.created':
          console.log('Customer created:', event.data.object.id);
          break;
        case 'invoice.payment_failed':
          console.log('Payment failed:', event.data.object.id);
          break;
        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      res.status(200).json({ received: true });
    } catch (error) {
      console.error('Stripe webhook error:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  });
}

// Integration sync functions
async function syncQuickBooks() {
  console.log('Starting QuickBooks sync...');
  
  // Simulate QuickBooks API sync
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const recordsProcessed = Math.floor(Math.random() * 100) + 50;
  const duration = Math.floor(Math.random() * 5000) + 1000;
  
  console.log(`QuickBooks sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncStripe() {
  console.log('Starting Stripe sync...');
  
  // Simulate Stripe API sync
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const recordsProcessed = Math.floor(Math.random() * 50) + 20;
  const duration = Math.floor(Math.random() * 3000) + 500;
  
  console.log(`Stripe sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncDoorDash() {
  console.log('Starting DoorDash sync...');
  
  // Simulate DoorDash API sync
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const recordsProcessed = Math.floor(Math.random() * 30) + 10;
  const duration = Math.floor(Math.random() * 2000) + 500;
  
  console.log(`DoorDash sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncMailchimp() {
  console.log('Starting Mailchimp sync...');
  
  // Simulate Mailchimp API sync
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  const recordsProcessed = Math.floor(Math.random() * 200) + 100;
  const duration = Math.floor(Math.random() * 4000) + 2000;
  
  console.log(`Mailchimp sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncGoogleAnalytics() {
  console.log('Starting Google Analytics sync...');
  
  // Simulate GA4 API sync
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const recordsProcessed = Math.floor(Math.random() * 5000) + 2000;
  const duration = Math.floor(Math.random() * 3500) + 1500;
  
  console.log(`Google Analytics sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncTableau() {
  console.log('Starting Tableau sync...');
  
  // Simulate Tableau Server API sync
  await new Promise(resolve => setTimeout(resolve, 4000));
  
  const recordsProcessed = Math.floor(Math.random() * 1000) + 500;
  const duration = Math.floor(Math.random() * 5000) + 3000;
  
  console.log(`Tableau sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncMixpanel() {
  console.log('Starting Mixpanel sync...');
  
  // Simulate Mixpanel API sync
  await new Promise(resolve => setTimeout(resolve, 1800));
  
  const recordsProcessed = Math.floor(Math.random() * 3000) + 1500;
  const duration = Math.floor(Math.random() * 2500) + 1200;
  
  console.log(`Mixpanel sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}

async function syncCensusDemographics() {
  console.log('Starting Census Demographics sync...');
  
  // Simulate Census API sync
  await new Promise(resolve => setTimeout(resolve, 6000));
  
  const recordsProcessed = Math.floor(Math.random() * 500) + 200;
  const duration = Math.floor(Math.random() * 7000) + 4000;
  
  console.log(`Census Demographics sync completed: ${recordsProcessed} records in ${duration}ms`);
  
  return {
    recordsProcessed,
    duration,
    success: true
  };
}