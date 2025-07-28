import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building, Store, Globe } from "lucide-react";

interface BusinessSizeSelectorProps {
  onSizeSelect: (size: 'single' | 'chain' | 'enterprise') => void;
  selectedSize: string;
}

export default function BusinessSizeSelector({ onSizeSelect, selectedSize }: BusinessSizeSelectorProps) {
  const businessSizes = [
    {
      id: 'single',
      name: 'Single Location',
      icon: <Store className="h-8 w-8" />,
      description: 'One laundromat location with simple, easy-to-use integrations',
      features: ['Essential accounting & payments', 'Local marketing tools', 'Basic staff management', 'Simple setup'],
      integrationCount: '8-12 integrations',
      complexity: 'Simple & Easy',
      color: 'bg-green-50 border-green-200'
    },
    {
      id: 'chain',
      name: 'Small Chain',
      icon: <Building className="h-8 w-8" />,
      description: '2-10 locations with enhanced operations and staff management',
      features: ['Multi-location accounting', 'Staff scheduling', 'Customer analytics', 'Marketing automation'],
      integrationCount: '15-20 integrations',
      complexity: 'Moderate',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: <Globe className="h-8 w-8" />,
      description: '10+ locations with full enterprise features and advanced analytics',
      features: ['Enterprise ERP', 'Advanced CRM', 'Business intelligence', 'Custom integrations'],
      integrationCount: '25+ integrations',
      complexity: 'Advanced',
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Business Size</h2>
        <p className="text-gray-600">We'll customize your integrations to match your business complexity and needs</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {businessSizes.map((size) => (
          <Card 
            key={size.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedSize === size.id 
                ? `${size.color} ring-2 ring-offset-2 ring-blue-500` 
                : 'hover:border-gray-300'
            }`}
            onClick={() => onSizeSelect(size.id as 'single' | 'chain' | 'enterprise')}
          >
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <div className="flex justify-center text-blue-600">
                  {size.icon}
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{size.name}</h3>
                  <p className="text-sm text-gray-600 mt-2">{size.description}</p>
                </div>
                
                <div className="space-y-2">
                  <Badge variant="outline" className="text-xs">
                    {size.integrationCount}
                  </Badge>
                  <Badge variant="outline" className="text-xs ml-2">
                    {size.complexity}
                  </Badge>
                </div>
                
                <ul className="text-sm text-gray-600 space-y-1">
                  {size.features.map((feature, index) => (
                    <li key={index} className="flex items-center justify-start">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={selectedSize === size.id ? "default" : "outline"}
                  className="w-full"
                  onClick={() => onSizeSelect(size.id as 'single' | 'chain' | 'enterprise')}
                >
                  {selectedSize === size.id ? 'Selected' : 'Select'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}