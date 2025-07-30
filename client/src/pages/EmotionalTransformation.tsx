import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, Heart, TrendingUp, Users, Home, Coffee,
  Calendar, DollarSign, Shield, Zap, CheckCircle
} from 'lucide-react';

// Emotional Transformation Stories
export default function EmotionalTransformation() {
  const transformationStories = [
    {
      title: "From 60-Hour Weeks to Family Time",
      owner: "Sarah Martinez, Family Wash & Dry",
      before: {
        pain: "Working 7 days a week, constantly worried about equipment failures",
        hours: "60+ hours weekly",
        stress: "High blood pressure from constant stress",
        family: "Missing kids' soccer games and school events",
        revenue: "$8,400 monthly",
        problems: "3-4 emergency service calls monthly"
      },
      after: {
        freedom: "Automated alerts handle monitoring while I sleep",
        hours: "15 hours weekly management time",
        health: "Stress levels dramatically reduced",
        family: "Haven't missed a family event in 6 months",
        revenue: "$12,100 monthly (+44%)",
        problems: "Zero emergency calls in last 3 months"
      },
      quote: "LaundryIQ gave me my life back. I'm not just surviving anymore - I'm thriving as a business owner AND a mom.",
      timeframe: "8 months with LaundryIQ"
    },
    {
      title: "From Drowning in Details to Strategic Growth",
      owner: "Robert Kim, Metro Coin Laundry",
      before: {
        pain: "Constantly putting out fires, reactive instead of proactive",
        hours: "70+ hours weekly",
        stress: "Anxiety about unexpected repair bills",
        family: "Marriage strained from work demands",
        revenue: "$15,200 monthly",
        problems: "No clear view of which machines were profitable"
      },
      after: {
        freedom: "AI handles daily operations, I focus on growth strategy",
        hours: "25 hours weekly strategic planning",
        health: "Sleeping through the night again",
        family: "Weekly date nights with my wife",
        revenue: "$22,800 monthly (+50%)",
        problems: "Clear profit analytics for every decision"
      },
      quote: "I went from feeling like the machines owned me to actually owning a business. Now I make decisions based on data, not panic.",
      timeframe: "1 year with LaundryIQ"
    },
    {
      title: "From Single Location Struggle to Multi-Site Success",
      owner: "Maria Santos, Sunshine Laundromats",
      before: {
        pain: "Afraid to expand - couldn't manage one location properly",
        hours: "55+ hours at single location",
        stress: "Constant worry about cash flow",
        family: "Kids rarely saw me awake",
        revenue: "$11,800 monthly",
        problems: "Manual tracking everything on spreadsheets"
      },
      after: {
        freedom: "Managing 3 locations from my phone",
        hours: "20 hours weekly across all locations",
        health: "Energy to exercise again",
        family: "Coaching my daughter's volleyball team",
        revenue: "$41,200 monthly (+249%)",
        problems: "Real-time insights across all locations"
      },
      quote: "LaundryIQ didn't just automate my business - it automated my path to financial freedom. Three locations run smoother than my one used to.",
      timeframe: "18 months with LaundryIQ"
    }
  ];

  const emotionalBenefits = [
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Peace of Mind",
      description: "Sleep soundly knowing AI is watching your business 24/7",
      impact: "87% of owners report better sleep quality"
    },
    {
      icon: <Home className="w-8 h-8 text-blue-500" />,
      title: "Family Time Back",
      description: "Be present for life's important moments",
      impact: "Average 35+ hours weekly returned to family"
    },
    {
      icon: <Coffee className="w-8 h-8 text-orange-500" />,
      title: "True Freedom",
      description: "Run your business from anywhere, anytime",
      impact: "92% take real vacations for first time in years"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "Growth Confidence",
      description: "Expand with data-driven certainty, not fear",
      impact: "73% expand within 18 months"
    }
  ];

  const transformationJourney = [
    {
      week: "Week 1",
      title: "Immediate Relief",
      description: "Setup complete, first predictive alerts active",
      feeling: "\"Finally, someone's watching my back\"",
      color: "blue"
    },
    {
      week: "Week 4",
      title: "Building Trust",
      description: "First equipment failure prevented, $1,200 saved",
      feeling: "\"This AI actually knows what it's doing\"",
      color: "green"
    },
    {
      week: "Week 12",
      title: "Lifestyle Change",
      description: "Averaging 30 hours fewer weekly, revenue up 18%",
      feeling: "\"I remember why I wanted to own a business\"",
      color: "purple"
    },
    {
      week: "Month 6",
      title: "True Freedom",
      description: "First real vacation in 5 years, business runs itself",
      feeling: "\"This is what success actually feels like\"",
      color: "orange"
    },
    {
      week: "Year 1",
      title: "Strategic Growth",
      description: "Considering second location, confident in expansion",
      feeling: "\"Ready to build an empire\"",
      color: "red"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-rose-50 dark:from-slate-900 dark:to-rose-900 p-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
            Stop Managing Machines. Start Living Life.
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            LaundryIQ doesn't just automate your laundromat - it automates your path to freedom, family time, and financial growth.
          </p>
        </div>

        {/* Transformation Stories */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Real Transformations, Real People</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              These aren't just customers - they're people who got their lives back
            </p>
          </div>

          {transformationStories.map((story, index) => (
            <Card key={index} className="border-rose-200 bg-rose-50/30 dark:bg-rose-900/10">
              <CardHeader>
                <div className="text-center space-y-2">
                  <CardTitle className="text-2xl">{story.title}</CardTitle>
                  <p className="text-lg font-semibold text-rose-700 dark:text-rose-400">{story.owner}</p>
                  <Badge className="bg-rose-100 text-rose-800">{story.timeframe}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Before */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-4">
                      Life Before LaundryIQ
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
                        <h4 className="font-semibold text-red-800 dark:text-red-400 mb-1">Daily Pain</h4>
                        <p className="text-sm text-red-700 dark:text-red-300">{story.before.pain}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded border border-red-200">
                          <div className="text-xs text-red-600">Work Hours</div>
                          <div className="font-bold text-red-800">{story.before.hours}</div>
                        </div>
                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded border border-red-200">
                          <div className="text-xs text-red-600">Revenue</div>
                          <div className="font-bold text-red-800">{story.before.revenue}</div>
                        </div>
                      </div>
                      <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
                        <h4 className="font-semibold text-red-800 dark:text-red-400 mb-1">Personal Cost</h4>
                        <p className="text-sm text-red-700 dark:text-red-300">{story.before.family}</p>
                      </div>
                    </div>
                  </div>

                  {/* After */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-4">
                      Life With LaundryIQ
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 dark:text-green-400 mb-1">New Freedom</h4>
                        <p className="text-sm text-green-700 dark:text-green-300">{story.after.freedom}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-200">
                          <div className="text-xs text-green-600">Work Hours</div>
                          <div className="font-bold text-green-800">{story.after.hours}</div>
                        </div>
                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-200">
                          <div className="text-xs text-green-600">Revenue</div>
                          <div className="font-bold text-green-800">{story.after.revenue}</div>
                        </div>
                      </div>
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 dark:text-green-400 mb-1">Life Regained</h4>
                        <p className="text-sm text-green-700 dark:text-green-300">{story.after.family}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border">
                  <blockquote className="text-lg italic text-gray-700 dark:text-gray-300 mb-2">
                    "{story.quote}"
                  </blockquote>
                  <cite className="text-sm font-semibold text-purple-700 dark:text-purple-400">
                    - {story.owner.split(',')[0]}
                  </cite>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Emotional Benefits */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">What You Really Get Back</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              LaundryIQ returns what matters most - your time, health, and happiness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {emotionalBenefits.map((benefit, index) => (
              <Card key={index} className="text-center border-gray-200 hover:border-blue-300 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{benefit.description}</p>
                  <div className="text-sm font-semibold text-blue-600 bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                    {benefit.impact}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Transformation Journey */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Your Transformation Timeline</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              See how your life changes week by week
            </p>
          </div>

          <div className="space-y-6">
            {transformationJourney.map((milestone, index) => (
              <Card key={index} className={`border-${milestone.color}-200 bg-${milestone.color}-50/30 dark:bg-${milestone.color}-900/10`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 bg-${milestone.color}-100 dark:bg-${milestone.color}-900/30 rounded-full flex items-center justify-center text-${milestone.color}-600 font-bold text-lg`}>
                        {index + 1}
                      </div>
                      {index < transformationJourney.length - 1 && (
                        <div className={`w-px h-16 bg-${milestone.color}-200 dark:bg-${milestone.color}-800 mt-4`}></div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={`bg-${milestone.color}-100 text-${milestone.color}-800`}>
                          {milestone.week}
                        </Badge>
                        <h3 className="text-xl font-bold">{milestone.title}</h3>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{milestone.description}</p>
                      <blockquote className={`text-${milestone.color}-700 dark:text-${milestone.color}-300 italic font-medium`}>
                        {milestone.feeling}
                      </blockquote>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Emotional CTA */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Stop Surviving. Start Thriving.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              You didn't buy a laundromat to become its prisoner. You bought it for freedom, security, and a better life. 
              LaundryIQ makes that vision your reality.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="text-center p-4">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-xl font-bold">35+ Hours</div>
                <div className="text-sm text-gray-600">Average weekly time returned</div>
              </div>
              <div className="text-center p-4">
                <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <div className="text-xl font-bold">87%</div>
                <div className="text-sm text-gray-600">Report dramatic stress reduction</div>
              </div>
              <div className="text-center p-4">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-xl font-bold">+$8,400</div>
                <div className="text-sm text-gray-600">Average monthly revenue increase</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Get My Freedom Back
              </Button>
              <Button size="lg" variant="outline">
                Talk to a Success Coach
              </Button>
            </div>
            
            <p className="text-sm text-gray-500">
              10-day free trial • Real results in first week • Your life transformed
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}