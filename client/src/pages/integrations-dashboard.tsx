import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Settings,
  RefreshCw,
  DollarSign,
  Calculator,
  CreditCard,
  Truck,
  MessageSquare,
  Users,
  BarChart3,
  Database,
  Shield,
  Globe,
  Smartphone,
  Mail,
  FileText,
  Calendar,
  Zap,
  Link,
  ExternalLink
} from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import BusinessSizeSelector from '@/components/business-size-selector';

// Enterprise Integration Interfaces
interface IntegrationStatus {
  id: string;
  name: string;
  category: 'accounting' | 'payments' | 'delivery' | 'marketing' | 'pos' | 'utilities' | 'maintenance' | 'analytics' | 'crm' | 'hr' | 'inventory' | 'erp' | 'productivity' | 'communication' | 'documents' | 'website' | 'local-seo' | 'social-media' | 'advertising' | 'seo';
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

interface SyncStatus {
  integration: string;
  lastRun: string;
  status: 'success' | 'error' | 'running';
  recordsProcessed: number;
  errors: string[];
  nextScheduled: string;
}

// LaundryIQ Brand Colors
const LAUNDRYIQ_COLORS = {
  primary: '#0A1F44',
  secondary: '#00D4FF',
  success: '#A8E6CF',
  warning: '#FF6B6B',
  neutral: '#333333'
};

export default function IntegrationsDashboard() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [businessSize, setBusinessSize] = useState<'single' | 'chain' | 'enterprise'>('single');
  const [showSizeSelector, setShowSizeSelector] = useState(true);
  const [syncInProgress, setSyncInProgress] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Fetch all integration statuses
  const { data: integrations, isLoading, refetch } = useQuery({
    queryKey: ['/api/integrations/status'],
    refetchInterval: 30000, // Check status every 30 seconds
  });

  // Fetch sync status for all integrations
  const { data: syncStatuses } = useQuery({
    queryKey: ['/api/integrations/sync-status'],
    refetchInterval: 10000, // Monitor sync progress
  });

