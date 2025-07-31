import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Shield, Lock, Building2 } from 'lucide-react';

export default function RyanLogin() {
  const [email, setEmail] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/ryan/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, accessCode }),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Access Granted",
          description: "Welcome to AlphAIOmegAI Industrial Platform",
        });
        setLocation('/enterprise-demo');
      } else {
        toast({
          title: "Access Denied",
          description: data.error || "Invalid credentials",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Error",
        description: "Unable to connect to authentication server",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
      
      <Card className="w-full max-w-md bg-slate-800/80 border-slate-700 backdrop-blur-sm">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          
          <div>
            <CardTitle className="text-2xl text-white">AlphAIOmegAI Industrial</CardTitle>
            <CardDescription className="text-slate-300 mt-2">
              Exclusive Partnership Demo Portal
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">Email Address</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="ryan@aadvantagelaundry.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="accessCode" className="text-slate-200">Access Code</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="accessCode"
                  type="password"
                  placeholder="Enter demo access code"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  required
                />
              </div>
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-medium"
              disabled={isLoading}
            >
              {isLoading ? 'Authenticating...' : 'Access Demo Platform'}
            </Button>
          </form>
          
          <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
            <div className="flex items-center gap-2 text-amber-400 mb-2">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Protected Demo Environment</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              AlphAIOmegAI Industrial demonstrates revolutionary AI-powered equipment 
              intelligence capabilities. Access restricted to authorized AAdvantage 
              personnel for exclusive partnership evaluation.
            </p>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-500">
              AlphAIOmegAI Industrial™ | Exclusive Partnership Demo
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}