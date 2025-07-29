import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthVerify() {
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [message, setMessage] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token') || window.location.pathname.split('/').pop();
    
    if (!token) {
      setStatus("error");
      setMessage("No verification token found");
      return;
    }

    // Verify the token
    fetch(`/api/auth/verify/${token}`, {
      method: 'GET',
      credentials: 'include'
    })
    .then(async (response) => {
      if (response.redirected) {
        // Server is redirecting - this means success
        setStatus("success");
        setMessage("Email verified successfully! Redirecting to dashboard...");
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      } else if (response.ok) {
        setStatus("success");
        setMessage("Email verified successfully!");
        setTimeout(() => {
          setLocation('/dashboard');
        }, 2000);
      } else {
        const errorData = await response.json();
        setStatus("error");
        setMessage(errorData.error || "Verification failed");
      }
    })
    .catch((error) => {
      console.error("Verification error:", error);
      setStatus("error");
      setMessage("Network error during verification");
    });
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            Email Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {status === "verifying" && (
            <>
              <div className="flex justify-center">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Verifying your email...
                </h3>
                <p className="text-gray-600">
                  Please wait while we verify your magic link.
                </p>
              </div>
            </>
          )}

          {status === "success" && (
            <>
              <div className="flex justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  Verification Successful!
                </h3>
                <p className="text-gray-600 mb-4">
                  {message}
                </p>
                <Button 
                  onClick={() => window.location.href = '/dashboard'}
                  className="w-full"
                >
                  Continue to Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </>
          )}

          {status === "error" && (
            <>
              <div className="flex justify-center">
                <AlertCircle className="w-12 h-12 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  Verification Failed
                </h3>
                <p className="text-gray-600 mb-4">
                  {message}
                </p>
                <div className="space-y-2">
                  <Button 
                    onClick={() => setLocation('/magic-login')}
                    variant="outline"
                    className="w-full"
                  >
                    Try Again
                  </Button>
                  <p className="text-xs text-gray-500">
                    Magic links expire after 24 hours
                  </p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}