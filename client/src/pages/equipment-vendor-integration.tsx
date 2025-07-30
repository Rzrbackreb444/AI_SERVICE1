import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Factory, 
  Brain, 
  DollarSign, 
  TrendingUp,
  Zap,
  Shield,
  Target,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Settings,
  Users
} from "lucide-react";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";

interface EVIMetrics {
  partnersInterested: number;
  revenueProjection: string;
  equipmentUnits: number;
  monthlyRecurring: string;
  marketPenetration: number;
  competitiveAdvantage: string;
}

export default function EquipmentVendorIntegration() {
  const [eviData, setEviData] = useState<EVIMetrics>({
    partnersInterested: 3,
    revenueProjection: "$50M+ in 5 years",
    equipmentUnits: 25000,
    monthlyRecurring: "$1.25M/month potential",
    marketPenetration: 8.5,
    competitiveAdvantage: "Only AI-powered platform available"
  });

  const partnerOpportunities = [
    {
      company: "EVI Industries → Aadvantage (Ryan Smith Gateway)",
      contact: "Ryan Smith (Direct Connection to EVI Parent)",
      marketShare: "MASSIVE: EVI owns multiple distributors nationwide",
      opportunity: "$100M+ EVI CORPORATE PARTNERSHIP",
      status: "Ready to approach - Ryan is gateway to EVI CORPORATE",
      advantage: "EVI parent company controls entire distribution network",
      integration: "CORPORATE EXCLUSIVE: LaundryIQ across ALL EVI subsidiaries",
      revenue: "CORPORATE EXCLUSIVE: $100/month × 80K+ units = $96M+ ARR"
    },
    {
      company: "Continental Girbau",
      contact: "Partnership opportunity",
      marketShare: "12% of commercial laundry equipment", 
      opportunity: "$18M+ EXCLUSIVE PARTNERSHIP",
      status: "Available for exclusive European/Industrial markets",
      advantage: "Exclusive industrial laundry segment rights",
      integration: "EXCLUSIVE: LaundryIQ for Continental's industrial segment",
      revenue: "EXCLUSIVE: $100/month × 15K units = $18M ARR"
    },
    {
      company: "Electrolux Professional",
      contact: "Available for partnership",
      marketShare: "25% of commercial laundry equipment",
      opportunity: "NON-EXCLUSIVE: $12M+ potential", 
      status: "Available at standard rates (no exclusivity)",
      advantage: "Large market share but standard pricing",
      integration: "Standard LaundryIQ integration, higher costs",
      revenue: "Standard: $25/month × 20K units = $6M ARR"
    }
  ];

  const eviAdvantages = [
    {
      category: "AI Capabilities",
      advantages: [
        "Real OpenAI-powered equipment diagnostics",
        "Predictive maintenance 2-3 weeks in advance", 
        "Equipment failure prevention (70% reduction)",
        "Automated optimization recommendations"
      ]
    },
    {
      category: "Business Intelligence", 
      advantages: [
        "Real US Census demographic integration",
        "Location profitability analysis",
        "Customer behavior prediction",
        "Revenue optimization algorithms"
      ]
    },
    {
      category: "Technical Integration",
      advantages: [
        "API-first architecture for easy embedding",
        "Cloud-native for real-time connectivity",
        "IoT sensor integration capabilities", 
        "Enterprise-grade security and reliability"
      ]
    },
    {
      category: "Market Position",
      advantages: [
        "Only comprehensive AI platform in laundromat industry",
        "No competitors have equivalent AI capabilities",
        "Proven technology with real customer value",
        "Ready for immediate equipment integration"
      ]
    }
  ];

  const revenueProjections = [
    {
      year: "Year 1",
      aadvantage: "$2M ARR (4K machines)",
      speedqueen: "$0 (partnership pending)",
      electrolux: "$1M ARR (2K machines)",
      total: "$3M ARR"
    },
    {
      year: "Year 3", 
      aadvantage: "$6M ARR (12K machines)",
      speedqueen: "$8M ARR (16K machines)",
      electrolux: "$4M ARR (8K machines)",
      total: "$18M ARR"
    },
    {
      year: "Year 5",
      aadvantage: "$15M ARR (30K machines)",
      speedqueen: "$20M ARR (40K machines)", 
      electrolux: "$10M ARR (20K machines)",
      total: "$45M ARR"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <IndustrialHeader 
        title="EQUIPMENT VENDOR INTEGRATION (EVI)" 
        subtitle="Billion Dollar Equipment Partnership Strategy"
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Strategic Overview */}
        <IndustrialGrid className="mb-8">
          <IndustrialPanel title="Strategic Overview" className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Factory className="h-8 w-8 text-cyan-400" />
              <div>
                <h2 className="text-2xl font-bold text-cyan-400">BILLION DOLLAR STRATEGY</h2>
                <p className="text-slate-300">Embed LaundryIQ AI directly into commercial equipment</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">{eviData.partnersInterested}</div>
                <div className="text-sm text-slate-400">Partners Ready</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">{eviData.equipmentUnits.toLocaleString()}</div>
                <div className="text-sm text-slate-400">Target Units</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">{eviData.marketPenetration}%</div>
                <div className="text-sm text-slate-400">Market Share Goal</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">$45M</div>
                <div className="text-sm text-slate-400">Year 5 ARR Target</div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4">
              <h3 className="font-bold text-cyan-400 mb-2">THE EVI ADVANTAGE</h3>
              <p className="text-slate-300 text-sm">
                While competitors offer basic POS systems, LaundryIQ provides the ONLY comprehensive AI platform 
                ready for equipment integration. Equipment manufacturers need AI partners NOW as they develop smart 
                equipment - we're perfectly positioned to be THE software layer embedded in every commercial washer and dryer.
              </p>
            </div>
          </IndustrialPanel>

          <IndustrialPanel title="Immediate Opportunity">
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-6 w-6 text-red-400" />
              <h3 className="text-xl font-bold text-red-400">IMMEDIATE OPPORTUNITY</h3>
            </div>
            
            <div className="space-y-4">
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4">
                <div className="font-bold text-red-400">ULTIMATE: EVI INDUSTRIES CORPORATE EXCLUSIVE</div>
                <div className="text-sm text-slate-300 mt-1">Ryan Smith - Gateway to EVI PARENT COMPANY (All Subsidiaries)</div>
                <div className="text-lg font-bold text-green-400 mt-2">$96M+ ARR - ENTIRE EVI NETWORK</div>
              </div>
              
              <div className="bg-yellow-900/20 border border-yellow-500 rounded-lg p-4">
                <div className="font-bold text-yellow-400">ALTERNATIVE: Direct Manufacturer Approach</div>
                <div className="text-sm text-slate-300 mt-1">If EVI exclusive fails, approach manufacturers individually</div>
                <div className="text-lg font-bold text-green-400 mt-2">$45M+ ARR - Multiple Exclusives</div>
              </div>
              
              <div className="bg-slate-800 rounded-lg p-3">
                <div className="text-sm font-bold text-cyan-400">EVI INDUSTRIES CORPORATE Revenue Model:</div>
                <div className="text-sm text-slate-300">EVI Corporate Exclusive: $96M+ ARR (All subsidiaries) vs Individual deals</div>
              </div>
              
              <IndustrialButton className="w-full bg-red-600 hover:bg-red-700">
                <Factory className="h-4 w-4 mr-2" />
                PREPARE RYAN SMITH PITCH
              </IndustrialButton>
            </div>
          </IndustrialPanel>
        </IndustrialGrid>

        <Tabs defaultValue="partners" className="space-y-6">
          <TabsList className="bg-slate-800 border border-slate-600">
            <TabsTrigger value="partners" className="data-[state=active]:bg-cyan-600">Partner Opportunities</TabsTrigger>
            <TabsTrigger value="advantages" className="data-[state=active]:bg-cyan-600">Competitive Advantages</TabsTrigger>
            <TabsTrigger value="projections" className="data-[state=active]:bg-cyan-600">Revenue Projections</TabsTrigger>
            <TabsTrigger value="strategy" className="data-[state=active]:bg-cyan-600">Integration Strategy</TabsTrigger>
          </TabsList>

          <TabsContent value="partners" className="space-y-4">
            <div className="grid gap-4">
              {partnerOpportunities.map((partner, index) => (
                <IndustrialPanel key={index} title={partner.company}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-cyan-400">{partner.company}</h3>
                      <p className="text-slate-300">{partner.contact}</p>
                    </div>
                    <Badge variant={partner.status === "Ready to approach" ? "default" : "secondary"}>
                      {partner.status}
                    </Badge>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="text-slate-400">Market Share:</span>
                        <span className="text-white ml-2">{partner.marketShare}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-400">Annual Opportunity:</span>
                        <span className="text-green-400 ml-2 font-bold">{partner.opportunity}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-400">Revenue Model:</span>
                        <span className="text-yellow-400 ml-2">{partner.revenue}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="text-slate-400">Advantage:</span>
                        <span className="text-white ml-2">{partner.advantage}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-400">Integration:</span>
                        <span className="text-cyan-400 ml-2">{partner.integration}</span>
                      </div>
                    </div>
                  </div>
                </IndustrialPanel>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advantages" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {eviAdvantages.map((category, index) => (
                <IndustrialPanel key={index} title={category.category}>
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">{category.category}</h3>
                  <div className="space-y-2">
                    {category.advantages.map((advantage, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{advantage}</span>
                      </div>
                    ))}
                  </div>
                </IndustrialPanel>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="projections" className="space-y-4">
            <IndustrialPanel title="Revenue Projections">
              <h3 className="text-xl font-bold text-cyan-400 mb-6">5-YEAR REVENUE PROJECTIONS</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-600">
                      <th className="text-left py-3 text-cyan-400">Year</th>
                      <th className="text-left py-3 text-cyan-400">Aadvantage</th>
                      <th className="text-left py-3 text-cyan-400">SpeedQueen</th>
                      <th className="text-left py-3 text-cyan-400">Electrolux</th>
                      <th className="text-left py-3 text-cyan-400">Total ARR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {revenueProjections.map((projection, index) => (
                      <tr key={index} className="border-b border-slate-700">
                        <td className="py-3 font-bold text-white">{projection.year}</td>
                        <td className="py-3 text-green-400">{projection.aadvantage}</td>
                        <td className="py-3 text-blue-400">{projection.speedqueen}</td>
                        <td className="py-3 text-yellow-400">{projection.electrolux}</td>
                        <td className="py-3 font-bold text-purple-400">{projection.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </IndustrialPanel>
          </TabsContent>

          <TabsContent value="strategy" className="space-y-4">
            <IndustrialPanel title="Integration Strategy">
              <h3 className="text-xl font-bold text-cyan-400 mb-6">EQUIPMENT INTEGRATION STRATEGY</h3>
              
              <div className="space-y-6">
                <div className="bg-slate-800 rounded-lg p-4">
                  <h4 className="font-bold text-green-400 mb-2">Phase 1: Immediate (Next 3 months)</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Perfect LaundryIQ platform to enterprise standards</li>
                    <li>• Approach Ryan Smith at Aadvantage with EVI proposal</li>
                    <li>• Develop equipment integration SDK and documentation</li>
                    <li>• Create pilot program with Aadvantage equipment</li>
                  </ul>
                </div>

                <div className="bg-slate-800 rounded-lg p-4">
                  <h4 className="font-bold text-blue-400 mb-2">Phase 2: Scale (6-12 months)</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Launch Aadvantage partnership with embedded AI</li>
                    <li>• Approach SpeedQueen/Huebsch with proven success</li>
                    <li>• Integrate with Electrolux existing API</li>
                    <li>• Scale to 5,000+ AI-enabled machines</li>
                  </ul>
                </div>

                <div className="bg-slate-800 rounded-lg p-4">
                  <h4 className="font-bold text-purple-400 mb-2">Phase 3: Domination (2-5 years)</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Become the standard AI layer for commercial laundry equipment</li>
                    <li>• Expand to 25,000+ machines across all major manufacturers</li>
                    <li>• Develop next-generation AI capabilities (computer vision, predictive analytics)</li>
                    <li>• Target $45M ARR from equipment integrations alone</li>
                  </ul>
                </div>
              </div>
            </IndustrialPanel>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <IndustrialPanel title="Ready for Action" className="mt-8 text-center">
          <Factory className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">READY FOR RYAN SMITH APPROACH</h2>
          <p className="text-slate-300 mb-6">
            LaundryIQ represents the only comprehensive AI platform ready for equipment integration.
            With proven capabilities and a direct connection to Aadvantage, this is the billion-dollar opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <IndustrialButton className="bg-red-600 hover:bg-red-700">
              <Target className="h-4 w-4 mr-2" />
              PREPARE PITCH MATERIALS
            </IndustrialButton>
            <IndustrialButton className="bg-green-600 hover:bg-green-700">
              <Factory className="h-4 w-4 mr-2" />
              SCHEDULE RYAN SMITH MEETING
            </IndustrialButton>
          </div>
        </IndustrialPanel>
      </div>
    </div>
  );
}