  // Sync integration mutation
  const syncMutation = useMutation({
    mutationFn: async (integrationId: string) => {
      return apiRequest('POST', `/api/integrations/${integrationId}/sync`);
    },
    onSuccess: (_, integrationId) => {
      toast({
        title: "Sync Started",
        description: `${integrationId} synchronization initiated successfully.`,
      });
      setSyncInProgress(prev => new Set(prev).add(integrationId));
    },
    onError: (error: any) => {
      toast({
        title: "Sync Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Configure integration mutation
  const configureMutation = useMutation({
    mutationFn: async ({ integrationId, config }: { integrationId: string; config: any }) => {
      return apiRequest('PUT', `/api/integrations/${integrationId}/configure`, config);
    },
    onSuccess: () => {
      toast({
        title: "Configuration Updated",
        description: "Integration settings saved successfully.",
      });
      refetch();
    },
  });

  // Enterprise integrations data structure
  const enterpriseIntegrations: IntegrationStatus[] = [
    {
      id: 'quickbooks',
      name: 'QuickBooks Online',
      category: 'accounting',
      status: 'connected',
      lastSync: '2024-01-28T10:30:00Z',
      dataCount: 15420,
      version: '2024.1',
      healthScore: 98,
      features: ['Revenue Tracking', 'Expense Management', 'Tax Reporting', 'P&L Statements', 'Cash Flow'],
      configuration: {
        companyId: 'QB-12345',
        syncFrequency: 'hourly',
        autoReconcile: true,
        chartOfAccounts: 'commercial-laundry-template'
      },
      apiEndpoint: 'https://sandbox-quickbooks.api.intuit.com/v3/company',
      webhookUrl: 'https://laundryiq.replit.app/webhooks/quickbooks'
    },
    {
      id: 'xero',
      name: 'Xero Accounting',
      category: 'accounting',
      status: 'disconnected',
      lastSync: '',
      dataCount: 0,
      version: '3.0',
      healthScore: 0,
      features: ['Cloud Accounting', 'Multi-Currency', 'Bank Reconciliation', 'Financial Reports'],
      configuration: {}
    },
    {
      id: 'stripe',
      name: 'Stripe Payments',
      category: 'payments',
      status: 'connected',
      lastSync: '2024-01-28T11:05:00Z',
      dataCount: 8756,
      version: '2023-10-16',
      healthScore: 99,
      features: ['Card Processing', 'ACH Payments', 'Subscriptions', 'Mobile Payments', 'Fraud Protection'],
      configuration: {
        publishableKey: 'pk_live_***',
        webhookEndpoint: 'configured',
        feeStructure: '2.9% + 30¢'
      }
    },
    {
      id: 'square',
      name: 'Square POS',
      category: 'payments',
      status: 'connected',
      lastSync: '2024-01-28T10:58:00Z',
      dataCount: 3421,
      version: '2024.01',
      healthScore: 95,
      features: ['In-Person Payments', 'Inventory Management', 'Customer Profiles', 'Analytics'],
      configuration: {
        locationId: 'SQ-LOC-123',
        deviceCount: 3,
        inventorySync: true
      }
    },
    {
      id: 'doordash',
      name: 'DoorDash Drive',
      category: 'delivery',
      status: 'connected',
      lastSync: '2024-01-28T10:45:00Z',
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
      id: 'uber-connect',
      name: 'Uber Connect',
      category: 'delivery',
      status: 'pending',
      lastSync: '',
      dataCount: 0,
      version: '2.0',
      healthScore: 0,
      features: ['Same-Day Delivery', 'Package Tracking', 'Scheduled Pickups'],
      configuration: {}
    },
    {
      id: 'mailchimp',
      name: 'Mailchimp Marketing',
      category: 'marketing',
      status: 'connected',
      lastSync: '2024-01-28T09:30:00Z',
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
      id: 'google-my-business',
      name: 'Google My Business',
      category: 'marketing',
      status: 'connected',
      lastSync: '2024-01-28T11:00:00Z',
      dataCount: 234,
      version: '4.2',
      healthScore: 94,
      features: ['Business Listings', 'Customer Reviews', 'Local SEO', 'Analytics'],
      configuration: {
        locationIds: 3,
        reviewMonitoring: true,
        autoRespond: false
      }
    },
    {
      id: 'utility-api',
      name: 'Utility Data API',
      category: 'utilities',
      status: 'connected',
      lastSync: '2024-01-28T08:00:00Z',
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
      lastSync: '2024-01-27T15:30:00Z',
      dataCount: 456,
      version: '1.8',
      healthScore: 45,
      features: ['Work Order Management', 'Vendor Network', 'Asset Tracking', 'Compliance'],
      configuration: {
        locationCount: 1,
        autoDispatch: true,
        preferredVendors: 5
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-50 border-green-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'error': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <AlertTriangle className="h-4 w-4" />;
      case 'error': return <XCircle className="h-4 w-4" />;
      default: return <XCircle className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'accounting': return <Calculator className="h-5 w-5" />;
      case 'payments': return <CreditCard className="h-5 w-5" />;
      case 'delivery': return <Truck className="h-5 w-5" />;
      case 'marketing': return <MessageSquare className="h-5 w-5" />;
      case 'utilities': return <Zap className="h-5 w-5" />;
      case 'maintenance': return <Settings className="h-5 w-5" />;
      case 'analytics': return <BarChart3 className="h-5 w-5" />;
      case 'crm': return <Users className="h-5 w-5" />;
      case 'hr': return <Users className="h-5 w-5" />;
      case 'inventory': return <Database className="h-5 w-5" />;
      case 'erp': return <Globe className="h-5 w-5" />;
      case 'productivity': return <FileText className="h-5 w-5" />;
      case 'communication': return <MessageSquare className="h-5 w-5" />;
      case 'documents': return <FileText className="h-5 w-5" />;
      case 'website': return <Globe className="h-5 w-5" />;
      case 'local-seo': return <Globe className="h-5 w-5" />;
      case 'social-media': return <MessageSquare className="h-5 w-5" />;
      case 'advertising': return <BarChart3 className="h-5 w-5" />;
      case 'seo': return <BarChart3 className="h-5 w-5" />;
      default: return <Database className="h-5 w-5" />;
    }
  };

  const filteredIntegrations = integrations 
    ? (activeCategory === 'all' 
        ? integrations 
        : integrations.filter((int: any) => int.category === activeCategory))
    : [];

  const categories = [
    { id: 'all', name: 'All Integrations', count: 0 }, // Will be set from API
    { id: 'accounting', name: 'Accounting', count: 0 },
    { id: 'payments', name: 'Payments', count: 0 },
    { id: 'website', name: 'Website & Store', count: 0 },
    { id: 'social-media', name: 'Social Media', count: 0 },
    { id: 'advertising', name: 'Advertising', count: 0 },
    { id: 'seo', name: 'SEO & Marketing', count: 0 },
    { id: 'local-seo', name: 'Local Business', count: 0 },
    { id: 'analytics', name: 'Analytics', count: 0 },
    { id: 'crm', name: 'CRM', count: 0 },
    { id: 'hr', name: 'HR & Payroll', count: 0 },
    { id: 'inventory', name: 'Inventory', count: 0 },
    { id: 'erp', name: 'ERP Systems', count: 0 },
    { id: 'delivery', name: 'Delivery', count: 0 },
    { id: 'productivity', name: 'Productivity', count: 0 },
    { id: 'communication', name: 'Communication', count: 0 },
    { id: 'documents', name: 'Documents', count: 0 },
    { id: 'utilities', name: 'Utilities', count: 0 },
    { id: 'maintenance', name: 'Maintenance', count: 0 }
  ];

  // Update category counts from API data
  if (integrations) {
    categories[0].count = integrations.length; // All integrations
    categories.forEach(category => {
      if (category.id !== 'all') {
        category.count = integrations.filter((i: any) => i.category === category.id).length;
      }
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Enterprise Integrations</h1>
            <p className="text-lg text-gray-600">Connect LaundryIQ with your essential business systems</p>
          </div>
          <Button 
            onClick={() => refetch()} 
            className="flex items-center space-x-2"
            style={{ backgroundColor: LAUNDRYIQ_COLORS.primary }}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh Status</span>
          </Button>
        </div>

        {/* Integration Health Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Connected</p>
                  <p className="text-2xl font-bold text-green-600">
                    {integrations ? integrations.filter((i: any) => i.status === 'connected').length : 0}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Setup</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {integrations ? integrations.filter((i: any) => i.status === 'pending').length : 0}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Errors</p>
                  <p className="text-2xl font-bold text-red-600">
                    {integrations ? integrations.filter((i: any) => i.status === 'error').length : 0}
                  </p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Data Records</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {integrations ? integrations.reduce((sum: number, i: any) => sum + i.dataCount, 0).toLocaleString() : '0'}
                  </p>
                </div>
                <Database className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category.id)}
              className="flex items-center space-x-2"
            >
              {getCategoryIcon(category.id)}
              <span>{category.name}</span>
              <Badge variant="secondary" className="ml-2">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <Card key={integration.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getCategoryIcon(integration.category)}
                  <div>
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <p className="text-sm text-gray-500 capitalize">{integration.category}</p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full border text-xs font-medium flex items-center space-x-1 ${getStatusColor(integration.status)}`}>
                  {getStatusIcon(integration.status)}
                  <span className="capitalize">{integration.status}</span>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {/* Health Score */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Health Score</span>
                    <span>{integration.healthScore}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        integration.healthScore >= 90 ? 'bg-green-500' :
                        integration.healthScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${integration.healthScore}%` }}
                    />
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Last Sync</p>
                    <p className="font-medium">
                      {integration.lastSync 
                        ? new Date(integration.lastSync).toLocaleDateString()
                        : 'Never'
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Records</p>
                    <p className="font-medium">{integration.dataCount.toLocaleString()}</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">Features</p>
                  <div className="flex flex-wrap gap-1">
                    {integration.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {integration.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{integration.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-2">
                  {integration.status === 'connected' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => syncMutation.mutate(integration.id)}
                      disabled={syncInProgress.has(integration.id)}
                      className="flex-1"
                    >
                      <RefreshCw className={`h-3 w-3 mr-1 ${syncInProgress.has(integration.id) ? 'animate-spin' : ''}`} />
                      Sync Now
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>

                {/* Configuration Preview */}
                {integration.status === 'connected' && Object.keys(integration.configuration).length > 0 && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs font-medium text-gray-700 mb-2">Active Configuration</p>
                    <div className="space-y-1">
                      {Object.entries(integration.configuration).slice(0, 2).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-xs">
                          <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-gray-700 font-mono">
                            {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Critical Alerts */}
      {enterpriseIntegrations.some(i => i.status === 'error') && (
        <div className="mt-8">
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">
              <strong>Integration Issues Detected:</strong> {enterpriseIntegrations.filter(i => i.status === 'error').length} integration(s) require immediate attention. 
              Check ServiceChannel connectivity and resolve authentication issues to maintain operational continuity.
            </AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
}