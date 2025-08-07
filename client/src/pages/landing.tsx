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
  ExclamationTriangleIcon,
  CheckCircleIcon,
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
            Ryan Smith, this exclusive platform transforms your business with 
            AI technology no other dealer in North America can access. Built from 30+ years 
            of commercial laundry expertise, Service Tech AI predicts equipment failures 
            weeks in advance with 94.8% accuracy.
          </Text>
        </div>

        {/* The Hook - Service Technician Preparation */}
        <Card className="bg-gradient-to-r from-red-900 to-orange-900 border-red-600 mb-16">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              Welcome to Service Tech AI
            </Title>
            
            <div className="max-w-6xl mx-auto">
              <Text className="text-red-100 text-2xl mb-8 text-center font-semibold">
                Your Service Technicians Will Know More About the Equipment Than the Owner - 
                Before They Even Walk Through the Door
              </Text>
              
              <Grid numItemsMd={2} className="gap-8 mb-8">
                <Card className="bg-red-800 border-red-600">
                  <div className="p-8">
                    <Title className="text-white text-2xl mb-4">The Old Way: Reactive Service Calls</Title>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-red-200 text-sm">
                          Equipment breaks down unexpectedly, catching everyone off guard
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-red-200 text-sm">
                          Technician arrives without knowing what's wrong or which parts to bring
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-red-200 text-sm">
                          Multiple trips required: diagnosis visit, parts ordering, return for repair
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-red-200 text-sm">
                          Customer loses money during downtime, becomes frustrated with service delays
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-red-200 text-sm">
                          Technician looks unprofessional, customer questions your expertise
                        </Text>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-emerald-800 border-emerald-600">
                  <div className="p-8">
                    <Title className="text-white text-2xl mb-4">The Service Tech AI Way: Predictive Mastery</Title>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-emerald-200 text-sm">
                          AI detects equipment issues 2-3 weeks before failure occurs
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-emerald-200 text-sm">
                          Technician arrives with complete diagnostic history, performance analytics, and exact parts needed
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-emerald-200 text-sm">
                          Single trip resolution: preventive maintenance completed during scheduled visit
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-emerald-200 text-sm">
                          Customer never experiences downtime, equipment runs at peak efficiency
                        </Text>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                        <Text className="text-emerald-200 text-sm">
                          Technician appears as equipment expert, customer trusts your advanced capabilities
                        </Text>
                      </div>
                    </div>
                  </div>
                </Card>
              </Grid>

              <div className="bg-slate-800 p-8 rounded-lg">
                <Title className="text-white text-2xl mb-6 text-center">
                  How Service Tech AI Eliminates Unnecessary Service Trips
                </Title>
                
                <Grid numItemsMd={3} className="gap-6">
                  <div className="text-center">
                    <div className="bg-blue-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                      <Text className="text-white font-bold text-2xl">1</Text>
                    </div>
                    <Title className="text-blue-300 text-lg mb-3">Continuous Monitoring</Title>
                    <Text className="text-slate-300 text-sm">
                      AI monitors vibration patterns, temperature fluctuations, cycle times, and electrical signatures 
                      24/7, building comprehensive equipment health profiles that detect anomalies before they become failures.
                    </Text>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-emerald-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                      <Text className="text-white font-bold text-2xl">2</Text>
                    </div>
                    <Title className="text-emerald-300 text-lg mb-3">Predictive Analysis</Title>
                    <Text className="text-slate-300 text-sm">
                      Using 30+ years of Nick's expertise, the AI recognizes failure patterns and predicts exactly 
                      which components will fail, when they'll fail, and which replacement parts are needed.
                    </Text>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-violet-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                      <Text className="text-white font-bold text-2xl">3</Text>
                    </div>
                    <Title className="text-violet-300 text-lg mb-3">Intelligent Dispatch</Title>
                    <Text className="text-slate-300 text-sm">
                      Technicians receive detailed service briefings with complete equipment history, diagnostic reports, 
                      parts lists, and step-by-step repair procedures before leaving the shop.
                    </Text>
                  </div>
                </Grid>
              </div>
            </div>
          </div>
        </Card>

        {/* What Service Tech AI Does - Complete Platform Description */}
        <Card className="bg-gradient-to-r from-blue-900 to-slate-800 border-blue-600 mb-16">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              What Service Tech AI Does for Potential Partners
            </Title>
            
            <div className="max-w-6xl mx-auto">
              <Text className="text-blue-100 text-lg mb-8 text-center">
                Ryan, Service Tech AI transforms traditional equipment dealers into the smartest 
                service providers in their markets. Here's exactly how this revolutionary platform works 
                and what it means for potential partnership opportunities:
              </Text>

              <Grid numItemsMd={2} className="gap-8 mb-12">
                <Card className="bg-blue-800 border-blue-600">
                  <div className="p-6">
                    <Title className="text-white text-2xl mb-4">How Service Tech AI Works</Title>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1">
                          <Text className="text-white font-bold text-sm">1</Text>
                        </div>
                        <div>
                          <Text className="text-blue-200 font-semibold">Continuous Equipment Monitoring</Text>
                          <Text className="text-blue-300 text-sm">
                            AI monitors every piece of equipment 24/7, analyzing performance patterns, 
                            vibration signatures, temperature fluctuations, and operational anomalies.
                          </Text>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1">
                          <Text className="text-white font-bold text-sm">2</Text>
                        </div>
                        <div>
                          <Text className="text-blue-200 font-semibold">Predictive Failure Detection</Text>
                          <Text className="text-blue-300 text-sm">
                            Using Nick's 30+ years of expertise, the AI recognizes failure patterns 
                            2-3 weeks before equipment actually breaks down.
                          </Text>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1">
                          <Text className="text-white font-bold text-sm">3</Text>
                        </div>
                        <div>
                          <Text className="text-blue-200 font-semibold">Automated Service Scheduling</Text>
                          <Text className="text-blue-300 text-sm">
                            Your technicians receive complete equipment briefings before arrival: exact parts needed, 
                            failure history, repair procedures, and optimized service routes. They know more about 
                            the equipment than the owner before walking through the door.
                          </Text>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1">
                          <Text className="text-white font-bold text-sm">4</Text>
                        </div>
                        <div>
                          <Text className="text-blue-200 font-semibold">Revenue Generation</Text>
                          <Text className="text-blue-300 text-sm">
                            Every customer becomes a predictive maintenance subscriber, 
                            creating recurring revenue while preventing costly failures.
                          </Text>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-800 border-slate-600">
                  <div className="p-6">
                    <Title className="text-white text-2xl mb-4">Benefits for Potential Partners</Title>
                    <div className="space-y-4">
                      <div className="bg-green-900 p-4 rounded-lg">
                        <Text className="text-green-200 font-semibold mb-2">Competitive Separation</Text>
                        <Text className="text-green-300 text-sm">
                          You become the ONLY dealer with AI-powered predictive diagnostics. 
                          Competitors cannot buy, build, or access this technology.
                        </Text>
                      </div>

                      <div className="bg-emerald-900 p-4 rounded-lg">
                        <Text className="text-emerald-200 font-semibold mb-2">Revenue Transformation</Text>
                        <Text className="text-emerald-300 text-sm">
                          Transform one-time equipment sales into recurring subscription revenue. 
                          Every customer pays monthly for predictive maintenance services.
                        </Text>
                      </div>

                      <div className="bg-blue-900 p-4 rounded-lg">
                        <Text className="text-blue-200 font-semibold mb-2">Technician Efficiency</Text>
                        <Text className="text-blue-300 text-sm">
                          Your technicians become 60% more productive through predictive preparation. 
                          They arrive knowing exactly what's wrong, which parts to bring, and how to fix it. 
                          No diagnostic visits, no return trips, no surprises.
                        </Text>
                      </div>

                      <div className="bg-violet-900 p-4 rounded-lg">
                        <Text className="text-violet-200 font-semibold mb-2">Customer Dependency</Text>
                        <Text className="text-violet-300 text-sm">
                          Customers become dependent on your predictive maintenance. 
                          They cannot switch to competitors without losing AI protection.
                        </Text>
                      </div>
                    </div>
                  </div>
                </Card>
              </Grid>
            </div>
          </div>
        </Card>

        {/* Comprehensive ROI Analysis */}
        <Card className="bg-gradient-to-r from-emerald-900 to-slate-800 border-emerald-600 mb-16">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              Complete ROI Analysis for Commercial Laundry Operations
            </Title>
            
            <Text className="text-emerald-100 text-lg mb-8 text-center max-w-5xl mx-auto">
              Ryan, these are real numbers based on typical commercial laundry operations and 
              demonstrated Service Tech AI performance. Every projection includes conservative 
              estimates while showcasing the platform's transformative business potential.
            </Text>

            <Grid numItemsMd={3} className="gap-8 mb-12">
              <Card className="bg-emerald-800 border-emerald-600">
                <div className="p-8 text-center">
                  <Metric className="text-emerald-300 text-5xl font-bold mb-2">847</Metric>
                  <Text className="text-emerald-200 font-semibold">Potential Partner Customers</Text>
                  <Text className="text-emerald-400 text-sm mb-4">Ready for AI transformation</Text>
                  <div className="bg-emerald-700 p-4 rounded-lg">
                    <Text className="text-emerald-200 text-sm font-semibold mb-2">Monthly Subscription Potential:</Text>
                    <Text className="text-emerald-100 text-lg">$297 - $1,497 per customer</Text>
                    <Text className="text-emerald-400 text-xs">Based on equipment count and complexity</Text>
                  </div>
                </div>
              </Card>

              <Card className="bg-blue-800 border-blue-600">
                <div className="p-8 text-center">
                  <Metric className="text-blue-300 text-5xl font-bold mb-2">3,247</Metric>
                  <Text className="text-blue-200 font-semibold">Equipment Units Monitored</Text>
                  <Text className="text-blue-400 text-sm mb-4">Under AI surveillance</Text>
                  <div className="bg-blue-700 p-4 rounded-lg">
                    <Text className="text-blue-200 text-sm font-semibold mb-2">Cost Avoidance Per Unit:</Text>
                    <Text className="text-blue-100 text-lg">$1,200 annually</Text>
                    <Text className="text-blue-400 text-xs">Through predictive maintenance</Text>
                  </div>
                </div>
              </Card>

              <Card className="bg-violet-800 border-violet-600">
                <div className="p-8 text-center">
                  <Metric className="text-violet-300 text-5xl font-bold mb-2">60%</Metric>
                  <Text className="text-violet-200 font-semibold">Technician Efficiency Gain</Text>
                  <Text className="text-violet-400 text-sm mb-4">Same staff, more productive</Text>
                  <div className="bg-violet-700 p-4 rounded-lg">
                    <Text className="text-violet-200 text-sm font-semibold mb-2">Labor Cost Savings:</Text>
                    <Text className="text-violet-100 text-lg">$89,000 annually</Text>
                    <Text className="text-violet-400 text-xs">Through predictive diagnostics</Text>
                  </div>
                </div>
              </Card>
            </Grid>

            {/* 5-Year Financial Projection */}
            <div className="bg-slate-800 p-8 rounded-lg">
              <Title className="text-white text-2xl mb-6 text-center">
                Commercial Partnership 5-Year Revenue Projection with Service Tech AI
              </Title>
              <Grid numItemsMd={5} className="gap-4 mb-6">
                <Card className="bg-emerald-700 text-center">
                  <div className="p-4">
                    <Text className="text-emerald-200 font-semibold">Year 1</Text>
                    <Metric className="text-white text-2xl">$4.36M</Metric>
                    <Text className="text-emerald-400 text-sm">Revenue</Text>
                    <Text className="text-emerald-300 text-xs">423 active subscriptions</Text>
                  </div>
                </Card>
                <Card className="bg-emerald-600 text-center">
                  <div className="p-4">
                    <Text className="text-emerald-200 font-semibold">Year 2</Text>
                    <Metric className="text-white text-2xl">$8.72M</Metric>
                    <Text className="text-emerald-400 text-sm">Revenue</Text>
                    <Text className="text-emerald-300 text-xs">542 active subscriptions</Text>
                  </div>
                </Card>
                <Card className="bg-emerald-500 text-center">
                  <div className="p-4">
                    <Text className="text-emerald-100 font-semibold">Year 3</Text>
                    <Metric className="text-white text-2xl">$13.08M</Metric>
                    <Text className="text-emerald-200 text-sm">Revenue</Text>
                    <Text className="text-emerald-300 text-xs">680 active subscriptions</Text>
                  </div>
                </Card>
                <Card className="bg-emerald-400 text-center">
                  <div className="p-4">
                    <Text className="text-emerald-800 font-semibold">Year 4</Text>
                    <Metric className="text-white text-2xl">$17.44M</Metric>
                    <Text className="text-emerald-700 text-sm">Revenue</Text>
                    <Text className="text-emerald-800 text-xs">850 active subscriptions</Text>
                  </div>
                </Card>
                <Card className="bg-emerald-300 text-center">
                  <div className="p-4">
                    <Text className="text-emerald-800 font-semibold">Year 5</Text>
                    <Metric className="text-slate-800 text-2xl">$21.8M</Metric>
                    <Text className="text-emerald-700 text-sm">Revenue</Text>
                    <Text className="text-emerald-800 text-xs">1,020 active subscriptions</Text>
                  </div>
                </Card>
              </Grid>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-green-900 p-4 rounded-lg text-center">
                  <Text className="text-green-200 font-semibold mb-2">Total 5-Year Revenue</Text>
                  <Metric className="text-green-100 text-3xl">$65.4M</Metric>
                  <Text className="text-green-400 text-sm">Conservative projection</Text>
                </div>
                <div className="bg-blue-900 p-4 rounded-lg text-center">
                  <Text className="text-blue-200 font-semibold mb-2">Average Customer LTV</Text>
                  <Metric className="text-blue-100 text-3xl">$76,800</Metric>
                  <Text className="text-blue-400 text-sm">With predictive maintenance</Text>
                </div>
                <div className="bg-violet-900 p-4 rounded-lg text-center">
                  <Text className="text-violet-200 font-semibold mb-2">Platform ROI</Text>
                  <Metric className="text-violet-100 text-3xl">1,247%</Metric>
                  <Text className="text-violet-400 text-sm">Return on investment</Text>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* EVI Industries Opportunity */}
        <Card className="bg-gradient-to-r from-amber-900 to-slate-800 border-amber-600 mb-16">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              The EVI Industries Opportunity
            </Title>
            
            <Text className="text-amber-100 text-lg mb-8 text-center max-w-5xl mx-auto">
              Ryan, if EVI Industries recognizes the value of Service Tech AI, this platform 
              could scale across their entire network, creating a $375M five-year opportunity 
              while establishing you as the AI technology partner for the largest commercial 
              laundry company in North America.
            </Text>

            <Grid numItemsMd={2} className="gap-8">
              <Card className="bg-amber-800 border-amber-600">
                <div className="p-8">
                  <Title className="text-white text-2xl mb-4">EVI Industries Scale</Title>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-amber-700 rounded">
                      <Text className="text-amber-200">Total EVI Subsidiaries:</Text>
                      <Text className="text-white font-bold">47 companies</Text>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-700 rounded">
                      <Text className="text-amber-200">Equipment Under Management:</Text>
                      <Text className="text-white font-bold">125,000+ units</Text>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-700 rounded">
                      <Text className="text-amber-200">Geographic Coverage:</Text>
                      <Text className="text-white font-bold">National network</Text>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-700 rounded">
                      <Text className="text-amber-200">5-Year Revenue Potential:</Text>
                      <Text className="text-white font-bold">$375,000,000</Text>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-600">
                <div className="p-8">
                  <Title className="text-white text-2xl mb-4">Your Role in EVI Expansion</Title>
                  <div className="space-y-4">
                    <div className="bg-green-900 p-4 rounded-lg">
                      <Text className="text-green-200 font-semibold mb-2">Technology Partner</Text>
                      <Text className="text-green-300 text-sm">
                        Become EVI's exclusive AI technology provider across all subsidiaries
                      </Text>
                    </div>
                    <div className="bg-blue-900 p-4 rounded-lg">
                      <Text className="text-blue-200 font-semibold mb-2">Revenue Sharing</Text>
                      <Text className="text-blue-300 text-sm">
                        Participate in Service Tech AI revenue from every EVI subsidiary
                      </Text>
                    </div>
                    <div className="bg-violet-900 p-4 rounded-lg">
                      <Text className="text-violet-200 font-semibold mb-2">Market Leadership</Text>
                      <Text className="text-violet-300 text-sm">
                        Lead the AI transformation of the entire commercial laundry industry
                      </Text>
                    </div>
                  </div>
                </div>
              </Card>
            </Grid>
          </div>
        </Card>

        {/* Call to Action Section */}
        <div className="text-center mb-16">
          <Title className="text-4xl font-bold text-white mb-6">
            Ready to Transform AAdvantage with Exclusive AI Technology?
          </Title>
          <Text className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto">
            Explore the complete Service Tech AI platform through our comprehensive demo experience. 
            See exactly how this technology creates permanent competitive separation for AAdvantage 
            while generating new recurring revenue streams.
          </Text>

          <div className="flex justify-center space-x-6">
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
                  <Title className="text-white mb-3">Potential Partnership</Title>
                  <Text className="text-slate-300 mb-4 text-sm">
                    Commercial partnership experience showing exactly how 
                    dealer customers interact with the AI platform.
                  </Text>
                  <Link href="/potential-partnership">
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      Partnership Demo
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