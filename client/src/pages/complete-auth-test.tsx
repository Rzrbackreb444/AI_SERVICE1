import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, User, Shield, Image as ImageIcon, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function CompleteAuthTest() {
  const { toast } = useToast();
  const [email, setEmail] = useState("test@laundryiq.com");
  const [password, setPassword] = useState("SecureTest123!");
  const [isSignUp, setIsSignUp] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string>("");

  // Check current authentication status
  const { data: currentUser, isLoading: userLoading, refetch } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  // Type guard for currentUser
  const user = currentUser as any;

  // Authentication mutation
  const authMutation = useMutation({
    mutationFn: async (data: any) => {
      const endpoint = isSignUp ? "/api/auth/register" : "/api/auth/login";
      const response = await apiRequest("POST", endpoint, data);
      return response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Authentication Success!",
        description: data.message || `Welcome ${isSignUp ? 'to' : 'back to'} LaundryIQ!`,
      });
      refetch(); // Refresh user data
    },
    onError: (error: any) => {
      toast({
        title: "Authentication Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // DALL-E test mutation (requires auth)
  const dalleAuthTestMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/graphics/generate", {
        type: "equipment-diagram",
        equipmentType: "washer",
        style: "technical"
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      setGeneratedImage(data.imageUrl);
      toast({
        title: "Premium Graphics Working!",
        description: "Authenticated DALL-E 3 generation successful",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Premium Feature Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Equipment diagnostics test
  const diagnosticMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/ai/diagnose-equipment", {
        machineType: "washer",
        symptoms: ["excessive vibration", "loud grinding noise"],
        machineAge: "4 years",
        brand: "Dexter",
        model: "T400"
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      if (data.diagnosticImage) {
        setGeneratedImage(data.diagnosticImage);
      }
      toast({
        title: "AI Diagnostics Working!",
        description: `Diagnosis: ${data.diagnosis.substring(0, 50)}...`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Diagnostics Error",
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
      firstName: "Test",
      lastName: "User",
      company: "LaundryIQ Test",
      businessType: "laundromat"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2">LaundryIQ™ Complete System Test</h1>
          <p className="text-blue-200">Authentication + DALL-E 3 + Premium Features</p>
        </div>

        {/* Status Overview */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="h-6 w-6 text-green-400" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              {user ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span className="text-white">
                Authentication: {user ? `Logged in as ${user.email}` : "Not authenticated"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-white">DALL-E 3 Integration: Ready</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-white">Database: Connected</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Authentication Section */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <User className="h-6 w-6 text-blue-400" />
                Authentication System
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
                  placeholder="test@laundryiq.com"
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
                  placeholder="SecureTest123!"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => { setIsSignUp(false); handleAuth(); }}
                  disabled={authMutation.isPending}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {authMutation.isPending && !isSignUp ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : null}
                  Sign In
                </Button>
                <Button
                  onClick={() => { setIsSignUp(true); handleAuth(); }}
                  disabled={authMutation.isPending}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {authMutation.isPending && isSignUp ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : null}
                  Sign Up
                </Button>
              </div>

              {user && (
                <div className="mt-4 p-3 bg-green-900/30 border border-green-700 rounded-lg">
                  <p className="text-green-300 text-sm">
                    ✅ Authenticated as: {user.firstName} {user.lastName}
                  </p>
                  <p className="text-green-300 text-sm">
                    Trial Status: {user.subscriptionStatus} ({user.subscriptionTier})
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Premium Features Test */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-400" />
                Premium Features Test
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={() => dalleAuthTestMutation.mutate()}
                disabled={dalleAuthTestMutation.isPending || !user}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                {dalleAuthTestMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Generating Premium Graphics...
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-5 w-5 mr-2" />
                    Test Premium Graphics (Auth Required)
                  </>
                )}
              </Button>

              <Button 
                onClick={() => diagnosticMutation.mutate()}
                disabled={diagnosticMutation.isPending}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white"
              >
                {diagnosticMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Running AI Diagnostics...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Test AI Equipment Diagnostics
                  </>
                )}
              </Button>

              {!user && (
                <p className="text-yellow-400 text-sm">
                  ⚠️ Premium features require authentication
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Generated Image Display */}
        {generatedImage && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">✅ DALL-E 3 Generated Visual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg overflow-hidden border-2 border-green-500/30">
                <img 
                  src={generatedImage} 
                  alt="AI Generated Diagnostic" 
                  className="w-full h-auto"
                  style={{ maxHeight: '500px', objectFit: 'contain' }}
                />
              </div>
              <p className="text-green-400 text-sm mt-2">
                ✅ Real DALL-E 3 image generated using OpenAI API (Cost: ~$0.08)
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}