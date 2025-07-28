import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, DollarSign, Users, Bot } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertConsultationSchema, insertFundingApplicationSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

interface ContactModalProps {
  children: React.ReactNode;
  defaultTab?: "consultation" | "funding" | "partnership";
}

export default function ContactModal({ children, defaultTab = "consultation" }: ContactModalProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Listen for global modal events
  useEffect(() => {
    const handleShowModal = () => setOpen(true);
    window.addEventListener('showContactModal', handleShowModal);
    return () => window.removeEventListener('showContactModal', handleShowModal);
  }, []);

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
      setOpen(false);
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
        description: "Your application is being reviewed. We'll contact you within 2-3 business days.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/funding-applications"] });
      fundingForm.reset();
      setOpen(false);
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Contact LaundryIQ
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="consultation" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Consultation
            </TabsTrigger>
            <TabsTrigger value="funding" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Funding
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
                  <MessageCircle className="w-5 h-5" />
                  Schedule Your Free Consultation
                </CardTitle>
                <CardDescription>
                  Get expert guidance on laundromat funding, location analysis, or business strategy.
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
                            <FormLabel>Full Name *</FormLabel>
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
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                                <SelectItem value="funding">Funding & Financing</SelectItem>
                                <SelectItem value="location">Location Analysis</SelectItem>
                                <SelectItem value="business">Business Strategy</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={consultationForm.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project and goals..."
                              rows={4}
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

          <TabsContent value="funding" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Funding Application
                </CardTitle>
                <CardDescription>
                  Apply for startup funding, business loans, or acquisition financing.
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
                            <FormLabel>Full Name *</FormLabel>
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
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                                <SelectItem value="startup">Startup Funding</SelectItem>
                                <SelectItem value="business">Business Loan</SelectItem>
                                <SelectItem value="acquisition">Acquisition Financing</SelectItem>
                              </SelectContent>
                            </Select>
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
                          <FormLabel>Purpose of Funding</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe how you plan to use the funding..."
                              rows={4}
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

          <TabsContent value="partnership" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Partnership Opportunities
                </CardTitle>
                <CardDescription>
                  Join our network of suppliers, distributors, and service providers.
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
                            <FormLabel>Full Name *</FormLabel>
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
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={consultationForm.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Partnership Details</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your partnership proposal..."
                              rows={4}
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
                      {consultationMutation.isPending ? "Submitting..." : "Submit Inquiry"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}