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
  Badge,
  Callout,
  Button,
} from '@tremor/react';
import {
  HomeIcon,
  WrenchScrewdriverIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

/**
 * HandyGuy AI Demo - Residential Market Expansion Platform
 * 
 * This demonstrates how Service Tech AI expertise extends into the residential market,
 * creating a new revenue stream through home appliance predictive diagnostics.
 * Perfect for Ryan if he wants to diversify beyond commercial laundry.
 */
const HandyGuyDemo = () => {
  const residentialData = {
    targetHouseholds: 50000,
    monthlySubscription: 97,
    yearFiveRevenue: 120000000,
    midsouthPartnership: true,
    serviceCategories: 12,
    avgSavingsPerHousehold: 1200,
  };

  const residentialProjection = [
    { year: 'Year 1', subscribers: 5000, revenue: 5820000, profit: 1746000 },
    { year: 'Year 2', subscribers: 12500, revenue: 14550000, profit: 4365000 },
    { year: 'Year 3', subscribers: 25000, revenue: 29100000, profit: 8730000 },
    { year: 'Year 4', subscribers: 37500, revenue: 43650000, profit: 13095000 },
    { year: 'Year 5', subscribers: 50000, revenue: 58200000, profit: 17460000 },
  ];

  return (
    <div className="min-h-screen bg-amber-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HandyGuy AI Header */}
        <div className="mb-8">
          <div className="bg-amber-800 border border-amber-600 p-6 rounded-lg mb-6">
            <Flex justifyContent="between" alignItems="center">
              <div>
                <Title className="text-4xl font-bold text-white mb-2">
                  HandyGuy AI - Residential Market Platform
                </Title>
                <Text className="text-amber-200 text-lg mb-3">
                  Service Tech AI Expertise Extended to 50,000 Homeowners
                </Text>
                <Text className="text-amber-100 mb-3">
                  Ryan, even if commercial laundry isn't your focus, this residential platform 
                  shows another pathway. HandyGuy AI brings Nick's diagnostic expertise directly 
                  to homeowners through Midsouth Distribution partnerships, creating a $120M 
                  five-year opportunity in the residential appliance service market.
                </Text>
                <Badge size="lg" color="amber" className="bg-amber-700">
                  Powered by Service Tech AI Residential Intelligence
                </Badge>
              </div>
              <div className="text-right">
                <Text className="text-amber-200 text-sm">Target Households</Text>
                <Metric className="text-amber-300 text-3xl font-bold">
                  {(residentialData.targetHouseholds / 1000).toFixed(0)}K
                </Metric>
                <Text className="text-amber-400 text-sm">At $97/month each</Text>
              </div>
            </Flex>
          </div>
        </div>

        {/* Residential Market Opportunity */}
        <Grid numItemsMd={4} className="gap-6 mb-8">
          <Card className="bg-amber-900 border-amber-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-amber-300">Monthly Subscription Revenue</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  $97
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Per household</Text>
                <Text className="text-amber-400 text-xs mt-1">
                  Predictive appliance diagnostics
                </Text>
              </div>
              <HomeIcon className="h-8 w-8 text-amber-400" />
            </Flex>
          </Card>

          <Card className="bg-amber-900 border-amber-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-amber-300">Year 5 Revenue Projection</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  $120M
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Total market opportunity</Text>
                <Text className="text-amber-400 text-xs mt-1">
                  50,000 households at scale
                </Text>
              </div>
              <CurrencyDollarIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>

          <Card className="bg-amber-900 border-amber-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-amber-300">Avg Household Savings</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  ${residentialData.avgSavingsPerHousehold.toLocaleString()}
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Through prevention</Text>
                <Text className="text-amber-400 text-xs mt-1">
                  Emergency repairs avoided
                </Text>
              </div>
              <WrenchScrewdriverIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>

          <Card className="bg-amber-900 border-amber-700">
            <Flex justifyContent="between" alignItems="start">
              <div>
                <Text className="text-amber-300">Service Categories</Text>
                <Metric className="text-2xl font-bold text-white mt-1">
                  {residentialData.serviceCategories}
                </Metric>
                <Text className="text-green-400 text-sm mt-1">Appliance types covered</Text>
                <Text className="text-amber-400 text-xs mt-1">
                  From washers to HVAC systems
                </Text>
              </div>
              <ArrowTrendingUpIcon className="h-8 w-8 text-green-400" />
            </Flex>
          </Card>
        </Grid>

        {/* The Residential Opportunity Explanation */}
        <Card className="bg-amber-900 border-amber-600 mb-8">
          <Title className="text-white text-2xl mb-4">The HandyGuy AI Residential Opportunity</Title>
          <Text className="text-amber-100 mb-4">
            Ryan, this represents a completely different market approach. Even if AAdvantage commercial 
            laundry isn't the right fit, HandyGuy AI demonstrates how Service Tech AI expertise 
            translates into residential appliance diagnostics. This platform serves 50,000 households 
            with the same predictive intelligence that works in commercial settings.
          </Text>
          <Text className="text-amber-100 mb-4">
            Through family-owned Midsouth Distribution partnerships, HandyGuy AI provides homeowners 
            with step-by-step repair guides, emergency service connections, and predictive maintenance 
            for all household appliances. It's Nick's commercial expertise packaged for residential consumers.
          </Text>
          <div className="bg-amber-800 p-4 rounded-lg">
            <Text className="text-amber-200 font-semibold mb-2">Residential Market Benefits:</Text>
            <ul className="space-y-2 text-amber-100">
              <li>• $97/month subscription per household - affordable for homeowners</li>
              <li>• Predictive diagnostics prevent expensive emergency repairs</li>
              <li>• Step-by-step video tutorials reduce service call needs</li>
              <li>• Emergency technician connection when needed</li>
              <li>• Parts discount through Midsouth Distribution network</li>
            </ul>
          </div>
        </Card>

        {/* 5-Year Residential Growth */}
        <Card className="bg-amber-900 border-amber-600 mb-8">
          <Title className="text-white text-2xl mb-4">HandyGuy AI 5-Year Growth Trajectory</Title>
          <Text className="text-amber-100 mb-6">
            Ryan, this shows how residential market scales differently than commercial. Instead of 
            large equipment deals, it's volume-based subscriptions that create predictable recurring 
            revenue. The growth curve starts slower but becomes massive through household adoption.
          </Text>
          
          <Grid numItemsMd={2} className="gap-6">
            <Card className="bg-amber-800">
              <Title className="text-white mb-4">Subscriber & Revenue Growth</Title>
              <AreaChart
                data={residentialProjection}
                index="year"
                categories={['revenue', 'subscribers']}
                colors={['amber', 'emerald']}
                valueFormatter={(value) => 
                  value > 100000 ? `$${(value / 1000000).toFixed(1)}M` : value.toLocaleString()
                }
                className="h-64"
              />
            </Card>

            <Card className="bg-amber-800">
              <Title className="text-white mb-4">Profit Margins</Title>
              <AreaChart
                data={residentialProjection}
                index="year"
                categories={['profit']}
                colors={['emerald']}
                valueFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                className="h-64"
              />
            </Card>
          </Grid>

          <div className="mt-6 grid grid-cols-5 gap-4">
            {residentialProjection.map((year, index) => (
              <Card key={index} className="bg-amber-800">
                <Text className="text-amber-300 font-semibold">{year.year}</Text>
                <Metric className="text-white text-lg">
                  {year.subscribers.toLocaleString()}
                </Metric>
                <Text className="text-green-400 text-sm">Subscribers</Text>
                <Text className="text-amber-400 text-xs">
                  ${(year.revenue / 1000000).toFixed(1)}M Revenue
                </Text>
              </Card>
            ))}
          </div>
        </Card>

        {/* HandyGuy AI Service Features */}
        <Card className="bg-amber-900 border-amber-600">
          <TabGroup>
            <TabList className="mb-6">
              <Tab>Home Diagnostics</Tab>
              <Tab>Service Network</Tab>
              <Tab>Educational Content</Tab>
              <Tab>Investment Opportunity</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">AI-Powered Home Appliance Diagnostics</Title>
                  <Text className="text-amber-100 mb-4">
                    Ryan, HandyGuy AI brings the same diagnostic intelligence that works in commercial 
                    laundry directly to homeowners. Each household gets access to Nick's 30+ years of 
                    expertise through AI that predicts appliance failures before they happen.
                  </Text>
                  <Grid numItemsMd={3} className="gap-6">
                    <Card className="bg-amber-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">Smart Appliance Monitoring</Title>
                      <Text className="text-amber-200">
                        AI monitors washers, dryers, dishwashers, HVAC systems, and more. 
                        Homeowners get alerts before failures occur.
                      </Text>
                    </Card>
                    <Card className="bg-amber-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">DIY Repair Guides</Title>
                      <Text className="text-amber-200">
                        Step-by-step video tutorials help homeowners fix common issues 
                        without expensive service calls.
                      </Text>
                    </Card>
                    <Card className="bg-amber-800">
                      <CheckCircleIcon className="h-8 w-8 text-green-400 mb-3" />
                      <Title className="text-white mb-2">Emergency Service Connection</Title>
                      <Text className="text-amber-200">
                        When DIY isn't enough, instant connection to qualified technicians 
                        through Midsouth Distribution network.
                      </Text>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Midsouth Distribution Partnership Network</Title>
                  <Text className="text-amber-100 mb-4">
                    Ryan, this shows the power of family-owned business partnerships. Midsouth 
                    Distribution provides the service network, parts supply, and technician 
                    connections that make HandyGuy AI a complete residential solution.
                  </Text>
                  <Grid numItemsMd={2} className="gap-6">
                    <Card className="bg-amber-800">
                      <Title className="text-white mb-3">Service Network Benefits</Title>
                      <ul className="space-y-2 text-green-300">
                        <li>• Qualified technician network across all markets</li>
                        <li>• Parts supply chain through Midsouth partnerships</li>
                        <li>• Emergency service within 4-hour response time</li>
                        <li>• Volume discounts passed to subscribers</li>
                        <li>• Quality guarantee on all service work</li>
                      </ul>
                    </Card>
                    <Card className="bg-amber-800">
                      <Title className="text-white mb-3">Partnership Revenue Model</Title>
                      <ul className="space-y-2 text-amber-300">
                        <li>• $97/month subscription revenue shared</li>
                        <li>• Parts sales commission on all orders</li>
                        <li>• Service call referral fees</li>
                        <li>• Volume bonuses at scale milestones</li>
                        <li>• White-label branding opportunities</li>
                      </ul>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Educational Content & Step-by-Step Guidance</Title>
                  <Text className="text-amber-100 mb-4">
                    Ryan, this is where HandyGuy AI differentiates from simple service calls. 
                    Homeowners learn to maintain their appliances through Nick's expertise, 
                    creating educated customers who understand the value of preventive care.
                  </Text>
                  <Grid numItemsMd={2} className="gap-6">
                    <Card className="bg-amber-800">
                      <Title className="text-white mb-3">Video Tutorial Library</Title>
                      <div className="space-y-2 text-amber-300">
                        <p>• 500+ step-by-step repair videos</p>
                        <p>• Seasonal maintenance checklists</p>
                        <p>• Troubleshooting decision trees</p>
                        <p>• Parts identification guides</p>
                        <p>• Safety protocols for DIY repairs</p>
                      </div>
                    </Card>
                    <Card className="bg-amber-800">
                      <Title className="text-white mb-3">Interactive Diagnostics</Title>
                      <div className="space-y-2 text-amber-300">
                        <p>• AI-powered symptom analysis</p>
                        <p>• Photo-based problem identification</p>
                        <p>• Audio diagnostic for unusual sounds</p>
                        <p>• Performance monitoring over time</p>
                        <p>• Predictive maintenance scheduling</p>
                      </div>
                    </Card>
                  </Grid>
                </div>
              </TabPanel>

              <TabPanel>
                <div className="space-y-4">
                  <Title className="text-white mb-3">Investment Opportunity in Residential Market</Title>
                  <Text className="text-amber-100 mb-4">
                    Ryan, even if commercial laundry isn't your focus, HandyGuy AI represents 
                    a $120M investment opportunity in the residential service market. This platform 
                    scales through subscription volume rather than high-ticket equipment sales.
                  </Text>
                  <Grid numItemsMd={2} className="gap-6">
                    <Card className="bg-amber-800 border-green-500">
                      <Title className="text-white mb-3">Investment Highlights</Title>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <Text className="text-amber-300">Market Size:</Text>
                          <Text className="text-white">$120M (5-year)</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text className="text-amber-300">Monthly Recurring:</Text>
                          <Text className="text-white">$97 per household</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text className="text-amber-300">Target Scale:</Text>
                          <Text className="text-white">50,000 households</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text className="text-amber-300">Customer LTV:</Text>
                          <Text className="text-white">$5,820 per household</Text>
                        </div>
                      </div>
                    </Card>
                    <Card className="bg-amber-800">
                      <Title className="text-white mb-3">Scaling Potential</Title>
                      <Text className="text-amber-200 mb-3">
                        This residential model scales differently than commercial. Instead of 
                        large equipment sales, it's volume-based recurring revenue that compounds 
                        over time. Perfect for investors who understand subscription businesses.
                      </Text>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Explore Investment Options
                      </Button>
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

export default HandyGuyDemo;