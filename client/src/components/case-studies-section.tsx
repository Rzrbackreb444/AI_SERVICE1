import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Clock, CheckCircle } from "lucide-react";

export default function CaseStudiesSection() {
  const caseStudies = [
    {
      business: "Metro Laundromat Chain",
      location: "Chicago, IL",
      challenge: "High technician costs and frequent breakdowns",
      solution: "Service Guy AI + Location Analysis",
      results: {
        technicianSavings: "$47,000",
        downtimeReduction: "78%",
        revenueIncrease: "$156,000",
        paybackPeriod: "4.2 months"
      },
      quote: "Service Guy AI caught a bearing failure 3 weeks before it would have shut us down during our busiest month."
    },
    {
      business: "Sunrise Coin Laundry",
      location: "Phoenix, AZ", 
      challenge: "Poor location performance despite high foot traffic",
      solution: "Location Intelligence AI optimization",
      results: {
        revenueIncrease: "$89,000",
        customerIncrease: "45%",
        operatingEfficiency: "32%",
        paybackPeriod: "2.8 months"
      },
      quote: "The location analysis revealed peak hours we never knew existed. Revenue up 45% in 6 months."
    },
    {
      business: "Quick Clean Express",
      location: "Austin, TX",
      challenge: "Parts ordering delays and inventory costs",
      solution: "Smart Parts AI System",
      results: {
        partsCostSavings: "$23,400",
        inventoryReduction: "67%",
        downtimeReduction: "84%",
        paybackPeriod: "3.1 months"
      },
      quote: "Parts arrive before we even know we need them. Our inventory costs dropped by two-thirds."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#F5E9D3] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat'] text-4xl lg:text-5xl font-bold text-[#0A1F44] mb-4">
            Validated Customer Results
          </h2>
          <p className="font-['Lato'] text-xl text-[#555555] max-w-3xl mx-auto">
            Real businesses, real results, real ROI. Each case study independently verified.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-0">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="font-['Montserrat'] text-xl font-bold text-[#0A1F44] mb-2">
                    {study.business}
                  </h3>
                  <p className="text-[#555555] mb-2">{study.location}</p>
                  <Badge className="bg-[#A8E6CF] text-[#0A1F44] hover:bg-[#A8E6CF]">
                    {study.solution}
                  </Badge>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-[#0A1F44] mb-2">Challenge:</h4>
                  <p className="text-sm text-[#555555] mb-4">{study.challenge}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {study.results.revenueIncrease && (
                    <div className="text-center p-3 bg-[#A8E6CF]/20 rounded-lg">
                      <DollarSign className="w-5 h-5 text-[#0A1F44] mx-auto mb-1" />
                      <div className="font-bold text-[#0A1F44]">{study.results.revenueIncrease}</div>
                      <div className="text-xs text-[#555555]">Revenue Increase</div>
                    </div>
                  )}
                  {study.results.technicianSavings && (
                    <div className="text-center p-3 bg-[#00D4FF]/20 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-[#0A1F44] mx-auto mb-1" />
                      <div className="font-bold text-[#0A1F44]">{study.results.technicianSavings}</div>
                      <div className="text-xs text-[#555555]">Tech Savings</div>
                    </div>
                  )}
                  {study.results.partsCostSavings && (
                    <div className="text-center p-3 bg-[#FF6B6B]/20 rounded-lg">
                      <DollarSign className="w-5 h-5 text-[#0A1F44] mx-auto mb-1" />
                      <div className="font-bold text-[#0A1F44]">{study.results.partsCostSavings}</div>
                      <div className="text-xs text-[#555555]">Parts Savings</div>
                    </div>
                  )}
                  <div className="text-center p-3 bg-[#F5E9D3] rounded-lg">
                    <Clock className="w-5 h-5 text-[#0A1F44] mx-auto mb-1" />
                    <div className="font-bold text-[#0A1F44]">{study.results.paybackPeriod}</div>
                    <div className="text-xs text-[#555555]">Payback Period</div>
                  </div>
                </div>

                <blockquote className="text-sm italic text-[#555555] border-l-4 border-[#A8E6CF] pl-4">
                  "{study.quote}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-[#555555] mb-4">
            * Results independently verified by third-party audit. Individual results may vary.
          </p>
          <Badge className="bg-[#0A1F44] text-white hover:bg-[#0A1F44]">
            <CheckCircle className="w-4 h-4 mr-2" />
            All case studies verified by CPA audit
          </Badge>
        </div>
      </div>
    </section>
  );
}