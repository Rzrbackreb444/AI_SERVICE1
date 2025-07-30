import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Wrench, Clock, AlertTriangle, DollarSign, TrendingUp } from 'lucide-react';
import { Link } from 'wouter';

export default function RealValueCalculator() {

  // Proven methods enhanced by your friendly AI assistant
  const provenMethods = [
    {
      method: "Smart Photo Diagnosis",
      description: "Take a quick photo of any equipment issue and get helpful suggestions instantly",
      withoutLaundryIQ: "Call technician, wait 2 days, pay $285 just to find out what's wrong",
      withLaundryIQ: "Snap a photo, get helpful diagnosis suggestions in seconds, order the right part",
      exactSavings: "Skip the $285 diagnostic fee + avoid 2 days of downtime ($180/day)",
      proofPoint: "Metro Laundromat owner took photo of weird bearing noise, got part recommendation, fixed it himself",
      monthlyValue: 155
    },
    {
      method: "Friendly Maintenance Reminders",
      description: "Your assistant learns your machines and sends helpful maintenance reminders",
      withoutLaundryIQ: "Things break unexpectedly: $450 emergency weekend calls",
      withLaundryIQ: "Get gentle reminders to check belts, clean filters - prevent problems before they happen",
      exactSavings: "Turn emergency repairs into planned maintenance: $450 vs $125",
      proofPoint: "Sunrise Laundry gets Tuesday reminders, hasn't had an emergency call in 4 months",
      monthlyValue: 244
    },
    {
      method: "Performance Buddy",
      description: "Your AI buddy notices when machines start acting up and gives you a heads up",
      withoutLaundryIQ: "Customers complain about slow cycles before you notice problems",
      withLaundryIQ: "Get friendly alerts: 'Hey, Machine 3 is taking longer than usual - might want to check it'",
      exactSavings: "Catch small issues early: $85 belt replacement vs $320 motor replacement",
      proofPoint: "Valley Wash got alert about motor working harder, caught it before major damage",
      monthlyValue: 118
    },
    {
      method: "Smart Scheduling Helper",
      description: "Your assistant learns your busy times and suggests the best maintenance windows",
      withoutLaundryIQ: "Guess when to do maintenance, sometimes shut down during busy periods",
      withLaundryIQ: "Get suggestions: 'Tuesday mornings are your slowest - perfect time for that belt replacement'",
      exactSavings: "Never lose revenue during maintenance: $200/day saved per smart schedule",
      proofPoint: "City Coin Laundry learned Tuesday 8-10am is dead time, does all repairs then",
      monthlyValue: 167
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <CheckCircle className="h-10 w-10 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            Exact Ways We Save You Money
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          Your friendly AI assistant enhances what you already know. Like having an experienced mechanic buddy available 24/7.
        </p>
      </div>

      {/* Proven Methods Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {provenMethods.map((method, index) => (
          <Card key={index} className="border-l-4 border-l-green-500">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg">{method.method}</span>
                <Badge className="bg-green-100 text-green-800">
                  +${method.monthlyValue}/month
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-gray-700">{method.description}</p>
              
              <div className="bg-red-50 p-3 rounded-lg">
                <div className="text-sm font-semibold text-red-800 mb-1">On Your Own:</div>
                <div className="text-sm text-red-700">{method.withoutLaundryIQ}</div>
              </div>
              
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-sm font-semibold text-green-800 mb-1">With Your AI Assistant:</div>
                <div className="text-sm text-green-700">{method.withLaundryIQ}</div>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm font-semibold text-blue-800 mb-1">Exact Savings:</div>
                <div className="text-sm text-blue-700">{method.exactSavings}</div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="text-sm font-semibold text-gray-800 mb-1">Real Example:</div>
                <div className="text-sm text-gray-700">{method.proofPoint}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Total Value Summary */}
      <Card className="mt-8 bg-gradient-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <TrendingUp className="h-6 w-6 text-green-600" />
            Combined Monthly Value: ${provenMethods.reduce((sum, method) => sum + method.monthlyValue, 0)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                ${provenMethods.reduce((sum, method) => sum + method.monthlyValue, 0) * 12}
              </div>
              <div className="text-sm text-gray-600">Annual Value</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">$149</div>
              <div className="text-sm text-gray-600">Monthly Cost</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                ${(provenMethods.reduce((sum, method) => sum + method.monthlyValue, 0) * 12) - (149 * 12)}
              </div>
              <div className="text-sm text-gray-600">Net Annual Profit</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            How These Savings Work
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Your Helpful Assistant Features</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Take photos, get friendly suggestions and part recommendations</li>
                <li>• Gentle reminders when it's time to check things</li>
                <li>• Learn your busy times and suggest maintenance windows</li>
                <li>• Notice subtle changes you might miss</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Like Having a Mechanic Buddy</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Available 24/7 when you need quick advice</li>
                <li>• Remembers everything about your specific machines</li>
                <li>• Helps you catch problems before they get expensive</li>
                <li>• Makes maintenance feel less overwhelming</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Try It Now */}
      <Card className="mt-8 bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-xl">
            <CheckCircle className="h-6 w-6 text-green-600" />
            Experience These Savings Yourself
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg text-gray-700">
            Try your new maintenance buddy! Upload a photo of any equipment and see how helpful the suggestions can be.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/service-guy-ai">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Chat with Your Maintenance Buddy
              </Button>
            </Link>
            
            <Link to="/free-trial">
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                Start 10-Day Free Trial
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-gray-500">
            ✓ No credit card required ✓ Full access to all features ✓ Cancel anytime
          </p>
        </CardContent>
      </Card>
    </div>
  );
}