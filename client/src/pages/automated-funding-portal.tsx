import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, CheckCircle, DollarSign } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { z } from "zod";

// Complete funding application schema for maximum qualification
const fundingApplicationSchema = z.object({
  // Personal Information
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
  
  // Business Information
  businessName: z.string().optional(),
  businessType: z.enum(["startup", "existing", "acquisition"]),
  yearsInBusiness: z.enum(["startup", "1-2", "3-5", "6-10", "10+"]),
  currentRevenue: z.string().optional(),
  
  // Funding Details
  fundingType: z.enum(["startup", "business", "equipment", "acquisition"]),
  requestedAmount: z.enum(["50k-100k", "100k-250k", "250k-500k", "500k-1m", "1m-2m", "2m+"]),
  purposeOfFunds: z.string().min(10, "Please describe funding purpose"),
  timeframe: z.enum(["immediate", "30-days", "60-days", "90-days"]).optional(),
  
  // Financial Information
  creditScore: z.enum(["750+", "700-749", "650-699", "600-649", "below-600"]),
  monthlyRevenue: z.enum(["startup", "under-10k", "10k-25k", "25k-50k", "50k-100k", "100k+"]),
  monthlyExpenses: z.string().optional(),
  existingDebt: z.string().optional(),
  
  // Property Information
  propertyAddress: z.string().optional(),
  propertyStatus: z.enum(["under-contract", "identified", "owned", "existing", "searching"]),
  demographicsNotes: z.string().optional(),
  
  // Additional Information
  additionalInfo: z.string().optional(),
  referralSource: z.string().default("The Laundromat Facebook Group"),
  
  // Required Agreements
  consentToContact: z.boolean().refine((val) => val === true, "Consent required"),
  privacyAgreement: z.boolean().refine((val) => val === true, "Privacy agreement required")
});

type FundingApplicationData = z.infer<typeof fundingApplicationSchema>;

