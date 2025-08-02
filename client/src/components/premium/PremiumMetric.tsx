import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PremiumMetricProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

export function PremiumMetric({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  variant = 'default',
  className
}: PremiumMetricProps) {
  const variants = {
    default: 'text-white',
    success: 'text-green-400',
    warning: 'text-yellow-400',
    danger: 'text-red-400',
    info: 'text-blue-400'
  };

  const trendIcons = {
    up: <TrendingUp className="w-4 h-4 text-green-400" />,
    down: <TrendingDown className="w-4 h-4 text-red-400" />,
    neutral: <Minus className="w-4 h-4 text-slate-400" />
  };

  const trendColors = {
    up: 'text-green-400',
    down: 'text-red-400',
    neutral: 'text-slate-400'
  };

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400 tracking-wide">
          {title}
        </p>
        {icon && (
          <div className="p-1.5 bg-slate-700 rounded-md">
            {icon}
          </div>
        )}
      </div>
      
      <div className="flex items-baseline gap-2">
        <p className={cn('text-2xl font-bold tracking-tight', variants[variant])}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </p>
        
        {trend && trendValue && (
          <div className="flex items-center gap-1">
            {trendIcons[trend]}
            <span className={cn('text-sm font-medium', trendColors[trend])}>
              {trendValue}
            </span>
          </div>
        )}
      </div>
      
      {subtitle && (
        <p className="text-xs text-slate-500 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
}