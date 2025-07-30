import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Clock, DollarSign, Users, Zap } from 'lucide-react';

// Before/After Transformation Stories
export default function TransformationStory() {
  const beforeAfter = {
    before: {
      title: "Before LaundryIQ: The Daily Grind",
      scenarios: [
        {
          time: "6:00 AM",
          task: "Drive to store to check on overnight issues",
          stress: "high",
          icon: <XCircle className="w-4 h-4 text-red-500" />
        },
        {
          time: "7:30 AM", 
          task: "Manually count coins, check detergent levels",
          stress: "medium",
          icon: <XCircle className="w-4 h-4 text-red-500" />
        },
        {
          time: "10:00 AM",
          task: "Customer calls - Washer #7 eating quarters",
          stress: "high", 
          icon: <XCircle className="w-4 h-4 text-red-500" />
        },
        {
          time: "11:30 AM",
          task: "Rush to store, lose $300 revenue during downtime",
          stress: "critical",
          icon: <XCircle className="w-4 h-4 text-red-500" />
        },
        {
          time: "2:00 PM",
          task: "Service tech says belt was loose for weeks",
          stress: "high",
          icon: <XCircle className="w-4 h-4 text-red-500" />
        },
        {
          time: "6:00 PM",
          task: "Update spreadsheets, wonder what else is breaking",
          stress: "medium",
          icon: <XCircle className="w-4 h-4 text-red-500" />
        }
      ],
      costs: {
        emergency_repair: 850,
        lost_revenue: 300,
        gas_trips: 45,
        stress_level: "Maximum",
        time_wasted: "8 hours"
      }
    },
    after: {
      title: "After LaundryIQ: Freedom & Control",
      scenarios: [
        {
          time: "6:00 AM",
          task: "Check WhatsApp - All systems green ✅",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        },
        {
          time: "7:30 AM",
          task: "AI morning report: +12% revenue, peak at 2 PM",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        },
        {
          time: "10:00 AM",
          task: "AI alert: 'Washer #7 belt tension declining, schedule service'",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        },
        {
          time: "11:30 AM",
          task: "Schedule preventive service for next week",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        },
        {
          time: "2:00 PM",
          task: "Continue family time, machines run themselves",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        },
        {
          time: "6:00 PM",
          task: "Review AI insights: 'Adjust dryer pricing for 18% boost'",
          stress: "none",
          icon: <CheckCircle className="w-4 h-4 text-green-500" />
        }
      ],
      costs: {
        preventive_service: 120,
        lost_revenue: 0,
        gas_trips: 0,
        stress_level: "Minimal",
        time_gained: "7 hours with family"
      }
    }
  };

  const painPoints = [
    {
      problem: "Constantly worried about what's breaking next",
      solution: "92% accurate AI diagnostics predict issues weeks ahead",
      savings: "$3,200 annual maintenance savings"
    },
    {
      problem: "Juggling machines, schedules, and spreadsheets daily",
      solution: "Complete automation handles operations 24/7",
      savings: "7+ hours weekly time savings"
    },
    {
      problem: "Emergency repairs killing profit margins",
      solution: "Predictive maintenance prevents 89% of emergency calls",
      savings: "$4,750 prevented emergency costs"
    },
    {
      problem: "Never knowing if pricing is optimized",
      solution: "AI dynamic pricing based on demand patterns",
      savings: "18% average revenue increase"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
            Tired of Juggling Machines, Schedules, and Spreadsheets?
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            <strong>LaundryIQ automates the chaos.</strong> Built by people who've lived the grind — now we automate it.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Badge className="bg-red-100 text-red-800 px-4 py-2 text-lg">Before: Daily Stress</Badge>
            <Zap className="w-6 h-6 text-yellow-500" />
            <Badge className="bg-green-100 text-green-800 px-4 py-2 text-lg">After: Peace of Mind</Badge>
          </div>
        </div>

        {/* Before/After Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Before */}
          <Card className="border-red-200 bg-red-50/30 dark:bg-red-900/10">
            <CardHeader>
              <CardTitle className="text-xl text-red-700 dark:text-red-400">
                {beforeAfter.before.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {beforeAfter.before.scenarios.map((scenario, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-red-100">
                  <div className="flex items-center gap-2 min-w-fit">
                    {scenario.icon}
                    <span className="text-sm font-medium text-gray-600">{scenario.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{scenario.task}</p>
                </div>
              ))}
              
              <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/20 rounded-lg">
                <h4 className="font-semibold text-red-800 dark:text-red-400 mb-3">Daily Cost of Chaos</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>Emergency Repair: <span className="font-bold text-red-600">${beforeAfter.before.costs.emergency_repair}</span></div>
                  <div>Lost Revenue: <span className="font-bold text-red-600">${beforeAfter.before.costs.lost_revenue}</span></div>
                  <div>Gas/Travel: <span className="font-bold text-red-600">${beforeAfter.before.costs.gas_trips}</span></div>
                  <div>Time Wasted: <span className="font-bold text-red-600">{beforeAfter.before.costs.time_wasted}</span></div>
                </div>
                <div className="mt-2 pt-2 border-t border-red-200">
                  <span className="text-sm">Stress Level: </span>
                  <span className="font-bold text-red-600">{beforeAfter.before.costs.stress_level}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* After */}
          <Card className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
            <CardHeader>
              <CardTitle className="text-xl text-green-700 dark:text-green-400">
                {beforeAfter.after.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {beforeAfter.after.scenarios.map((scenario, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2 min-w-fit">
                    {scenario.icon}
                    <span className="text-sm font-medium text-gray-600">{scenario.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{scenario.task}</p>
                </div>
              ))}
              
              <div className="mt-6 p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-400 mb-3">Daily Peace of Mind</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>Preventive Service: <span className="font-bold text-green-600">${beforeAfter.after.costs.preventive_service}</span></div>
                  <div>Lost Revenue: <span className="font-bold text-green-600">${beforeAfter.after.costs.lost_revenue}</span></div>
                  <div>Travel Needed: <span className="font-bold text-green-600">${beforeAfter.after.costs.gas_trips}</span></div>
                  <div>Family Time: <span className="font-bold text-green-600">{beforeAfter.after.costs.time_gained}</span></div>
                </div>
                <div className="mt-2 pt-2 border-t border-green-200">
                  <span className="text-sm">Stress Level: </span>
                  <span className="font-bold text-green-600">{beforeAfter.after.costs.stress_level}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pain Point Solutions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Built for Laundromat Owners. Engineered for Scale. Designed to Think Ahead.</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {painPoints.map((point, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border border-gray-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-red-700 mb-1">The Problem</h4>
                    <p className="text-sm text-gray-600">{point.problem}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-green-700 mb-1">LaundryIQ Solution</h4>
                    <p className="text-sm text-gray-600">{point.solution}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-blue-700 mb-1">Your Savings</h4>
                    <p className="text-sm font-bold text-blue-600">{point.savings}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Emotional Resonance CTA */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              LaundryIQ Doesn't Just Run Your Store.<br />
              <span className="text-blue-600">It Gives You Your Time Back.</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="flex flex-col items-center gap-3">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/40 rounded-full">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold">7+ Hours Weekly</h3>
                <p className="text-sm text-gray-600">Back with your family</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="p-4 bg-green-100 dark:bg-green-900/40 rounded-full">
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold">$8,000+ Annual</h3>
                <p className="text-sm text-gray-600">Savings from automation</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/40 rounded-full">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold">Peace of Mind</h3>
                <p className="text-sm text-gray-600">Built by owners, for owners</p>
              </div>
            </div>

            <div className="pt-6">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Experience the Transformation - Start Free Trial
              </Button>
              <p className="text-sm text-gray-600 mt-3">
                10-day free trial • No credit card required • Cancel anytime
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Authority Statement */}
        <Card className="bg-gradient-to-r from-gray-900 to-blue-900 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              "After 30+ years in the industry, we've automated the grind so you don't have to live it."
            </h2>
            <p className="text-blue-200 text-lg">
              - The LaundryIQ Team (Built by laundromat owners, for laundromat owners)
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}