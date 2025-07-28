import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { magicLinkRequestSchema } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { z } from "zod";
import { Mail, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import brainWasherLogo from "@assets/image_1753739101534.png";

export default function MagicLogin() {
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof magicLinkRequestSchema>>({
    resolver: zodResolver(magicLinkRequestSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      company: "",
    },
  });

  const magicLinkMutation = useMutation({
    mutationFn: async (data: z.infer<typeof magicLinkRequestSchema>) => {
      const response = await apiRequest("POST", "/api/auth/magic-link", data);
      return response.json();
    },
    onSuccess: (data) => {
      setSentEmail(data.email);
      setEmailSent(true);
      toast({
        title: "Magic Link Sent!",
        description: "Check your email for a secure login link.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send magic link",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof magicLinkRequestSchema>) => {
    magicLinkMutation.mutate(data);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Check Your Email</CardTitle>
            <CardDescription className="text-gray-600">
              We've sent a secure login link to <strong>{sentEmail}</strong>
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6 pt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">What's next?</p>
                  <p>Click the link in your email to instantly access Service Guy AI, Location Analysis, and all LaundryIQ premium tools.</p>
                </div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <Button
                onClick={() => {
                  setEmailSent(false);
                  setSentEmail("");
                  form.reset();
                }}
                variant="outline"
                className="w-full"
              >
                Send Another Link
              </Button>
              
              <Link href="/">
                <Button variant="ghost" className="w-full">
                  ← Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-0">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 w-20 h-20 flex items-center justify-center">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ - AI-Powered Commercial Laundry Intelligence" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Access LaundryIQ™ Platform</CardTitle>
          <CardDescription className="text-gray-600">
            Get instant access with a secure magic link. No passwords needed.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 pt-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700">Email Address</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="your@email.com" 
                        className="h-12 text-base"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">First Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="John" 
                          className="h-12 text-base"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Last Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Smith" 
                          className="h-12 text-base"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700">Company (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Your Laundromat Name" 
                        className="h-12 text-base"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700"
                disabled={magicLinkMutation.isPending}
              >
                {magicLinkMutation.isPending ? (
                  <div className="flex items-center">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Sending Magic Link...
                  </div>
                ) : (
                  <div className="flex items-center">
                    Send Magic Link
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                )}
              </Button>
            </form>
          </Form>

          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-2">
              <strong>Secure & Simple:</strong> No passwords to remember
            </p>
            <p className="text-xs text-gray-500">
              Links expire in 15 minutes for your security
            </p>
          </div>

          {/* Sign-in link for existing users */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <Link href="/sign-in" className="text-blue-600 hover:text-blue-500 font-medium">
                Sign in here
              </Link>
            </p>
          </div>

          <div className="text-center">
            <Link href="/">
              <Button variant="outline" className="w-full">
                ← Back to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}