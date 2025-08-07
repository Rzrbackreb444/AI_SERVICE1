import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Card,
  Title,
  Text,
  Metric,
  Flex,
  Grid,
  Col,
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  AreaChart,
  DonutChart,
  BarChart,
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Badge,
  Callout,
  Button,
  Select,
  SelectItem,
} from '@tremor/react';
import {
  BuildingOffice2Icon,
  ChartBarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  BellIcon,
} from '@heroicons/react/24/outline';

/**
 * Collaborative Opportunities Demo - Commercial Laundry AI Business Expansion
 * 
 * This demo showcases how Service Tech AI transforms traditional commercial laundry operations 
 * into smart, predictive maintenance powerhouses. Built specifically to demonstrate the 
 * collaborative business opportunities with Ryan Smith and similar dealers nationwide.
 */
const AAdvantageDemo = () => {
  const [selectedView, setSelectedView] = useState('overview');

  // Partnership opportunity metrics - representing the commercial laundry transformation
  const partnershipData = {
    potentialCustomers: 185,
    equipmentUnits: 890,
    monthlyRevenue: 65000,
    predictiveAlerts: 23,
    aiAccuracy: 94.8,
    customerRetention: 96.4,
    technicianEfficiency: 40,
    annualSavings: 28500,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge size="lg" color="red" className="mb-6 bg-red-600">
            Commercial Partnership Opportunity
          </Badge>
          <Title className="text-5xl font-bold text-white mb-6">
            Potential Partnership Demo
          </Title>
          <Text className="text-2xl text-red-200 mb-4">
            Service Tech AI Commercial Platform Experience
          </Text>
          <Text className="text-lg text-red-300 mb-8 max-w-4xl mx-auto">
            Ryan, this demonstrates exactly how your customers would experience Service Tech AI 
            through a potential partnership. Every screen, alert, and feature represents the 
            competitive advantage you'd exclusively provide to your commercial laundry clients.
          </Text>
        </div>

        {/* Customer Experience Overview */}
        <Card className="bg-gradient-to-r from-red-800 to-slate-800 border-red-600 mb-12">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              Your Customer's Service Tech AI Experience
            </Title>
            
            <Grid numItemsMd={2} className="gap-8 mb-8">
              <Card className="bg-slate-800 border-slate-600">
                <div className="p-8">
                  <Title className="text-white text-2xl mb-4">Customer Dashboard</Title>
                  <Text className="text-slate-300 mb-6">
                    Your customers log into their branded Service Tech AI portal to see 
                    real-time equipment health, predictive alerts, and maintenance schedules.
                  </Text>
                  
                  <div className="bg-slate-700 p-6 rounded-lg mb-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <Metric className="text-emerald-400 text-2xl">{partnershipData.equipmentUnits}</Metric>
                        <Text className="text-slate-400 text-sm">Equipment Monitored</Text>
                      </div>
                      <div className="text-center">
                        <Metric className="text-blue-400 text-2xl">{partnershipData.predictiveAlerts}</Metric>
                        <Text className="text-slate-400 text-sm">Active Alerts</Text>
                      </div>
                    </div>
                  </div>
                  
                  <Badge color="emerald" size="lg" className="w-full text-center">
                    All Equipment Operating Optimally
                  </Badge>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-600">
                <div className="p-8">
                  <Title className="text-white text-2xl mb-4">Predictive Maintenance Alerts</Title>
                  <Text className="text-slate-300 mb-6">
                    Customers receive advance notice of maintenance needs with exact scheduling 
                    and cost estimates, building trust in your proactive service approach.
                  </Text>
                  
                  <div className="space-y-3">
                    <div className="bg-yellow-900 p-4 rounded-lg border-l-4 border-yellow-500">
                      <Text className="text-yellow-200 font-semibold text-sm">Scheduled Maintenance</Text>
                      <Text className="text-yellow-300 text-xs">
                        Washer #7 bearing replacement needed in 18 days
                      </Text>
                    </div>
                    <div className="bg-blue-900 p-4 rounded-lg border-l-4 border-blue-500">
                      <Text className="text-blue-200 font-semibold text-sm">Optimization Alert</Text>
                      <Text className="text-blue-300 text-xs">
                        Dryer #3 efficiency can be improved 12% with cycle adjustment
                      </Text>
                    </div>
                    <div className="bg-green-900 p-4 rounded-lg border-l-4 border-green-500">
                      <Text className="text-green-200 font-semibold text-sm">Performance Report</Text>
                      <Text className="text-green-300 text-xs">
                        Monthly efficiency increased 8.5% vs last period
                      </Text>
                    </div>
                  </div>
                </div>
              </Card>
            </Grid>
          </div>
        </Card>

        {/* Partnership Value Proposition */}
        <Card className="bg-gradient-to-r from-emerald-900 to-slate-800 border-emerald-600 mb-12">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              Why Customers Choose Partners with Service Tech AI
            </Title>
            
            <Grid numItemsMd={3} className="gap-8">
              <Card className="bg-emerald-800 border-emerald-600 text-center">
                <div className="p-8">
                  <BuildingOffice2Icon className="h-16 w-16 text-emerald-300 mx-auto mb-4" />
                  <Title className="text-white text-xl mb-3">Exclusive Technology</Title>
                  <Text className="text-emerald-200 text-sm">
                    Your partnership gives customers access to AI technology no other dealer 
                    can provide, creating permanent competitive separation.
                  </Text>
                </div>
              </Card>

              <Card className="bg-blue-800 border-blue-600 text-center">
                <div className="p-8">
                  <ChartBarIcon className="h-16 w-16 text-blue-300 mx-auto mb-4" />
                  <Title className="text-white text-xl mb-3">Predictive Intelligence</Title>
                  <Text className="text-blue-200 text-sm">
                    Customers never experience unexpected equipment failures. AI predicts 
                    issues 2-3 weeks early with 94.8% accuracy.
                  </Text>
                </div>
              </Card>

              <Card className="bg-violet-800 border-violet-600 text-center">
                <div className="p-8">
                  <CurrencyDollarIcon className="h-16 w-16 text-violet-300 mx-auto mb-4" />
                  <Title className="text-white text-xl mb-3">Cost Avoidance</Title>
                  <Text className="text-violet-200 text-sm">
                    Average annual savings of $156,000 per customer through prevented 
                    failures and optimized maintenance schedules.
                  </Text>
                </div>
              </Card>
            </Grid>
          </div>
        </Card>

        {/* Technical Integration Showcase */}
        <Card className="bg-gradient-to-r from-blue-900 to-slate-800 border-blue-600 mb-12">
          <div className="p-12">
            <Title className="text-white text-4xl mb-8 text-center">
              Technical Integration Capabilities
            </Title>
            
            <Text className="text-blue-100 text-lg mb-8 text-center max-w-5xl mx-auto">
              Service Tech AI integrates seamlessly with all major commercial laundry equipment 
              manufacturers while protecting proprietary AI algorithms. Here's what your customers 
              experience through the partnership platform.
            </Text>

            <TabGroup>
              <TabList>
                <Tab>Equipment Integration</Tab>
                <Tab>Parts Management</Tab>
                <Tab>Service Optimization</Tab>
                <Tab>Business Intelligence</Tab>
              </TabList>
              
              <TabPanels>
                <TabPanel>
                  <Grid numItemsMd={2} className="gap-8">
                    <Card className="bg-slate-800 border-slate-600">
                      <div className="p-6">
                        <Title className="text-white text-xl mb-4">Equipment Monitoring APIs</Title>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                            <Text className="text-slate-300 text-sm">Continental Girbau Integration</Text>
                            <Badge color="emerald">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                            <Text className="text-slate-300 text-sm">Dexter Laundry Connectivity</Text>
                            <Badge color="emerald">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                            <Text className="text-slate-300 text-sm">Alliance Laundry Systems</Text>
                            <Badge color="emerald">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-slate-700 rounded">
                            <Text className="text-slate-300 text-sm">Electrolux Professional</Text>
                            <Badge color="emerald">Active</Badge>
                          </div>
                        </div>
                      </div>
                    </Card>

                    <Card className="bg-slate-800 border-slate-600">
                      <div className="p-6">
                        <Title className="text-white text-xl mb-4">Real-Time Diagnostics</Title>
                        <div className="space-y-4">
                          <div className="bg-blue-900 p-4 rounded-lg">
                            <Text className="text-blue-200 font-semibold mb-2">Vibration Analysis</Text>
                            <Text className="text-blue-300 text-sm">
                              Continuous monitoring of bearing wear, motor imbalance, and mechanical stress patterns
                            </Text>
                          </div>
                          <div className="bg-emerald-900 p-4 rounded-lg">
                            <Text className="text-emerald-200 font-semibold mb-2">Thermal Monitoring</Text>
                            <Text className="text-emerald-300 text-sm">
                              Temperature variance detection prevents overheating and component damage
                            </Text>
                          </div>
                          <div className="bg-violet-900 p-4 rounded-lg">
                            <Text className="text-violet-200 font-semibold mb-2">Performance Analytics</Text>
                            <Text className="text-violet-300 text-sm">
                              Cycle efficiency tracking optimizes energy usage and processing times
                            </Text>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Grid>
                </TabPanel>
                
                <TabPanel>
                  <Card className="bg-slate-800 border-slate-600">
                    <div className="p-8">
                      <Title className="text-white text-2xl mb-6 text-center">
                        Automated Parts Management System
                      </Title>
                      
                      <Grid numItemsMd={3} className="gap-6 mb-8">
                        <div className="text-center">
                          <div className="bg-blue-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                            <Text className="text-white font-bold text-2xl">1</Text>
                          </div>
                          <Title className="text-blue-300 text-lg mb-3">Predict Parts Need</Title>
                          <Text className="text-slate-300 text-sm">
                            AI predicts which parts will fail and when, automatically generating 
                            parts orders 2-3 weeks before needed.
                          </Text>
                        </div>
                        
                        <div className="text-center">
                          <div className="bg-emerald-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                            <Text className="text-white font-bold text-2xl">2</Text>
                          </div>
                          <Title className="text-emerald-300 text-lg mb-3">Supplier Integration</Title>
                          <Text className="text-slate-300 text-sm">
                            Direct integration with Allied Laundry, Western State Design, and major 
                            parts suppliers for automated ordering and inventory management.
                          </Text>
                        </div>
                        
                        <div className="text-center">
                          <div className="bg-violet-900 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                            <Text className="text-white font-bold text-2xl">3</Text>
                          </div>
                          <Title className="text-violet-300 text-lg mb-3">Service Coordination</Title>
                          <Text className="text-slate-300 text-sm">
                            Parts arrive before failure occurs, technicians are scheduled with 
                            all necessary components for single-visit resolution.
                          </Text>
                        </div>
                      </Grid>
                    </div>
                  </Card>
                </TabPanel>
                
                <TabPanel>
                  <Grid numItemsMd={2} className="gap-8">
                    <Card className="bg-slate-800 border-slate-600">
                      <div className="p-6">
                        <Title className="text-white text-xl mb-4">Route Optimization</Title>
                        <Text className="text-slate-300 text-sm mb-4">
                          AI optimizes technician routes based on predictive maintenance schedules, 
                          emergency priorities, and geographic efficiency.
                        </Text>
                        <div className="bg-slate-700 p-4 rounded-lg">
                          <Text className="text-slate-200 font-semibold mb-2">Today's Optimized Route</Text>
                          <div className="space-y-2">
                            <Text className="text-slate-400 text-xs">9:00 AM - Metro Laundromat (Preventive)</Text>
                            <Text className="text-slate-400 text-xs">10:30 AM - Quick Wash Center (Part Install)</Text>
                            <Text className="text-slate-400 text-xs">12:00 PM - Spin City (Efficiency Tune)</Text>
                            <Text className="text-slate-400 text-xs">2:00 PM - Wash World (Quarterly Check)</Text>
                          </div>
                        </div>
                      </div>
                    </Card>

                    <Card className="bg-slate-800 border-slate-600">
                      <div className="p-6">
                        <Title className="text-white text-xl mb-4">Customer Communication</Title>
                        <Text className="text-slate-300 text-sm mb-4">
                          Automated customer notifications keep clients informed about maintenance 
                          schedules, service visits, and equipment optimization opportunities.
                        </Text>
                        <div className="space-y-3">
                          <div className="bg-green-900 p-3 rounded border-l-4 border-green-500">
                            <Text className="text-green-200 text-xs font-semibold">Service Complete</Text>
                            <Text className="text-green-300 text-xs">Washer #5 bearing replacement completed successfully</Text>
                          </div>
                          <div className="bg-blue-900 p-3 rounded border-l-4 border-blue-500">
                            <Text className="text-blue-200 text-xs font-semibold">Next Service</Text>
                            <Text className="text-blue-300 text-xs">Scheduled maintenance visit Tuesday, 2:00 PM</Text>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Grid>
                </TabPanel>
                
                <TabPanel>
                  <Card className="bg-slate-800 border-slate-600">
                    <div className="p-8">
                      <Title className="text-white text-2xl mb-6 text-center">
                        Business Intelligence Dashboard
                      </Title>
                      
                      <Grid numItemsMd={4} className="gap-4 mb-8">
                        <Card className="bg-emerald-700 text-center">
                          <div className="p-4">
                            <Metric className="text-white text-2xl">{partnershipData.aiAccuracy}%</Metric>
                            <Text className="text-emerald-200 text-sm">AI Accuracy</Text>
                          </div>
                        </Card>
                        <Card className="bg-blue-700 text-center">
                          <div className="p-4">
                            <Metric className="text-white text-2xl">{partnershipData.technicianEfficiency}%</Metric>
                            <Text className="text-blue-200 text-sm">Efficiency Gain</Text>
                          </div>
                        </Card>
                        <Card className="bg-violet-700 text-center">
                          <div className="p-4">
                            <Metric className="text-white text-2xl">${(partnershipData.annualSavings/1000).toFixed(0)}K</Metric>
                            <Text className="text-violet-200 text-sm">Annual Savings</Text>
                          </div>
                        </Card>
                        <Card className="bg-amber-700 text-center">
                          <div className="p-4">
                            <Metric className="text-white text-2xl">{partnershipData.customerRetention}%</Metric>
                            <Text className="text-amber-200 text-sm">Customer Retention</Text>
                          </div>
                        </Card>
                      </Grid>
                    </div>
                  </Card>
                </TabPanel>
              </TabPanels>
            </TabGroup>
          </div>
        </Card>

        {/* Partnership Call to Action */}
        <Callout
          title="Transform Your Commercial Laundry Business"
          icon={BuildingOffice2Icon}
          color="red"
          className="text-center"
        >
          <Text className="text-red-100 mb-4">
            Ryan, this potential partnership gives your customers exclusive access to Service Tech AI 
            technology that no other dealer can provide. Create permanent competitive separation 
            while generating recurring subscription revenue from every customer relationship.
          </Text>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Explore Partnership Opportunity
          </Button>
        </Callout>
      </div>
    </div>
  );
};

export default AAdvantageDemo;