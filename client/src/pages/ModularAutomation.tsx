import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, Zap, Globe, Building, Car, Utensils, Wrench, DollarSign } from 'lucide-react';

// Modular & Whitelabel-Ready Automation System
export default function ModularAutomation() {
  const [industryModules, setIndustryModules] = useState({
    laundromat: {
      name: "Commercial Laundromat",
      active: true,
      modules: [
        { name: "Equipment Diagnostics", active: true, description: "AI-powered washer/dryer fault detection" },
        { name: "Cycle Optimization", active: true, description: "Dynamic pricing and timing adjustments" },
        { name: "Chemical Management", active: true, description: "Automated supply monitoring and reordering" },
        { name: "Customer Flow Analysis", active: true, description: "Peak time prediction and staff optimization" },
        { name: "Utility Monitoring", active: false, description: "Water/gas/electric usage optimization" },
        { name: "Maintenance Scheduling", active: true, description: "Predictive service call automation" }
      ],
      integrations: ["QuickBooks", "Stripe", "Twilio", "Google Analytics"],
      whitelabel_ready: true
    },
    carwash: {
      name: "Car Wash Operations", 
      active: false,
      modules: [
        { name: "Bay Management", active: false, description: "Automatic bay assignment and monitoring" },
        { name: "Chemical Dosing Control", active: false, description: "Precise chemical mixing optimization" },
        { name: "Payment Optimization", active: false, description: "Dynamic pricing based on demand" },
        { name: "Weather Integration", active: false, description: "Weather-based marketing and staffing" },
        { name: "Vacuum System Monitoring", active: false, description: "Equipment health and revenue tracking" },
        { name: "Customer Loyalty Programs", active: false, description: "Automated retention campaigns" }
      ],
      integrations: ["Square", "Weather API", "Mailchimp", "HubSpot"],
      whitelabel_ready: true
    },
    restaurant: {
      name: "Restaurant Equipment",
      active: false, 
      modules: [
        { name: "Kitchen Equipment Diagnostics", active: false, description: "Real-time appliance monitoring" },
        { name: "Temperature Compliance", active: false, description: "Food safety temperature tracking" },
        { name: "Inventory Alerts", active: false, description: "Smart supply chain management" },
        { name: "Health Code Compliance", active: false, description: "Automated compliance monitoring" },
        { name: "Energy Optimization", active: false, description: "Kitchen energy usage optimization" },
        { name: "Shift Performance Analysis", active: false, description: "Staff and equipment efficiency" }
      ],
      integrations: ["Toast POS", "Sysco", "Health Dept API", "Google Workspace"],
      whitelabel_ready: true
    }
  });

  const [whitelabelConfig, setWhitelabelConfig] = useState({
    branding: {
      company_name: "LaundryIQ",
      logo_customizable: true,
      color_scheme: "Blue/Purple",
      domain_masking: true
    },
    features: {
      multi_tenant: true,
      role_based_access: true,
      api_white_labeling: true,
      custom_integrations: true
    },
    pricing_model: {
      per_location: 149,
      enterprise_tier: 299,
      whitelabel_markup: "40-60%",
      revenue_sharing: "20-30%"
    }
  });

  const toggleModule = (industry: string, moduleIndex: number) => {
    setIndustryModules(prev => ({
      ...prev,
      [industry]: {
        ...prev[industry as keyof typeof prev],
        modules: prev[industry as keyof typeof prev].modules.map((module, index) => 
          index === moduleIndex ? { ...module, active: !module.active } : module
        )
      }
    }));
  };

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'laundromat': return <Wrench className="w-5 h-5" />;
      case 'carwash': return <Car className="w-5 h-5" />;
      case 'restaurant': return <Utensils className="w-5 h-5" />;
      default: return <Building className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Modular Automation Platform
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Industry-agnostic automation workflows ready for whitelabel deployment
          </p>
        </div>

        <Tabs defaultValue="modules" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="modules">Industry Modules</TabsTrigger>
            <TabsTrigger value="integrations">Smart Integrations</TabsTrigger>
            <TabsTrigger value="whitelabel">Whitelabel Config</TabsTrigger>
            <TabsTrigger value="deployment">Deployment Options</TabsTrigger>
          </TabsList>

          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {Object.entries(industryModules).map(([key, industry]) => (
                <Card key={key} className={`${industry.active ? 'border-green-500 bg-green-50/30 dark:bg-green-900/10' : 'border-gray-200'}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getIndustryIcon(key)}
                        <div>
                          <CardTitle className="text-xl">{industry.name}</CardTitle>
                          <CardDescription>
                            {industry.modules.filter(m => m.active).length} of {industry.modules.length} modules active
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={industry.whitelabel_ready ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                          {industry.whitelabel_ready ? 'Whitelabel Ready' : 'In Development'}
                        </Badge>
                        <Switch 
                          checked={industry.active}
                          onCheckedChange={() => {
                            setIndustryModules(prev => ({
                              ...prev,
                              [key]: { ...prev[key as keyof typeof prev], active: !industry.active }
                            }));
                          }}
                        />
                      </div>
                    </div>
                  </CardHeader>
                  
                  {industry.active && (
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {industry.modules.map((module, index) => (
                          <div key={index} className={`p-4 border rounded-lg ${module.active ? 'border-green-200 bg-green-50/50 dark:bg-green-900/20' : 'border-gray-200'}`}>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium">{module.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  {module.description}
                                </p>
                              </div>
                              <Switch 
                                checked={module.active}
                                onCheckedChange={() => toggleModule(key, index)}
                                size="sm"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-4 border-t">
                        <h4 className="font-medium mb-2">Available Integrations</h4>
                        <div className="flex flex-wrap gap-2">
                          {industry.integrations.map((integration, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {integration}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Universal Integrations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-500" />
                    Universal Integrations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['Stripe/Square Payments', 'QuickBooks/NetSuite', 'Google Workspace', 'Twilio Communications', 'Mailchimp/HubSpot'].map((integration, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span className="text-sm">{integration}</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Industry-Specific */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-purple-500" />
                    Laundromat Specific
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['Dexter Equipment APIs', 'Speed Queen Connect', 'Wash Multifamily', 'Cents POS Integration', 'CSC ServiceTrac'].map((integration, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span className="text-sm">{integration}</span>
                      <Badge className="bg-blue-100 text-blue-800">Available</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Custom Integration Builder */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-orange-500" />
                    Custom Integrations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">API Builder</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Create custom integrations for any industry-specific software
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Webhook System</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Real-time data sync with any REST API
                    </p>
                  </div>
                  <Button size="sm" className="w-full">Build Integration</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="whitelabel" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Branding Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Custom Company Name</span>
                      <Switch checked={whitelabelConfig.branding.logo_customizable} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Logo Customization</span>
                      <Switch checked={whitelabelConfig.branding.logo_customizable} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Color Scheme Override</span>
                      <Switch checked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Domain Masking</span>
                      <Switch checked={whitelabelConfig.branding.domain_masking} />
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">Current Branding</h4>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-sm"><strong>Company:</strong> {whitelabelConfig.branding.company_name}</p>
                      <p className="text-sm"><strong>Colors:</strong> {whitelabelConfig.branding.color_scheme}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Multi-Tenant Architecture</span>
                      <Switch checked={whitelabelConfig.features.multi_tenant} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Role-Based Access</span>
                      <Switch checked={whitelabelConfig.features.role_based_access} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">API Whitelabeling</span>
                      <Switch checked={whitelabelConfig.features.api_white_labeling} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Custom Integrations</span>
                      <Switch checked={whitelabelConfig.features.custom_integrations} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Model</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">Base Pricing</h4>
                      <p className="text-xl font-bold">${whitelabelConfig.pricing_model.per_location}/mo</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Per location</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">Enterprise</h4>
                      <p className="text-xl font-bold">${whitelabelConfig.pricing_model.enterprise_tier}/mo</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Multi-location</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Whitelabel Markup</span>
                      <span className="text-sm font-medium">{whitelabelConfig.pricing_model.whitelabel_markup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Revenue Sharing</span>
                      <span className="text-sm font-medium">{whitelabelConfig.pricing_model.revenue_sharing}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Deployment Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">SaaS Deployment</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Hosted on our infrastructure with your branding</p>
                      <Badge className="mt-2 bg-blue-100 text-blue-800">Recommended</Badge>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">Private Cloud</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Dedicated infrastructure for enterprise clients</p>
                      <Badge className="mt-2 bg-purple-100 text-purple-800">Enterprise</Badge>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-sm mb-1">On-Premise</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Complete control, customer-hosted solution</p>
                      <Badge className="mt-2 bg-gray-100 text-gray-800">Custom</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="deployment" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-green-500" />
                    Quick Launch
                  </CardTitle>
                  <CardDescription>Deploy in 24-48 hours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Basic branding setup
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Industry module selection
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Standard integrations
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Domain configuration
                    </li>
                  </ul>
                  <Button className="w-full">Start Quick Launch</Button>
                  <p className="text-xs text-gray-500">Perfect for testing and MVP deployments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="w-5 h-5 text-blue-500" />
                    Enterprise Setup
                  </CardTitle>
                  <CardDescription>Full customization in 1-2 weeks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Complete brand customization
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Custom integration development
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Multi-tenant architecture
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Dedicated support team
                    </li>
                  </ul>
                  <Button className="w-full">Schedule Consultation</Button>
                  <p className="text-xs text-gray-500">For serious business deployments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-purple-500" />
                    Revenue Projections
                  </CardTitle>
                  <CardDescription>Based on industry averages</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-medium text-sm">Year 1 Conservative</h4>
                      <p className="text-xl font-bold text-green-600">$180K-320K</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">50-100 customers</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-medium text-sm">Year 2 Growth</h4>
                      <p className="text-xl font-bold text-blue-600">$480K-840K</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">150-300 customers</p>
                    </div>
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <h4 className="font-medium text-sm">Year 3 Scale</h4>
                      <p className="text-xl font-bold text-purple-600">$1.2M-2.4M</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">400-800 customers</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Platform Status */}
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/40 rounded-full">
                  <Settings className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Modular Platform Status: Production Ready</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    All industry modules tested and whitelabel architecture validated for deployment
                  </p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 text-sm px-4 py-2">
                Ready for Deployment
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}