import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Target,
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  Brain,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  PieChart,
  Building,
  Wrench,
  BarChart3
} from "lucide-react";
import { IndustrialPanel, IndustrialButton, IndustrialHeader, IndustrialGrid } from "@/components/IndustrialLayout";

interface CompetitorData {
  company: string;
  revenue: string;
  customers: number;
  strengths: string[];
  weaknesses: string[];
  integrations: string[];
  pricing: string;
  gaps: string[];
}

interface IndustryGap {
  competitor: string;
  gap: string;
  laundryIQSolution: string;
}

export default function IndustryAnalysis() {
  const [competitorData, setCompetitorData] = useState<CompetitorData[]>([]);
  const [industryGaps, setIndustryGaps] = useState<IndustryGap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalysisData = async () => {
      try {
        const [competitiveResponse, gapsResponse] = await Promise.all([
          fetch('/api/competitive-analysis'),
          fetch('/api/industry-gaps')
        ]);
        
        const competitiveData = await competitiveResponse.json();
        const gapsData = await gapsResponse.json();
        
        setCompetitorData(competitiveData.competitors);
        setIndustryGaps(gapsData.gaps);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load analysis data:', error);
        setLoading(false);
      }
    };

    loadAnalysisData();
  }, []);

  if (loading) {
    return (
      <IndustrialGrid>
        <IndustrialHeader title="INDUSTRY DOMINATION ANALYSIS" subtitle="Loading competitive intelligence..." />
        <div className="flex items-center justify-center min-h-96">
          <div className="animate-spin w-12 h-12 border-4 border-steel-600 border-t-transparent rounded-full"></div>
        </div>
      </IndustrialGrid>
    );
  }

  return (
    <IndustrialGrid>
      <IndustrialHeader 
        title="INDUSTRY DOMINATION ANALYSIS" 
        subtitle="$6.8B Market • 28K Laundromats • Revolutionary AI Opportunity"
        controls={
          <Badge className="bg-red-600 text-white animate-pulse">
            MULTIBILLION DOLLAR OPPORTUNITY
          </Badge>
        }
      />

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <IndustrialPanel>
          <CardContent className="p-4 text-center">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-mono font-bold text-steel-900">$6.8B</div>
            <div className="text-sm text-steel-600">Industry Revenue</div>
          </CardContent>
        </IndustrialPanel>
        
        <IndustrialPanel>
          <CardContent className="p-4 text-center">
            <Building className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-mono font-bold text-steel-900">28,000</div>
            <div className="text-sm text-steel-600">US Laundromats</div>
          </CardContent>
        </IndustrialPanel>
        
        <IndustrialPanel>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-mono font-bold text-steel-900">95%</div>
            <div className="text-sm text-steel-600">Success Rate</div>
          </CardContent>
        </IndustrialPanel>
        
        <IndustrialPanel>
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-mono font-bold text-steel-900">$300K</div>
            <div className="text-sm text-steel-600">Avg Revenue/Location</div>
          </CardContent>
        </IndustrialPanel>
      </div>

      {/* Competitive Analysis */}
      <div className="mb-8">
        <h2 className="text-2xl font-mono font-bold text-steel-900 mb-4 flex items-center">
          <Target className="h-6 w-6 mr-2 text-red-600" />
          COMPETITOR ANALYSIS & VULNERABILITIES
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {competitorData.map((competitor, index) => (
            <IndustrialPanel key={index}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <span className="font-mono text-lg">{competitor.company}</span>
                  <Badge className="bg-steel-600 text-white">
                    {competitor.customers.toLocaleString()} customers
                  </Badge>
                </CardTitle>
                <div className="text-sm text-steel-600">{competitor.revenue} revenue</div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Strengths */}
                <div>
                  <div className="font-semibold text-green-800 mb-2 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Strengths
                  </div>
                  <ul className="text-xs space-y-1">
                    {competitor.strengths.map((strength, i) => (
                      <li key={i} className="text-steel-700">• {strength}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Weaknesses */}
                <div>
                  <div className="font-semibold text-red-800 mb-2 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    Critical Weaknesses
                  </div>
                  <ul className="text-xs space-y-1">
                    {competitor.weaknesses.map((weakness, i) => (
                      <li key={i} className="text-red-700">• {weakness}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Pricing */}
                <div className="bg-steel-100 p-2 rounded">
                  <div className="font-semibold text-steel-800 text-sm">Pricing</div>
                  <div className="text-steel-700 text-sm">{competitor.pricing}</div>
                </div>
              </CardContent>
            </IndustrialPanel>
          ))}
        </div>
      </div>

      {/* AI Gaps & Opportunities */}
      <div className="mb-8">
        <h2 className="text-2xl font-mono font-bold text-steel-900 mb-4 flex items-center">
          <Brain className="h-6 w-6 mr-2 text-purple-600" />
          AI GAPS WE EXPLOIT FOR DOMINATION
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {industryGaps.map((gap, index) => (
            <IndustrialPanel key={index} className="border-l-4 border-orange-500">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <Badge className="bg-red-100 text-red-800 text-xs">
                    {gap.competitor} Gap
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-steel-600" />
                </div>
                
                <div className="mb-3">
                  <div className="font-semibold text-red-800 text-sm mb-1">MISSING:</div>
                  <div className="text-steel-700 text-sm">{gap.gap}</div>
                </div>
                
                <div className="bg-green-50 p-3 rounded border border-green-200">
                  <div className="font-semibold text-green-800 text-sm mb-1 flex items-center">
                    <Zap className="h-3 w-3 mr-1" />
                    LaundryIQ Solution:
                  </div>
                  <div className="text-green-700 text-sm font-medium">{gap.laundryIQSolution}</div>
                </div>
              </CardContent>
            </IndustrialPanel>
          ))}
        </div>
      </div>

      {/* Equipment Integration Strategy */}
      <div className="mb-8">
        <h2 className="text-2xl font-mono font-bold text-steel-900 mb-4 flex items-center">
          <Wrench className="h-6 w-6 mr-2 text-blue-600" />
          EQUIPMENT MANUFACTURER INTEGRATION STRATEGY
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <IndustrialPanel className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300">
            <CardContent className="p-6">
              <div className="text-xl font-mono font-bold text-blue-900 mb-2">SPEEDQUEEN</div>
              <div className="text-sm text-blue-800 mb-4">Alliance Laundry Systems • $1.2B+ Market</div>
              
              <div className="space-y-2 text-sm">
                <div className="font-semibold">Integration Opportunity:</div>
                <ul className="text-blue-700 space-y-1 text-xs">
                  <li>• Real-time machine data API</li>
                  <li>• Cycle completion analytics</li>
                  <li>• Error code interpretation</li>
                  <li>• Usage pattern optimization</li>
                </ul>
              </div>
              
              <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white text-sm">
                <Target className="h-4 w-4 mr-2" />
                PURSUE PARTNERSHIP
              </Button>
            </CardContent>
          </IndustrialPanel>
          
          <IndustrialPanel className="bg-gradient-to-br from-green-50 to-green-100 border-green-300">
            <CardContent className="p-6">
              <div className="text-xl font-mono font-bold text-green-900 mb-2">HUEBSCH</div>
              <div className="text-sm text-green-800 mb-4">Alliance Laundry Systems • Command™ Platform</div>
              
              <div className="space-y-2 text-sm">
                <div className="font-semibold">Integration Opportunity:</div>
                <ul className="text-green-700 space-y-1 text-xs">
                  <li>• IoT sensor integration</li>
                  <li>• Predictive maintenance AI</li>
                  <li>• Energy optimization</li>
                  <li>• Remote diagnostics</li>
                </ul>
              </div>
              
              <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white text-sm">
                <Zap className="h-4 w-4 mr-2" />
                AI ENHANCEMENT
              </Button>
            </CardContent>
          </IndustrialPanel>
          
          <IndustrialPanel className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-300">
            <CardContent className="p-6">
              <div className="text-xl font-mono font-bold text-purple-900 mb-2">ELECTROLUX</div>
              <div className="text-sm text-purple-800 mb-4">Global Leader • Public API Available</div>
              
              <div className="space-y-2 text-sm">
                <div className="font-semibold">Integration Opportunity:</div>
                <ul className="text-purple-700 space-y-1 text-xs">
                  <li>• LaundryOS API integration</li>
                  <li>• IoT sensor deployment</li>
                  <li>• AI diagnostic overlay</li>
                  <li>• Fleet management</li>
                </ul>
              </div>
              
              <Button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white text-sm">
                <Brain className="h-4 w-4 mr-2" />
                IMMEDIATE START
              </Button>
            </CardContent>
          </IndustrialPanel>
        </div>
      </div>

      {/* Revenue Projections */}
      <div className="mb-8">
        <h2 className="text-2xl font-mono font-bold text-steel-900 mb-4 flex items-center">
          <BarChart3 className="h-6 w-6 mr-2 text-green-600" />
          REVENUE DOMINATION PROJECTIONS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <IndustrialPanel className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-300">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-mono font-bold text-yellow-900 mb-2">YEAR 1</div>
              <div className="space-y-2">
                <div className="text-lg font-bold text-yellow-800">$240K Revenue</div>
                <div className="text-sm text-yellow-700">100 customers @ $200/month avg</div>
                <div className="text-xs text-yellow-600">Starter tier focus</div>
              </div>
            </CardContent>
          </IndustrialPanel>
          
          <IndustrialPanel className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-300">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-mono font-bold text-orange-900 mb-2">YEAR 3</div>
              <div className="space-y-2">
                <div className="text-lg font-bold text-orange-800">$4.5M Revenue</div>
                <div className="text-sm text-orange-700">1,500 customers @ $250/month avg</div>
                <div className="text-xs text-orange-600">Multi-location expansion</div>
              </div>
            </CardContent>
          </IndustrialPanel>
          
          <IndustrialPanel className="bg-gradient-to-br from-red-50 to-red-100 border-red-300">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-mono font-bold text-red-900 mb-2">YEAR 5</div>
              <div className="space-y-2">
                <div className="text-lg font-bold text-red-800">$18M Revenue</div>
                <div className="text-sm text-red-700">5,000 customers @ $300/month avg</div>
                <div className="text-xs text-red-600">Equipment manufacturer partnerships</div>
              </div>
            </CardContent>
          </IndustrialPanel>
        </div>
      </div>

      {/* Call to Action */}
      <IndustrialPanel className="bg-gradient-to-r from-red-600 to-purple-600 text-white">
        <CardContent className="p-8 text-center">
          <Brain className="h-16 w-16 mx-auto mb-4 text-white" />
          <div className="text-3xl font-mono font-bold mb-4">
            THE REVOLUTION STARTS NOW
          </div>
          <div className="text-lg mb-6 opacity-90">
            $6.8B industry with ZERO AI-powered competitors. We dominate through Service Guy AI, 
            predictive maintenance, and census-powered location analytics.
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <IndustrialButton 
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold"
              onClick={() => window.location.href = '/advanced-dashboard'}
            >
              <Zap className="h-5 w-5 mr-2" />
              LAUNCH COMMAND CENTER
            </IndustrialButton>
            <IndustrialButton 
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg font-bold"
              onClick={() => window.location.href = '/industrial-service-guy'}
            >
              <Brain className="h-5 w-5 mr-2" />
              TEST AlphAIOmegAI INDUSTRIAL
            </IndustrialButton>
          </div>
        </CardContent>
      </IndustrialPanel>

    </IndustrialGrid>
  );
}