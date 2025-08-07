import { Link, useLocation } from 'wouter';
import {
  Card,
  Text,
  Button,
} from '@tremor/react';
import {
  HomeIcon,
  CogIcon,
  BuildingOffice2Icon,
  CurrencyDollarIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

/**
 * Navigation Component for Service Tech AI Platform
 * 
 * This navigation system guides Ryan Smith through the complete demo experience,
 * ensuring he sees every aspect of the Service Tech AI platform while maintaining
 * clear understanding of the business value at each step.
 */
const Navigation = () => {
  const [location] = useLocation();

  const navigationItems = [
    {
      path: '/',
      label: 'Home',
      description: 'Start your journey',
      icon: HomeIcon,
      color: 'slate',
    },
    {
      path: '/servicetech-demo',
      label: 'Service Tech AI Platform',
      description: 'Complete AI system demo',
      icon: CogIcon,
      color: 'blue',
    },
    {
      path: '/potential-partnership',
      label: 'Collaborative Opportunities',
      description: 'Business expansion potential',
      icon: BuildingOffice2Icon,
      color: 'red',
    },
    {
      path: '/handyguy-demo',
      label: 'HandyGuy AI Residential',
      description: '$120M market opportunity',
      icon: WrenchScrewdriverIcon,
      color: 'amber',
    },
    {
      path: '/pricing',
      label: 'Pricing & ROI',
      description: 'Investment & returns',
      icon: CurrencyDollarIcon,
      color: 'emerald',
    },
  ];

  return (
    <Card className="bg-slate-800/95 backdrop-blur-sm border-slate-700 sticky top-6 z-50 shadow-2xl">
      <div className="p-4">
        <Text className="text-white font-semibold mb-4 text-center text-lg">
          Service Tech AI Demo Navigation
        </Text>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <div className={`p-3 rounded-lg text-center cursor-pointer transition-all ${
                  isActive 
                    ? `bg-${item.color}-600 text-white` 
                    : `bg-slate-700 hover:bg-${item.color}-800 text-slate-300 hover:text-white`
                }`}>
                  <IconComponent className="h-6 w-6 mx-auto mb-2" />
                  <Text className={`text-xs font-medium ${
                    isActive ? 'text-white' : 'text-slate-300'
                  }`}>
                    {item.label}
                  </Text>
                  <Text className={`text-xs ${
                    isActive ? 'text-blue-200' : 'text-slate-500'
                  }`}>
                    {item.description}
                  </Text>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default Navigation;