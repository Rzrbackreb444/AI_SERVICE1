import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, ArrowRight, ArrowLeft, MapPin, Building, 
  Users, Wrench, DollarSign, Calendar, Zap, Trophy
} from 'lucide-react';

// Comprehensive Onboarding Flow
export default function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessInfo: {
      name: '',
      locations: 1,
      type: '',
      address: '',
      phone: '',
      email: ''
    },
    equipment: {
      washers: 0,
      dryers: 0,
      brands: [],
      age: '',
      lastService: ''
    },
    operations: {
      hoursOpen: '',
      staffCount: 0,
      currentRevenue: '',
      mainChallenges: [],
      goals: []
    },
    integration: {
      currentSoftware: [],
      paymentSystems: [],
      priorities: []
    }
  });

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const businessTypes = [
    'Coin Laundromat',
    'Full Service Laundromat', 
    'Wash & Fold Service',
    'Pickup & Delivery',
    'Multi-Location Chain',
    'Franchise Operation'
  ];

  const equipmentBrands = [
    'Speed Queen', 'Dexter', 'Wascomat', 'Electrolux', 
    'Maytag', 'Huebsch', 'IPSO', 'Other'
  ];

  const challenges = [
    'Unexpected equipment breakdowns',
    'Managing multiple locations',
    'Optimizing pricing strategies',
    'Customer retention issues',
    'Staff scheduling difficulties',
    'Inventory management',
    'Maintenance cost control',
    'Revenue optimization'
  ];

  const goals = [
    'Reduce maintenance costs',
    'Increase revenue per machine',
    'Improve customer satisfaction',
    'Save time on operations',
    'Expand to new locations',
    'Automate routine tasks',
    'Better financial reporting',
    'Predictive equipment maintenance'
  ];

  const integrationOptions = [
    'QuickBooks', 'Stripe', 'Square', 'PayPal', 'Cents POS',
    'CleanCloud', 'WASH', 'SpinVault', 'Google Analytics',
    'Mailchimp', 'Other'
  ];

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleArrayToggle = (section: string, field: string, value: string) => {
    const currentArray = formData[section as keyof typeof formData][field as keyof any] || [];
    const newArray = currentArray.includes(value) 
      ? currentArray.filter((item: string) => item !== value)
      : [...currentArray, value];
    updateFormData(section, field, newArray);
  };

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return formData.businessInfo.name && formData.businessInfo.type && formData.businessInfo.email;
      case 2:
        return formData.equipment.washers > 0 && formData.equipment.dryers > 0;
      case 3:
        return formData.operations.hoursOpen && formData.operations.currentRevenue;
      case 4:
        return formData.operations.mainChallenges.length > 0 && formData.operations.goals.length > 0;
      case 5:
        return true; // Integration step is optional
      case 6:
        return true; // Final review step
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Building className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Tell Us About Your Business</h2>
              <p className="text-gray-600 dark:text-gray-400">Basic information to personalize your LaundryIQ experience</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name *</Label>
                <Input
                  id="businessName"
                  value={formData.businessInfo.name}
                  onChange={(e) => updateFormData('businessInfo', 'name', e.target.value)}
                  placeholder="e.g., Sunshine Laundromat"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type *</Label>
                <Select onValueChange={(value) => updateFormData('businessInfo', 'type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="locations">Number of Locations</Label>
                <Select onValueChange={(value) => updateFormData('businessInfo', 'locations', parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Location</SelectItem>
                    <SelectItem value="2">2 Locations</SelectItem>
                    <SelectItem value="3">3-5 Locations</SelectItem>
                    <SelectItem value="6">6-10 Locations</SelectItem>
                    <SelectItem value="11">11+ Locations</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.businessInfo.email}
                  onChange={(e) => updateFormData('businessInfo', 'email', e.target.value)}
                  placeholder="owner@business.com"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Primary Location Address</Label>
                <Input
                  id="address"
                  value={formData.businessInfo.address}
                  onChange={(e) => updateFormData('businessInfo', 'address', e.target.value)}
                  placeholder="123 Main St, City, State 12345"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.businessInfo.phone}
                  onChange={(e) => updateFormData('businessInfo', 'phone', e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Wrench className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Equipment Information</h2>
              <p className="text-gray-600 dark:text-gray-400">Help us understand your equipment for optimal AI predictions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="washers">Number of Washers *</Label>
                <Input
                  id="washers"
                  type="number"
                  min="0"
                  value={formData.equipment.washers}
                  onChange={(e) => updateFormData('equipment', 'washers', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dryers">Number of Dryers *</Label>
                <Input
                  id="dryers"
                  type="number"
                  min="0"
                  value={formData.equipment.dryers}
                  onChange={(e) => updateFormData('equipment', 'dryers', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Equipment Brands (Select all that apply)</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  {equipmentBrands.map((brand) => (
                    <Button
                      key={brand}
                      variant={formData.equipment.brands.includes(brand) ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleArrayToggle('equipment', 'brands', brand)}
                    >
                      {brand}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="equipmentAge">Average Equipment Age</Label>
                <Select onValueChange={(value) => updateFormData('equipment', 'age', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select age range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Less than 2 years</SelectItem>
                    <SelectItem value="recent">2-5 years</SelectItem>
                    <SelectItem value="moderate">5-10 years</SelectItem>
                    <SelectItem value="older">10-15 years</SelectItem>
                    <SelectItem value="legacy">15+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastService">Last Professional Service</Label>
                <Select onValueChange={(value) => updateFormData('equipment', 'lastService', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="When was last service?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Within 3 months</SelectItem>
                    <SelectItem value="moderate">3-6 months ago</SelectItem>
                    <SelectItem value="older">6-12 months ago</SelectItem>
                    <SelectItem value="overdue">Over 12 months ago</SelectItem>
                    <SelectItem value="never">Never serviced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Operations Overview</h2>
              <p className="text-gray-600 dark:text-gray-400">Current operations to optimize your LaundryIQ setup</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="hoursOpen">Hours of Operation *</Label>
                <Select onValueChange={(value) => updateFormData('operations', 'hoursOpen', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select operating hours" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6am-10pm">6 AM - 10 PM</SelectItem>
                    <SelectItem value="7am-9pm">7 AM - 9 PM</SelectItem>
                    <SelectItem value="24hours">24 Hours</SelectItem>
                    <SelectItem value="custom">Custom Hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="staffCount">Number of Staff</Label>
                <Input
                  id="staffCount"
                  type="number"
                  min="0"
                  value={formData.operations.staffCount}
                  onChange={(e) => updateFormData('operations', 'staffCount', parseInt(e.target.value) || 0)}
                  placeholder="Including part-time"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="currentRevenue">Current Monthly Revenue *</Label>
                <Select onValueChange={(value) => updateFormData('operations', 'currentRevenue', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select revenue range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-5k">Under $5,000</SelectItem>
                    <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                    <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                    <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                    <SelectItem value="over-100k">Over $100,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Trophy className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Challenges & Goals</h2>
              <p className="text-gray-600 dark:text-gray-400">Help us prioritize features that matter most to you</p>
            </div>

            <div className="space-y-8">
              <div>
                <Label className="text-lg font-semibold mb-4 block">Main Challenges (Select all that apply)</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {challenges.map((challenge) => (
                    <Button
                      key={challenge}
                      variant={formData.operations.mainChallenges.includes(challenge) ? "default" : "outline"}
                      className="justify-start text-left h-auto p-4"
                      onClick={() => handleArrayToggle('operations', 'mainChallenges', challenge)}
                    >
                      {challenge}
                    </Button>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <Label className="text-lg font-semibold mb-4 block">Primary Goals (Select your top priorities)</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goals.map((goal) => (
                    <Button
                      key={goal}
                      variant={formData.operations.goals.includes(goal) ? "default" : "outline"}
                      className="justify-start text-left h-auto p-4"
                      onClick={() => handleArrayToggle('operations', 'goals', goal)}
                    >
                      {goal}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Integration Preferences</h2>
              <p className="text-gray-600 dark:text-gray-400">Connect your existing tools for seamless workflow</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-lg font-semibold mb-4 block">Current Software/Systems</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {integrationOptions.map((option) => (
                    <Button
                      key={option}
                      variant={formData.integration.currentSoftware.includes(option) ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleArrayToggle('integration', 'currentSoftware', option)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-lg font-semibold mb-4 block">Integration Priorities</Label>
                <div className="space-y-3">
                  {[
                    'Accounting software integration',
                    'Payment processing optimization',
                    'Customer communication automation',
                    'Marketing campaign management',
                    'Equipment monitoring systems',
                    'Staff scheduling tools'
                  ].map((priority) => (
                    <Button
                      key={priority}
                      variant={formData.integration.priorities.includes(priority) ? "default" : "outline"}
                      className="w-full justify-start text-left"
                      onClick={() => handleArrayToggle('integration', 'priorities', priority)}
                    >
                      {priority}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Setup Complete!</h2>
              <p className="text-gray-600 dark:text-gray-400">Review your configuration and start your LaundryIQ journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Business Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div><strong>Name:</strong> {formData.businessInfo.name}</div>
                  <div><strong>Type:</strong> {formData.businessInfo.type}</div>
                  <div><strong>Locations:</strong> {formData.businessInfo.locations}</div>
                  <div><strong>Revenue:</strong> {formData.operations.currentRevenue}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    Equipment Setup
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div><strong>Washers:</strong> {formData.equipment.washers}</div>
                  <div><strong>Dryers:</strong> {formData.equipment.dryers}</div>
                  <div><strong>Brands:</strong> {formData.equipment.brands.join(', ')}</div>
                  <div><strong>Age:</strong> {formData.equipment.age}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" />
                    Top Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {formData.operations.mainChallenges.slice(0, 3).map((challenge, index) => (
                      <div key={index} className="text-sm">• {challenge}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Primary Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {formData.operations.goals.slice(0, 3).map((goal, index) => (
                      <div key={index} className="text-sm">• {goal}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-2">
                  Your Personalized LaundryIQ Experience is Ready!
                </h3>
                <p className="text-green-700 dark:text-green-300 mb-4">
                  Based on your setup, we've customized your dashboard and AI recommendations for maximum impact.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    Launch LaundryIQ Dashboard
                  </Button>
                  <Button size="lg" variant="outline">
                    Schedule Onboarding Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">LaundryIQ Setup</h1>
            <Badge variant="outline" className="text-sm">
              Step {currentStep} of {totalSteps}
            </Badge>
          </div>
          
          <Progress value={progress} className="mb-4" />
          
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Business Info</span>
            <span>Equipment</span>
            <span>Operations</span>
            <span>Goals</span>
            <span>Integration</span>
            <span>Complete</span>
          </div>
        </div>

        {/* Step Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i + 1 === currentStep 
                    ? 'bg-blue-600' 
                    : i + 1 < currentStep 
                    ? 'bg-green-500' 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextStep}
            disabled={currentStep === totalSteps || !isStepComplete(currentStep)}
          >
            {currentStep === totalSteps ? 'Complete Setup' : 'Next'}
            {currentStep !== totalSteps && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}