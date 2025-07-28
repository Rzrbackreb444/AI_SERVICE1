import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Palette, 
  Layout, 
  Upload, 
  Save, 
  Eye,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  MapPin,
  Truck,
  Zap
} from "lucide-react";
import { 
  RevenueChart, 
  EquipmentEfficiencyChart, 
  RouteEfficiencyChart,
  UtilityUsageChart,
  ROIForecastChart,
  StaffEfficiencyChart,
  CustomerSatisfactionChart,
  CompetitorAnalysisChart
} from "./enterprise-charts";

// Customizable dashboard for enterprise clients with white-label branding

interface DashboardConfig {
  companyName: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  websiteUrl: string;
  enabledWidgets: string[];
  layoutMode: 'grid' | 'list';
  refreshInterval: number;
}

interface DashboardWidget {
  id: string;
  title: string;
  component: React.ComponentType<any>;
  icon: React.ComponentType<any>;
  category: 'revenue' | 'operations' | 'staff' | 'analytics';
  description: string;
}

const AVAILABLE_WIDGETS: DashboardWidget[] = [
  {
    id: 'revenue-chart',
    title: 'Revenue Tracking',
    component: RevenueChart,
    icon: DollarSign,
    category: 'revenue',
    description: 'Track daily, weekly, and monthly revenue trends'
  },
  {
    id: 'equipment-efficiency',
    title: 'Equipment Performance',
    component: EquipmentEfficiencyChart,
    icon: Activity,
    category: 'operations',
    description: 'Monitor machine efficiency and uptime'
  },
  {
    id: 'route-efficiency',
    title: 'Delivery Routes',
    component: RouteEfficiencyChart,
    icon: Truck,
    category: 'operations',
    description: 'Optimize pickup and delivery routes'
  },
  {
    id: 'utility-usage',
    title: 'Utility Monitoring',
    component: UtilityUsageChart,
    icon: Zap,
    category: 'operations',
    description: 'Track electricity, water, and gas usage'
  },
  {
    id: 'roi-forecast',
    title: 'ROI Forecasting',
    component: ROIForecastChart,
    icon: TrendingUp,
    category: 'analytics',
    description: 'Predict future returns based on AI analysis'
  },
  {
    id: 'staff-efficiency',
    title: 'Staff Performance',
    component: StaffEfficiencyChart,
    icon: Users,
    category: 'staff',
    description: 'Monitor employee productivity and efficiency'
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Ratings',
    component: CustomerSatisfactionChart,
    icon: BarChart3,
    category: 'analytics',
    description: 'Track customer satisfaction trends'
  },
  {
    id: 'competitor-analysis',
    title: 'Market Position',
    component: CompetitorAnalysisChart,
    icon: MapPin,
    category: 'analytics',
    description: 'Compare pricing against competitors'
  }
];

// Sample data for demonstrations
const SAMPLE_DATA = {
  revenue: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 }
  ],
  equipmentEfficiency: [
    { name: 'Washers', value: 94 },
    { name: 'Dryers', value: 89 },
    { name: 'Folders', value: 96 },
    { name: 'Pressers', value: 87 }
  ],
  routeEfficiency: [
    { driver: 'Mike', deliveries: 24, avgTime: 12 },
    { driver: 'Sarah', deliveries: 28, avgTime: 10 },
    { driver: 'David', deliveries: 22, avgTime: 15 },
    { driver: 'Lisa', deliveries: 26, avgTime: 11 }
  ],
  utilityUsage: [
    { day: 'Mon', electricity: 145, water: 67, gas: 23 },
    { day: 'Tue', electricity: 132, water: 72, gas: 19 },
    { day: 'Wed', electricity: 158, water: 69, gas: 25 },
    { day: 'Thu', electricity: 141, water: 74, gas: 21 },
    { day: 'Fri', electricity: 167, water: 78, gas: 28 },
    { day: 'Sat', electricity: 189, water: 89, gas: 34 },
    { day: 'Sun', electricity: 124, water: 56, gas: 18 }
  ],
  roiForecast: [
    { month: 'Jan', actual: 12.5, predicted: 13.2, target: 15.0 },
    { month: 'Feb', actual: 14.1, predicted: 14.8, target: 15.0 },
    { month: 'Mar', actual: 13.7, predicted: 15.2, target: 15.0 },
    { month: 'Apr', actual: 15.9, predicted: 16.1, target: 15.0 },
    { month: 'May', actual: null, predicted: 16.8, target: 15.0 },
    { month: 'Jun', actual: null, predicted: 17.2, target: 15.0 }
  ],
  staffEfficiency: [
    { employee: 'John', efficiency: 94 },
    { employee: 'Maria', efficiency: 89 },
    { employee: 'Alex', efficiency: 96 },
    { employee: 'Kate', efficiency: 87 },
    { employee: 'Tom', efficiency: 92 }
  ],
  customerSatisfaction: [
    { week: 'W1', rating: 4.2 },
    { week: 'W2', rating: 4.5 },
    { week: 'W3', rating: 4.3 },
    { week: 'W4', rating: 4.7 },
    { week: 'W5', rating: 4.6 },
    { week: 'W6', rating: 4.8 }
  ],
  competitorAnalysis: [
    { competitor: 'CleanEx', ourPrice: 3.25, competitorPrice: 4.50 },
    { competitor: 'WashPro', ourPrice: 3.25, competitorPrice: 3.75 },
    { competitor: 'QuickClean', ourPrice: 3.25, competitorPrice: 4.25 },
    { competitor: 'SparkleMax', ourPrice: 3.25, competitorPrice: 3.95 }
  ]
};

