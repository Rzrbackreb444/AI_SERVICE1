import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  MessageSquare, 
  Bug, 
  Lightbulb, 
  Star, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Send
} from "lucide-react";

export default function CustomerFeedback() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState(0);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const feedbackMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/feedback", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Feedback Submitted Successfully!",
        description: "Thank you for helping us improve LaundryIQ. We'll review your feedback within 24 hours.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again or contact support directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    feedbackMutation.mutate({
      name,
      email,
      company,
      feedbackType,
      category,
      rating,
      subject,
      message,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    });
  };

  const feedbackTypes = [
    { value: "bug", label: "Bug Report", icon: Bug, color: "bg-red-500", description: "Something isn't working correctly" },
    { value: "feature", label: "Feature Request", icon: Lightbulb, color: "bg-blue-500", description: "Suggest new functionality" },
    { value: "improvement", label: "Enhancement", icon: TrendingUp, color: "bg-green-500", description: "Improve existing features" },
    { value: "general", label: "General Feedback", icon: MessageSquare, color: "bg-purple-500", description: "Share your experience" },
    { value: "urgent", label: "Urgent Issue", icon: AlertTriangle, color: "bg-orange-500", description: "Critical problem needing immediate attention" },
  ];

  const categories = [
    "AI Equipment Diagnostics",
    "Service Guy AI",
    "Location Analysis",
    "Parts System",
    "Business Intelligence",
    "POS System",
    "Customer Management",
    "Subscription/Billing",
    "User Interface",
    "Performance",
    "Mobile Experience",
    "Integrations",
    "Documentation",
    "Other"
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h1>
              <p className="text-lg text-gray-600 mb-6">
                Your feedback has been submitted successfully. We appreciate you taking the time to help us improve LaundryIQ.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2">What happens next?</h3>
                <ul className="text-sm text-blue-700 space-y-1 text-left">
                  <li>• Our team will review your feedback within 24 hours</li>
                  <li>• For bugs and urgent issues, we'll respond immediately</li>
                  <li>• Feature requests are prioritized based on customer demand</li>
                  <li>• You'll receive updates on any actions taken</li>
                </ul>
              </div>
              <Button 
                onClick={() => window.location.href = "/"}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Us Improve LaundryIQ</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your feedback drives our innovation. Report bugs, suggest features, or share your experience 
            to help us build the ultimate laundromat management platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Bug className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Bug Reports</h3>
              <p className="text-sm text-gray-600">Average response time: <strong>2 hours</strong></p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Lightbulb className="w-8 h-8 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Feature Requests</h3>
              <p className="text-sm text-gray-600">Implementation rate: <strong>73%</strong></p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Enhancements</h3>
              <p className="text-sm text-gray-600">Customer satisfaction: <strong>4.8/5</strong></p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Submit Your Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your business name"
                  />
                </div>
              </div>

              {/* Feedback Type Selection */}
              <div>
                <Label className="text-base font-semibold mb-4 block">Feedback Type *</Label>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {feedbackTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <div
                        key={type.value}
                        onClick={() => setFeedbackType(type.value)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          feedbackType === type.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`p-2 rounded ${type.color} text-white`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-semibold">{type.label}</span>
                        </div>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category and Rating */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="block mb-2">Overall Rating</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-6 h-6 cursor-pointer transition-colors ${
                          star <= rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300 hover:text-yellow-300'
                        }`}
                        onClick={() => setRating(star)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject and Message */}
              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  placeholder="Brief description of your feedback"
                />
              </div>

              <div>
                <Label htmlFor="message">Detailed Message *</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={6}
                  placeholder="Please provide detailed information about your feedback. For bugs, include steps to reproduce. For features, describe your use case."
                />
              </div>

              {/* Priority Indicators */}
              {feedbackType === 'urgent' && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    <span className="font-semibold text-orange-800">Urgent Issue</span>
                  </div>
                  <p className="text-sm text-orange-700">
                    Urgent issues receive immediate attention. Our team will respond within 2 hours during business hours.
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.history.back()}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={feedbackMutation.isPending}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {feedbackMutation.isPending ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Feedback
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Need immediate assistance? Contact us directly:
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <span>Email: support@laundryiq.solutions</span>
            <span>Phone: (479) 883-4314</span>
          </div>
        </div>
      </div>
    </div>
  );
}