import { useState } from "react";
import { Copy, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function GoogleSetup() {
  const [copiedGA, setCopiedGA] = useState(false);
  const [copiedGSC, setCopiedGSC] = useState(false);
  const { toast } = useToast();

  const gaId = "G-123S4JWG2L";
  const gscCode = "nH2DObaIF90BfDOaecjG70dvk68wyZThuIwamhgdpzc";

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'ga') {
        setCopiedGA(true);
        setTimeout(() => setCopiedGA(false), 2000);
      } else {
        setCopiedGSC(true);
        setTimeout(() => setCopiedGSC(false), 2000);
      }
      toast({
        title: "Copied!",
        description: `${type === 'ga' ? 'Google Analytics ID' : 'Verification code'} copied to clipboard`,
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please copy manually",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Google Integration Setup
            </h1>
            <p className="text-slate-400 mt-4">
              Your Google Analytics and Search Console codes ready for setup
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Google Analytics */}
            <Card className="bg-slate-900/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-blue-400 flex items-center gap-2">
                  Google Analytics
                  {copiedGA && <CheckCircle className="h-5 w-5 text-green-400" />}
                </CardTitle>
                <CardDescription>
                  Your GA4 Measurement ID for tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-600">
                  <code className="text-green-400 font-mono text-sm break-all">
                    {gaId}
                  </code>
                </div>
                <Button 
                  onClick={() => copyToClipboard(gaId, 'ga')}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {copiedGA ? 'Copied!' : 'Copy Analytics ID'}
                </Button>
                <div className="text-xs text-slate-400 space-y-1">
                  <p><strong>Status:</strong> ✅ Active and tracking</p>
                  <p><strong>Setup:</strong> Already configured in platform</p>
                </div>
              </CardContent>
            </Card>

            {/* Google Search Console */}
            <Card className="bg-slate-900/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-cyan-400 flex items-center gap-2">
                  Google Search Console
                  {copiedGSC && <CheckCircle className="h-5 w-5 text-green-400" />}
                </CardTitle>
                <CardDescription>
                  Verification code for site ownership
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-600">
                  <code className="text-cyan-400 font-mono text-xs break-all">
                    {gscCode}
                  </code>
                </div>
                <Button 
                  onClick={() => copyToClipboard(gscCode, 'gsc')}
                  className="w-full bg-cyan-600 hover:bg-cyan-700"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {copiedGSC ? 'Copied!' : 'Copy Verification Code'}
                </Button>
                <div className="text-xs text-slate-400 space-y-1">
                  <p><strong>Status:</strong> ⚠️ Needs activation in Replit Secrets</p>
                  <p><strong>Setup:</strong> Add VITE_GOOGLE_SITE_VERIFICATION</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Setup Instructions */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-orange-400">Quick Setup Instructions</CardTitle>
              <CardDescription>Complete your Google integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-400">Google Analytics Setup</h4>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p>✅ Already configured and tracking</p>
                    <p>• Visit: <a href="https://analytics.google.com" className="text-blue-400 hover:underline" target="_blank" rel="noopener">analytics.google.com</a></p>
                    <p>• Your ID: {gaId}</p>
                    <p>• Status: Active</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-cyan-400">Search Console Setup</h4>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p>1. Go to Replit Secrets tab</p>
                    <p>2. Add key: VITE_GOOGLE_SITE_VERIFICATION</p>
                    <p>3. Add value: {gscCode}</p>
                    <p>4. Visit: <a href="https://search.google.com/search-console" className="text-cyan-400 hover:underline" target="_blank" rel="noopener">search.google.com/search-console</a></p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
              <a href="https://analytics.google.com" target="_blank" rel="noopener">
                Open Google Analytics
              </a>
            </Button>
            <Button asChild variant="outline" className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10">
              <a href="https://search.google.com/search-console" target="_blank" rel="noopener">
                Open Search Console
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}