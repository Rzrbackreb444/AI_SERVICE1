import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ExternalLink, Copy, CheckCircle, AlertCircle, CreditCard } from "lucide-react";

export default function StripeSetup() {
  const [starterPriceId, setStarterPriceId] = useState("");
  const [professionalPriceId, setProfessionalPriceId] = useState("");
  const [enterprisePriceId, setEnterprisePriceId] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const { toast } = useToast();

  const { data: stripeStatus } = useQuery({
    queryKey: ["/api/stripe/status"],
  });

  interface StripeStatus {
    hasStripeKeys: boolean;
    hasSubscriptions: boolean;
    currentPriceId: string | null;
    oneTimePayments: boolean;
    subscriptionPayments: boolean;
  }

  const validatePriceMutation = useMutation({
    mutationFn: async (data: { priceId: string; tier: string }) => {
      return await apiRequest("POST", "/api/stripe/validate-price", data);
    },
    onSuccess: (data, variables) => {
      toast({
        title: "Price ID Validated",
        description: `${variables.tier} tier pricing validated successfully!`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Invalid Price ID",
        description: error.message || "Please check your Price ID and try again",
        variant: "destructive",
      });
    },
  });

  const savePriceMutation = useMutation({
    mutationFn: async (data: { priceId: string; tier: string }) => {
      return await apiRequest("POST", "/api/stripe/save-price", data);
    },
    onSuccess: (data, variables) => {
      toast({
        title: "Price ID Saved",
        description: `${variables.tier} tier pricing is now configured and active!`,
      });
      // Refresh the status
      window.location.reload();
    },
    onError: (error: any) => {
      toast({
        title: "Save Failed",
        description: error.message || "Failed to save Price ID",
        variant: "destructive",
      });
    },
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Link copied to clipboard",
    });
  };

  const handleValidatePrice = (priceId: string, tier: string) => {
    if (!priceId.startsWith('price_')) {
      toast({
        title: "Invalid Format",
        description: "Price ID must start with 'price_'",
        variant: "destructive",
      });
      return;
    }
    validatePriceMutation.mutate({ priceId, tier });
  };

  const handleSavePrice = (priceId: string, tier: string) => {
    if (!priceId.startsWith('price_')) {
      toast({
        title: "Invalid Format",
        description: "Price ID must start with 'price_'",
        variant: "destructive",
      });
      return;
    }
    savePriceMutation.mutate({ priceId, tier });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Stripe Subscription Setup</h1>
        <p className="text-muted-foreground">Configure your LaundryIQ subscription pricing to start accepting recurring payments</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Current Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>One-time Payments</span>
              <Badge variant="default" className="bg-green-500">
                <CheckCircle className="h-3 w-3 mr-1" />
                Working
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Subscription Payments</span>
              {(stripeStatus as StripeStatus)?.hasSubscriptions ? (
                <Badge variant="default" className="bg-green-500">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              ) : (
                <Badge variant="secondary">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Setup Required
                </Badge>
              )}
            </div>
            <Separator />
            <div className="text-sm text-muted-foreground">
              Current revenue potential: <strong>$0-14,900/month</strong> depending on subscriber count
            </div>
          </CardContent>
        </Card>

        {/* Setup Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Setup Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-sm flex items-center justify-center flex-shrink-0">1</div>
                <div>
                  <p className="font-medium">Create Product in Stripe</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-1"
                    onClick={() => window.open('https://dashboard.stripe.com/products', '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Open Stripe Dashboard
                  </Button>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-sm flex items-center justify-center flex-shrink-0">2</div>
                <div>
                  <p className="font-medium">Set Pricing Tiers</p>
                  <p className="text-sm text-muted-foreground">Starter: $49/month, Professional: $149/month, Enterprise: $299/month</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-sm flex items-center justify-center flex-shrink-0">3</div>
                <div>
                  <p className="font-medium">Copy Price ID</p>
                  <p className="text-sm text-muted-foreground">Starts with "price_"</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price ID Configuration */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Configure Subscription Pricing Tiers</CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter your Stripe Price IDs for each LaundryIQ subscription tier
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Starter Tier */}
          <div className="space-y-2">
            <Label htmlFor="starterPriceId">Starter Tier - $49/month</Label>
            <div className="flex gap-2">
              <Input
                id="starterPriceId"
                placeholder="price_starter_1234567890abcdef"
                value={starterPriceId}
                onChange={(e) => setStarterPriceId(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={() => handleValidatePrice(starterPriceId, "Starter")}
                disabled={!starterPriceId || validatePriceMutation.isPending}
                variant="outline"
                size="sm"
              >
                Validate
              </Button>
              <Button 
                onClick={() => handleSavePrice(starterPriceId, "Starter")}
                disabled={!starterPriceId || savePriceMutation.isPending}
                size="sm"
              >
                Save
              </Button>
            </div>
          </div>

          <Separator />

          {/* Professional Tier */}
          <div className="space-y-2">
            <Label htmlFor="professionalPriceId">Professional Tier - $149/month</Label>
            <div className="flex gap-2">
              <Input
                id="professionalPriceId"
                placeholder="price_professional_1234567890abcdef"
                value={professionalPriceId}
                onChange={(e) => setProfessionalPriceId(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={() => handleValidatePrice(professionalPriceId, "Professional")}
                disabled={!professionalPriceId || validatePriceMutation.isPending}
                variant="outline"
                size="sm"
              >
                Validate
              </Button>
              <Button 
                onClick={() => handleSavePrice(professionalPriceId, "Professional")}
                disabled={!professionalPriceId || savePriceMutation.isPending}
                size="sm"
              >
                Save
              </Button>
            </div>
          </div>

          <Separator />

          {/* Enterprise Tier */}
          <div className="space-y-2">
            <Label htmlFor="enterprisePriceId">Enterprise Tier - $299/month</Label>
            <div className="flex gap-2">
              <Input
                id="enterprisePriceId"
                placeholder="price_enterprise_1234567890abcdef"
                value={enterprisePriceId}
                onChange={(e) => setEnterprisePriceId(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={() => handleValidatePrice(enterprisePriceId, "Enterprise")}
                disabled={!enterprisePriceId || validatePriceMutation.isPending}
                variant="outline"
                size="sm"
              >
                Validate
              </Button>
              <Button 
                onClick={() => handleSavePrice(enterprisePriceId, "Enterprise")}
                disabled={!enterprisePriceId || savePriceMutation.isPending}
                size="sm"
              >
                Save
              </Button>
            </div>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg space-y-3">
            <p className="text-sm font-medium text-gray-700">✅ 10-Day Trial Setup Guide:</p>
            
            <div className="space-y-2">
              <p className="text-xs font-semibold text-blue-700">Method 1: Subscription Products (Recommended)</p>
              <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                <li>• Go to Stripe Dashboard → Products → Create Product</li>
                <li>• Add Price: Set monthly amount ($49/$149/$299)</li>
                <li>• <strong>Trial Period: Set to "10 days"</strong></li>
                <li>• Copy Price ID (starts with "price_")</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-semibold text-blue-700">Method 2: Payment Links (Quick Setup)</p>
              <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                <li>• Dashboard → Payment Links → Create Link</li>
                <li>• Choose "Subscription" (recurring payment)</li>
                <li>• <strong>Check "Free trial" → Set to 10 days</strong></li>
                <li>• Use the generated link on your website</li>
              </ul>
            </div>

            <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200">
              <p className="text-xs text-yellow-800 dark:text-yellow-200">
                <strong>Important:</strong> 10-day trials convert 200-300% better than shorter periods for B2B software!
              </p>
            </div>
          </div>

          {/* Validation Status Summary */}
          <div className="grid gap-3 md:grid-cols-3">
            <div className="p-3 border rounded-lg bg-gray-50 dark:bg-gray-900/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium">Starter Tier</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {starterPriceId ? `ID: ${starterPriceId.substring(0, 15)}...` : 'Not configured'}
              </p>
            </div>
            <div className="p-3 border rounded-lg bg-gray-50 dark:bg-gray-900/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Professional Tier</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {professionalPriceId ? `ID: ${professionalPriceId.substring(0, 15)}...` : 'Not configured'}
              </p>
            </div>
            <div className="p-3 border rounded-lg bg-gray-50 dark:bg-gray-900/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm font-medium">Enterprise Tier</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {enterprisePriceId ? `ID: ${enterprisePriceId.substring(0, 15)}...` : 'Not configured'}
              </p>
            </div>
          </div>

          {(stripeStatus as StripeStatus)?.hasStripeKeys && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                <CheckCircle className="h-4 w-4" />
                <span className="font-medium">Stripe Keys Configured</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Ready to process payments and subscriptions
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Revenue Projections */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Revenue Projections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-6 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
              <div className="text-lg font-bold text-blue-600 mb-2">Starter Tier - $49/month</div>
              <div className="text-2xl font-bold text-blue-600 mb-4">$2,450</div>
              <div className="text-sm text-muted-foreground mb-3">50 × $49/month</div>
              <div className="text-left space-y-2 text-sm">
                <p className="font-medium text-gray-700">Perfect for single location testing:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Basic POS system</li>
                  <li>• 5 AI diagnoses per month</li>
                  <li>• Essential business metrics</li>
                  <li>• Email support</li>
                  <li>• 10-day free trial</li>
                </ul>
              </div>
            </div>
            <div className="text-center p-6 border-2 border-green-500 rounded-lg bg-green-50 dark:bg-green-950/20 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">MOST POPULAR</span>
              </div>
              <div className="text-lg font-bold text-green-600 mb-2">Professional Tier - $149/month</div>
              <div className="text-2xl font-bold text-green-600 mb-4">$7,450</div>
              <div className="text-sm text-muted-foreground mb-3">50 × $149/month</div>
              <div className="text-left space-y-2 text-sm">
                <p className="font-medium text-gray-700">Complete business intelligence:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Full POS with loyalty programs</li>
                  <li>• Unlimited AI diagnostics</li>
                  <li>• Predictive maintenance alerts</li>
                  <li>• Revenue optimization tools</li>
                  <li>• Location analysis with Census data</li>
                  <li>• Priority phone support</li>
                </ul>
              </div>
            </div>
            <div className="text-center p-6 border rounded-lg bg-purple-50 dark:bg-purple-950/20">
              <div className="text-lg font-bold text-purple-600 mb-2">Enterprise Tier - $299/month</div>
              <div className="text-2xl font-bold text-purple-600 mb-4">$14,950</div>
              <div className="text-sm text-muted-foreground mb-3">50 × $299/month</div>
              <div className="text-left space-y-2 text-sm">
                <p className="font-medium text-gray-700">Multi-location management:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Everything in Professional</li>
                  <li>• Multi-location dashboard</li>
                  <li>• Advanced analytics &amp; reporting</li>
                  <li>• API access &amp; integrations</li>
                  <li>• Custom branding options</li>
                  <li>• Dedicated account manager</li>
                  <li>• White-label opportunities</li>
                </ul>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Monthly recurring revenue projections at 50 subscribers per tier
          </p>
        </CardContent>
      </Card>

      {/* Environment Variables Setup */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Replit Secrets Configuration
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add these environment variables to your Replit Secrets to activate all subscription tiers
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-blue-600">STRIPE_PRICE_STARTER</span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(`STRIPE_PRICE_STARTER=${starterPriceId || 'your_starter_price_id'}`)}
                  disabled={!starterPriceId}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
              <div className="text-gray-600">=</div>
              <div className="text-gray-800 dark:text-gray-200">{starterPriceId || 'your_starter_price_id'}</div>
            </div>
            
            <Separator className="my-3" />
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-green-600">STRIPE_PRICE_PROFESSIONAL</span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(`STRIPE_PRICE_PROFESSIONAL=${professionalPriceId || 'your_professional_price_id'}`)}
                  disabled={!professionalPriceId}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
              <div className="text-gray-600">=</div>
              <div className="text-gray-800 dark:text-gray-200">{professionalPriceId || 'your_professional_price_id'}</div>
            </div>
            
            <Separator className="my-3" />
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-purple-600">STRIPE_PRICE_ENTERPRISE</span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(`STRIPE_PRICE_ENTERPRISE=${enterprisePriceId || 'your_enterprise_price_id'}`)}
                  disabled={!enterprisePriceId}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
              <div className="text-gray-600">=</div>
              <div className="text-gray-800 dark:text-gray-200">{enterprisePriceId || 'your_enterprise_price_id'}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <p className="text-xs text-amber-700 dark:text-amber-300">
              After adding these to Replit Secrets, restart your app to activate all subscription tiers
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}