import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Crown, Zap, Image as ImageIcon, Loader2 } from "lucide-react";

export default function DirectPremium() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string>("");

  // Direct authentication without magic links
  const authMutation = useMutation({
    mutationFn: async (data: any) => {
      const endpoint = isSignUp ? "/api/auth/register" : "/api/auth/login";
      const response = await apiRequest("POST", endpoint, data);
      return response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Authentication Success!",
        description: `Welcome to LaundryIQ Premium${isSignUp ? ' - Account Created!' : '!'}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Authentication Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Test DALL-E directly
  const dalleTestMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/ai/diagnose-equipment", {
        machineType: "washer",
        symptoms: ["excessive vibration", "strange noises"],
        machineAge: "4 years",
        brand: "Dexter",
        model: "T400"
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      setGeneratedImage(data.diagnosticImage);
      toast({
        title: "DALL-E 3 Working!",
        description: "AI diagnostic image generated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "DALL-E Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAuth = () => {
    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }

    authMutation.mutate({
      email,
      password,
      firstName: "Premium",
      lastName: "User",
      businessType: "laundromat"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <Crown className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">LaundryIQ™ Premium</h1>
              <p className="text-blue-200">Direct Access - No Magic Links</p>
            </div>
          </div>
        </div>

        {/* DALL-E Test Section */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400" />
              Test DALL-E 3 Integration (No Auth Required)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => dalleTestMutation.mutate()}
              disabled={dalleTestMutation.isPending}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 mb-4"
            >
              {dalleTestMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Generating AI Visual...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Test DALL-E 3 Generation
                </>
              )}
            </Button>

            {generatedImage && (
              <div className="space-y-4">
                <p className="text-green-400 font-semibold">✅ DALL-E 3 Working! Real Image Generated:</p>
                <img 
                  src={generatedImage} 
                  alt="AI Generated Diagnostic" 
                  className="w-full rounded-lg border-2 border-green-500/30"
                  style={{ maxHeight: '400px', objectFit: 'contain' }}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Direct Authentication */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-6 w-6 text-blue-400" />
              Direct Authentication System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-900/50 border-slate-600 text-white"
                placeholder="Choose a secure password"
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => { setIsSignUp(false); handleAuth(); }}
                disabled={authMutation.isPending}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {authMutation.isPending && !isSignUp ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : null}
                Sign In
              </Button>
              <Button
                onClick={() => { setIsSignUp(true); handleAuth(); }}
                disabled={authMutation.isPending}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {authMutation.isPending && isSignUp ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : null}
                Sign Up
              </Button>
            </div>

            <div className="text-center">
              <p className="text-gray-400 text-sm">No magic links - direct password authentication</p>
            </div>
          </CardContent>
        </Card>

        {/* Status */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-white">DALL-E 3 Integration: Fully Working</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-white">Magic Links: Currently Broken (Database Issues)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-white">Direct Auth: Testing Alternative</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}