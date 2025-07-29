import React from 'react';

// Premium Button with Advanced Hover Effects
interface PremiumButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'premium';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  className?: string;
}

export function PremiumButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  className = '' 
}: PremiumButtonProps) {
  const baseClasses = "relative overflow-hidden font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-2xl focus:ring-blue-300",
    secondary: "bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-900 shadow-md hover:shadow-xl focus:ring-gray-300",
    success: "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-2xl focus:ring-green-300",
    premium: "bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 hover:from-purple-700 hover:via-blue-700 hover:to-purple-800 text-white shadow-xl hover:shadow-2xl focus:ring-purple-300"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-xl",
    xl: "px-12 py-5 text-xl rounded-2xl"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} group`}
    >
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
      {/* Shimmer effect */}
      <div className="absolute inset-0 -top-1 -left-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-shimmer transition-opacity duration-500"></div>
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-inherit opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-blue-400/20 blur-sm"></div>
    </button>
  );
}

// Premium Card with Hover Effects
interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glowColor?: string;
}

export function PremiumCard({ children, className = '', hoverable = true, glowColor = 'blue' }: PremiumCardProps) {
  const hoverClasses = hoverable 
    ? "hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group" 
    : "";
    
  const glowColors = {
    blue: "group-hover:shadow-blue-500/25",
    purple: "group-hover:shadow-purple-500/25",
    green: "group-hover:shadow-green-500/25",
    red: "group-hover:shadow-red-500/25"
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-gray-100 ${hoverClasses} ${glowColors[glowColor as keyof typeof glowColors]} ${className}`}>
      {children}
      {hoverable && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-50/0 via-blue-50/50 to-blue-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      )}
    </div>
  );
}

// Floating Action Button with Premium Effects
interface FloatingActionButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size?: 'md' | 'lg';
  tooltip?: string;
}

export function FloatingActionButton({ 
  icon, 
  onClick, 
  position = 'bottom-right', 
  size = 'md',
  tooltip 
}: FloatingActionButtonProps) {
  const positions = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6'
  };
  
  const sizes = {
    md: 'w-14 h-14',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`fixed ${positions[position]} z-50 group`}>
      <button
        onClick={onClick}
        className={`${sizes[size]} bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center group`}
      >
        <div className="transition-transform duration-300 group-hover:rotate-12">
          {icon}
        </div>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-blue-400 opacity-0 group-hover:opacity-30 animate-ping"></div>
        
        {/* Tooltip */}
        {tooltip && (
          <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            {tooltip}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </button>
    </div>
  );
}

// Premium Input with Focus Effects
interface PremiumInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: 'text' | 'email' | 'password';
  icon?: React.ReactNode;
  className?: string;
}

export function PremiumInput({ 
  placeholder, 
  value, 
  onChange, 
  type = 'text', 
  icon,
  className = '' 
}: PremiumInputProps) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-sm"></div>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200">
            {icon}
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full ${icon ? 'pl-12' : 'pl-4'} pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 outline-none transition-all duration-300 text-gray-900 placeholder-gray-400 group-focus-within:shadow-lg`}
        />
      </div>
    </div>
  );
}

// Animated Counter
interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ 
  value, 
  duration = 2000, 
  prefix = '', 
  suffix = '',
  className = '' 
}: AnimatedCounterProps) {
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value, duration]);
  
  return (
    <span className={`font-bold tabular-nums ${className}`}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

// Premium Loading Skeleton
export function PremiumSkeleton({ className = '', animated = true }: { className?: string; animated?: boolean }) {
  return (
    <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-lg ${animated ? 'animate-pulse' : ''} ${className}`} />
  );
}