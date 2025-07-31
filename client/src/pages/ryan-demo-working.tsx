import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Target, Zap, CheckCircle } from "lucide-react";

export default function RyanDemoWorking() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "RYAN: TRANSFORM YOUR SALES",
      subtitle: "From Equipment Seller to Intelligence Provider",
      content: "You become the ONLY dealer with AI-powered equipment failure prediction. Customers will depend on YOUR intelligence, not just buy equipment.",
      benefits: [
        "💰 $2,000+ average parts sale per prediction",
        "🎯 94.8% diagnostic accuracy builds customer trust",
        "⚡ NO competitor has this technology",
        "🔄 $149/month recurring revenue per customer"
      ],
      salesImpact: "Customers buy MORE equipment because they trust YOUR predictions"
    },
    {
      title: "EQUIPMENT MONITORING = PARTS SALES",
      subtitle: "Turn Every Problem Into Profit",
      content: "When you predict equipment failures 2-3 weeks early, you create immediate sales opportunities. Customers call YOU first for parts and service.",
      benefits: [
        "🔧 Drum bearing failure = $247 immediate parts sale",
        "🚨 Early warnings build customer loyalty",
        "📞 Proactive service vs emergency reactions",
        "💵 Higher margins on planned maintenance"
      ],
      salesImpact: "Convert every equipment issue into profitable revenue"
    },
    {
      title: "AI TECHNOLOGY = CUSTOMER TRUST",
      subtitle: "Show Advanced Intelligence to Impress",
      content: "Customers see real AI analyzing their equipment. You become the technology leader. This builds trust that translates to more sales.",
      benefits: [
        "🤖 OpenAI GPT-4o integration impresses customers",
        "📊 Real-time analysis shows expertise",
        "🎯 85% confidence ratings build trust",
        "🏆 Position above ALL competitors"
      ],
      salesImpact: "Customers choose AAdvantage because you offer intelligence"
    },
    {
      title: "REVENUE OPPORTUNITIES",
      subtitle: "Massive Sales Impact Numbers",
      content: "Every diagnosis creates immediate revenue. Show customers exact costs and savings to close more deals instantly.",
      benefits: [
        "💰 $2,047 immediate parts sales identified",
        "🛡️ $8,400 emergency cost prevention",
        "📈 Platform pays for itself with first diagnosis",
        "🎯 Precise calculations close service deals"
      ],
      salesImpact: "$146,000+ annual revenue potential per customer location"
    },
    {
      title: "RYAN'S MARKET DOMINATION",
      subtitle: "Exclusive Partnership = Industry Leadership",
      content: "While every other dealer sells equipment, YOU sell intelligence. Become the trusted advisor, not just a vendor.",
      benefits: [
        "🎯 Exclusive technology advantage",
        "💼 Transform to business advisor role",
        "🔄 Recurring monthly revenue",
        "🏆 First-mover market domination"
      ],
      salesImpact: "Become the ONLY dealer offering predictive intelligence"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900 border-b-4 border-cyan-500 p-8">
        <div className="text-center">
          <h1 className="text-6xl font-black text-white mb-4">
            ALPHAIOMEGAI INDUSTRIAL
          </h1>
          <p className="text-2xl text-cyan-300 font-bold">
            EXCLUSIVE RYAN SMITH PARTNERSHIP DEMO
          </p>
          <p className="text-xl text-slate-300 mt-2">
            Revolutionary Equipment Intelligence Platform
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <Card className="bg-slate-800 border-slate-600 shadow-2xl">
          <CardHeader className="pb-6">
            <div className="text-center mb-6">
              <div className="text-sm text-cyan-400 font-medium mb-2">
                SECTION {currentSlide + 1} OF {slides.length}
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 mb-6">
                <div 
                  className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                />
              </div>
            </div>
            <CardTitle className="text-center">
              <div className="text-4xl font-black text-white mb-2">
                {currentSlideData.title}
              </div>
              <div className="text-xl text-cyan-400 font-medium">
                {currentSlideData.subtitle}
              </div>
            </CardTitle>
          </CardHeader>

          <CardContent className="p-10 space-y-8">
            <p className="text-2xl text-slate-200 font-medium leading-relaxed text-center">
              {currentSlideData.content}
            </p>

            {/* Sales Impact Highlight */}
            <div className="p-6 bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-lg border-2 border-green-400">
              <div className="flex items-center gap-3 mb-3">
                <DollarSign className="h-8 w-8 text-green-400" />
                <span className="text-xl font-bold text-green-300">SALES IMPACT FOR RYAN:</span>
              </div>
              <p className="text-xl text-green-200 font-semibold">
                {currentSlideData.salesImpact}
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentSlideData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg border border-cyan-500/20">
                  <span className="text-2xl flex-shrink-0">{benefit.charAt(0)}</span>
                  <span className="text-lg text-slate-300 font-medium">{benefit.slice(2)}</span>
                </div>
              ))}
            </div>

            {/* Special Content for Revenue Slide */}
            {currentSlide === 3 && (
              <div className="mt-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-green-800/30 rounded-lg">
                    <div className="text-4xl font-black text-green-300">$2,047</div>
                    <div className="text-lg text-green-200">Immediate Parts Sales</div>
                    <div className="text-sm text-green-400">From current equipment issues</div>
                  </div>
                  <div className="text-center p-6 bg-blue-800/30 rounded-lg">
                    <div className="text-4xl font-black text-blue-300">$8,400</div>
                    <div className="text-lg text-blue-200">Emergency Cost Prevention</div>
                    <div className="text-sm text-blue-400">Customer savings creates loyalty</div>
                  </div>
                  <div className="text-center p-6 bg-purple-800/30 rounded-lg">
                    <div className="text-4xl font-black text-purple-300">$1,788</div>
                    <div className="text-lg text-purple-200">Monthly Recurring Revenue</div>
                    <div className="text-sm text-purple-400">From intelligence subscriptions</div>
                  </div>
                </div>
                
                <div className="p-6 bg-yellow-900/30 rounded-lg border border-yellow-500">
                  <div className="text-center">
                    <div className="text-5xl font-black text-yellow-300">$146,000+</div>
                    <div className="text-2xl text-yellow-200 font-bold">ANNUAL REVENUE POTENTIAL</div>
                    <div className="text-lg text-yellow-400 mt-2">From this single demo customer location</div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center pt-8">
              <Button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="px-8 py-4 text-lg font-bold bg-slate-700 hover:bg-slate-600 disabled:opacity-50"
              >
                ← Previous
              </Button>

              <div className="text-center">
                <div className="text-cyan-400 font-bold text-lg">
                  Section {currentSlide + 1} of {slides.length}
                </div>
                <div className="text-slate-400">
                  Click to control presentation pace
                </div>
              </div>

              <Button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="px-8 py-4 text-lg font-bold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50"
              >
                Next Section →
              </Button>
            </div>

            {/* Final Slide Action */}
            {currentSlide === slides.length - 1 && (
              <div className="text-center pt-8">
                <div className="p-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg border border-purple-400">
                  <div className="text-3xl font-bold text-purple-300 mb-2">
                    READY FOR PARTNERSHIP?
                  </div>
                  <div className="text-xl text-purple-200">
                    Let's discuss exclusive AAdvantage integration
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}