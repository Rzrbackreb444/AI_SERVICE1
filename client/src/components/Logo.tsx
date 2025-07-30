import { Wrench, Zap, Brain } from "lucide-react";

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'light' | 'dark' | 'industrial';
}

export default function Logo({ 
  variant = 'full', 
  size = 'md', 
  theme = 'light' 
}: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl', 
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  const iconSizes = {
    sm: 'h-5 w-5',
    md: 'h-6 w-6',
    lg: 'h-8 w-8', 
    xl: 'h-10 w-10'
  };

  const themeClasses = {
    light: 'text-gray-900',
    dark: 'text-white',
    industrial: 'text-blue-400'
  };

  if (variant === 'icon') {
    return (
      <div className="flex items-center space-x-1">
        <div className="relative">
          <Brain className={`${iconSizes[size]} ${themeClasses[theme]}`} />
          <Zap className={`${iconSizes[size]} absolute -top-1 -right-1 ${themeClasses[theme]} opacity-60`} />
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-2">
        <div className="relative">
          <Brain className={`${iconSizes[size]} ${themeClasses[theme]}`} />
          <Zap className={`h-3 w-3 absolute -top-1 -right-1 ${themeClasses[theme]} opacity-60`} />
        </div>
        <span className={`font-bold ${sizeClasses[size]} ${themeClasses[theme]}`}>
          LaundryIQ
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        <div className="flex items-center space-x-1">
          <Brain className={`${iconSizes[size]} ${themeClasses[theme]}`} />
          <Wrench className={`${iconSizes[size]} ${themeClasses[theme]} opacity-80`} />
        </div>
        <Zap className={`h-4 w-4 absolute -top-2 -right-2 ${themeClasses[theme]} opacity-60`} />
      </div>
      <div className="flex flex-col">
        <span className={`font-bold ${sizeClasses[size]} ${themeClasses[theme]} tracking-tight`}>
          LaundryIQ
        </span>
        <span className={`text-xs ${themeClasses[theme]} opacity-70 -mt-1`}>
          Industrial Intelligence
        </span>
      </div>
    </div>
  );
}