export default function CustomizableDashboard() {
  const [config, setConfig] = useState<DashboardConfig>({
    companyName: 'Your Laundry Business',
    logoUrl: '',
    primaryColor: '#00D4FF',
    secondaryColor: '#A8E6CF',
    websiteUrl: '',
    enabledWidgets: ['revenue-chart', 'equipment-efficiency', 'staff-efficiency', 'utility-usage'],
    layoutMode: 'grid',
    refreshInterval: 30
  });
  
  const [activeTab, setActiveTab] = useState('preview');
  const [previewMode, setPreviewMode] = useState(true);

  const updateConfig = (key: keyof DashboardConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const toggleWidget = (widgetId: string) => {
    const enabled = config.enabledWidgets.includes(widgetId);
    if (enabled) {
      updateConfig('enabledWidgets', config.enabledWidgets.filter(id => id !== widgetId));
    } else {
      updateConfig('enabledWidgets', [...config.enabledWidgets, widgetId]);
    }
  };

  const saveConfiguration = async () => {
    // In production, save to database
    console.log('Saving dashboard configuration:', config);
    alert('Dashboard configuration saved successfully!');
  };

  const renderWidget = (widget: DashboardWidget) => {
    const isEnabled = config.enabledWidgets.includes(widget.id);
    if (!isEnabled) return null;

    const Component = widget.component;
    const sampleDataKey = widget.id.replace('-chart', '').replace('-', '');
    const data = (SAMPLE_DATA as any)[sampleDataKey] || [];

    return (
      <div key={widget.id} className="col-span-1">
        <Component
          data={data}
          title={widget.title}
          description={widget.description}
          height={250}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Custom Header with Client Branding */}
      <div 
        className="bg-white shadow-sm border-b px-6 py-4"
        style={{ borderBottomColor: config.primaryColor }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {config.logoUrl && (
              <img src={config.logoUrl} alt="Logo" className="h-8 w-auto" />
            )}
            <h1 className="text-2xl font-bold text-gray-900">
              {config.companyName} - Business Intelligence
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">LaundryIQ Powered</Badge>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPreviewMode(!previewMode)}
            >
              <Settings className="h-4 w-4 mr-2" />
              {previewMode ? 'Customize' : 'Preview'}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-full">
        {/* Customization Panel */}
        {!previewMode && (
          <div className="w-80 bg-white shadow-lg border-r p-6 overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="branding">Brand</TabsTrigger>
                <TabsTrigger value="widgets">Widgets</TabsTrigger>
                <TabsTrigger value="layout">Layout</TabsTrigger>
              </TabsList>

              <TabsContent value="branding" className="space-y-4">
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={config.companyName}
                    onChange={(e) => updateConfig('companyName', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="logoUrl">Logo URL</Label>
                  <Input
                    id="logoUrl"
                    value={config.logoUrl}
                    onChange={(e) => updateConfig('logoUrl', e.target.value)}
                    placeholder="https://your-logo-url.com/logo.png"
                  />
                </div>

                <div>
                  <Label htmlFor="websiteUrl">Website URL</Label>
                  <Input
                    id="websiteUrl"
                    value={config.websiteUrl}
                    onChange={(e) => updateConfig('websiteUrl', e.target.value)}
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={config.primaryColor}
                      onChange={(e) => updateConfig('primaryColor', e.target.value)}
                      className="w-20"
                    />
                    <Input
                      value={config.primaryColor}
                      onChange={(e) => updateConfig('primaryColor', e.target.value)}
                      placeholder="#00D4FF"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value={config.secondaryColor}
                      onChange={(e) => updateConfig('secondaryColor', e.target.value)}
                      className="w-20"
                    />
                    <Input
                      value={config.secondaryColor}
                      onChange={(e) => updateConfig('secondaryColor', e.target.value)}
                      placeholder="#A8E6CF"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="widgets" className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Available Widgets</Label>
                  <div className="space-y-3 mt-2">
                    {AVAILABLE_WIDGETS.map((widget) => {
                      const Icon = widget.icon;
                      const isEnabled = config.enabledWidgets.includes(widget.id);
                      
                      return (
                        <div
                          key={widget.id}
                          className="flex items-start space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                          onClick={() => toggleWidget(widget.id)}
                        >
                          <Switch checked={isEnabled} onCheckedChange={() => {}} />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <Icon className="h-4 w-4" />
                              <span className="font-medium text-sm">{widget.title}</span>
                              <Badge variant="secondary" className="text-xs">
                                {widget.category}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              {widget.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="layout" className="space-y-4">
                <div>
                  <Label>Layout Mode</Label>
                  <div className="flex space-x-2 mt-2">
                    <Button
                      variant={config.layoutMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateConfig('layoutMode', 'grid')}
                    >
                      <Layout className="h-4 w-4 mr-2" />
                      Grid
                    </Button>
                    <Button
                      variant={config.layoutMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateConfig('layoutMode', 'list')}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      List
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="refreshInterval">Auto Refresh (seconds)</Label>
                  <Input
                    id="refreshInterval"
                    type="number"
                    value={config.refreshInterval}
                    onChange={(e) => updateConfig('refreshInterval', parseInt(e.target.value))}
                    min="10"
                    max="300"
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 pt-6 border-t">
              <Button onClick={saveConfiguration} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </div>
        )}

        {/* Dashboard Content */}
        <div className="flex-1 p-6">
          <div className={`grid gap-6 ${config.layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {AVAILABLE_WIDGETS.map(renderWidget)}
          </div>

          {config.enabledWidgets.length === 0 && (
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No Widgets Selected
              </h3>
              <p className="text-gray-600 mb-4">
                Choose widgets from the customization panel to build your dashboard
              </p>
              <Button onClick={() => setPreviewMode(false)}>
                <Settings className="h-4 w-4 mr-2" />
                Customize Dashboard
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}