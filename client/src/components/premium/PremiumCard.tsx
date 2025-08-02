import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface PremiumCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'premium' | 'enterprise' | 'critical';
  badge?: string;
  icon?: ReactNode;
}

export function PremiumCard({ 
  title, 
  description, 
  children, 
  className, 
  variant = 'default',
  badge,
  icon 
}: PremiumCardProps) {
  const variants = {
    default: 'bg-slate-800 border-slate-700',
    premium: 'bg-gradient-to-br from-slate-800 via-slate-800 to-slate-700 border-slate-600 shadow-xl',
    enterprise: 'bg-gradient-to-br from-blue-900/20 via-slate-800 to-slate-800 border-blue-700/50 shadow-2xl',
    critical: 'bg-gradient-to-br from-red-900/20 via-slate-800 to-slate-800 border-red-700/50 shadow-2xl'
  };

  return (
    <Card className={cn(
      variants[variant],
      'backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:border-opacity-80',
      className
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {icon && <div className="p-2 bg-slate-700 rounded-lg">{icon}</div>}
            <div>
              <CardTitle className="text-white text-lg font-semibold tracking-tight">
                {title}
              </CardTitle>
              {description && (
                <CardDescription className="text-slate-400 text-sm mt-1">
                  {description}
                </CardDescription>
              )}
            </div>
          </div>
          {badge && (
            <Badge variant="outline" className="border-green-500 text-green-400 font-medium">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {children}
      </CardContent>
    </Card>
  );
}