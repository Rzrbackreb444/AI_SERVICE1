import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  TrendingUp, 
  Shield, 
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
  MapPin,
  Calculator,
  FileText,
  Target,
  Handshake
} from 'lucide-react';

export default function LaundomatFinancialGroup() {
  const [loanAmount, setLoanAmount] = useState('');
  const [loanType, setLoanType] = useState('');
  const [creditScore, setCreditScore] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [monthlyRevenue, setMonthlyRevenue] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Set page title for domain
    document.title = 'The Laundromat Financial Group - Premium Commercial Laundry Financing';
  }, []);

  const calculateMonthlyPayment = () => {
    const amount = parseFloat(loanAmount);
    if (!amount) return '$0';
    
    // Estimate 5-8% interest rate, 5-10 year terms
    const rate = 0.065 / 12; // 6.5% annual rate
    const months = 84; // 7 years
    const payment = (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    
    return `$${payment.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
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

    try {
      const response = await fetch('/api/loan-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loanAmount,
          loanType,
          businessType,
          creditScore,
          monthlyRevenue
        })
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Application Submitted Successfully",
          description: `Application ID: ${data.applicationId}. Our funding specialists will contact you within 24 hours.`,
        });
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "Please try again or call (479) 883-4314 for immediate assistance",
        variant: "destructive"
      });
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
                <p className="text-blue-200">Premium Commercial Laundry Financing Solutions</p>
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
                      <SelectItem value="excellent">Excellent (750+)</SelectItem>
                      <SelectItem value="good">Good (700-749)</SelectItem>
                      <SelectItem value="fair">Fair (650-699)</SelectItem>
                      <SelectItem value="poor">Poor (550-649)</SelectItem>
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
                      <div className="text-purple-200 text-sm">Recommended Term</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-white font-semibold">Financing Options Available:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between bg-white/10 p-3 rounded">
                        <span className="text-blue-200">SBA 7(a) Loan</span>
                        <Badge className="bg-green-500">Recommended</Badge>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 p-3 rounded">
                        <span className="text-blue-200">Equipment Financing</span>
                        <Badge className="bg-blue-500">Available</Badge>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 p-3 rounded">
                        <span className="text-blue-200">Business Line of Credit</span>
                        <Badge className="bg-yellow-500">Flexible</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-400/20 p-4 rounded-lg">
                    <h5 className="text-yellow-400 font-semibold mb-2">Next Steps:</h5>
                    <ul className="text-yellow-200 text-sm space-y-1">
                      <li>• Pre-approval within 24 hours</li>
                      <li>• Document collection assistance</li>
                      <li>• Direct lender introductions</li>
                      <li>• Closing in 30-45 days</li>
                    </ul>
                  </div>
                </div>

              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Funding Programs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Specialized Funding Programs</h2>
            <p className="text-xl text-blue-200">Tailored financing solutions for every laundromat business model</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:border-yellow-400/50 transition-colors">
              <CardHeader>
                <div className="bg-yellow-400/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  <Banknote className="h-8 w-8 text-yellow-400" />
                </div>
                <CardTitle className="text-white text-xl">SBA 7(a) Loans</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-blue-200 space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Up to $5M funding</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Low down payments (10%)</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Long repayment terms</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Competitive rates</li>
                </ul>
                <Badge className="bg-green-500 text-white">Best for Startups</Badge>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:border-yellow-400/50 transition-colors">
              <CardHeader>
                <div className="bg-blue-400/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  <CreditCard className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-white text-xl">Equipment Financing</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-blue-200 space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />100% equipment financing</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Equipment as collateral</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Fast approval process</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Tax advantages</li>
                </ul>
                <Badge className="bg-blue-500 text-white">Quick Funding</Badge>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:border-yellow-400/50 transition-colors">
              <CardHeader>
                <div className="bg-purple-400/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-8 w-8 text-purple-400" />
                </div>
                <CardTitle className="text-white text-xl">Business Acquisition</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-blue-200 space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Existing business purchase</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Cash flow based approval</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Seller financing options</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-400 mr-2" />Due diligence support</li>
                </ul>
                <Badge className="bg-purple-500 text-white">Growth Strategy</Badge>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Success Stories</h2>
            <p className="text-xl text-blue-200">Real entrepreneurs, real results</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-white ml-2 font-semibold">5.0 Rating</span>
                </div>
                <blockquote className="text-blue-200 text-lg mb-6">
                  "TLFG secured us $850K for our second location when other lenders said no. 
                  Their industry expertise made all the difference."
                </blockquote>
                <div className="flex items-center">
                  <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-900" />
                  </div>
                  <div className="ml-4">
                    <div className="text-white font-semibold">Maria & Carlos Rodriguez</div>
                    <div className="text-blue-300">Sunshine Laundromat Chain</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-white ml-2 font-semibold">5.0 Rating</span>
                </div>
                <blockquote className="text-blue-200 text-lg mb-6">
                  "From application to funding in 35 days. TLFG understood our business model 
                  and got us the best terms available."
                </blockquote>
                <div className="flex items-center">
                  <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-blue-900" />
                  </div>
                  <div className="ml-4">
                    <div className="text-white font-semibold">David Thompson</div>
                    <div className="text-blue-300">Metro Wash & Fold</div>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Secure Your Funding?</h2>
          <p className="text-xl text-blue-200 mb-8">
            Our funding specialists are standing by to help you achieve your laundromat business goals.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <Phone className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <div className="text-white font-semibold mb-2">Call Direct</div>
                <div className="text-blue-200">(479) 883-4314</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <Mail className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <div className="text-white font-semibold mb-2">Email Us</div>
                <div className="text-blue-200">funding@thelaundromatfinancialgroup.com</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <Handshake className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <div className="text-white font-semibold mb-2">Schedule Consultation</div>
                <div className="text-blue-200">Free 30-minute strategy session</div>
              </CardContent>
            </Card>

          </div>

          <Button 
            className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 px-12 py-4 text-xl font-bold"
            onClick={() => document.getElementById('loan-calculator')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Application Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-white font-semibold text-lg mb-2">The Laundromat Financial Group</div>
            <div className="text-blue-300 mb-4">Your Partner in Commercial Laundry Success</div>
            <div className="text-blue-400 text-sm">
              Licensed • Bonded • Insured | NMLS #TBD | Equal Housing Opportunity
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}