export default function AutomatedFundingPortal() {
  const [currentStep, setCurrentStep] = useState(1);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const form = useForm<FundingApplicationData>({
    resolver: zodResolver(fundingApplicationSchema),
    defaultValues: {
      referralSource: "The Laundromat Facebook Group",
      consentToContact: false,
      privacyAgreement: false
    }
  });

  const submitApplication = useMutation({
    mutationFn: async (data: FundingApplicationData) => {
      return apiRequest('POST', '/api/funding/submit-application', data);
    },
    onSuccess: async (response) => {
      const result = await response.json();
      toast({
        title: "Application Submitted Successfully!",
        description: `Your application has been ${result.qualificationLevel} qualified. You'll hear from us within 24 hours.`,
        variant: "default",
      });
      setLocation('/funding-success');
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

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

  const onSubmit = (data: FundingApplicationData) => {
    if (currentStep < totalSteps) {
      nextStep();
    } else {
      submitApplication.mutate(data);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Automated Funding Application
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Get pre-qualified for up to $2M+ in laundromat funding
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStep} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="bg-white shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
              <CardTitle className="text-2xl flex items-center">
                <DollarSign className="mr-3" />
                {currentStep === 1 && "Personal & Contact Information"}
                {currentStep === 2 && "Business & Experience Details"}
                {currentStep === 3 && "Funding Requirements"}
                {currentStep === 4 && "Financial Profile & Verification"}
              </CardTitle>
            </CardHeader>

            <CardContent className="p-8">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        {...form.register("firstName")}
                        placeholder="Enter first name"
                        className="mt-1"
                      />
                      {form.formState.errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        {...form.register("lastName")}
                        placeholder="Enter last name"
                        className="mt-1"
                      />
                      {form.formState.errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        {...form.register("email")}
                        type="email"
                        placeholder="your@email.com"
                        className="mt-1"
                      />
                      {form.formState.errors.email && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        {...form.register("phone")}
                        placeholder="(555) 123-4567"
                        className="mt-1"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="businessName">Business Name (if applicable)</Label>
                    <Input
                      {...form.register("businessName")}
                      placeholder="Enter business name or leave blank for new venture"
                      className="mt-1"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Business Information */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select onValueChange={(value) => form.setValue("businessType", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">New Startup</SelectItem>
                          <SelectItem value="existing">Existing Business</SelectItem>
                          <SelectItem value="acquisition">Acquiring Business</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.businessType && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.businessType.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="yearsInBusiness">Years in Business *</Label>
                      <Select onValueChange={(value) => form.setValue("yearsInBusiness", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup/New</SelectItem>
                          <SelectItem value="1-2">1-2 years</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="6-10">6-10 years</SelectItem>
                          <SelectItem value="10+">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.yearsInBusiness && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.yearsInBusiness.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="propertyStatus">Property Status *</Label>
                    <Select onValueChange={(value) => form.setValue("propertyStatus", value as any)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select property status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="searching">Still searching for location</SelectItem>
                        <SelectItem value="identified">Location identified</SelectItem>
                        <SelectItem value="under-contract">Under contract</SelectItem>
                        <SelectItem value="owned">Already own property</SelectItem>
                        <SelectItem value="existing">Existing laundromat</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.propertyStatus && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.propertyStatus.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="propertyAddress">Property Address (if known)</Label>
                    <Input
                      {...form.register("propertyAddress")}
                      placeholder="Enter property address or general area"
                      className="mt-1"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Funding Requirements */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="fundingType">Funding Type *</Label>
                      <Select onValueChange={(value) => form.setValue("fundingType", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select funding type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup Funding</SelectItem>
                          <SelectItem value="business">Business Expansion</SelectItem>
                          <SelectItem value="equipment">Equipment Financing</SelectItem>
                          <SelectItem value="acquisition">Acquisition Funding</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.fundingType && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.fundingType.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="requestedAmount">Funding Amount *</Label>
                      <Select onValueChange={(value) => form.setValue("requestedAmount", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select amount range" />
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
                      {form.formState.errors.requestedAmount && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.requestedAmount.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="purposeOfFunds">Purpose of Funds *</Label>
                    <Textarea
                      {...form.register("purposeOfFunds")}
                      placeholder="Describe how you plan to use the funding (equipment, real estate, working capital, etc.)"
                      className="mt-1"
                      rows={4}
                    />
                    {form.formState.errors.purposeOfFunds && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.purposeOfFunds.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="timeframe">Funding Timeframe</Label>
                    <Select onValueChange={(value) => form.setValue("timeframe", value as any)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="When do you need funding?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate (ASAP)</SelectItem>
                        <SelectItem value="30-days">Within 30 days</SelectItem>
                        <SelectItem value="60-days">Within 60 days</SelectItem>
                        <SelectItem value="90-days">Within 90 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 4: Financial Information */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="creditScore">Personal Credit Score *</Label>
                      <Select onValueChange={(value) => form.setValue("creditScore", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select credit score range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="750+">750+ (Excellent)</SelectItem>
                          <SelectItem value="700-749">700-749 (Good)</SelectItem>
                          <SelectItem value="650-699">650-699 (Fair)</SelectItem>
                          <SelectItem value="600-649">600-649 (Poor)</SelectItem>
                          <SelectItem value="below-600">Below 600</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.creditScore && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.creditScore.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="monthlyRevenue">Monthly Revenue *</Label>
                      <Select onValueChange={(value) => form.setValue("monthlyRevenue", value as any)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select monthly revenue" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup (No revenue yet)</SelectItem>
                          <SelectItem value="under-10k">Under $10K</SelectItem>
                          <SelectItem value="10k-25k">$10K - $25K</SelectItem>
                          <SelectItem value="25k-50k">$25K - $50K</SelectItem>
                          <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                          <SelectItem value="100k+">$100K+</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.monthlyRevenue && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.monthlyRevenue.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="additionalInfo">Additional Information</Label>
                    <Textarea
                      {...form.register("additionalInfo")}
                      placeholder="Any additional details about your business, financial situation, or funding needs..."
                      className="mt-1"
                      rows={4}
                    />
                  </div>

                  {/* Required Agreements */}
                  <div className="space-y-4 p-6 bg-blue-50 rounded-lg">
                    <h4 className="font-bold text-lg">Required Agreements</h4>
                    
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        checked={form.watch("consentToContact")}
                        onCheckedChange={(checked) => form.setValue("consentToContact", !!checked)}
                      />
                      <div className="text-sm">
                        <Label>I consent to be contacted regarding my funding application *</Label>
                        <p className="text-gray-600 mt-1">
                          By checking this box, you agree to receive calls, texts, and emails about your application and funding opportunities.
                        </p>
                      </div>
                    </div>
                    {form.formState.errors.consentToContact && (
                      <p className="text-red-500 text-sm">{form.formState.errors.consentToContact.message}</p>
                    )}

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        checked={form.watch("privacyAgreement")}
                        onCheckedChange={(checked) => form.setValue("privacyAgreement", !!checked)}
                      />
                      <div className="text-sm">
                        <Label>I agree to the privacy policy and terms of service *</Label>
                        <p className="text-gray-600 mt-1">
                          Your information will be used solely for funding qualification and will be shared only with approved lenders.
                        </p>
                      </div>
                    </div>
                    {form.formState.errors.privacyAgreement && (
                      <p className="text-red-500 text-sm">{form.formState.errors.privacyAgreement.message}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="px-6"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>

                <Button
                  type="submit"
                  disabled={submitApplication.isPending}
                  className="px-8 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                >
                  {submitApplication.isPending ? (
                    "Submitting..."
                  ) : currentStep === totalSteps ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Submit Application
                    </>
                  ) : (
                    <>
                      Next Step
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <div className="flex justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              SSL Encrypted
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Instant Qualification
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              24hr Response
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}