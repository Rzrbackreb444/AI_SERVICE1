import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Wrench, 
  DollarSign, 
  Users, 
  Zap, 
  Building,
  CheckCircle,
  AlertCircle,
  Loader2
} from "lucide-react";

interface FormData {
  // Location Analysis
  businessAddress: string;
  businessType: string;
  
  // Equipment Data
  equipmentList: string;
  equipmentIssues: string;
  equipmentAge: string;
  
  // Financial Data
  quickbooksEmail: string;
  stripeAccountId: string;
  monthlyRevenue: string;
  operatingCosts: string;
  
  // Staff Data
  staffCount: string;
  payrollSystem: string;
  hrSystemLogin: string;
  
  // Energy Data
  utilityCompany: string;
  utilityAccountNumber: string;
  averageMonthlyBill: string;
  
  // Parts Suppliers
  currentSuppliers: string;
  emergencyContacts: string;
}

export default function DataIntegrationCenter() {
  const [formData, setFormData] = useState<FormData>({
    businessAddress: '',
    businessType: '',
    equipmentList: '',
    equipmentIssues: '',
    equipmentAge: '',
    quickbooksEmail: '',
    stripeAccountId: '',
    monthlyRevenue: '',
    operatingCosts: '',
    staffCount: '',
    payrollSystem: '',
    hrSystemLogin: '',
    utilityCompany: '',
    utilityAccountNumber: '',
    averageMonthlyBill: '',
    currentSuppliers: '',
    emergencyContacts: ''
  });

  const [activeSection, setActiveSection] = useState<string>('location');
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<Record<string, any>>({});
  const { toast } = useToast();

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const analyzeLocation = async () => {
    if (!formData.businessAddress) {
      toast({
        title: "Address Required",
        description: "Enter your business address for demographic analysis",
        variant: "destructive"
      });
      return;
    }

    setLoading(prev => ({ ...prev, location: true }));
    
    try {
      const response = await fetch('/api/real/demographics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          address: formData.businessAddress,
          radius: 3 
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResults(prev => ({ ...prev, location: data }));
        toast({
          title: "Real Census Data Retrieved",
          description: `Population: ${data.demographics?.population?.toLocaleString()} | Income: $${data.demographics?.medianIncome?.toLocaleString()}`
        });
      } else {
        throw new Error(data.error || 'Location analysis failed');
      }
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Could not analyze location",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, location: false }));
    }
  };

  const diagnoseEquipment = async () => {
    if (!formData.equipmentList || !formData.equipmentIssues) {
      toast({
        title: "Equipment Info Required",
        description: "List your equipment and any current issues",
        variant: "destructive"
      });
      return;
    }

    setLoading(prev => ({ ...prev, equipment: true }));
    
    try {
      const response = await fetch('/api/ai-diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipment: formData.equipmentList,
          symptoms: formData.equipmentIssues,
          age: formData.equipmentAge
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResults(prev => ({ ...prev, equipment: data }));
        toast({
          title: "AI Diagnosis Complete",
          description: `Confidence: ${data.confidence}% | ${data.recommendations?.length || 0} recommendations`
        });
      } else {
        throw new Error(data.error || 'Equipment diagnosis failed');
      }
    } catch (error) {
      toast({
        title: "Diagnosis Failed", 
        description: error instanceof Error ? error.message : "Could not analyze equipment",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, equipment: false }));
    }
  };

  const analyzeFinancials = async () => {
    if (!formData.monthlyRevenue || !formData.operatingCosts) {
      toast({
        title: "Financial Data Required",
        description: "Enter your monthly revenue and operating costs",
        variant: "destructive"
      });
      return;
    }

    setLoading(prev => ({ ...prev, financial: true }));
    
    try {
      const response = await fetch('/api/real/business-analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monthlyRevenue: parseFloat(formData.monthlyRevenue),
          operatingCosts: parseFloat(formData.operatingCosts),
          quickbooksEmail: formData.quickbooksEmail,
          stripeAccountId: formData.stripeAccountId
        })
      });

      const data = await response.json();
      setResults(prev => ({ ...prev, financial: data }));
      
      toast({
        title: "Financial Analysis Complete",
        description: "Business performance metrics calculated"
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not process financial data",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, financial: false }));
    }
  };

  const searchParts = async () => {
    if (!formData.equipmentIssues) {
      toast({
        title: "Equipment Issues Required",
        description: "Describe equipment problems to search for parts",
        variant: "destructive"
      });
      return;
    }

    setLoading(prev => ({ ...prev, parts: true }));
    
    try {
      const response = await fetch('/api/real/parts-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipment: formData.equipmentList,
          description: formData.equipmentIssues,
          urgency: 'normal'
        })
      });

      const data = await response.json();
      setResults(prev => ({ ...prev, parts: data }));
      
      toast({
        title: "Parts Search Complete",
        description: `Found ${data.results?.length || 0} parts from ${data.suppliers?.successful || 0} suppliers`
      });
    } catch (error) {
      toast({
        title: "Search Failed",
        description: "Could not search parts suppliers",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, parts: false }));
    }
  };

  const sections = [
    { id: 'location', title: 'Location Analysis', icon: MapPin },
    { id: 'equipment', title: 'Equipment Diagnostics', icon: Wrench },
    { id: 'financial', title: 'Financial Analysis', icon: DollarSign },
    { id: 'staff', title: 'Staff Management', icon: Users },
    { id: 'energy', title: 'Energy Monitoring', icon: Zap },
    { id: 'parts', title: 'Parts & Suppliers', icon: Building }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">
            Real Data Integration Center
          </h1>
          <p className="text-xl text-slate-300">
            Connect your actual business data to legitimate APIs
          </p>
        </div>

        {/* Section Navigation */}
        <div className="flex flex-wrap gap-2 justify-center">
          {sections.map(section => {
            const Icon = section.icon;
            return (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "outline"}
                onClick={() => setActiveSection(section.id)}
                className={`${activeSection === section.id ? 
                  'bg-cyan-600 hover:bg-cyan-700' : 
                  'border-slate-600 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {section.title}
              </Button>
            );
          })}
        </div>

        {/* Location Analysis Section */}
        {activeSection === 'location' && (
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-cyan-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-cyan-400">
                <MapPin className="w-6 h-6" />
                Real Census Bureau Demographics
              </CardTitle>
              <p className="text-sm text-slate-300">
                Enter your business address for official government demographic data
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-slate-300">Business Address *</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St, City, State 12345"
                    value={formData.businessAddress}
                    onChange={(e) => updateFormData('businessAddress', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessType" className="text-slate-300">Business Type</Label>
                  <Select value={formData.businessType} onValueChange={(value) => updateFormData('businessType', value)}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="laundromat">Coin Laundromat</SelectItem>
                      <SelectItem value="wash-fold">Wash & Fold Service</SelectItem>
                      <SelectItem value="dry-cleaning">Dry Cleaning</SelectItem>
                      <SelectItem value="commercial">Commercial Laundry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <Button 
                onClick={analyzeLocation}
                disabled={loading.location}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
              >
                {loading.location ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <MapPin className="w-4 h-4 mr-2" />
                )}
                Get Real Census Data
              </Button>

              {results.location && (
                <div className="mt-4 p-4 bg-slate-700 rounded border-l-4 border-green-500">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="font-semibold text-green-400">Real Census Data Retrieved</span>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">Population</div>
                      <div className="text-white font-semibold">
                        {results.location.demographics?.population?.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Median Income</div>
                      <div className="text-white font-semibold">
                        ${results.location.demographics?.medianIncome?.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Renters</div>
                      <div className="text-white font-semibold">
                        {results.location.demographics?.renterPercentage}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Market Rating</div>
                      <div className="text-white font-semibold">
                        {results.location.marketAnalysis?.marketRating}/10
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Equipment Diagnostics Section */}
        {activeSection === 'equipment' && (
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-orange-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-400">
                <Wrench className="w-6 h-6" />
                Real AI Equipment Diagnostics
              </CardTitle>
              <p className="text-sm text-slate-300">
                Enter your equipment details for OpenAI GPT-4o analysis
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="equipmentList" className="text-slate-300">Equipment Inventory *</Label>
                <Textarea
                  id="equipmentList"
                  placeholder="List your washers, dryers, and other equipment with model numbers..."
                  value={formData.equipmentList}
                  onChange={(e) => updateFormData('equipmentList', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="equipmentIssues" className="text-slate-300">Current Issues/Symptoms *</Label>
                <Textarea
                  id="equipmentIssues"
                  placeholder="Describe any problems: strange noises, error codes, performance issues..."
                  value={formData.equipmentIssues}
                  onChange={(e) => updateFormData('equipmentIssues', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="equipmentAge" className="text-slate-300">Equipment Age</Label>
                <Input
                  id="equipmentAge"
                  placeholder="Average age of equipment (e.g., 5-7 years)"
                  value={formData.equipmentAge}
                  onChange={(e) => updateFormData('equipmentAge', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              
              <Button 
                onClick={diagnoseEquipment}
                disabled={loading.equipment}
                className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
              >
                {loading.equipment ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Wrench className="w-4 h-4 mr-2" />
                )}
                Run AI Diagnostics
              </Button>

              {results.equipment && (
                <div className="mt-4 p-4 bg-slate-700 rounded border-l-4 border-orange-500">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-orange-400" />
                    <span className="font-semibold text-orange-400">
                      AI Analysis Complete ({results.equipment.confidence}% confidence)
                    </span>
                  </div>
                  <div className="text-sm text-slate-300">
                    {results.equipment.analysis}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Financial Analysis Section */}
        {activeSection === 'financial' && (
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-green-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-400">
                <DollarSign className="w-6 h-6" />
                Real Financial System Integration
              </CardTitle>
              <p className="text-sm text-slate-300">
                Connect your accounting systems for real business analytics
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyRevenue" className="text-slate-300">Monthly Revenue *</Label>
                  <Input
                    id="monthlyRevenue"
                    type="number"
                    placeholder="15000"
                    value={formData.monthlyRevenue}
                    onChange={(e) => updateFormData('monthlyRevenue', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="operatingCosts" className="text-slate-300">Monthly Operating Costs *</Label>
                  <Input
                    id="operatingCosts"
                    type="number"
                    placeholder="8000"
                    value={formData.operatingCosts}
                    onChange={(e) => updateFormData('operatingCosts', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quickbooksEmail" className="text-slate-300">QuickBooks Email (Optional)</Label>
                  <Input
                    id="quickbooksEmail"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.quickbooksEmail}
                    onChange={(e) => updateFormData('quickbooksEmail', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stripeAccountId" className="text-slate-300">Stripe Account ID (Optional)</Label>
                  <Input
                    id="stripeAccountId"
                    placeholder="acct_xxxxxxxxxxxxxxxx"
                    value={formData.stripeAccountId}
                    onChange={(e) => updateFormData('stripeAccountId', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>
              
              <Button 
                onClick={analyzeFinancials}
                disabled={loading.financial}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                {loading.financial ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <DollarSign className="w-4 h-4 mr-2" />
                )}
                Analyze Business Performance
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Parts Search Section */}
        {activeSection === 'parts' && (
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-purple-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-400">
                <Building className="w-6 h-6" />
                Real Parts Supplier Search
              </CardTitle>
              <p className="text-sm text-slate-300">
                Search actual supplier inventories for parts and pricing
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentSuppliers" className="text-slate-300">Current Parts Suppliers</Label>
                <Textarea
                  id="currentSuppliers"
                  placeholder="List suppliers you currently use..."
                  value={formData.currentSuppliers}
                  onChange={(e) => updateFormData('currentSuppliers', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContacts" className="text-slate-300">Emergency Service Contacts</Label>
                <Textarea
                  id="emergencyContacts"
                  placeholder="Emergency repair service phone numbers and contacts..."
                  value={formData.emergencyContacts}
                  onChange={(e) => updateFormData('emergencyContacts', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={2}
                />
              </div>
              
              <Button 
                onClick={searchParts}
                disabled={loading.parts}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {loading.parts ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Building className="w-4 h-4 mr-2" />
                )}
                Search Supplier Networks
              </Button>

              {results.parts && (
                <div className="mt-4 p-4 bg-slate-700 rounded border-l-4 border-purple-500">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-purple-400" />
                    <span className="font-semibold text-purple-400">
                      Found {results.parts.totalOptions} parts from {results.parts.suppliers?.successful} suppliers
                    </span>
                  </div>
                  <div className="text-sm text-slate-300">
                    {results.parts.aiRecommendation}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Integration Status */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-500">
          <CardHeader>
            <CardTitle className="text-slate-400">Integration Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              {sections.map(section => (
                <div key={section.id} className="text-center p-3 bg-slate-700 rounded">
                  <div className="flex justify-center mb-2">
                    {results[section.id] ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                  <div className="text-sm text-slate-300">{section.title}</div>
                  <Badge 
                    className={`mt-1 text-xs ${results[section.id] ? 'bg-green-600' : 'bg-slate-600'}`}
                  >
                    {results[section.id] ? 'Connected' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}