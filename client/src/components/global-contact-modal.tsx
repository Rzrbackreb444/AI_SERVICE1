import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, DollarSign, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertConsultationSchema, insertFundingApplicationSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useContact } from "@/contexts/contact-context";
import { z } from "zod";

export default function GlobalContactModal() {
  const { isOpen, defaultTab, closeModal } = useContact();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Consultation form
  const consultationForm = useForm<z.infer<typeof insertConsultationSchema>>({
    resolver: zodResolver(insertConsultationSchema),
    defaultValues: {
      consultationType: "business",
      name: "",
      email: "",
      phone: "",
      message: "",
      status: "pending",
      currentSituation: "",
    },
  });

  // Funding form
  const fundingForm = useForm<z.infer<typeof insertFundingApplicationSchema>>({
    resolver: zodResolver(insertFundingApplicationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      fundingType: "business",
      status: "pending",
    },
  });

  // Consultation mutation
  const consultationMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertConsultationSchema>) => {
      return apiRequest("POST", "/api/consultations", data);
    },
    onSuccess: () => {
      toast({
        title: "Consultation Request Submitted",
        description: "We'll contact you within 24 hours to schedule your consultation.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/consultations"] });
      consultationForm.reset();
      closeModal();
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  // Funding mutation
  const fundingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertFundingApplicationSchema>) => {
      return apiRequest("POST", "/api/funding-applications", data);
    },
    onSuccess: () => {
      toast({
        title: "Funding Application Submitted",
        description: "We'll review your application and contact you within 2 business days.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/funding-applications"] });
      fundingForm.reset();
      closeModal();
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onConsultationSubmit = (data: z.infer<typeof insertConsultationSchema>) => {
    consultationMutation.mutate(data);
  };

  const onFundingSubmit = (data: z.infer<typeof insertFundingApplicationSchema>) => {
    fundingMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Get Started with TLFG</DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="consultation" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Free Consultation
            </TabsTrigger>
            <TabsTrigger value="funding" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Apply for Funding
            </TabsTrigger>
            <TabsTrigger value="partnership" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Partnership
            </TabsTrigger>
          </TabsList>

          <TabsContent value="consultation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-tlfg-primary" />
                  Schedule Your Free Consultation
                </CardTitle>
                <CardDescription>
                  Get expert advice on funding options, business planning, and industry insights. 
                  No obligation, just valuable guidance from three generations of laundromat expertise.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...consultationForm}>
                  <form onSubmit={consultationForm.handleSubmit(onConsultationSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={consultationForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={consultationForm.control}
                        name="consultationType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Consultation Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select consultation type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="business">Business Planning</SelectItem>
                                <SelectItem value="funding">Funding Strategy</SelectItem>
                                <SelectItem value="location">Location Analysis</SelectItem>
                                <SelectItem value="equipment">Equipment Selection</SelectItem>
                                <SelectItem value="acquisition">Business Acquisition</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={consultationForm.control}
                      name="currentSituation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Situation</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your current situation, goals, and timeline..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={consultationForm.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Questions</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Any specific questions or topics you'd like to discuss?"
                              className="min-h-[80px]"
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
                      {consultationMutation.isPending ? "Submitting..." : "Schedule Free Consultation"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funding" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-tlfg-primary" />
                  Apply for Funding
                </CardTitle>
                <CardDescription>
                  Start your funding application process. We offer startup funding up to $500K, 
                  business financing, equipment loans, and more.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...fundingForm}>
                  <form onSubmit={fundingForm.handleSubmit(onFundingSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={fundingForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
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
                                <SelectItem value="startup">Startup Funding (Up to $500K)</SelectItem>
                                <SelectItem value="business">Business Financing ($10K-$5M)</SelectItem>
                                <SelectItem value="equipment">Equipment Financing</SelectItem>
                                <SelectItem value="real-estate">Commercial Real Estate</SelectItem>
                                <SelectItem value="acquisition">Business Acquisition</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={fundingMutation.isPending}
                    >
                      {fundingMutation.isPending ? "Submitting..." : "Submit Funding Application"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="partnership" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-tlfg-primary" />
                  Partnership Opportunities
                </CardTitle>
                <CardDescription>
                  Interested in white-label solutions, referral partnerships, or joint ventures? 
                  Let's explore how we can work together.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-600 mb-4">
                    For partnership inquiries, please contact us directly:
                  </p>
                  <div className="space-y-2">
                    <p className="font-semibold">Nick Kremers</p>
                    <p>Email: <a href="mailto:thelaundromatfb@gmail.com" className="text-tlfg-primary hover:underline">thelaundromatfb@gmail.com</a></p>
                    <p>Phone: <a href="tel:+1234567890" className="text-tlfg-primary hover:underline">(123) 456-7890</a></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}