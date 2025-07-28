import React from 'react';

interface SharpLogoProps {
  variant?: 'primary' | 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
}

const SharpLogo: React.FC<SharpLogoProps> = ({
  variant = 'primary',
  size = 'md',
  className = ''
}) => {
  const sizeConfig = {
    sm: { logoSize: 24, fontSize: 'text-lg' },
    md: { logoSize: 32, fontSize: 'text-2xl' },
    lg: { logoSize: 40, fontSize: 'text-3xl' },
    xl: { logoSize: 48, fontSize: 'text-4xl' },
    hero: { logoSize: 64, fontSize: 'text-6xl' }
  };

  const colorThemes = {
    primary: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      accent: '#60A5FA',
      text: '#1F2937'
    },
    light: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      accent: '#60A5FA',
      text: '#1F2937'
    },
    dark: {
      primary: '#60A5FA',
      secondary: '#93C5FD',
      accent: '#DBEAFE',
      text: '#F9FAFB'
    },
    white: {
      primary: '#FFFFFF',
      secondary: '#F8FAFC',
      accent: '#E2E8F0',
      text: '#FFFFFF'
    }
  };

  const config = sizeConfig[size];
  const colors = colorThemes[variant];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Sharp Geometric Logo Icon */}
      <div className="relative mr-3">
        <svg 
          width={config.logoSize} 
          height={config.logoSize} 
          viewBox="0 0 100 100" 
          className="drop-shadow-sm"
        >
          {/* Background Circle with Gradient */}
          <defs>
            <linearGradient id={`gradient-${variant}-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.primary} />
              <stop offset="50%" stopColor={colors.secondary} />
              <stop offset="100%" stopColor={colors.accent} />
            </linearGradient>
            <filter id={`shadow-${variant}-${size}`}>
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.1"/>
            </filter>
          </defs>
          
          {/* Main Circle */}
          <circle 
            cx="50" 
            cy="50" 
            r="48" 
            fill={`url(#gradient-${variant}-${size})`}
            filter={`url(#shadow-${variant}-${size})`}
          />
          
          {/* Sharp Angular "L" Shape */}
          <path 
            d="M25 25 L25 65 L40 65 L40 40 L65 40 L65 25 Z" 
            fill="white" 
            opacity="0.9"
          />
          
          {/* Sharp Angular "Q" Accent */}
          <path 
            d="M55 55 L75 55 L75 70 L70 75 L55 75 L55 60 L70 60 L70 70 M70 70 L75 75" 
            stroke="white" 
            strokeWidth="3" 
            fill="none" 
            opacity="0.9"
            strokeLinecap="square"
          />
          
          {/* Sharp Corner Accent Lines */}
          <line x1="30" y1="30" x2="35" y2="25" stroke="white" strokeWidth="2" opacity="0.7"/>
          <line x1="65" y1="30" x2="70" y2="25" stroke="white" strokeWidth="2" opacity="0.7"/>
          <line x1="30" y1="60" x2="25" y2="65" stroke="white" strokeWidth="2" opacity="0.7"/>
        </svg>
      </div>
      
      {/* Sharp Typography */}
      <div 
        className={`${config.fontSize} font-black tracking-tight leading-none`}
        style={{ 
          color: colors.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
          fontWeight: 900,
          letterSpacing: '-0.025em'
        }}
      >
        LaundryIQ
      </div>
    </div>
  );
};

export default SharpLogo;