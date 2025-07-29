import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Sparkles, 
  Download, 
  Image as ImageIcon,
  Palette,
  Cpu,
  Building,
  Zap,
  Settings
} from "lucide-react";

interface GeneratedImage {
  imageUrl: string;
  type: string;
  timestamp: string;
}

export default function PremiumVisualGenerator() {
  const { toast } = useToast();
  const [imageType, setImageType] = useState<string>("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [style, setStyle] = useState("professional");
  const [equipmentType, setEquipmentType] = useState("washer");
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);

  const generateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/graphics/generate", data);
      return response.json();
    },
    onSuccess: (data: any) => {
      const newImage: GeneratedImage = {
        imageUrl: data.imageUrl,
        type: imageType,
        timestamp: new Date().toLocaleTimeString()
      };
      setGeneratedImages(prev => [newImage, ...prev.slice(0, 8)]); // Keep last 9 images
      
      toast({
        title: "Premium Visual Generated!",
        description: "AI-powered custom graphic created successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Unable to generate premium visuals",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!imageType) {
      toast({
        title: "Missing Selection",
        description: "Please select an image type to generate",
        variant: "destructive",
      });
      return;
    }

    const requestData: any = {
      type: imageType,
      style,
    };

    if (imageType === 'equipment-diagram') {
      requestData.equipmentType = equipmentType;
    } else if (imageType === 'custom') {
      if (!customPrompt.trim()) {
        toast({
          title: "Missing Prompt",
          description: "Please enter a custom prompt for generation",
          variant: "destructive",
        });
        return;
      }
      requestData.customPrompt = customPrompt;
    }

    generateMutation.mutate(requestData);
  };

  const downloadImage = async (imageUrl: string, type: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `laundryiq-${type}-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Download Complete",
        description: "Premium visual saved to your device",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Unable to download image",
        variant: "destructive",
      });
    }
  };

  const imageTypeOptions = [
    { value: "equipment-diagram", label: "Equipment Diagram", icon: Settings },
    { value: "industrial-cockpit", label: "Industrial Cockpit", icon: Cpu },
    { value: "business-dashboard", label: "Business Dashboard", icon: Building },
    { value: "hero-background", label: "Hero Background", icon: ImageIcon },
    { value: "custom", label: "Custom Graphic", icon: Palette },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Premium Visual Generator</h1>
        </div>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
          Generate stunning, AI-powered custom graphics using DALL-E 3 to create category-defining visuals for your platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Generation Controls */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              AI Graphics Engine
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="text-slate-300 font-medium">Image Type</Label>
              <Select value={imageType} onValueChange={setImageType}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select image type to generate" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {imageTypeOptions.map(option => {
                    const Icon = option.icon;
                    return (
                      <SelectItem key={option.value} value={option.value} className="text-white hover:bg-slate-600">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {imageType === 'equipment-diagram' && (
              <div className="space-y-3">
                <Label className="text-slate-300 font-medium">Equipment Type</Label>
                <Select value={equipmentType} onValueChange={setEquipmentType}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="washer" className="text-white hover:bg-slate-600">Commercial Washer</SelectItem>
                    <SelectItem value="dryer" className="text-white hover:bg-slate-600">Commercial Dryer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {imageType === 'custom' && (
              <div className="space-y-3">
                <Label className="text-slate-300 font-medium">Custom Prompt</Label>
                <Textarea
                  placeholder="Describe the custom graphic you want to generate..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={4}
                  className="bg-slate-700 border-slate-600 text-white resize-none"
                />
              </div>
            )}

            <div className="space-y-3">
              <Label className="text-slate-300 font-medium">Visual Style</Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="industrial" className="text-white hover:bg-slate-600">Industrial</SelectItem>
                  <SelectItem value="technical" className="text-white hover:bg-slate-600">Technical</SelectItem>
                  <SelectItem value="professional" className="text-white hover:bg-slate-600">Professional</SelectItem>
                  <SelectItem value="diagnostic" className="text-white hover:bg-slate-600">Diagnostic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={generateMutation.isPending}
              className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold"
            >
              {generateMutation.isPending ? (
                <>
                  <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Generating Premium Visual...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate AI Visual
                </>
              )}
            </Button>

            <div className="text-xs text-slate-400 bg-slate-900 p-3 rounded">
              <strong>Cost:</strong> ~$0.04-$0.08 per image using your OpenAI credits
            </div>
          </CardContent>
        </Card>

        {/* Generated Images Gallery */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-blue-400" />
              Generated Visuals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {generatedImages.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">No images generated yet</p>
                <p className="text-slate-500 text-sm">Create your first premium visual above</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {generatedImages.map((image, index) => (
                  <div key={index} className="bg-slate-900 rounded-lg p-4 border border-slate-600">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-white font-medium capitalize">{image.type.replace('-', ' ')}</p>
                        <p className="text-slate-400 text-sm">{image.timestamp}</p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => downloadImage(image.imageUrl, image.type)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                    <img
                      src={image.imageUrl}
                      alt={`Generated ${image.type}`}
                      className="w-full h-48 object-cover rounded border border-slate-600"
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}