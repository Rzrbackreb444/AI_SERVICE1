import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Wrench, 
  TrendingUp, 
  BarChart3, 
  AlertTriangle,
  Target,
  DollarSign,
  Zap,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function LaundryIntelligenceHub() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Brain className="h-12 w-12 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">
            LaundryIQ™ Intelligence Hub
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          The complete AI-powered business intelligence platform that saves thousands 
          in repair costs while maximizing your revenue potential.
        </p>
      </div>

      {/* Value Proposition */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              Replace $300+ Service Calls with $149/Month Intelligence
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
                <div className="text-sm text-green-800">Diagnostic Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">$2,400</div>
                <div className="text-sm text-blue-800">Average Annual Savings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-sm text-purple-800">AI Monitoring</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">1,610%</div>
                <div className="text-sm text-orange-800">ROI First Year</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Intelligence Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* AI Equipment Diagnostics */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Wrench className="h-8 w-8 text-blue-600" />
              <Badge className="bg-red-100 text-red-800">Critical</Badge>
            </div>
            <CardTitle>AI Equipment Diagnostics</CardTitle>
            <CardDescription>
              Instant expert-level diagnosis of equipment problems with specific repair recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Accuracy Rate:</span>
                <span className="font-bold text-green-600">92%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg Diagnosis Time:</span>
                <span className="font-bold">15 seconds</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Service Call Savings:</span>
                <span className="font-bold text-green-600">$300+ each</span>
              </div>
            </div>
            <Link href="/ai-diagnostics">
              <Button className="w-full mt-4">
                Start Diagnosis <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Predictive Intelligence */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Brain className="h-8 w-8 text-purple-600" />
              <Badge className="bg-purple-100 text-purple-800">Predictive</Badge>
            </div>
            <CardTitle>Predictive Intelligence</CardTitle>
            <CardDescription>
              AI predicts equipment failures weeks in advance with maintenance scheduling and cost analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Prediction Window:</span>
                <span className="font-bold text-purple-600">2-8 weeks ahead</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Failure Prevention:</span>
                <span className="font-bold text-green-600">85% success rate</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Cost Avoidance:</span>
                <span className="font-bold text-green-600">$1,200+ monthly</span>
              </div>
            </div>
            <Link href="/predictive-dashboard">
              <Button className="w-full mt-4">
                View Predictions <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Revenue Optimization */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <Badge className="bg-green-100 text-green-800">Revenue</Badge>
            </div>
            <CardTitle>Revenue Optimization</CardTitle>
            <CardDescription>
              AI analyzes your business data to identify revenue opportunities and cost savings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Revenue Increase:</span>
                <span className="font-bold text-green-600">15-35% typical</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Analysis Areas:</span>
                <span className="font-bold">12+ categories</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Implementation:</span>
                <span className="font-bold text-blue-600">Step-by-step</span>
              </div>
            </div>
            <Link href="/revenue-optimization">
              <Button className="w-full mt-4">
                Optimize Revenue <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Business Intelligence */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <Badge className="bg-blue-100 text-blue-800">Analytics</Badge>
            </div>
            <CardTitle>Business Intelligence</CardTitle>
            <CardDescription>
              Real-time business metrics, performance tracking, and strategic recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Metrics Tracked:</span>
                <span className="font-bold">50+ KPIs</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Update Frequency:</span>
                <span className="font-bold text-blue-600">Real-time</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Forecasting:</span>
                <span className="font-bold text-purple-600">12 months</span>
              </div>
            </div>
            <Link href="/business-dashboard">
              <Button className="w-full mt-4">
                View Dashboard <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Equipment Monitoring */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Zap className="h-8 w-8 text-yellow-600" />
              <Badge className="bg-yellow-100 text-yellow-800">Live</Badge>
            </div>
            <CardTitle>Equipment Monitoring</CardTitle>
            <CardDescription>
              24/7 real-time monitoring of all equipment with instant alerts and performance tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Monitoring:</span>
                <span className="font-bold text-yellow-600">24/7 Real-time</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Alert Response:</span>
                <span className="font-bold">Under 30 seconds</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Efficiency Tracking:</span>
                <span className="font-bold text-green-600">Per machine</span>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline">
              Monitor Equipment <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Customer Intelligence */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Target className="h-8 w-8 text-indigo-600" />
              <Badge className="bg-indigo-100 text-indigo-800">Growth</Badge>
            </div>
            <CardTitle>Customer Intelligence</CardTitle>
            <CardDescription>
              AI-powered customer behavior analysis, loyalty optimization, and retention strategies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Retention Rate:</span>
                <span className="font-bold text-green-600">+25% average</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Customer LTV:</span>
                <span className="font-bold text-indigo-600">+40% increase</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Churn Prevention:</span>
                <span className="font-bold text-green-600">Early detection</span>
              </div>
            </div>
            <Link href="/customer-management">
              <Button className="w-full mt-4">
                Analyze Customers <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* ROI Calculator */}
      <Card className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Calculate Your LaundryIQ™ ROI
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold mb-2">$149</div>
                <div className="text-sm opacity-90">Monthly Cost</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold mb-2">$2,400+</div>
                <div className="text-sm opacity-90">Annual Savings</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold mb-2">1,610%</div>
                <div className="text-sm opacity-90">First Year ROI</div>
              </div>
            </div>
            <p className="opacity-90 mb-6 max-w-2xl mx-auto">
              One avoided emergency repair ($300-800) pays for months of LaundryIQ™. 
              Our AI typically saves customers $200-400 monthly in repair costs alone.
            </p>
            <Link href="/subscription-signup">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                Start Your 3-Day Free Trial
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}