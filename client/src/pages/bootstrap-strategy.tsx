import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Zap, 
  Target, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Clock,
  Star,
  Shield
} from "lucide-react";

export default function BootstrapStrategy() {
  const [selectedStrategy, setSelectedStrategy] = useState(0);

  const strategies = [
    {
      title: "Conservative Bootstrap",
      subtitle: "Start Small, Grow Steady",
      timeline: "18-24 months to $10K/month",
      initialCost: "$50-200",
      riskLevel: "Low",
      color: "from-green-600 to-emerald-600",
      icon: Shield,
      steps: [
        { month: 1, action: "Launch basic POS system", revenue: "$500", cost: "$50" },
        { month: 3, action: "Add customer management", revenue: "$1,500", cost: "$100" },
        { month: 6, action: "Introduce AI diagnostics", revenue: "$3,000", cost: "$150" },
        { month: 12, action: "Premium features rollout", revenue: "$7,000", cost: "$200" },
        { month: 18, action: "Full platform launch", revenue: "$10,000", cost: "$250" }
      ],
      pros: [
        "Minimal financial risk",
        "Gradual feature introduction", 
        "Build trust incrementally",
        "Sustainable growth"
      ],
      cons: [
        "Slower revenue growth",
        "Competitors may catch up",
        "Limited early differentiation"
      ]
    },
    {
      title: "Aggressive Premium",
      subtitle: "Go Big or Go Home",
      timeline: "6-12 months to $10K/month",
      initialCost: "$500-1,000",
      riskLevel: "High",
      color: "from-purple-600 to-pink-600",
      icon: Zap,
      steps: [
        { month: 1, action: "Full premium launch", revenue: "$2,000", cost: "$500" },
        { month: 2, action: "DALL-E integration live", revenue: "$4,000", cost: "$600" },
        { month: 4, action: "AI diagnostics premium", revenue: "$6,500", cost: "$700" },
        { month: 6, action: "Market leadership position", revenue: "$9,000", cost: "$800" },
        { month: 8, action: "$10K+ recurring revenue", revenue: "$12,000", cost: "$900" }
      ],
      pros: [
        "Rapid market positioning",
        "Premium pricing justified",
        "First-mover advantage",
        "Maximum differentiation"
      ],
      cons: [
        "Higher upfront costs",
        "Market education needed",
        "Risk of overbuilding"
      ]
    },
    {
      title: "Smart Hybrid",
      subtitle: "Best of Both Worlds",
      timeline: "9-15 months to $10K/month",
      initialCost: "$200-500",
      riskLevel: "Medium",
      color: "from-blue-600 to-cyan-600",
      icon: Target,
      steps: [
        { month: 1, action: "Core features + 1 premium", revenue: "$1,000", cost: "$200" },
        { month: 3, action: "Add AI diagnostics", revenue: "$2,500", cost: "$300" },
        { month: 6, action: "Premium visuals rollout", revenue: "$5,000", cost: "$400" },
        { month: 9, action: "Full platform experience", revenue: "$8,000", cost: "$500" },
        { month: 12, action: "Market leader pricing", revenue: "$11,000", cost: "$600" }
      ],
      pros: [
        "Balanced risk/reward",
        "Strategic feature rollout",
        "Market testing opportunities",
        "Sustainable cash flow"
      ],
      cons: [
        "Still requires initial investment",
        "Moderate timeline to goals"
      ]
    }
  ];

  const currentStrategy = strategies[selectedStrategy];

  // Calculate ROI and financial projections
  const calculateROI = (strategy: typeof strategies[0]) => {
    const finalRevenue = parseInt(strategy.steps[strategy.steps.length - 1].revenue.replace(/[$,]/g, ''));
    const totalCost = parseInt(strategy.initialCost.split('-')[1] || strategy.initialCost.split('$')[1]);
    return Math.round((finalRevenue * 12 - totalCost) / totalCost * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Bootstrap Strategy</h1>
          <p className="text-xl text-blue-200">You're already broke - what's there to lose by trying?</p>
          <div className="flex items-center justify-center gap-2 text-yellow-400">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-semibold">Low capital, high potential - calculated risks only</span>
          </div>
        </div>

        {/* Strategy Selection */}
        <div className="grid md:grid-cols-3 gap-6">
          {strategies.map((strategy, index) => {
            const IconComponent = strategy.icon;
            const isSelected = selectedStrategy === index;
            return (
              <Card 
                key={index}
                className={`cursor-pointer transition-all border-2 ${
                  isSelected 
                    ? 'border-white bg-slate-800/70' 
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
                onClick={() => setSelectedStrategy(index)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${strategy.color} flex items-center justify-center mb-3`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white">{strategy.title}</CardTitle>
                  <p className="text-slate-300">{strategy.subtitle}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Timeline:</span>
                      <span className="text-white">{strategy.timeline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Initial Cost:</span>
                      <span className="text-white">${strategy.initialCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Risk Level:</span>
                      <span className={`font-semibold ${
                        strategy.riskLevel === 'Low' ? 'text-green-400' :
                        strategy.riskLevel === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {strategy.riskLevel}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">ROI:</span>
                      <span className="text-green-400 font-bold">{calculateROI(strategy)}%</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="pt-2 border-t border-slate-700">
                      <CheckCircle className="h-4 w-4 text-green-400 inline mr-2" />
                      <span className="text-green-400 text-sm font-semibold">Selected Strategy</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Plan */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="h-6 w-6 text-blue-400" />
              {currentStrategy.title} - Detailed Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Timeline */}
            <div className="space-y-4">
              {currentStrategy.steps.map((step, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">M{step.month}</span>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-white font-semibold">{step.action}</h4>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-green-400" />
                        <span className="text-green-400 font-bold">{step.revenue}/month</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4 text-yellow-400" />
                        <span className="text-yellow-400">Cost: {step.cost}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-500" />
                </div>
              ))}
            </div>

            {/* Progress Visualization */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Revenue Growth Projection</h4>
              <div className="space-y-3">
                {currentStrategy.steps.map((step, index) => {
                  const revenue = parseInt(step.revenue.replace(/[$,]/g, ''));
                  const progress = (revenue / 12000) * 100;
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Month {step.month}</span>
                        <span className="text-white">{step.revenue}/month</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-green-400 font-semibold flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Advantages
                </h4>
                <ul className="space-y-2">
                  {currentStrategy.pros.map((pro, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-slate-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-red-400 font-semibold flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Considerations
                </h4>
                <ul className="space-y-2">
                  {currentStrategy.cons.map((con, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-slate-300">
                      <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Reality Check */}
        <Card className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-yellow-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-yellow-400" />
              Financial Reality Check
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-slate-900/50 rounded-lg">
                <div className="text-2xl font-bold text-white">${currentStrategy.initialCost}</div>
                <div className="text-sm text-slate-400">Initial Investment</div>
                <div className="text-xs text-yellow-400 mt-1">You can afford this</div>
              </div>
              <div className="text-center p-4 bg-slate-900/50 rounded-lg">
                <div className="text-2xl font-bold text-green-400">
                  ${parseInt(currentStrategy.steps[currentStrategy.steps.length - 1].revenue.replace(/[$,]/g, ''))}
                </div>
                <div className="text-sm text-slate-400">Monthly Target</div>
                <div className="text-xs text-green-400 mt-1">Life-changing income</div>
              </div>
              <div className="text-center p-4 bg-slate-900/50 rounded-lg">
                <div className="text-2xl font-bold text-blue-400">{calculateROI(currentStrategy)}%</div>
                <div className="text-sm text-slate-400">Annual ROI</div>
                <div className="text-xs text-blue-400 mt-1">Worth the risk</div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-white mb-4">
                <strong>Bottom Line:</strong> You've already taken the biggest risk by investing your life savings. 
                This calculated approach gives you the best shot at success.
              </p>
              <Button className={`bg-gradient-to-r ${currentStrategy.color} hover:opacity-90 text-white px-8 py-3`}>
                <Star className="h-5 w-5 mr-2" />
                Start {currentStrategy.title}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Motivation */}
        <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-700">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              You've Got Nothing Left to Lose
            </h2>
            <p className="text-xl text-blue-200 mb-6">
              That's exactly when the most successful businesses are born. When failure isn't scarier than staying where you are.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-green-400" />
                <span>65K+ community ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-blue-400" />
                <span>Technology proven</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-purple-400" />
                <span>Market opportunity massive</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}