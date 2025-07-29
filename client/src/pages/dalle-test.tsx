import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Image as ImageIcon, Loader2 } from "lucide-react";

export default function DALLETest() {
  const { toast } = useToast();
  const [generatedImage, setGeneratedImage] = useState<string>("");

  const testMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/ai/diagnose-equipment", {
        machineType: "washer",
        symptoms: ["making loud noise", "vibrating heavily"],
        machineAge: "3 years",
        brand: "Dexter",
        model: "T400"
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      setGeneratedImage(data.diagnosticImage);
      toast({
        title: "DALL-E 3 Success!",
        description: "AI-generated diagnostic image created",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-8 w-8 text-purple-400" />
            LaundryIQ™ DALL-E 3 Test
          </h1>
          <p className="text-blue-200 text-xl">
            Real AI-powered diagnostic visuals using your OpenAI API key
          </p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <ImageIcon className="h-6 w-6 text-blue-400" />
              DALL-E 3 Equipment Diagnostics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button 
              onClick={() => testMutation.mutate()}
              disabled={testMutation.isPending}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3"
            >
              {testMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Generating AI Diagnostic Visual...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate DALL-E 3 Diagnostic Image
                </>
              )}
            </Button>

            {generatedImage && (
              <div className="space-y-4">
                <h3 className="text-white text-lg font-semibold">
                  🎯 AI-Generated Equipment Diagnostic:
                </h3>
                <div className="rounded-lg overflow-hidden border-2 border-blue-500/30">
                  <img 
                    src={generatedImage} 
                    alt="AI-Generated Equipment Diagnostic" 
                    className="w-full h-auto"
                    style={{ maxHeight: '500px', objectFit: 'contain' }}
                  />
                </div>
                <p className="text-blue-200 text-sm">
                  ✅ This image was generated in real-time using DALL-E 3 and your OpenAI API key
                </p>
              </div>
            )}

            {testMutation.isPending && (
              <div className="text-center py-8">
                <div className="inline-flex items-center gap-2 text-blue-300">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Creating custom diagnostic visualization with DALL-E 3...
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}