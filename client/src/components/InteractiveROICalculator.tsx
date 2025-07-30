import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, DollarSign, TrendingUp, 
  Clock, Wrench, AlertTriangle 
} from 'lucide-react';

export default function InteractiveROICalculator() {
  const [machines, setMachines] = useState([8]);
  const [serviceCalls, setServiceCalls] = useState([3]);
  const [avgRepairCost, setAvgRepairCost] = useState('450');
  const [downtime, setDowntime] = useState([2]);

  const monthlyServiceCosts = machines[0] * serviceCalls[0] * parseInt(avgRepairCost || '0') / 12;
  const downtimeRevenueLoss = machines[0] * downtime[0] * 150; // $150 per machine per day
  const totalMonthlyCost = monthlyServiceCosts + downtimeRevenueLoss;
  const laundryIQCost = 149;
  const monthlySavings = totalMonthlyCost - laundryIQCost;
  const annualSavings = monthlySavings * 12;
  const roi = ((annualSavings / (laundryIQCost * 12)) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <Badge className="bg-green-100 text-green-800 px-4 py-2">
          <Calculator className="w-4 h-4 mr-2" />
          Free ROI Calculator
        </Badge>
        <h2 className="text-3xl font-bold">See Your Savings in 30 Seconds</h2>
        <p className="text-lg text-gray-600">
          Calculate exactly how much LaundryIQ will save your business
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-600" />
              Your Current Situation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Number of Machines</Label>
              <div className="px-3">
                <Slider
                  value={machines}
                  onValueChange={setMachines}
                  max={50}
                  min={3}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>3</span>
                  <span className="font-semibold text-blue-600">{machines[0]} machines</span>
                  <span>50+</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Service Calls Per Machine/Year</Label>
              <div className="px-3">
                <Slider
                  value={serviceCalls}
                  onValueChange={setServiceCalls}
                  max={12}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1</span>
                  <span className="font-semibold text-blue-600">{serviceCalls[0]} calls/year</span>
                  <span>12+</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="repair-cost" className="text-sm font-medium">
                Average Repair Cost
              </Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="repair-cost"
                  value={avgRepairCost}
                  onChange={(e) => setAvgRepairCost(e.target.value)}
                  placeholder="450"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Downtime Days Per Breakdown</Label>
              <div className="px-3">
                <Slider
                  value={downtime}
                  onValueChange={setDowntime}
                  max={7}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 day</span>
                  <span className="font-semibold text-blue-600">{downtime[0]} days</span>
                  <span>7+ days</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="border-green-200 bg-green-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Your LaundryIQ Savings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-lg border">
                <div className="text-2xl font-bold text-red-600">${monthlyServiceCosts.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Monthly Service Costs</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border">
                <div className="text-2xl font-bold text-red-600">${downtimeRevenueLoss.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Downtime Revenue Loss</div>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="text-center space-y-2">
                <div className="text-sm text-gray-600">Total Monthly Waste</div>
                <div className="text-3xl font-bold text-red-600">${totalMonthlyCost.toLocaleString()}</div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-sm text-blue-600 mb-1">LaundryIQ Cost</div>
              <div className="text-xl font-bold text-blue-600">${laundryIQCost}/month</div>
            </div>

            <div className="bg-green-100 p-6 rounded-lg text-center space-y-3">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-700">Your Monthly Savings</span>
              </div>
              <div className="text-4xl font-bold text-green-600">
                ${monthlySavings.toLocaleString()}
              </div>
              <div className="text-green-700">
                <div className="text-lg font-semibold">${annualSavings.toLocaleString()} annually</div>
                <div className="text-sm">{roi.toFixed(0)}% ROI</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="font-semibold text-green-600">94%</div>
                <div className="text-gray-600">Fewer Breakdowns</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-600">2-3 weeks</div>
                <div className="text-gray-600">Early Warning</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-purple-600">24/7</div>
                <div className="text-gray-600">Monitoring</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-amber-600">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">
            You're losing ${(totalMonthlyCost * 12).toLocaleString()} per year to preventable issues
          </span>
        </div>
        
        <div className="space-y-3">
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
            Start 10-Day Free Trial - Save ${monthlySavings.toLocaleString()}/Month
          </Button>
          <div className="text-sm text-gray-600">
            ✓ No credit card required ✓ Full feature access ✓ Cancel anytime
          </div>
        </div>
      </div>
    </div>
  );
}