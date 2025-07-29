import React from 'react';
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";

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
        <img 
          src={brainWasherLogo} 
          alt="LaundryIQ Loading" 
          className={`${sizeClasses[size]} object-contain animate-spin drop-shadow-lg`}
          style={{
            animationDuration: '2s',
            filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
          }}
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
      <img 
        src={brainWasherLogo} 
        alt="LaundryIQ Verifying" 
        className="w-16 h-16 object-contain animate-spin drop-shadow-lg"
        style={{
          animationDuration: '2s',
          filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
        }}
      />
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
      <img 
        src={brainWasherLogo} 
        alt="LaundryIQ Dashboard Loading" 
        className="w-24 h-24 object-contain animate-spin drop-shadow-xl"
        style={{
          animationDuration: '2.5s',
          filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15))'
        }}
      />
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
      <img 
        src={brainWasherLogo} 
        alt="LaundryIQ Loading" 
        className="w-5 h-5 object-contain animate-spin drop-shadow-sm"
        style={{
          animationDuration: '1.5s',
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
        }}
      />
      <span className="text-white font-medium">Starting Trial...</span>
    </div>
  );
}