import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import { ArrowLeft, DollarSign, Building, FileText, Shield, Clock } from "lucide-react";

interface FundingApplicationData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Business Information
  businessName: string;
  businessType: string;
  yearsInBusiness: string;
  currentRevenue: string;
  
  // Funding Details
  fundingType: string;
  requestedAmount: string;
  purposeOfFunds: string;
  timeframe: string;
  
  // Financial Information
  creditScore: string;
  monthlyRevenue: string;
  monthlyExpenses: string;
  existingDebt: string;
  
  // Property/Location (for startup funding)
  propertyAddress?: string;
  propertyStatus: string;
  demographicsNotes?: string;
  
  // Additional Information
  additionalInfo: string;
  referralSource: string;
  
  // Agreements
  consentToContact: boolean;
  privacyAgreement: boolean;
}

export default function FundingApplication() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FundingApplicationData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
    yearsInBusiness: "",
    currentRevenue: "",
    fundingType: "",
    requestedAmount: "",
    purposeOfFunds: "",
    timeframe: "",
    creditScore: "",
    monthlyRevenue: "",
    monthlyExpenses: "",
    existingDebt: "",
    propertyAddress: "",
    propertyStatus: "",
    demographicsNotes: "",
    additionalInfo: "",
    referralSource: "The Laundromat Facebook Group",
    consentToContact: false,
    privacyAgreement: false
  });

  const submitApplication = useMutation({
    mutationFn: async (data: FundingApplicationData) => {
      return apiRequest("POST", "/api/funding/submit-application", data);
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted Successfully!",
        description: "We'll review your application and contact you within 24 hours.",
      });
      setStep(5); // Success step
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const updateFormData = (field: keyof FundingApplicationData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setStep(prev => prev + 1);
    }
  };

  const validateCurrentStep = () => {
    switch (step) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 2:
        return formData.fundingType && formData.requestedAmount && formData.purposeOfFunds;
      case 3:
        return formData.creditScore && formData.monthlyRevenue;
      case 4:
        return formData.consentToContact && formData.privacyAgreement;
      default:
        return true;
    }
  };

  const handleSubmit = () => {
    if (validateCurrentStep()) {
      submitApplication.mutate(formData);
    }
  };

  if (step === 5) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-800">Application Submitted Successfully!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-semibold text-green-800 mb-2">What happens next?</h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Initial review within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Documentation request (if needed)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Pre-approval decision within 5-7 business days</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-800">
                  <strong>Reference Number:</strong> TLFG-{Date.now().toString().slice(-6)}
                </p>
                <p className="text-sm text-amber-600 mt-1">
                  Save this number for your records. You'll receive a confirmation email shortly.
                </p>
              </div>

              <div className="space-y-3">
                <Link href="/startup-funding">
                  <Button variant="outline" className="w-full">
                    View Funding Options
                  </Button>
                </Link>
                <Link href="/">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Return to Homepage
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header */}
        <div className="mb-8">
          <Link href="/startup-funding">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Funding Options
            </Button>
          </Link>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Laundromat Funding Application</h1>
            <p className="text-lg text-gray-600">Secure funding from $50K to $2M+ for your laundromat business</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Step {step} of 4</span>
            <span className="text-sm text-gray-500">{Math.round((step / 4) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && "Personal & Contact Information"}
              {step === 2 && "Funding Requirements"}
              {step === 3 && "Financial Information"}
              {step === 4 && "Review & Submit"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => updateFormData("firstName", e.target.value)}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => updateFormData("lastName", e.target.value)}
                      placeholder="Smith"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) => updateFormData("businessName", e.target.value)}
                    placeholder="Clean & Dry Laundromat"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessType">Business Type</Label>
                    <Select value={formData.businessType} onValueChange={(value) => updateFormData("businessType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">New Startup</SelectItem>
                        <SelectItem value="existing">Existing Business</SelectItem>
                        <SelectItem value="acquisition">Business Acquisition</SelectItem>
                        <SelectItem value="expansion">Business Expansion</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="yearsInBusiness">Years in Business</Label>
                    <Select value={formData.yearsInBusiness} onValueChange={(value) => updateFormData("yearsInBusiness", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select years" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">Startup (0 years)</SelectItem>
                        <SelectItem value="1-2">1-2 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="6-10">6-10 years</SelectItem>
                        <SelectItem value="10+">10+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Funding Requirements */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fundingType">Type of Funding *</Label>
                    <Select value={formData.fundingType} onValueChange={(value) => updateFormData("fundingType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select funding type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">Startup Funding</SelectItem>
                        <SelectItem value="business">Business Financing</SelectItem>
                        <SelectItem value="equipment">Equipment Financing</SelectItem>
                        <SelectItem value="acquisition">Acquisition Funding</SelectItem>
                        <SelectItem value="expansion">Expansion Capital</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="requestedAmount">Requested Amount *</Label>
                    <Select value={formData.requestedAmount} onValueChange={(value) => updateFormData("requestedAmount", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select amount" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                        <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                        <SelectItem value="250k-500k">$250K - $500K</SelectItem>
                        <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                        <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                        <SelectItem value="2m+">$2M+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="purposeOfFunds">Purpose of Funds *</Label>
                  <Textarea
                    id="purposeOfFunds"
                    value={formData.purposeOfFunds}
                    onChange={(e) => updateFormData("purposeOfFunds", e.target.value)}
                    placeholder="Describe how you plan to use the funding (equipment purchase, location lease, working capital, etc.)"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="timeframe">Funding Timeframe</Label>
                    <Select value={formData.timeframe} onValueChange={(value) => updateFormData("timeframe", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="When do you need funding?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediately</SelectItem>
                        <SelectItem value="30-days">Within 30 days</SelectItem>
                        <SelectItem value="60-days">Within 60 days</SelectItem>
                        <SelectItem value="90-days">Within 90 days</SelectItem>
                        <SelectItem value="6-months">Within 6 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="propertyStatus">Property Status</Label>
                    <Select value={formData.propertyStatus} onValueChange={(value) => updateFormData("propertyStatus", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Property situation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="identified">Property Identified</SelectItem>
                        <SelectItem value="under-contract">Under Contract</SelectItem>
                        <SelectItem value="searching">Still Searching</SelectItem>
                        <SelectItem value="owned">Already Own Property</SelectItem>
                        <SelectItem value="existing">Existing Location</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="propertyAddress">Property Address (if applicable)</Label>
                  <Input
                    id="propertyAddress"
                    value={formData.propertyAddress}
                    onChange={(e) => updateFormData("propertyAddress", e.target.value)}
                    placeholder="123 Main Street, City, State 12345"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Financial Information */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Confidential:</strong> All financial information is encrypted and only shared with approved lenders.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="creditScore">Credit Score Range *</Label>
                    <Select value={formData.creditScore} onValueChange={(value) => updateFormData("creditScore", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select credit range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="750+">750+ (Excellent)</SelectItem>
                        <SelectItem value="700-749">700-749 (Good)</SelectItem>
                        <SelectItem value="650-699">650-699 (Fair)</SelectItem>
                        <SelectItem value="600-649">600-649 (Poor)</SelectItem>
                        <SelectItem value="below-600">Below 600</SelectItem>
                        <SelectItem value="unknown">Unknown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="monthlyRevenue">Monthly Revenue *</Label>
                    <Select value={formData.monthlyRevenue} onValueChange={(value) => updateFormData("monthlyRevenue", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select monthly revenue" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">Startup (No Revenue)</SelectItem>
                        <SelectItem value="under-10k">Under $10K</SelectItem>
                        <SelectItem value="10k-25k">$10K - $25K</SelectItem>
                        <SelectItem value="25k-50k">$25K - $50K</SelectItem>
                        <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                        <SelectItem value="100k+">$100K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="monthlyExpenses">Monthly Expenses</Label>
                    <Select value={formData.monthlyExpenses} onValueChange={(value) => updateFormData("monthlyExpenses", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select monthly expenses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-5k">Under $5K</SelectItem>
                        <SelectItem value="5k-15k">$5K - $15K</SelectItem>
                        <SelectItem value="15k-30k">$15K - $30K</SelectItem>
                        <SelectItem value="30k-50k">$30K - $50K</SelectItem>
                        <SelectItem value="50k+">$50K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="existingDebt">Existing Business Debt</Label>
                    <Select value={formData.existingDebt} onValueChange={(value) => updateFormData("existingDebt", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select debt level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No Existing Debt</SelectItem>
                        <SelectItem value="under-50k">Under $50K</SelectItem>
                        <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                        <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                        <SelectItem value="250k+">$250K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="additionalInfo">Additional Financial Information</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => updateFormData("additionalInfo", e.target.value)}
                    placeholder="Any additional financial details, assets, or circumstances that would help with your application"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="referralSource">How did you hear about us?</Label>
                  <Select value={formData.referralSource} onValueChange={(value) => updateFormData("referralSource", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select referral source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="The Laundromat Facebook Group">The Laundromat Facebook Group</SelectItem>
                      <SelectItem value="google">Google Search</SelectItem>
                      <SelectItem value="referral">Friend/Business Referral</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 4: Review & Submit */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Application Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Applicant:</strong> {formData.firstName} {formData.lastName}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Phone:</strong> {formData.phone}</p>
                      <p><strong>Business:</strong> {formData.businessName || "New Business"}</p>
                    </div>
                    <div>
                      <p><strong>Funding Type:</strong> {formData.fundingType}</p>
                      <p><strong>Requested Amount:</strong> {formData.requestedAmount}</p>
                      <p><strong>Credit Score:</strong> {formData.creditScore}</p>
                      <p><strong>Monthly Revenue:</strong> {formData.monthlyRevenue}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="consentToContact"
                      checked={formData.consentToContact}
                      onCheckedChange={(checked) => updateFormData("consentToContact", !!checked)}
                    />
                    <div>
                      <Label htmlFor="consentToContact" className="text-sm font-medium">
                        Consent to Contact *
                      </Label>
                      <p className="text-sm text-gray-600">
                        I consent to be contacted by The Laundromat Financial Group and approved lending partners regarding my funding application via phone, email, and text message.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="privacyAgreement"
                      checked={formData.privacyAgreement}
                      onCheckedChange={(checked) => updateFormData("privacyAgreement", !!checked)}
                    />
                    <div>
                      <Label htmlFor="privacyAgreement" className="text-sm font-medium">
                        Privacy Policy Agreement *
                      </Label>
                      <p className="text-sm text-gray-600">
                        I have read and agree to the Privacy Policy and Terms of Service. I understand my information will only be shared with approved lending partners.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800">Secure Application</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Your application is encrypted and will be reviewed by our funding specialists within 24 hours. 
                    You'll receive an email confirmation immediately after submission.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <div>
                {step > 1 && (
                  <Button variant="outline" onClick={() => setStep(prev => prev - 1)}>
                    Previous
                  </Button>
                )}
              </div>
              
              <div>
                {step < 4 ? (
                  <Button 
                    onClick={nextStep}
                    disabled={!validateCurrentStep()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Continue
                  </Button>
                ) : (
                  <Button 
                    onClick={handleSubmit}
                    disabled={!validateCurrentStep() || submitApplication.isPending}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {submitApplication.isPending ? "Submitting..." : "Submit Application"}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              <span>Licensed & Bonded</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>24-Hour Review</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}