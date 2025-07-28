import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Loader2, Mail } from "lucide-react";
import { Link } from "wouter";
import brainWasherLogo from "@assets/image_1753739101534.png";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const magicLinkMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/auth/magic-link", { 
        email,
        firstName: "", // Not required for sign-in
        lastName: "",
        company: ""
      });
    },
    onSuccess: () => {
      toast({
        title: "Magic Link Sent!",
        description: `Check your email (${email}) for the secure sign-in link`,
        variant: "default",
      });
      setEmail("");
    },
    onError: (error: any) => {
      const errorData = error.message ? JSON.parse(error.message) : error;
      if (errorData.needsRegistration) {
        toast({
          title: "Account Not Found",
          description: "Please register first with your full name",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Sign-In Failed",
          description: error.message || "Please try again or contact support",
          variant: "destructive",
        });
      }
    },
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: "Email Required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }
    magicLinkMutation.mutate(email.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 w-20 h-20 flex items-center justify-center">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ - AI-Powered Commercial Laundry Intelligence" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back to LaundryIQ™</h1>
          <p className="text-gray-300">
            Sign in to your LaundryIQ account with a secure magic link
          </p>
          <p className="text-gray-400 text-sm mt-2">
            New user? <Link href="/magic-login" className="text-blue-400 hover:text-blue-300 underline">Register here</Link>
          </p>
        </div>

        {/* Sign-In Form */}
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center text-xl">
              Sign In to Your Account
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignIn} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  disabled={magicLinkMutation.isPending}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                disabled={magicLinkMutation.isPending}
              >
                {magicLinkMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending Magic Link...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Secure Sign-In Link
                  </>
                )}
              </Button>
            </form>

            {/* Success Message */}
            {magicLinkMutation.isSuccess && (
              <div className="mt-6 p-4 bg-green-900/50 border border-green-500/50 rounded-lg">
                <div className="flex items-center gap-2 text-green-300 font-medium mb-2">
                  <Mail className="h-4 w-4" />
                  Magic Link Sent Successfully
                </div>
                <p className="text-green-200 text-sm">
                  Check your email for the secure sign-in link. The link will expire in 15 minutes for security.
                </p>
              </div>
            )}

            {/* Sign-Up Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                Don't have an account?{" "}
                <Link href="/magic-login" className="text-blue-400 hover:text-blue-300 font-medium">
                  Create your account
                </Link>
              </p>
            </div>

            {/* Help Text */}
            <div className="mt-4 p-4 bg-slate-700/50 border border-slate-600/50 rounded-lg">
              <h4 className="text-gray-300 font-medium mb-2">How Magic Link Sign-In Works:</h4>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Enter your registered email address</li>
                <li>• Check your email for the secure link</li>
                <li>• Click the link to sign in automatically</li>
                <li>• No passwords to remember or type</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignInPage;