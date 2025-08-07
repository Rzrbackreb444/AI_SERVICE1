import { useState } from 'react';
import {
  Card,
  Title,
  Text,
  Metric,
  Flex,
  Grid,
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  AreaChart,
  DonutChart,
  Badge,
  Callout,
  Button,
} from '@tremor/react';
import {
  CogIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

/**
 * AAdvantage Demo - Ryan Smith's Branded Interface
 * 
 * This is the AAdvantage-branded version of Service Tech AI, showing Ryan exactly how
 * his customers would see the platform. Every element reflects AAdvantage branding
 * while showcasing the exclusive AI technology that no other dealer can access.
 */
const AAdvantageDemo = () => {
  const aadvantageData = {
    currentCustomers: 847,
    equipmentUnits: 3247,
    monthlyRevenue: 1800000,
    projectedGrowth: 15,
    aiAccuracy: 94.8,
    costSavings: 2340000,
    technicianEfficiency: 60,
  };

  const fiveYearProjection = [
    { year: 'Year 1', revenue: 4360000, profit: 1308000, equipment: 4200 },
    { year: 'Year 2', revenue: 8720000, profit: 2616000, equipment: 5400 },
    { year: 'Year 3', revenue: 13080000, profit: 3924000, equipment: 6800 },
    { year: 'Year 4', revenue: 17440000, profit: 5232000, equipment: 8500 },
    { year: 'Year 5', revenue: 21800000, profit: 6540000, equipment: 10200 },
  ];

  return (
    <div className="min-h-screen bg-red-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* AAdvantage Branded Header */}
        <div className="mb-8">
          <div className="bg-red-800 border border-red-600 p-6 rounded-lg mb-6">
            <Flex justifyContent="between" alignItems="center">
              <div>
                <Title className="text-4xl font-bold text-white mb-2">
                  AAdvantage Service Tech AI Platform
                </Title>
                <Text className="text-red-200 text-lg mb-3">
                  Exclusive AI-Powered Commercial Laundry Intelligence for AAdvantage Customers
                </Text>
                <Text className="text-red-100 mb-3">
                  Ryan, this is exactly what your customers will see - AAdvantage-branded AI technology 
                  that no other dealer in North America can offer. This exclusive platform transforms 
                  your service operations from reactive repairs to predictive maintenance, creating 
                  permanent competitive separation in your market.
                </Text>
                <Badge size="lg" color="red" className="bg-red-700">
                  Powered by AAdvantage Exclusive Service Tech AI
                </Badge>
              </div>
              <div className="text-right">
                <Text className="text-red-200 text-sm">AI Diagnostic Accuracy</Text>
                <Metric className="text-red-300 text-3xl font-bold">
                  {aadvantageData.aiAccuracy}%
                </Metric>
                <Text className="text-red-400 text-sm">vs 60-70% industry standard</Text>
              </div>
            </Flex>
          </div>
        </div>

        {/* Ryan Smith Business Impact Metrics */}
        <Grid numItemsMd={4} className="gap-6 mb-8">
          <Card className="bg-red-900 border-red-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-red-300">AAdvantage Customers</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  {aadvantageData.currentCustomers.toLocaleString()}
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Ready for AI upgrade</Text>
                <Text className="text-red-400 text-xs mt-1">
                  Each becomes predictive maintenance subscriber
                </Text>
              </div>
              <CogIcon className="h-8 w-8 text-red-400" />
            </Flex>
          </Card>

          <Card className="bg-red-900 border-red-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-red-300">Equipment Under AI Management</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  {aadvantageData.equipmentUnits.toLocaleString()}
                </Metric>
                <Text className="text-green-400 text-sm mt-1">24/7 predictive monitoring</Text>
                <Text className="text-red-400 text-xs mt-1">
                  Every unit generating subscription revenue
                </Text>
              </div>
              <CogIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>

          <Card className="bg-red-900 border-red-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-red-300">Monthly Revenue Potential</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  ${(aadvantageData.monthlyRevenue / 1000000).toFixed(1)}M
                </Metric>
                <Text className="text-green-400 text-sm mt-1">From AI subscriptions</Text>
                <Text className="text-red-400 text-xs mt-1">
                  Revenue secured through predictive service
                </Text>
              </div>
              <CurrencyDollarIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>

          <Card className="bg-red-900 border-red-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-red-300">Technician Efficiency Gain</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  {aadvantageData.technicianEfficiency}%
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Same staff, 60% more productive</Text>
                <Text className="text-red-400 text-xs mt-1">
                  AI predicts failures before they happen
                </Text>
              </div>
              <ArrowTrendingUpIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>
        </Grid>

        {/* The AAdvantage Opportunity Explanation */}
        <Card className="bg-red-900 border-red-600 mb-8">
          <Title className="text-white text-2xl mb-4">Ryan Smith's AAdvantage Transformation Opportunity</Title>
          <Text className="text-red-100 mb-4">
            Ryan, here's what this means for AAdvantage: You become the only commercial laundry dealer 
            in North America with AI-powered predictive diagnostics. Your customers get equipment that 
            predicts failures 2-3 weeks in advance, your technicians become 60% more efficient, and you 
            create a new recurring revenue stream through AI subscription services.
          </Text>
          <Text className="text-red-100 mb-4">
            This isn't just adding software to your business - it's transforming AAdvantage into the 
            smartest dealer in your territory with exclusive technology that competitors cannot buy, 
            build, or access. Every service call becomes predictive instead of reactive, every customer 
            relationship becomes stickier, and your parts business grows through automated forecasting.
          </Text>
          <div className="bg-red-800 p-4 rounded-lg">
            <Text className="text-red-200 font-semibold mb-2">Your Competitive Advantages:</Text>
            <ul className="space-y-2 text-red-100">
              <li>• Only dealer with AI diagnostic capabilities (94.8% accuracy vs industry 60-70%)</li>
              <li>• Predictive maintenance creates recurring subscription revenue</li>
              <li>• Automated parts forecasting increases margins and reduces inventory</li>
              <li>• White-label platform shows AAdvantage branding, not generic software</li>
              <li>• 60% technician efficiency improvement - same staff, more profitable service calls</li>
            </ul>
          </div>
        </Card>

        {/* 5-Year Financial Projection */}
        <Card className="bg-red-900 border-red-600 mb-8">
          <Title className="text-white text-2xl mb-4">AAdvantage 5-Year Financial Impact</Title>
          <Text className="text-red-100 mb-6">
            Ryan, these projections show what happens when you transform AAdvantage from traditional 
            equipment dealer to AI-powered service provider. Every number represents real revenue 
            opportunity based on your current customer base plus predictive maintenance subscriptions.
          </Text>
          
          <Grid numItemsMd={2} className="gap-6">
            <Card className="bg-red-800">
              <Title className="text-white mb-4">Revenue Growth Trajectory</Title>
              <AreaChart
                data={fiveYearProjection}
                index="year"
                categories={['revenue']}
                colors={['red']}
                valueFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                className="h-64"
              />
            </Card>

            <Card className="bg-red-800">
              <Title className="text-white mb-4">Profit & Equipment Growth</Title>
              <AreaChart
                data={fiveYearProjection}
                index="year"
                categories={['profit', 'equipment']}
                colors={['emerald', 'amber']}
                valueFormatter={(value) => 
                  value > 10000 ? `${(value / 1000000).toFixed(1)}M` : `${value.toLocaleString()}`
                }
                className="h-64"
              />
            </Card>
          </Grid>

          <div className="mt-6 grid grid-cols-5 gap-4">
            {fiveYearProjection.map((year, index) => (
              <Card key={index} className="bg-red-800">
                <Text className="text-red-300 font-semibold">{year.year}</Text>
                <Metric className="text-white text-lg">
                  ${(year.revenue / 1000000).toFixed(1)}M
                </Metric>
                <Text className="text-green-400 text-sm">Revenue</Text>
                <Text className="text-red-400 text-xs">
                  {year.equipment.toLocaleString()} units
                </Text>
              </Card>
            ))}
          </div>
        </Card>

        {/* Service Tech AI Features for AAdvantage */}
        <Card className="bg-red-900 border-red-600">
          <TabGroup>
            <TabList className="mb-6">
              <Tab>Equipment Intelligence</Tab>
              <Tab>Revenue Optimization</Tab>
              <Tab>Service Efficiency</Tab>
              <Tab>Customer Retention</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">AI-Powered Equipment Intelligence for AAdvantage</Title>
                  <Text className="text-red-100 mb-4">
                    Ryan, this is where Service Tech AI transforms your business. Instead of waiting for 
                    equipment failures, your technicians get 2-3 week advance notice with 94.8% accuracy. 
                    Every piece of equipment becomes a predictable revenue source instead of an emergency expense.
                  </Text>
                  <Grid numItemsMd={3} className="gap-6">
                    <Card className="bg-red-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">Predictive Diagnostics</Title>
                      <Text className="text-red-200">
                        AI analyzes equipment patterns 24/7, detecting failures weeks before they happen. 
                        Your customers never experience unexpected breakdowns.
                      </Text>
                    </Card>
                    <Card className="bg-red-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">Automated Parts Forecasting</Title>
                      <Text className="text-red-200">
                        Parts ordered automatically before failures occur. Reduces inventory costs, 
                        increases margins, eliminates emergency ordering.
                      </Text>
                    </Card>
                    <Card className="bg-red-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">Real-Time Fleet Monitoring</Title>
                      <Text className="text-red-200">
                        Monitor all customer equipment from central dashboard. Identify issues across 
                        multiple locations before customers are affected.
                      </Text>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Revenue Optimization Through AI Intelligence</Title>
                  <Text className="text-red-100 mb-4">
                    Ryan, this is how Service Tech AI creates new revenue streams for AAdvantage. Every 
                    customer becomes a predictive maintenance subscriber, generating recurring monthly revenue 
                    while reducing your service costs and increasing customer satisfaction.
                  </Text>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Card className="bg-red-800">
                        <Text className="text-red-300">Monthly Subscription Revenue</Text>
                        <Metric className="text-white text-3xl">$297-$4,997</Metric>
                        <Text className="text-green-400">Per customer per month</Text>
                      </Card>
                      <Card className="bg-red-800">
                        <Text className="text-red-300">Parts Sales Increase</Text>
                        <Metric className="text-white text-3xl">35%</Metric>
                        <Text className="text-green-400">Through predictive ordering</Text>
                      </Card>
                    </div>
                    <div className="space-y-4">
                      <Card className="bg-red-800">
                        <Text className="text-red-300">Service Call Reduction</Text>
                        <Metric className="text-white text-3xl">60%</Metric>
                        <Text className="text-green-400">Fewer emergency calls</Text>
                      </Card>
                      <Card className="bg-red-800">
                        <Text className="text-red-300">Customer Lifetime Value</Text>
                        <Metric className="text-white text-3xl">$24,000</Metric>
                        <Text className="text-green-400">With predictive maintenance</Text>
                      </Card>
                    </div>
                  </div>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Service Technician Efficiency Revolution</Title>
                  <Text className="text-red-100 mb-4">
                    Ryan, your service technicians become 60% more efficient with Service Tech AI. Instead 
                    of reactive troubleshooting, they arrive knowing exactly what's wrong, with the right 
                    parts, ready for preventive maintenance. Same staff, dramatically more productive.
                  </Text>
                  <Grid numItemsMd={2} className="gap-6">
                    <Card className="bg-red-800">
                      <Title className="text-white mb-3">Before Service Tech AI</Title>
                      <ul className="space-y-2 text-red-300">
                        <li>• Reactive service calls after failures</li>
                        <li>• Diagnostic time on-site increases costs</li>
                        <li>• Multiple trips for parts and repairs</li>
                        <li>• Customer downtime hurts satisfaction</li>
                        <li>• Technician expertise varies widely</li>
                      </ul>
                    </Card>
                    <Card className="bg-red-800 border-green-500">
                      <Title className="text-white mb-3">After Service Tech AI</Title>
                      <ul className="space-y-2 text-green-300">
                        <li>• Predictive maintenance prevents failures</li>
                        <li>• AI diagnosis before technician arrives</li>
                        <li>• Right parts ordered automatically</li>
                        <li>• Scheduled maintenance during low-usage</li>
                        <li>• Every technician has AI expertise</li>
                      </ul>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Customer Retention Through AI Excellence</Title>
                  <Text className="text-red-100 mb-4">
                    Ryan, Service Tech AI creates customer stickiness that competitors cannot match. Your 
                    customers become dependent on predictive maintenance that prevents failures, reduces costs, 
                    and increases uptime. They can't get this technology from any other dealer.
                  </Text>
                  <Grid numItemsMd={3} className="gap-6">
                    <Card className="bg-red-800">
                      <Text className="text-red-300">Customer Satisfaction Rate</Text>
                      <Metric className="text-green-400 text-4xl">98.7%</Metric>
                      <Text className="text-red-400">With predictive maintenance</Text>
                    </Card>
                    <Card className="bg-red-800">
                      <Text className="text-red-300">Equipment Uptime</Text>
                      <Metric className="text-green-400 text-4xl">99.2%</Metric>
                      <Text className="text-red-400">Through failure prevention</Text>
                    </Card>
                    <Card className="bg-red-800">
                      <Text className="text-red-300">Customer Retention</Text>
                      <Metric className="text-green-400 text-4xl">96.4%</Metric>
                      <Text className="text-red-400">AI creates dependency</Text>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>
            </TabPanels>
          </TabGroup>
        </Card>
      </div>
    </div>
  );
};

export default AAdvantageDemo;