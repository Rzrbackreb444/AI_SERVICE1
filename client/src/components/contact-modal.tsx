import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MessageCircle, DollarSign, Building, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertConsultationSchema, insertConnectionSchema, insertFundingApplicationSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Form schemas extending the base schemas
const consultationFormSchema = insertConsultationSchema.extend({
  interests: z.array(z.string()).optional(),
});

const connectionFormSchema = insertConnectionSchema;

const fundingFormSchema = insertFundingApplicationSchema.extend({
  amount: z.coerce.number().optional(),
  creditScore: z.coerce.number().optional(),
});

interface ContactModalProps {
  children: React.ReactNode;
  defaultTab?: "consultation" | "funding" | "partnership";
}

export default function ContactModal({ children, defaultTab = "consultation" }: ContactModalProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Consultation form
  const consultationForm = useForm<z.infer<typeof consultationFormSchema>>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      interests: [],
      status: "pending",
    },
  });

  // Connection form
  const connectionForm = useForm<z.infer<typeof connectionFormSchema>>({
    resolver: zodResolver(connectionFormSchema),
    defaultValues: {
      status: "pending",
    },
  });

  // Funding form
  const fundingForm = useForm<z.infer<typeof fundingFormSchema>>({
    resolver: zodResolver(fundingFormSchema),
    defaultValues: {
      status: "pending",
    },
  });

  // Mutations
  const consultationMutation = useMutation({
    mutationFn: (data: z.infer<typeof consultationFormSchema>) => 
      apiRequest("/api/consultations", "POST", data),
    onSuccess: () => {
      toast({ title: "Consultation request submitted successfully!" });
      queryClient.invalidateQueries({ queryKey: ["/api/consultations"] });
      setOpen(false);
      consultationForm.reset();
    },
    onError: () => {
      toast({ title: "Error submitting consultation request", variant: "destructive" });
    },
  });

  const connectionMutation = useMutation({
    mutationFn: (data: z.infer<typeof connectionFormSchema>) => 
      apiRequest("/api/connections", "POST", data),
    onSuccess: () => {
      toast({ title: "Partnership inquiry submitted successfully!" });
      queryClient.invalidateQueries({ queryKey: ["/api/connections"] });
      setOpen(false);
      connectionForm.reset();
    },
    onError: () => {
      toast({ title: "Error submitting partnership inquiry", variant: "destructive" });
    },
  });

  const fundingMutation = useMutation({
    mutationFn: (data: z.infer<typeof fundingFormSchema>) => 
      apiRequest("/api/funding-applications", "POST", data),
    onSuccess: () => {
      toast({ title: "Funding application submitted successfully!" });
      queryClient.invalidateQueries({ queryKey: ["/api/funding-applications"] });
      setOpen(false);
      fundingForm.reset();
    },
    onError: () => {
      toast({ title: "Error submitting funding application", variant: "destructive" });
    },
  });

  const fundingTypes = [
    "Startup Funding",
    "Business Expansion",
    "Equipment Financing",
    "Commercial Real Estate",
    "Acquisition Funding",
    "Working Capital",
  ];

  const interestOptions = [
    "Starting a New Laundromat",
    "Expanding Existing Business",
    "Equipment Upgrades",
    "Real Estate Acquisition",
    "Business Acquisition",
    "Financial Consulting",
  ];

  const connectionTypes = [
    "Equipment Manufacturer",
    "Service Provider",
    "Technology Partner",
    "Real Estate Partner",
    "Industry Association",
    "Other",
  ];

  const businessTypes = [
    "Coin Laundromat",
    "Card Operated Laundromat",
    "Pickup & Delivery Service",
    "Commercial Laundry",
    "Equipment Distributor",
    "Service Company",
    "Technology Provider",
  ];

  const onConsultationSubmit = (values: z.infer<typeof consultationFormSchema>) => {
    consultationMutation.mutate(values);
    
    // Create mailto link for direct email
    const emailBody = `
New Consultation Request:

Name: ${values.name}
Email: ${values.email}
Phone: ${values.phone || 'Not provided'}
Current Situation: ${values.currentSituation}
Interests: ${values.interests?.join(', ') || 'None specified'}
Message: ${values.message || 'No additional message'}

Please follow up with this lead promptly.
    `;
    
    window.open(`mailto:thelaundromatfb@gmail.com?subject=New Consultation Request - ${values.name}&body=${encodeURIComponent(emailBody)}`);
  };

  const onConnectionSubmit = (values: z.infer<typeof connectionFormSchema>) => {
    connectionMutation.mutate(values);
    
    // Create mailto link for direct email
    const emailBody = `
New Partnership Inquiry:

Company: ${values.companyName}
Contact: ${values.contactName}
Email: ${values.email}
Phone: ${values.phone || 'Not provided'}
Website: ${values.website || 'Not provided'}
Connection Type: ${values.connectionType}
Business Type: ${values.businessType || 'Not specified'}
Description: ${values.description}

Please review this partnership opportunity.
    `;
    
    window.open(`mailto:thelaundromatfb@gmail.com?subject=New Partnership Inquiry - ${values.companyName}&body=${encodeURIComponent(emailBody)}`);
  };

  const onFundingSubmit = (values: z.infer<typeof fundingFormSchema>) => {
    fundingMutation.mutate(values);
    
    // Create mailto link for direct email
    const emailBody = `
New Funding Application:

Name: ${values.name}
Email: ${values.email}
Phone: ${values.phone || 'Not provided'}
Funding Type: ${values.fundingType}
Amount: ${values.amount ? `$${values.amount.toLocaleString()}` : 'Not specified'}
Purpose: ${values.purpose || 'Not specified'}
Credit Score: ${values.creditScore || 'Not provided'}
Business Experience: ${values.businessExperience || 'Not provided'}
Notes: ${values.notes || 'No additional notes'}

Please process this funding application.
    `;
    
    window.open(`mailto:thelaundromatfb@gmail.com?subject=New Funding Application - ${values.name}&body=${encodeURIComponent(emailBody)}`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-tlfg-primary" />
            Contact TLFG
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="consultation" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Consultation
            </TabsTrigger>
            <TabsTrigger value="funding" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Direct Funding
            </TabsTrigger>
            <TabsTrigger value="partnership" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Partnership
            </TabsTrigger>
          </TabsList>

          <TabsContent value="consultation" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Schedule a Consultation</CardTitle>
                <CardDescription>
                  Get personalized funding advice from our industry experts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...consultationForm}>
                  <form onSubmit={consultationForm.handleSubmit(onConsultationSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={consultationForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={consultationForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your.email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={consultationForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={consultationForm.control}
                      name="currentSituation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Situation</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your current business situation, goals, and what you're looking to achieve..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-3">
                      <FormLabel>Areas of Interest (Select all that apply)</FormLabel>
                      <div className="grid grid-cols-2 gap-3">
                        {interestOptions.map((interest) => (
                          <div key={interest} className="flex items-center space-x-2">
                            <Checkbox
                              id={interest}
                              checked={consultationForm.watch("interests")?.includes(interest)}
                              onCheckedChange={(checked) => {
                                const current = consultationForm.getValues("interests") || [];
                                if (checked) {
                                  consultationForm.setValue("interests", [...current, interest]);
                                } else {
                                  consultationForm.setValue("interests", current.filter(i => i !== interest));
                                }
                              }}
                            />
                            <label htmlFor={interest} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              {interest}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <FormField
                      control={consultationForm.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any additional details or questions..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={consultationMutation.isPending}
                    >
                      {consultationMutation.isPending ? "Submitting..." : "Request Consultation"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funding" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Direct Funding Application</CardTitle>
                <CardDescription>
                  Apply directly for funding through our partner network.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...fundingForm}>
                  <form onSubmit={fundingForm.handleSubmit(onFundingSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={fundingForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={fundingForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your.email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={fundingForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={fundingForm.control}
                        name="fundingType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Funding Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select funding type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {fundingTypes.map((type) => (
                                  <SelectItem key={type} value={type}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={fundingForm.control}
                        name="amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Funding Amount (Optional)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="250000" 
                                {...field}
                                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={fundingForm.control}
                      name="purpose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Purpose of Funding (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe what you plan to use the funding for..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={fundingForm.control}
                        name="creditScore"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Credit Score (Optional)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="750" 
                                min="300" 
                                max="850"
                                {...field}
                                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={fundingForm.control}
                        name="businessExperience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Experience (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="5 years in laundromat industry" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={fundingForm.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Notes (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any additional information that might be relevant..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={fundingMutation.isPending}
                    >
                      {fundingMutation.isPending ? "Submitting..." : "Submit Application"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="partnership" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Partnership Inquiry</CardTitle>
                <CardDescription>
                  Interested in partnering with TLFG? Let's discuss opportunities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...connectionForm}>
                  <form onSubmit={connectionForm.handleSubmit(onConnectionSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={connectionForm.control}
                        name="companyName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your company name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={connectionForm.control}
                        name="contactName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={connectionForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="contact@company.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={connectionForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={connectionForm.control}
                      name="website"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Website (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="https://www.yourcompany.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={connectionForm.control}
                        name="connectionType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Connection Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select connection type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {connectionTypes.map((type) => (
                                  <SelectItem key={type} value={type}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={connectionForm.control}
                        name="businessType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Type (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select business type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {businessTypes.map((type) => (
                                  <SelectItem key={type} value={type}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={connectionForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Partnership Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe your business, services, and how you'd like to partner with TLFG..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={connectionMutation.isPending}
                    >
                      {connectionMutation.isPending ? "Submitting..." : "Submit Partnership Inquiry"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="h-4 w-4 text-tlfg-primary" />
            <span className="text-sm font-medium">Direct Contact</span>
          </div>
          <p className="text-sm text-gray-600 mb-2">
            Prefer to reach out directly? Contact us at:
          </p>
          <div className="flex flex-col gap-1 text-sm">
            <a 
              href="mailto:thelaundromatfb@gmail.com" 
              className="text-tlfg-primary hover:underline flex items-center gap-1"
            >
              <Mail className="h-3 w-3" />
              thelaundromatfb@gmail.com
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}