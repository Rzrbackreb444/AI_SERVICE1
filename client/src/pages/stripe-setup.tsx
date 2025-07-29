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
  const [priceId, setPriceId] = useState("");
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
    mutationFn: async (priceId: string) => {
      return await apiRequest("POST", "/api/stripe/validate-price", { priceId });
    },
    onSuccess: () => {
      toast({
        title: "Price ID Validated",
        description: "Your Stripe subscription pricing is now active!",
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
    mutationFn: async (priceId: string) => {
      return await apiRequest("POST", "/api/stripe/save-price", { priceId });
    },
    onSuccess: () => {
      toast({
        title: "Price ID Saved",
        description: "Your subscription pricing is now configured and active!",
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

  const handleValidatePrice = () => {
    if (!priceId.startsWith('price_')) {
      toast({
        title: "Invalid Format",
        description: "Price ID must start with 'price_'",
        variant: "destructive",
      });
      return;
    }
    validatePriceMutation.mutate(priceId);
  };

  const handleSavePrice = () => {
    if (!priceId.startsWith('price_')) {
      toast({
        title: "Invalid Format",
        description: "Price ID must start with 'price_'",
        variant: "destructive",
      });
      return;
    }
    savePriceMutation.mutate(priceId);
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
                  <p className="font-medium">Set Pricing</p>
                  <p className="text-sm text-muted-foreground">LaundryIQ Professional: $149/month</p>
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
          <CardTitle>Configure Subscription Pricing</CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter your Stripe Price ID to enable $149/month LaundryIQ subscriptions
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="priceId">Stripe Price ID</Label>
            <div className="flex gap-2">
              <Input
                id="priceId"
                placeholder="price_1234567890abcdef"
                value={priceId}
                onChange={(e) => setPriceId(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={handleValidatePrice}
                disabled={!priceId || validatePriceMutation.isPending}
                variant="outline"
              >
                {validatePriceMutation.isPending ? "Validating..." : "Validate"}
              </Button>
              <Button 
                onClick={handleSavePrice}
                disabled={!priceId || savePriceMutation.isPending}
              >
                {savePriceMutation.isPending ? "Saving..." : "Save Price ID"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Price ID format: price_1234567890abcdef (from your Stripe Dashboard)
            </p>
          </div>

          {(stripeStatus as StripeStatus)?.currentPriceId && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                <CheckCircle className="h-4 w-4" />
                <span className="font-medium">Active Price ID:</span>
                <code className="text-sm">{(stripeStatus as StripeStatus).currentPriceId}</code>
              </div>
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
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">$745</div>
              <div className="text-sm text-muted-foreground">5 subscribers</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">$7,450</div>
              <div className="text-sm text-muted-foreground">50 subscribers</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">$14,900</div>
              <div className="text-sm text-muted-foreground">100 subscribers</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Monthly recurring revenue at $149/month per LaundryIQ subscription
          </p>
        </CardContent>
      </Card>
    </div>
  );
}