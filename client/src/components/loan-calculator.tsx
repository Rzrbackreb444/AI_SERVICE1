import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState([100000]);
  const [interestRate, setInterestRate] = useState([12]);
  const [loanTerm, setLoanTerm] = useState("5");
  const [loanType, setLoanType] = useState("startup");
  const [results, setResults] = useState({
    monthlyPayment: 0,
    totalInterest: 0,
    totalPaid: 0
  });

  const calculateLoan = () => {
    const principal = loanAmount[0];
    const monthlyRate = interestRate[0] / 100 / 12;
    const numberOfPayments = parseInt(loanTerm) * 12;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / numberOfPayments;
      setResults({
        monthlyPayment,
        totalInterest: 0,
        totalPaid: principal
      });
      return;
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    const totalPaid = monthlyPayment * numberOfPayments;
    const totalInterest = totalPaid - principal;

    setResults({
      monthlyPayment,
      totalInterest,
      totalPaid
    });
  };

  useEffect(() => {
    calculateLoan();
  }, [loanAmount, interestRate, loanTerm]);

  const getRecommendations = () => {
    const amount = loanAmount[0];
    const term = parseInt(loanTerm);
    const recommendations = [];

    if (amount <= 250000) {
      recommendations.push("Consider startup funding for better rates on amounts under $250K");
    }
    if (amount >= 100000) {
      recommendations.push("Business financing offers competitive terms for larger amounts");
    }
    if (term > 5) {
      recommendations.push("Longer terms reduce monthly payments but increase total cost");
    }

    return recommendations.length > 0 ? recommendations : ["Contact LaundryIQ for personalized recommendations"];
  };

  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-tlfg-dark">
            Loan Calculator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2">
              Loan Amount
            </Label>
            <Slider
              value={loanAmount}
              onValueChange={setLoanAmount}
              max={500000}
              min={10000}
              step={5000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>$10K</span>
              <span className="font-bold text-tlfg-primary">
                ${loanAmount[0].toLocaleString()}
              </span>
              <span>$500K</span>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2">
              Interest Rate (%)
            </Label>
            <Slider
              value={interestRate}
              onValueChange={setInterestRate}
              max={25}
              min={5}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>5%</span>
              <span className="font-bold text-tlfg-primary">
                {interestRate[0]}%
              </span>
              <span>25%</span>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2">
              Term (Years)
            </Label>
            <Select value={loanTerm} onValueChange={setLoanTerm}>
              <SelectTrigger className="focus:ring-tlfg-primary focus:border-tlfg-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Year</SelectItem>
                <SelectItem value="2">2 Years</SelectItem>
                <SelectItem value="3">3 Years</SelectItem>
                <SelectItem value="5">5 Years</SelectItem>
                <SelectItem value="7">7 Years</SelectItem>
                <SelectItem value="10">10 Years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2">
              Loan Type
            </Label>
            <Select value={loanType} onValueChange={setLoanType}>
              <SelectTrigger className="focus:ring-tlfg-primary focus:border-tlfg-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startup">Startup Funding</SelectItem>
                <SelectItem value="business">Business Financing</SelectItem>
                <SelectItem value="acquisition">Acquisition Loan</SelectItem>
                <SelectItem value="equipment">Equipment Financing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="bg-tlfg-dark text-white">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Payment Calculation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/20 pb-2">
              <span>Monthly Payment:</span>
              <span className="text-2xl font-bold text-yellow-300">
                ${Math.round(results.monthlyPayment).toLocaleString()}
              </span>
            </div>
            
            <div className="flex justify-between items-center border-b border-white/20 pb-2">
              <span>Total Interest:</span>
              <span className="text-lg text-yellow-300">
                ${Math.round(results.totalInterest).toLocaleString()}
              </span>
            </div>
            
            <div className="flex justify-between items-center border-b border-white/20 pb-2">
              <span>Total Paid:</span>
              <span className="text-lg text-yellow-300">
                ${Math.round(results.totalPaid).toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-50">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-tlfg-dark">
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-2">Based on your calculation:</p>
            <ul className="space-y-1 text-sm text-gray-600">
              {getRecommendations().map((rec, index) => (
                <li key={index}>• {rec}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Button
          onClick={showContactModal}
          className="w-full bg-tlfg-primary hover:bg-tlfg-secondary text-white py-4"
        >
          Get Personalized Quote
        </Button>
      </div>
    </div>
  );
}
