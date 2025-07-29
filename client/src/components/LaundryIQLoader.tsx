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
          className={`${sizeClasses[size]} object-contain animate-spin`}
          style={{
            animationDuration: '2s'
          }}
        />
        <div className="absolute inset-0 rounded-full border-2 border-blue-200 border-t-blue-600 animate-spin"></div>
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
    <LaundryIQLoader 
      size="lg" 
      message="Verifying your magic link..." 
      className="py-12"
    />
  );
}

export function DashboardLoader() {
  return (
    <LaundryIQLoader 
      size="xl" 
      message="Loading your LaundryIQ™ dashboard..." 
      className="py-20"
    />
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
    <LaundryIQLoader 
      size="lg" 
      message="Setting up your 3-day free trial..." 
      className="py-12"
    />
  );
}