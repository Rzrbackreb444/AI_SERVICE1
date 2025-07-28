import React from 'react';

interface ProfessionalEnterpriseLogoProps {
  variant?: 'primary' | 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
  className?: string;
}

const ProfessionalEnterpriseLogo: React.FC<ProfessionalEnterpriseLogoProps> = ({
  variant = 'primary',
  size = 'md',
  showText = true,
  className = ''
}) => {
  const sizeConfig = {
    sm: { 
      width: 120, 
      height: 40, 
      logoSize: 32,
      fontSize: 'text-lg', 
      tagline: 'text-xs',
      spacing: 'mr-3'
    },
    md: { 
      width: 180, 
      height: 50, 
      logoSize: 40,
      fontSize: 'text-2xl', 
      tagline: 'text-xs',
      spacing: 'mr-4'
    },
    lg: { 
      width: 240, 
      height: 60, 
      logoSize: 48,
      fontSize: 'text-3xl', 
      tagline: 'text-sm',
      spacing: 'mr-5'
    },
    xl: { 
      width: 300, 
      height: 80, 
      logoSize: 64,
      fontSize: 'text-4xl', 
      tagline: 'text-base',
      spacing: 'mr-6'
    },
    hero: { 
      width: 400, 
      height: 100, 
      logoSize: 80,
      fontSize: 'text-5xl', 
      tagline: 'text-lg',
      spacing: 'mr-8'
    }
  };

  const config = sizeConfig[size];

  // Professional color schemes
  const colorThemes = {
    primary: {
      primary: '#1E40AF',      // Blue 700
      secondary: '#3B82F6',    // Blue 500
      accent: '#10B981',       // Emerald 500
      text: '#1F2937',         // Gray 800
      tagline: '#6B7280'       // Gray 500
    },
    light: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      accent: '#10B981',
      text: '#1F2937',
      tagline: '#6B7280'
    },
    dark: {
      primary: '#60A5FA',      // Blue 400
      secondary: '#93C5FD',    // Blue 300
      accent: '#34D399',       // Emerald 400
      text: '#F9FAFB',         // Gray 50
      tagline: '#D1D5DB'       // Gray 300
    },
    white: {
      primary: '#FFFFFF',
      secondary: '#F8FAFC',
      accent: '#F1F5F9',
      text: '#FFFFFF',
      tagline: '#E2E8F0'
    }
  };

  const colors = colorThemes[variant];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Professional Icon Mark */}
      <div className={config.spacing}>
        <svg
          width={config.logoSize}
          height={config.logoSize}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Professional gradients */}
            <linearGradient id={`primary-${variant}-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.primary} />
              <stop offset="100%" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id={`accent-${variant}-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.secondary} />
              <stop offset="100%" stopColor={colors.accent} />
            </linearGradient>
            
            {/* Enterprise shadow */}
            <filter id={`shadow-${variant}-${size}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.1"/>
            </filter>
          </defs>

          {/* Modern Abstract Mark */}
          <g filter={`url(#shadow-${variant}-${size})`}>
            {/* Primary geometric shape */}
            <rect
              x="8"
              y="8"
              width="64"
              height="64"
              rx="16"
              fill={`url(#primary-${variant}-${size})`}
            />
            
            {/* Intelligence indicator - top right */}
            <circle
              cx="56"
              cy="24"
              r="8"
              fill={colors.accent}
            />
            
            {/* Data flow lines */}
            <rect x="16" y="32" width="32" height="2" rx="1" fill={colors.secondary} opacity="0.8" />
            <rect x="16" y="40" width="24" height="2" rx="1" fill={colors.secondary} opacity="0.6" />
            <rect x="16" y="48" width="28" height="2" rx="1" fill={colors.secondary} opacity="0.7" />
            
            {/* Operations symbol */}
            <rect x="52" y="48" width="12" height="12" rx="2" fill={colors.accent} opacity="0.9" />
            <rect x="54" y="50" width="8" height="8" rx="1" fill="white" opacity="0.3" />
          </g>
        </svg>
      </div>

      {/* Enterprise Typography */}
      {showText && (
        <div className="flex flex-col">
          <div 
            className={`${config.fontSize} font-black tracking-tight leading-none`}
            style={{ 
              color: colors.text,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
              fontWeight: 900,
              letterSpacing: '-0.025em'
            }}
          >
            Laundry<span style={{ color: colors.primary }}>IQ</span>
          </div>
          <div 
            className={`${config.tagline} font-semibold tracking-[0.1em] opacity-90 mt-1`}
            style={{ 
              color: colors.tagline,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            Intelligent Operations
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalEnterpriseLogo;