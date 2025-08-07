import { Link } from 'wouter';
import {
  Card,
  Title,
  Text,
  Metric,
  Flex,
  Grid,
  Badge,
  Callout,
  Button,
} from '@tremor/react';
import {
  CogIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowRightIcon,
  PlayIcon,
} from '@heroicons/react/24/outline';

/**
 * Service Tech AI Landing Page - Ryan Smith's Entry Point
 * 
 * This is where Ryan Smith begins his journey with Service Tech AI. Every element
 * is designed to immediately show the business value while guiding him through
 * the comprehensive demo experience that showcases exclusive AI technology.
 */
const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center py-20">
          <Badge size="lg" color="blue" className="mb-6 bg-blue-600">
            Exclusive Technology - North America's Only AI-Powered Service Platform
          </Badge>
          
          <Title className="text-6xl font-bold text-white mb-6">
            Service Tech AI
          </Title>
          
          <Text className="text-2xl text-slate-300 mb-4">
            Revolutionary Commercial Laundry Intelligence System
          </Text>
          
          <Text className="text-xl text-slate-400 mb-8 max-w-4xl mx-auto">
            Ryan Smith, this exclusive platform transforms your AAdvantage business with 
            AI technology no other dealer in North America can access. Built from 30+ years 
            of commercial laundry expertise, Service Tech AI predicts equipment failures 
            weeks in advance with 94.8% accuracy.
          </Text>

          <div className="flex justify-center space-x-6 mb-12">
            <Link href="/servicetech-demo">
              <Button size="xl" className="bg-blue-600 hover:bg-blue-700 px-8 py-4">
                <PlayIcon className="h-6 w-6 mr-3" />
                Start Complete Demo Tour
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="xl" variant="secondary" className="px-8 py-4">
                <CurrencyDollarIcon className="h-6 w-6 mr-3" />
                View Pricing & ROI
              </Button>
            </Link>
          </div>
        </div>

        {/* Immediate Value Proposition */}
        <Grid numItemsMd={3} className="gap-8 mb-16">
          <Card className="bg-slate-800 border-slate-700 text-center">
            <div className="p-8">
              <CogIcon className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <Title className="text-white text-xl mb-3">Predictive Intelligence</Title>
              <Text className="text-slate-300">
                Service Tech AI predicts equipment failures 2-3 weeks in advance with 
                94.8% accuracy. Your customers never experience unexpected breakdowns.
              </Text>
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 text-center">
            <div className="p-8">
              <ChartBarIcon className="h-16 w-16 text-emerald-400 mx-auto mb-4" />
              <Title className="text-white text-xl mb-3">60% Efficiency Gain</Title>
              <Text className="text-slate-300">
                Your service technicians become 60% more productive. Same staff, 
                dramatically more profitable service calls through AI-powered diagnostics.
              </Text>
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 text-center">
            <div className="p-8">
              <CurrencyDollarIcon className="h-16 w-16 text-violet-400 mx-auto mb-4" />
              <Title className="text-white text-xl mb-3">$21.8M Revenue Opportunity</Title>
              <Text className="text-slate-300">
                Five-year revenue projection through AAdvantage partnership. Create 
                recurring subscription revenue while increasing customer satisfaction.
              </Text>
            </div>
          </Card>
        </Grid>

        {/* Ryan's Exclusive Opportunity */}
        <Card className="bg-gradient-to-r from-blue-900 to-violet-900 border-blue-600 mb-16">
          <div className="p-8">
            <Title className="text-white text-3xl mb-4 text-center">
              Ryan Smith's Exclusive AAdvantage Opportunity
            </Title>
            <Text className="text-blue-100 text-lg mb-6 text-center max-w-4xl mx-auto">
              This Service Tech AI platform gives AAdvantage permanent competitive separation 
              in your market. You become the only dealer with AI-powered predictive diagnostics, 
              creating customer dependency that competitors cannot match.
            </Text>
            
            <Grid numItemsMd={4} className="gap-6">
              <div className="text-center">
                <Metric className="text-blue-300 text-4xl font-bold">847</Metric>
                <Text className="text-blue-200">Current AAdvantage Customers</Text>
                <Text className="text-blue-400 text-sm">Ready for AI upgrade</Text>
              </div>
              <div className="text-center">
                <Metric className="text-emerald-300 text-4xl font-bold">3,247</Metric>
                <Text className="text-blue-200">Equipment Units</Text>
                <Text className="text-blue-400 text-sm">Under AI surveillance</Text>
              </div>
              <div className="text-center">
                <Metric className="text-violet-300 text-4xl font-bold">$1.8M</Metric>
                <Text className="text-blue-200">Monthly Revenue Potential</Text>
                <Text className="text-blue-400 text-sm">Through subscriptions</Text>
              </div>
              <div className="text-center">
                <Metric className="text-amber-300 text-4xl font-bold">94.8%</Metric>
                <Text className="text-blue-200">AI Diagnostic Accuracy</Text>
                <Text className="text-blue-400 text-sm">vs 60-70% industry</Text>
              </div>
            </Grid>
          </div>
        </Card>

        {/* Demo Navigation Guide */}
        <Card className="bg-slate-800 border-slate-700 mb-16">
          <div className="p-8">
            <Title className="text-white text-2xl mb-6 text-center">
              Complete Self-Guided Demo Experience
            </Title>
            <Text className="text-slate-300 text-center mb-8 max-w-3xl mx-auto">
              Ryan, this comprehensive demo shows every aspect of Service Tech AI while 
              protecting our proprietary technology. Each section includes detailed ROI 
              calculations and business impact analysis specific to your opportunities.
            </Text>
            
            <Grid numItemsMd={3} className="gap-6">
              <Card className="bg-slate-700 border-slate-600">
                <div className="p-6 text-center">
                  <Title className="text-white mb-3">Service Tech AI Platform</Title>
                  <Text className="text-slate-300 mb-4 text-sm">
                    Complete AI platform demo with real business metrics, 
                    predictive analytics, and customer success stories.
                  </Text>
                  <Link href="/servicetech-demo">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Explore Platform
                      <ArrowRightIcon className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="bg-slate-700 border-slate-600">
                <div className="p-6 text-center">
                  <Title className="text-white mb-3">AAdvantage Partnership</Title>
                  <Text className="text-slate-300 mb-4 text-sm">
                    Branded AAdvantage experience showing exactly how your 
                    customers interact with the AI platform.
                  </Text>
                  <Link href="/aadvantage-demo">
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      AAdvantage Demo
                      <ArrowRightIcon className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="bg-slate-700 border-slate-600">
                <div className="p-6 text-center">
                  <Title className="text-white mb-3">Residential Market</Title>
                  <Text className="text-slate-300 mb-4 text-sm">
                    HandyGuy AI residential platform showing $120M market 
                    opportunity beyond commercial laundry.
                  </Text>
                  <Link href="/handyguy-demo">
                    <Button className="w-full bg-amber-600 hover:bg-amber-700">
                      HandyGuy Demo
                      <ArrowRightIcon className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </Grid>
          </div>
        </Card>

        {/* Business Impact Summary */}
        <Card className="bg-gradient-to-r from-emerald-900 to-blue-900 border-emerald-600">
          <div className="p-8 text-center">
            <Title className="text-white text-3xl mb-4">
              Transform AAdvantage with Exclusive AI Technology
            </Title>
            <Text className="text-emerald-100 text-lg mb-6 max-w-4xl mx-auto">
              Service Tech AI isn't just software - it's 30+ years of Nick Kremers' commercial 
              laundry expertise transformed into AI that gives you permanent competitive advantages. 
              Your customers get technology no other dealer can offer.
            </Text>
            
            <div className="flex justify-center space-x-6">
              <Link href="/servicetech-demo">
                <Button size="xl" className="bg-emerald-600 hover:bg-emerald-700 px-8 py-4">
                  <PlayIcon className="h-6 w-6 mr-3" />
                  Experience Full Demo
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="xl" variant="secondary" className="px-8 py-4">
                  Get Started Today
                  <ArrowRightIcon className="h-6 w-6 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Landing;