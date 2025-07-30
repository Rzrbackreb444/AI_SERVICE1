import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface IndustrialPanelProps {
  title: string;
  status?: 'operational' | 'warning' | 'critical' | 'offline';
  children: ReactNode;
  className?: string;
}

export function IndustrialPanel({ title, status = 'operational', children, className }: IndustrialPanelProps) {
  const statusColors = {
    operational: 'border-green-300 bg-green-50',
    warning: 'border-orange-300 bg-orange-50', 
    critical: 'border-red-300 bg-red-50',
    offline: 'border-gray-300 bg-gray-50'
  };

  const statusIndicators = {
    operational: 'bg-green-500',
    warning: 'bg-orange-500',
    critical: 'bg-red-500', 
    offline: 'bg-gray-500'
  };

  return (
    <Card className={cn(statusColors[status], className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between font-mono text-steel-900">
          <span className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", statusIndicators[status])}></div>
            {title}
          </span>
          <Badge className="bg-steel-600 text-white font-mono text-xs">
            {status.toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}

interface IndustrialButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'steel' | 'emergency';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function IndustrialButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  className,
  disabled = false
}: IndustrialButtonProps) {
  const variantStyles = {
    primary: 'bg-steel-600 hover:bg-steel-700 text-white border-steel-700',
    secondary: 'bg-steel-100 hover:bg-steel-200 text-steel-900 border-steel-300',
    danger: 'bg-red-600 hover:bg-red-700 text-white border-red-700',
    steel: 'bg-steel-600 hover:bg-steel-700 text-white border-steel-700',
    emergency: 'bg-red-600 hover:bg-red-700 text-white border-red-700 animate-pulse'
  };

  const sizeStyles = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'font-mono border-2 transition-all duration-200',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </Button>
  );
}

interface IndustrialHeaderProps {
  title: string;
  subtitle?: string;
  controls?: ReactNode;
}

export function IndustrialHeader({ title, subtitle, controls }: IndustrialHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-steel-800 to-steel-900 text-white p-3 sm:p-4 md:p-6 rounded-lg mb-4 md:mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl md:text-3xl font-mono font-bold tracking-wider">{title}</h1>
          {subtitle && (
            <p className="text-steel-300 font-mono text-xs sm:text-sm mt-1">{subtitle}</p>
          )}
        </div>
        {controls && (
          <div className="flex items-center gap-2 sm:gap-3">
            {controls}
          </div>
        )}
      </div>
    </div>
  );
}

interface IndustrialGridProps {
  children: ReactNode;
  className?: string;
}

export function IndustrialGrid({ children, className }: IndustrialGridProps) {
  return (
    <div className={cn("min-h-screen bg-steel-50 p-2 sm:p-4 md:p-6", className)}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}

interface MachineDisplayProps {
  id: string;
  status: 'online' | 'offline' | 'maintenance' | 'error';
  temp: number;
  pressure: number;
  rpm: number;
  efficiency: number;
}

export function MachineDisplay({ id, status, temp, pressure, rpm, efficiency }: MachineDisplayProps) {
  const statusColors = {
    online: 'border-green-400 bg-green-50',
    offline: 'border-gray-400 bg-gray-50',
    maintenance: 'border-yellow-400 bg-yellow-50',
    error: 'border-red-400 bg-red-50'
  };

  const statusIndicators = {
    online: 'bg-green-500 animate-pulse',
    offline: 'bg-gray-500',
    maintenance: 'bg-yellow-500 animate-pulse',
    error: 'bg-red-500 animate-pulse'
  };

  return (
    <div className={cn("p-4 border-2 rounded-lg", statusColors[status])}>
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono font-bold text-steel-900">{id}</span>
        <div className={cn("w-3 h-3 rounded-full", statusIndicators[status])}></div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="font-mono text-steel-600">TEMP:</span>
          <span className="font-mono font-bold ml-1">{temp}°F</span>
        </div>
        <div>
          <span className="font-mono text-steel-600">PSI:</span>
          <span className="font-mono font-bold ml-1">{pressure}</span>
        </div>
        <div>
          <span className="font-mono text-steel-600">RPM:</span>
          <span className="font-mono font-bold ml-1">{rpm}</span>
        </div>
        <div>
          <span className="font-mono text-steel-600">EFF:</span>
          <span className="font-mono font-bold ml-1">{efficiency}%</span>
        </div>
      </div>
    </div>
  );
}