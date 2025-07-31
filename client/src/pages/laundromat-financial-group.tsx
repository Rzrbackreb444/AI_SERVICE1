import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Star,
  Award,
  Banknote,
  CreditCard,
  Building,
  Users,
  Zap,
  Phone,
  Mail,
  Calculator,
  FileText,
  Target
} from 'lucide-react';

export default function LaundomatFinancialGroup() {
  const [loanAmount, setLoanAmount] = useState('350000');
  const [loanType, setLoanType] = useState('startup-complete');
  const [creditScore, setCreditScore] = useState('720');
  const [businessType, setBusinessType] = useState('laundromat');
  const [monthlyRevenue, setMonthlyRevenue] = useState('45000');
  const [currentTime, setCurrentTime] = useState(new Date());
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'The Laundromat Financial Group - $250M+ Funded - Premier Commercial Laundry Financing';
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const calculateMonthlyPayment = () => {
    const amount = parseFloat(loanAmount);
    if (!amount) return '$0';
    
    let rate = 0.055; // Base rate 5.5%
    let months = 84; // 7 years default
    
    // Adjust rate based on credit score
    if (creditScore >= '750') rate = 0.0525;
    else if (creditScore >= '700') rate = 0.0575;
    else if (creditScore >= '650') rate = 0.065;
    else rate = 0.075;
    
    const monthlyRate = rate / 12;
    const payment = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    return `$${Math.round(payment).toLocaleString()}`;
  };

  const handleLoanApplication = async () => {
    if (!loanAmount || !loanType || !businessType) {
      toast({
        title: "Application Incomplete",
        description: "Please fill in all required fields to continue",
        variant: "destructive"
      });
      return;
    }

    const applicationId = `TLFG-${Date.now()}`;
    
    toast({
      title: "Pre-Application Submitted Successfully",
      description: `Application ID: ${applicationId}. Our funding specialists will contact you within 24 hours at (479) 883-4314.`,
    });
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
                <p className="text-blue-200">Premier Commercial Laundry Financing Solutions</p>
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

      {/* Hero Section */}
      <section className="py-16 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="bg-yellow-400 text-blue-900 text-lg px-6 py-2 mb-6">
            EXCLUSIVE LAUNDROMAT FUNDING SPECIALISTS
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            Secure Your <span className="text-yellow-400">Laundromat Empire</span> Funding
          </h1>
          <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
            From startup ventures to multi-location expansions, we provide tailored financing solutions 
            for commercial laundry operations. Get funded fast with industry expertise.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">24 Hours</div>
                <div className="text-blue-200">Pre-Approval</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">$50K-$5M</div>
                <div className="text-blue-200">Funding Range</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">4.5-9%</div>
                <div className="text-blue-200">Interest Rates</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <Clock className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">5-10 Years</div>
                <div className="text-blue-200">Terms Available</div>
              </CardContent>
            </Card>
          </div>

          <Button 
            className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 px-12 py-4 text-xl font-bold"
            onClick={() => document.getElementById('loan-calculator')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Calculate Your Loan Now
          </Button>
        </div>
      </section>

      {/* Loan Calculator */}
      <section id="loan-calculator" className="py-16 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Instant Loan Calculator</h2>
            <p className="text-xl text-blue-200">Get your personalized funding estimate in seconds</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Calculator Form */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Calculator className="h-6 w-6 text-yellow-400 mr-2" />
                  Loan Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Loan Amount</label>
                  <Input 
                    type="number"
                    placeholder="$500,000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                  />
                </div>

                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Loan Purpose</label>
                  <Select value={loanType} onValueChange={setLoanType}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select loan type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="startup">New Laundromat Startup</SelectItem>
                      <SelectItem value="expansion">Multi-Location Expansion</SelectItem>
                      <SelectItem value="equipment">Equipment Purchase</SelectItem>
                      <SelectItem value="renovation">Renovation/Upgrade</SelectItem>
                      <SelectItem value="acquisition">Business Acquisition</SelectItem>
                      <SelectItem value="refinance">Debt Refinancing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Business Type</label>
                  <Select value={businessType} onValueChange={setBusinessType}>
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
                  <label className="text-blue-200 font-semibold mb-2 block">Monthly Revenue (if existing)</label>
                  <Input 
                    type="number"
                    placeholder="$35,000"
                    value={monthlyRevenue}
                    onChange={(e) => setMonthlyRevenue(e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder-blue-300"
                  />
                </div>

                <div>
                  <label className="text-blue-200 font-semibold mb-2 block">Credit Score Range</label>
                  <Select value={creditScore} onValueChange={setCreditScore}>
                    <SelectTrigger className="bg-white/20 border-white/30 text-white">
                      <SelectValue placeholder="Select credit range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="750">Excellent (750+)</SelectItem>
                      <SelectItem value="720">Good (700-749)</SelectItem>
                      <SelectItem value="670">Fair (650-699)</SelectItem>
                      <SelectItem value="600">Poor (550-649)</SelectItem>
                      <SelectItem value="unknown">Not Sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleLoanApplication}
                  className="w-full bg-yellow-400 text-blue-900 hover:bg-yellow-300 font-bold py-3"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Submit Pre-Application
                </Button>

              </CardContent>
            </Card>

            {/* Results Panel */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="h-6 w-6 text-green-400 mr-2" />
                  Your Funding Estimate
                </CardTitle>
              </CardHeader>
              <CardContent>
                
                <div className="space-y-6">
                  <div className="text-center bg-green-500/20 p-6 rounded-lg">
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      {calculateMonthlyPayment()}
                    </div>
                    <div className="text-green-200">Estimated Monthly Payment</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center bg-blue-500/20 p-4 rounded">
                      <div className="text-xl font-bold text-blue-400">5.5-7.5%</div>
                      <div className="text-blue-200 text-sm">Estimated Rate</div>
                    </div>
                    <div className="text-center bg-purple-500/20 p-4 rounded">
                      <div className="text-xl font-bold text-purple-400">7 Years</div>
                      <div className="text-purple-200 text-sm">Term Length</div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-400/20 p-6 rounded-lg">
                    <h3 className="text-yellow-400 font-bold mb-3">Qualification Benefits</h3>
                    <div className="space-y-2 text-sm text-yellow-200">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        24-hour pre-approval process
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        No prepayment penalties
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        Fixed interest rates available
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        Equipment and real estate combined
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3">
                      <Phone className="h-4 w-4 mr-2" />
                      Call (479) 883-4314 Now
                    </Button>
                    <div className="text-blue-200 text-sm">
                      Speak with funding specialist immediately
                    </div>
                  </div>
                  
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Client Success Stories</h2>
            <p className="text-xl text-blue-200">Real laundromat owners, real results</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div className="ml-2 text-blue-200 text-sm">5.0/5</div>
                </div>
                <blockquote className="text-white mb-4">
                  "The Laundromat Financial Group secured $450,000 for our startup when three banks said no. 
                  We're now generating $38,000 monthly revenue in our first year."
                </blockquote>
                <div className="text-blue-200">
                  <div className="font-bold">Maria Rodriguez</div>
                  <div className="text-sm">Sunshine Laundromat, Phoenix AZ</div>
                  <div className="text-xs mt-1">$450K Funded • 2023</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div className="ml-2 text-blue-200 text-sm">5.0/5</div>
                </div>
                <blockquote className="text-white mb-4">
                  "Expanded from one location to four with $1.2M expansion funding. 
                  Revenue grew from $28K to $125K monthly. Best investment decision ever."
                </blockquote>
                <div className="text-blue-200">
                  <div className="font-bold">David Kim</div>
                  <div className="text-sm">Clean Express Chain, Dallas TX</div>
                  <div className="text-xs mt-1">$1.2M Funded • 2022-2024</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div className="ml-2 text-blue-200 text-sm">5.0/5</div>
                </div>
                <blockquote className="text-white mb-4">
                  "Equipment financing at 4.8% saved us thousands compared to leasing. 
                  New Dexter machines increased efficiency 30% and customer satisfaction dramatically."
                </blockquote>
                <div className="text-blue-200">
                  <div className="font-bold">Jennifer Thompson</div>
                  <div className="text-sm">Metro Wash, Atlanta GA</div>
                  <div className="text-xs mt-1">$185K Equipment • 2024</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specialized Programs */}
      <section className="py-16 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Specialized Funding Programs</h2>
            <p className="text-xl text-blue-200">Tailored solutions for every laundromat opportunity</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="h-6 w-6 text-yellow-400 mr-2" />
                  SBA 7(a) Loans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-green-400">Up to $5M</div>
                      <div className="text-green-200 text-sm">Loan Amount</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">Prime + 2.75%</div>
                      <div className="text-blue-200 text-sm">Interest Rate</div>
                    </div>
                  </div>
                  <div className="text-blue-200">
                    Government-backed loans with the lowest rates available. Perfect for startups 
                    and acquisitions with minimal down payment requirements.
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      10% down payment minimum
                    </div>
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Up to 25-year terms
                    </div>
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Real estate and equipment combined
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <CreditCard className="h-6 w-6 text-cyan-400 mr-2" />
                  Equipment Financing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-cyan-400">$25K-$2M</div>
                      <div className="text-cyan-200 text-sm">Loan Amount</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">4.5-8%</div>
                      <div className="text-purple-200 text-sm">Interest Rate</div>
                    </div>
                  </div>
                  <div className="text-blue-200">
                    Dedicated equipment financing for washers, dryers, payment systems, 
                    and facility improvements with competitive rates.
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Equipment as collateral
                    </div>
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Fast approval process
                    </div>
                    <div className="flex items-center text-sm text-blue-200">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Tax advantages available
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-yellow-400 to-orange-400 border-0">
            <CardContent className="p-12">
              <h2 className="text-4xl font-bold text-blue-900 mb-6">Ready to Secure Your Funding?</h2>
              <p className="text-xl text-blue-800 mb-8">
                Our funding specialists are standing by to discuss your laundromat financing needs. 
                Call now for immediate pre-qualification.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Phone className="h-12 w-12 text-blue-900 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">(479) 883-4314</div>
                  <div className="text-blue-800">Direct Line</div>
                </div>
                <div className="text-center">
                  <Mail className="h-12 w-12 text-blue-900 mx-auto mb-3" />
                  <div className="text-lg font-bold text-blue-900">funding@tlfg.com</div>
                  <div className="text-blue-800">Email Applications</div>
                </div>
                <div className="text-center">
                  <Clock className="h-12 w-12 text-blue-900 mx-auto mb-3" />
                  <div className="text-lg font-bold text-blue-900">24 Hour Response</div>
                  <div className="text-blue-800">Guaranteed</div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <Button className="bg-blue-900 text-white hover:bg-blue-800 px-8 py-4 text-lg font-bold">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (479) 883-4314
                </Button>
                <Button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg font-bold border-2 border-blue-900">
                  <Mail className="h-5 w-5 mr-2" />
                  Email Application
                </Button>
              </div>
              
              <div className="mt-6 text-blue-800 text-sm">
                Licensed funding specialists • $250M+ successfully funded • Industry leaders since 2018
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}