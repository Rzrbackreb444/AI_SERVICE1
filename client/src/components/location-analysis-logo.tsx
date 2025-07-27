import { MapPin, Database, TrendingUp } from "lucide-react";

interface LocationAnalysisLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export default function LocationAnalysisLogo({ 
  size = 'md', 
  showText = true, 
  className = '' 
}: LocationAnalysisLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl', 
    xl: 'text-4xl'
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-6 w-6',
    xl: 'h-8 w-8'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl shadow-lg flex items-center justify-center`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl"></div>
        
        {/* Main Icon - Location Pin */}
        <MapPin className={`${iconSizes[size]} text-white relative z-10`} />
        
        {/* Data Points Indicator */}
        <div className="absolute top-1 right-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* Analytics Line */}
        <div className="absolute bottom-1 left-1 right-1 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-60"></div>
      </div>

      {/* Text Logo */}
      {showText && (
        <div className="flex flex-col">
          <div className={`font-bold text-gray-900 dark:text-white ${textSizes[size]} leading-tight`}>
            Location Intelligence
          </div>
          <div className={`text-xs ${size === 'xl' ? 'text-sm' : 'text-xs'} text-gray-600 dark:text-gray-400 font-medium`}>
            Premium Analysis • $5K Value
          </div>
        </div>
      )}
    </div>
  );
}