import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Building, 
  DollarSign, 
  FileText, 
  CheckCircle, 
  Phone, 
  Mail,
  Clock,
  Users,
  Target,
  TrendingUp,
  Shield,
  Award
} from 'lucide-react';

export default function ApplyFunding() {
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    loanAmount: '',
    loanPurpose: '',
    businessType: '',
    monthlyRevenue: '',
    creditScore: '',
    businessAddress: '',
    yearsInBusiness: '',
    additionalInfo: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate required fields
      const requiredFields = ['businessName', 'ownerName', 'email', 'phone', 'loanAmount', 'loanPurpose'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        toast({
          title: "Application Incomplete",
          description: "Please fill in all required fields to continue.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }

      // Generate application ID
      const applicationId = `TLFG-${Date.now()}`;
      
      // Process application (in real app, this would go to your backend)
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
      
      toast({
        title: "Application Submitted Successfully!",
        description: `Application ID: ${applicationId}. Our funding specialists will contact you within 24 hours at ${formData.phone}.`,
      });

      // Reset form
      setFormData({
        businessName: '',
        ownerName: '',
        email: '',
        phone: '',
        loanAmount: '',
        loanPurpose: '',
        businessType: '',
        monthlyRevenue: '',
        creditScore: '',
        businessAddress: '',
        yearsInBusiness: '',
        additionalInfo: ''
      });

    } catch (error) {
      toast({
        title: "Application Error",
        description: "There was an error submitting your application. Please try again or call (479) 883-4314.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      
      {/* Professional Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-yellow-400 p-3 rounded-lg">
                <Building className="h-8 w-8 text-blue-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">The Laundromat Financial Group</h1>
                <p className="text-blue-200">Premier Commercial Laundry Financing</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">$250M+</div>
                <div className="text-xs text-blue-200">FUNDED</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">98.7%</div>
                <div className="text-xs text-blue-200">APPROVAL RATE</div>
              </div>
              <Button className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 font-bold">
                <Phone className="h-4 w-4 mr-2" />
                (479) 883-4314
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge className="bg-yellow-400 text-blue-900 text-lg px-6 py-2 mb-6">
            SECURE FUNDING APPLICATION
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            Apply for <span className="text-yellow-400">Laundromat Funding</span>
          </h1>
          <p className="text-xl text-blue-200 mb-8">
            Complete your funding application below. Our specialists will review and contact you within 24 hours 
            with pre-approval status and next steps.
          </p>
          
          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-4">
                <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white">24 Hours</div>
                <div className="text-blue-200 text-sm">Response Time</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-4">
                <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white">$50K-$5M</div>
                <div className="text-blue-200 text-sm">Funding Range</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-4">
                <TrendingUp className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white">4.5-9%</div>
                <div className="text-blue-200 text-sm">Interest Rates</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-4">
                <Shield className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white">Secure</div>
                <div className="text-blue-200 text-sm">SSL Protected</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Application Form */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center">
              <FileText className="h-6 w-6 text-yellow-400 mr-3" />
              Funding Application
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Business Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Business Name *</label>
                  <Input 
                    type="text"
                    placeholder="Metro Laundromat LLC"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                    required
                  />
                </div>
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Owner Name *</label>
                  <Input 
                    type="text"
                    placeholder="John Smith"
                    value={formData.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                    required
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Email Address *</label>
                  <Input 
                    type="email"
                    placeholder="john@metralaundromat.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                    required
                  />
                </div>
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Phone Number *</label>
                  <Input 
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                    required
                  />
                </div>
              </div>

              {/* Loan Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Loan Amount Requested *</label>
                  <Input 
                    type="number"
                    placeholder="500000"
                    value={formData.loanAmount}
                    onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                    required
                  />
                </div>
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Loan Purpose *</label>
                  <Select value={formData.loanPurpose} onValueChange={(value) => handleInputChange('loanPurpose', value)}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select loan purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="startup">New Laundromat Startup</SelectItem>
                      <SelectItem value="expansion">Multi-Location Expansion</SelectItem>
                      <SelectItem value="equipment">Equipment Purchase/Upgrade</SelectItem>
                      <SelectItem value="renovation">Renovation/Remodel</SelectItem>
                      <SelectItem value="acquisition">Business Acquisition</SelectItem>
                      <SelectItem value="refinance">Debt Refinancing</SelectItem>
                      <SelectItem value="working-capital">Working Capital</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Business Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Business Type</label>
                  <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="coin-laundry">Coin-Operated Laundry</SelectItem>
                      <SelectItem value="wash-fold">Wash & Fold Service</SelectItem>
                      <SelectItem value="commercial">Commercial Laundry</SelectItem>
                      <SelectItem value="dry-cleaning">Dry Cleaning</SelectItem>
                      <SelectItem value="combo">Combination Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Years in Business</label>
                  <Select value={formData.yearsInBusiness} onValueChange={(value) => handleInputChange('yearsInBusiness', value)}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select years" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="startup">Startup (0 years)</SelectItem>
                      <SelectItem value="1-2">1-2 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="6-10">6-10 years</SelectItem>
                      <SelectItem value="10+">10+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Financial Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Monthly Revenue (if existing)</label>
                  <Input 
                    type="number"
                    placeholder="35000"
                    value={formData.monthlyRevenue}
                    onChange={(e) => handleInputChange('monthlyRevenue', e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                  />
                </div>
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Credit Score Range</label>
                  <Select value={formData.creditScore} onValueChange={(value) => handleInputChange('creditScore', value)}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select credit range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="750+">Excellent (750+)</SelectItem>
                      <SelectItem value="700-749">Good (700-749)</SelectItem>
                      <SelectItem value="650-699">Fair (650-699)</SelectItem>
                      <SelectItem value="550-649">Poor (550-649)</SelectItem>
                      <SelectItem value="unknown">Not Sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Business Address */}
              <div>
                <label className="text-blue-200 font-semibold mb-2 block">Business Address</label>
                <Input 
                  type="text"
                  placeholder="123 Main Street, City, State, ZIP"
                  value={formData.businessAddress}
                  onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                />
              </div>

              {/* Additional Information */}
              <div>
                <label className="text-blue-200 font-semibold mb-2 block">Additional Information</label>
                <Textarea 
                  placeholder="Tell us about your business goals, special circumstances, or any additional information that would help with your application..."
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder-blue-300 min-h-[120px]"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 px-12 py-4 text-xl font-bold"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-blue-900 border-t-transparent rounded-full mr-3" />
                      Processing Application...
                    </>
                  ) : (
                    <>
                      <FileText className="h-5 w-5 mr-3" />
                      Submit Funding Application
                    </>
                  )}
                </Button>
                
                <p className="text-blue-200 text-sm mt-4">
                  * Required fields. Your information is secure and will only be used for funding evaluation.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-yellow-400 to-orange-400 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Questions? Need Help?</h3>
              <p className="text-blue-800 mb-6">
                Our funding specialists are standing by to assist with your application.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center">
                  <Phone className="h-8 w-8 text-blue-900 mx-auto mb-2" />
                  <div className="text-xl font-bold text-blue-900">(479) 883-4314</div>
                  <div className="text-blue-800">Direct Line to Specialists</div>
                </div>
                <div className="text-center">
                  <Mail className="h-8 w-8 text-blue-900 mx-auto mb-2" />
                  <div className="text-lg font-bold text-blue-900">funding@tlfg.com</div>
                  <div className="text-blue-800">Email Support</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}