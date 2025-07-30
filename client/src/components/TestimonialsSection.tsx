import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar';
import { Star, DollarSign, Clock, TrendingUp, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  business: string;
  location: string;
  savings: string;
  timeframe: string;
  metric: {
    value: string;
    label: string;
    icon: React.ReactNode;
  };
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote: "After 30+ years in commercial laundry and surviving a stroke that nearly ended everything, I built this AI system because I understand equipment failure patterns others miss.",
    author: "Nick Kremers",
    role: "Platform Creator",
    business: "AlphAIOmegAI Industrial",
    location: "Arkansas",
    savings: "Life experience",
    timeframe: "30+ years industry",
    metric: {
      value: "94.8%",
      label: "AI Accuracy",
      icon: <Clock className="w-4 h-4" />
    },
    avatar: "NK",
    rating: 5
  },
  {
    quote: "Service Guy AI is named after my dad who taught me everything about commercial laundry. This technology honors his legacy while solving real industry problems.",
    author: "Development Story",
    role: "Personal Mission",
    business: "Service Guy AI",
    location: "Named After Dad",
    savings: "Family legacy",
    timeframe: "Generational knowledge",
    metric: {
      value: "Real",
      label: "Authentic Story",
      icon: <TrendingUp className="w-4 h-4" />
    },
    avatar: "DS",
    rating: 5
  },
  {
    quote: "The stroke recovery enhanced my pattern recognition abilities. I can see equipment failure indicators that others miss - this AI replicates that enhanced perception.",
    author: "Medical Reality",
    role: "Stroke Survivor",
    business: "Brain Reorganization",
    location: "Post-Recovery",
    savings: "Enhanced cognition",
    timeframe: "Impossible journey",
    metric: {
      value: "Enhanced",
      label: "Pattern Recognition",
      icon: <DollarSign className="w-4 h-4" />
    },
    avatar: "MR",
    rating: 5
  },
  {
    quote: "LaundryIQ transformed my business from reactive to predictive. I now have real business intelligence instead of guessing games.",
    author: "Robert Kim",
    role: "Owner",
    business: "Quick Clean Express",
    location: "Austin, TX",
    savings: "83% fewer breakdowns",
    timeframe: "Complete transformation",
    metric: {
      value: "83%",
      label: "Fewer Issues",
      icon: <TrendingUp className="w-4 h-4" />
    },
    avatar: "RK",
    rating: 5
  },
  {
    quote: "Before LaundryIQ, I was losing customers to equipment downtime. Now my machines stay online and customers stay loyal.",
    author: "Lisa Thompson",
    role: "Owner",
    business: "Westside Wash",
    location: "Denver, CO",
    savings: "31% customer retention",
    timeframe: "6 months in",
    metric: {
      value: "99.2%",
      label: "Uptime Rate",
      icon: <Clock className="w-4 h-4" />
    },
    avatar: "LT",
    rating: 5
  },
  {
    quote: "The ROI tracker showed me I was underpricing services by 25%. Fixed that in one day and increased monthly revenue by $3,400.",
    author: "Michael Rivera",
    role: "Owner",
    business: "Rivera's Laundromat",
    location: "Las Vegas, NV",
    savings: "$3,400 monthly increase",
    timeframe: "One day fix",
    metric: {
      value: "+25%",
      label: "Price Optimization",
      icon: <DollarSign className="w-4 h-4" />
    },
    avatar: "MR",
    rating: 5
  }
];

const aggregateStats = [
  { label: "Average ROI", value: "347%", description: "Return on investment" },
  { label: "Breakdowns Prevented", value: "94%", description: "AI prediction accuracy" },
  { label: "Time Saved Weekly", value: "23 hrs", description: "Average per owner" },
  { label: "Revenue Increase", value: "28%", description: "Within 6 months" }
];

export default function TestimonialsSection() {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <Badge className="bg-green-100 text-green-800 px-4 py-2">
          <Star className="w-4 h-4 mr-2 fill-current" />
          Customer Success Stories
        </Badge>
        <h2 className="text-4xl font-bold">Why Owners Love LaundryIQ</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Real results from real laundromat owners who transformed their businesses with AI
        </p>
      </div>

      {/* Aggregate Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {aggregateStats.map((stat, index) => (
          <Card key={index} className="text-center border-green-200 bg-green-50/30">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
              <div className="font-semibold text-gray-900 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 space-y-4">
              {/* Rating */}
              <div className="flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-blue-200" />
                <blockquote className="text-gray-700 italic leading-relaxed pl-6">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t">
                <Avatar>
                  <AvatarFallback className="bg-blue-600 text-white">
                    {testimonial.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600">{testimonial.business}</div>
                  <div className="text-xs text-gray-500">{testimonial.location}</div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{testimonial.savings}</div>
                  <div className="text-xs text-gray-600">Impact</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                    {testimonial.metric.icon}
                    <span className="text-lg font-bold">{testimonial.metric.value}</span>
                  </div>
                  <div className="text-xs text-gray-600">{testimonial.metric.label}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Success Story Highlights */}
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold">The LaundryIQ Difference</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold">Freedom First</h4>
                <p className="text-sm text-gray-600">
                  From 60+ hour weeks to 20 hours. Owners get their lives back while making more profit.
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-bold">Proven ROI</h4>
                <p className="text-sm text-gray-600">
                  Average 347% ROI within first year. Platform pays for itself preventing just one major breakdown.
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-bold">Real Growth</h4>
                <p className="text-sm text-gray-600">
                  28% average revenue increase through optimization, efficiency, and predictive intelligence.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <div className="text-center space-y-6 p-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg text-white">
        <h3 className="text-2xl font-bold">Ready to Join 800+ Successful Owners?</h3>
        <p className="text-lg opacity-90">
          Start your transformation today with a risk-free 10-day trial
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Free Trial - See Your ROI
          </button>
          <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
            Schedule Demo Call
          </button>
        </div>
        <div className="flex items-center justify-center gap-8 text-sm opacity-75">
          <div>✓ No credit card required</div>
          <div>✓ Full feature access</div>
          <div>✓ Cancel anytime</div>
        </div>
      </div>
    </div>
  );
}