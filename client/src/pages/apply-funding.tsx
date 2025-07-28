import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { Calculator, DollarSign, Building2, Wrench, TrendingUp, ArrowRight } from "lucide-react";

const fundingOptions = [
  {
    id: "startup",
    title: "Startup Funding",
    description: "Complete funding packages for new laundromat ventures",
    amount: "$150K - $2M+",
    term: "5-25 years",
    rate: "6.5% - 12%",
    features: [
      "Equipment financing",
      "Real estate acquisition",
      "Working capital",
      "Build-out costs",
      "Initial inventory"
    ],
    color: "bg-blue-500"
  },
  {
    id: "expansion",
    title: "Business Expansion",
    description: "Growth capital for existing operations",
    amount: "$50K - $1M+",
    term: "3-15 years", 
    rate: "5.5% - 10%",
    features: [
      "Additional locations",
      "Equipment upgrades",
      "Technology integration",
      "Market expansion",
      "Acquisition financing"
    ],
    color: "bg-green-500"
  },
  {
    id: "equipment",
    title: "Equipment Financing",
    description: "Dedicated equipment purchase and upgrades",
    amount: "$25K - $500K+",
    term: "2-10 years",
    rate: "4.5% - 9%", 
    features: [
      "New commercial washers/dryers",
      "Payment systems",
      "HVAC upgrades",
      "Security systems",
      "Maintenance equipment"
    ],
    color: "bg-purple-500"
  },
  {
    id: "acquisition",
    title: "Acquisition Funding",
    description: "Purchase existing laundromat businesses",
    amount: "$100K - $5M+",
    term: "7-20 years",
    rate: "6% - 11%",
    features: [
      "Business purchase",
      "Due diligence support",
      "Transition financing",
      "Inventory acquisition",
      "Working capital bridge"
    ],
    color: "bg-orange-500"
  }
];

function LoanCalculator({ fundingType }: { fundingType: string }) {
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState("");
  const [rate, setRate] = useState("");
  const [payment, setPayment] = useState<number | null>(null);

  const calculatePayment = () => {
    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(rate) / 100 / 12;
    const numPayments = parseFloat(term) * 12;
    
    if (principal && monthlyRate && numPayments) {
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      setPayment(monthlyPayment);
    }
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          {fundingType} Calculator
        </CardTitle>
        <CardDescription>Calculate your estimated monthly payment</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="amount">Loan Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="250000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="term">Term (years)</Label>
            <Input
              id="term"
              type="number"
              placeholder="10"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="rate">Interest Rate (%)</Label>
            <Input
              id="rate"
              type="number"
              step="0.1"
              placeholder="7.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>
        </div>
        
        <Button onClick={calculatePayment} className="w-full">
          Calculate Payment
        </Button>
        
        {payment && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-sm text-blue-600 mb-1">Estimated Monthly Payment</p>
            <p className="text-2xl font-bold text-blue-900">${payment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <p className="text-xs text-blue-500 mt-1">*Estimate only. Actual terms may vary based on credit and underwriting.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function ApplyFunding() {
  const [selectedFunding, setSelectedFunding] = useState("startup");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Apply for Funding</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional funding solutions tailored for the commercial laundry industry. 
            Choose the funding type that matches your business goals.
          </p>
        </div>

        <Tabs value={selectedFunding} onValueChange={setSelectedFunding} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            {fundingOptions.map((option) => (
              <TabsTrigger key={option.id} value={option.id} className="text-sm">
                {option.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {fundingOptions.map((option) => (
            <TabsContent key={option.id} value={option.id}>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="h-fit">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-3 h-3 rounded-full ${option.color}`}></div>
                      <CardTitle className="text-2xl">{option.title}</CardTitle>
                    </div>
                    <CardDescription className="text-lg">{option.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Amount Range</p>
                        <p className="font-bold text-lg">{option.amount}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Term</p>
                        <p className="font-bold text-lg">{option.term}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Rate Range</p>
                        <p className="font-bold text-lg">{option.rate}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">What's Included:</h4>
                      <div className="space-y-2">
                        {option.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Link href="/funding-application">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          <DollarSign className="mr-2 h-4 w-4" />
                          Apply for {option.title}
                        </Button>
                      </Link>
                      
                      <Link href="/contact">
                        <Button variant="outline" className="w-full">
                          Schedule Consultation
                        </Button>
                      </Link>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm text-amber-800">
                        <strong>Pre-qualification in 24 hours.</strong> Full approval typically within 5-10 business days.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div>
                  <LoanCalculator fundingType={option.title} />
                  
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle className="text-lg">Next Steps</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">1</div>
                        <div>
                          <p className="font-medium">Submit Application</p>
                          <p className="text-sm text-gray-600">Complete our secure online application</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">2</div>
                        <div>
                          <p className="font-medium">Documentation Review</p>
                          <p className="text-sm text-gray-600">Provide financial statements and business plans</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">3</div>
                        <div>
                          <p className="font-medium">Approval & Funding</p>
                          <p className="text-sm text-gray-600">Receive funding within 5-10 business days</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Link href="/">
            <Button variant="outline" size="lg">
              ← Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}