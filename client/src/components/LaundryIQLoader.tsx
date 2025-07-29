import React from 'react';
import { Loader2, Brain } from 'lucide-react';

interface LaundryIQLoaderProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  message?: string;
  className?: string;
}

export default function LaundryIQLoader({ 
  size = 'md', 
  message = "Loading...", 
  className = "" 
}: LaundryIQLoaderProps) {
  
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        <Loader2 
          className={`${sizeClasses[size]} text-blue-600 animate-spin drop-shadow-lg`}
        />
      </div>
      
      {message && (
        <p className={`${textSizes[size]} text-gray-600 font-medium animate-pulse`}>
          {message}
        </p>
      )}
    </div>
  );
}

// Specific loading states for common use cases
export function AuthLoader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="relative">
        <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
        <Brain className="w-6 h-6 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Verifying your email...
        </h3>
        <p className="text-gray-600">
          Please wait while we verify your magic link.
        </p>
      </div>
    </div>
  );
}

export function DashboardLoader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-20">
      <div className="relative">
        <Loader2 className="w-24 h-24 text-blue-600 animate-spin" />
        <Brain className="w-8 h-8 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Loading your LaundryIQ™ dashboard...
        </h3>
        <p className="text-gray-600">
          Preparing your intelligent business management suite
        </p>
      </div>
    </div>
  );
}

export function AILoader() {
  return (
    <LaundryIQLoader 
      size="lg" 
      message="AI analyzing your equipment..." 
      className="py-8"
    />
  );
}

export function DataLoader() {
  return (
    <LaundryIQLoader 
      size="md" 
      message="Processing real-time data..." 
      className="py-6"
    />
  );
}

export function SubscriptionLoader() {
  return (
    <div className="flex items-center justify-center space-x-2">
      <Loader2 className="w-5 h-5 text-white animate-spin" />
      <span className="text-white font-medium">Starting Trial...</span>
    </div>
  );
}