import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  Shield, 
  BarChart3, 
  Cpu,
  Target,
  TrendingUp
} from "lucide-react";

interface EnterpriseCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  value: string;
  features: string[];
  ctaText?: string;
  precision?: boolean;
}

const EnterpriseCard: React.FC<EnterpriseCardProps> = ({
  icon,
  title,
  description,
  value,
  features,
  ctaText = "Learn More",
  precision = true
}) => {
  return (
    <Card className={`
      bg-white 
      ${precision ? 'border-2 border-gray-200' : 'border-0'}
      ${precision ? 'shadow-[0_2px_8px_rgba(0,0,0,0.04)]' : 'shadow-lg'}
      hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)]
      transition-all duration-300 
      hover:transform hover:-translate-y-1
      ${precision ? 'rounded-lg' : 'rounded-2xl'}
      overflow-hidden
      group
    `}>
      {/* Precision top border */}
      {precision && (
        <div className="h-1 w-full bg-gradient-to-r from-blue-600 to-emerald-500" />
      )}
      
      <CardHeader className={`${precision ? 'p-6' : 'p-8'} pb-4`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`
            ${precision ? 'p-3 rounded-lg' : 'p-4 rounded-xl'} 
            bg-gradient-to-br from-blue-50 to-emerald-50
            ${precision ? 'border border-blue-100' : ''}
          `}>
            {icon}
          </div>
          <Badge variant="outline" className="text-xs font-semibold text-emerald-600 border-emerald-200">
            {value}
          </Badge>
        </div>
        
        <CardTitle className={`
          ${precision ? 'text-xl' : 'text-2xl'} 
          font-bold text-gray-900 mb-3
          ${precision ? 'leading-tight' : 'leading-relaxed'}
        `}>
          {title}
        </CardTitle>
        
        <p className={`
          text-gray-600 
          ${precision ? 'text-sm leading-relaxed' : 'text-base leading-relaxed'}
        `}>
          {description}
        </p>
      </CardHeader>
      
      <CardContent className={`${precision ? 'px-6 pb-6' : 'px-8 pb-8'}`}>
        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle className={`
                ${precision ? 'w-4 h-4 mt-0.5' : 'w-5 h-5 mt-0.5'} 
                text-emerald-500 
                ${precision ? 'mr-2' : 'mr-3'} 
                flex-shrink-0
              `} />
              <span className={`
                text-gray-700 
                ${precision ? 'text-sm' : 'text-base'}
                ${precision ? 'font-medium' : 'font-normal'}
              `}>
                {feature}
              </span>
            </div>
          ))}
        </div>
        
        <Button className={`
          w-full 
          bg-gradient-to-r from-blue-600 to-blue-700 
          hover:from-blue-700 hover:to-blue-800
          text-white 
          ${precision ? 'h-10 text-sm' : 'h-12 text-base'}
          font-semibold
          ${precision ? 'rounded-md' : 'rounded-lg'}
          transition-all duration-200
          group-hover:shadow-lg
        `}>
          {ctaText}
          <ArrowRight className={`${precision ? 'ml-2 w-4 h-4' : 'ml-2 w-5 h-5'}`} />
        </Button>
      </CardContent>
    </Card>
  );
};

interface EnterpriseStatsProps {
  precision?: boolean;
}

const EnterpriseStats: React.FC<EnterpriseStatsProps> = ({ precision = true }) => {
  const stats = [
    { value: "92%", label: "AI Accuracy", subtext: "Validated diagnostics", icon: <Target className="w-6 h-6 text-blue-600" /> },
    { value: "99.9%", label: "Uptime SLA", subtext: "Enterprise reliability", icon: <Shield className="w-6 h-6 text-emerald-600" /> },
    { value: "$156K", label: "Avg. Savings", subtext: "Per location annually", icon: <TrendingUp className="w-6 h-6 text-purple-600" /> },
    { value: "60s", label: "Setup Time", subtext: "One-click deployment", icon: <Zap className="w-6 h-6 text-orange-600" /> }
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-${precision ? '4' : '6'}`}>
      {stats.map((stat, index) => (
        <div key={index} className={`
          bg-white 
          ${precision ? 'border border-gray-200 rounded-lg p-6' : 'rounded-xl p-8 shadow-lg'}
          text-center
          hover:shadow-lg
          transition-all duration-300
          hover:transform hover:-translate-y-1
        `}>
          <div className={`
            ${precision ? 'mb-3' : 'mb-4'} 
            flex justify-center
          `}>
            {stat.icon}
          </div>
          <div className={`
            ${precision ? 'text-2xl' : 'text-3xl'} 
            font-black text-gray-900 mb-2
          `}>
            {stat.value}
          </div>
          <div className={`
            ${precision ? 'text-sm' : 'text-base'} 
            font-semibold text-gray-700 mb-1
          `}>
            {stat.label}
          </div>
          <div className={`
            ${precision ? 'text-xs' : 'text-sm'} 
            text-gray-500
          `}>
            {stat.subtext}
          </div>
        </div>
      ))}
    </div>
  );
};

const EnterpriseInterface = {
  Card: EnterpriseCard,
  Stats: EnterpriseStats
};

export default EnterpriseInterface;