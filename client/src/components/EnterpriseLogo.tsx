import React from 'react';

interface EnterpriseLogoProps {
  variant?: 'primary' | 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
  className?: string;
}

const EnterpriseLogo: React.FC<EnterpriseLogoProps> = ({
  variant = 'primary',
  size = 'md',
  showText = true,
  className = ''
}) => {
  const sizeConfig = {
    sm: { 
      width: 140, 
      height: 50, 
      logoWidth: 80,
      fontSize: 'text-xl', 
      tagline: 'text-xs',
      spacing: 'mr-3'
    },
    md: { 
      width: 200, 
      height: 70, 
      logoWidth: 120,
      fontSize: 'text-3xl', 
      tagline: 'text-sm',
      spacing: 'mr-4'
    },
    lg: { 
      width: 280, 
      height: 90, 
      logoWidth: 160,
      fontSize: 'text-4xl', 
      tagline: 'text-base',
      spacing: 'mr-5'
    },
    xl: { 
      width: 360, 
      height: 120, 
      logoWidth: 200,
      fontSize: 'text-5xl', 
      tagline: 'text-lg',
      spacing: 'mr-6'
    },
    hero: { 
      width: 480, 
      height: 160, 
      logoWidth: 280,
      fontSize: 'text-6xl', 
      tagline: 'text-xl',
      spacing: 'mr-8'
    }
  };

  const config = sizeConfig[size];

  const colorThemes = {
    primary: {
      primary: '#1E3A8A',      // Professional Blue
      secondary: '#0EA5E9',    // Sky Blue
      accent: '#10B981',       // Emerald
      text: '#1F2937',         // Dark Gray
      tagline: '#6B7280'       // Medium Gray
    },
    light: {
      primary: '#1E3A8A',
      secondary: '#0EA5E9',
      accent: '#10B981',
      text: '#1F2937',
      tagline: '#6B7280'
    },
    dark: {
      primary: '#60A5FA',
      secondary: '#34D399',
      accent: '#FBBF24',
      text: '#F9FAFB',
      tagline: '#D1D5DB'
    },
    white: {
      primary: '#FFFFFF',
      secondary: '#F0F9FF',
      accent: '#E0F2FE',
      text: '#FFFFFF',
      tagline: '#E5E7EB'
    }
  };

  const colors = colorThemes[variant];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Fortune 500-Grade Logo */}
      <div className={config.spacing}>
        <svg
          width={config.logoWidth}
          height={config.height}
          viewBox="0 0 320 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Professional Gradients */}
            <linearGradient id={`brain-gradient-${variant}-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.secondary} />
              <stop offset="100%" stopColor={colors.primary} />
            </linearGradient>
            <linearGradient id={`machine-gradient-${variant}-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.primary} />
              <stop offset="100%" stopColor={colors.accent} />
            </linearGradient>
            <radialGradient id={`inner-glow-${variant}-${size}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={colors.secondary} stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            
            {/* Enterprise-Grade Shadow */}
            <filter id={`enterprise-shadow-${variant}-${size}`} x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000" floodOpacity="0.15"/>
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.1"/>
            </filter>
          </defs>

          {/* Anatomically Accurate Human Brain */}
          <g filter={`url(#enterprise-shadow-${variant}-${size})`}>
            {/* Cerebral Cortex - Main Brain Structure */}
            <path
              d="M25 70 C25 40, 40 20, 65 15 C85 10, 105 15, 120 30 C125 20, 140 15, 155 25 C170 35, 175 55, 170 70 C175 80, 170 100, 155 110 C140 120, 120 115, 110 105 C100 115, 80 120, 60 115 C40 110, 25 90, 25 70 Z"
              fill={`url(#brain-gradient-${variant}-${size})`}
              stroke={colors.primary}
              strokeWidth="2.5"
            />
            
            {/* Detailed Brain Anatomy - Gyri and Sulci */}
            <g opacity="0.9">
              {/* Primary Motor Cortex */}
              <path d="M35 50 C50 43, 70 47, 90 40 C110 45, 130 40, 150 47" 
                    stroke={colors.primary} strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Somatosensory Cortex */}
              <path d="M40 60 C60 53, 80 57, 100 50 C120 55, 140 50, 155 57" 
                    stroke={colors.primary} strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Temporal Lobe */}
              <path d="M35 70 C55 63, 75 67, 95 60 C115 65, 135 60, 155 67" 
                    stroke={colors.primary} strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Occipital Lobe */}
              <path d="M40 80 C60 73, 80 77, 100 70 C120 75, 140 70, 155 77" 
                    stroke={colors.primary} strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Frontal Lobe */}
              <path d="M35 90 C55 83, 75 87, 95 80 C115 85, 135 80, 150 87" 
                    stroke={colors.primary} strokeWidth="3" fill="none" strokeLinecap="round" />
              
              {/* Secondary Folds - Fine Detail */}
              <path d="M42 55 C62 52, 82 56, 102 52 C122 56, 142 52, 158 55" 
                    stroke={colors.primary} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M42 65 C62 62, 82 66, 102 62 C122 66, 142 62, 158 65" 
                    stroke={colors.primary} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M42 75 C62 72, 82 76, 102 72 C122 76, 142 72, 158 75" 
                    stroke={colors.primary} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M42 85 C62 82, 82 86, 102 82 C122 86, 142 82, 158 85" 
                    stroke={colors.primary} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
            </g>
            
            {/* Neural Activity Nodes */}
            <g opacity="0.85">
              <circle cx="45" cy="50" r="2.5" fill={colors.secondary} />
              <circle cx="70" cy="43" r="2.5" fill={colors.secondary} />
              <circle cx="95" cy="47" r="2.5" fill={colors.secondary} />
              <circle cx="120" cy="42" r="2.5" fill={colors.secondary} />
              <circle cx="145" cy="45" r="2.5" fill={colors.secondary} />
              <circle cx="50" cy="63" r="2.5" fill={colors.secondary} />
              <circle cx="75" cy="56" r="2.5" fill={colors.secondary} />
              <circle cx="100" cy="60" r="2.5" fill={colors.secondary} />
              <circle cx="125" cy="55" r="2.5" fill={colors.secondary} />
              <circle cx="150" cy="58" r="2.5" fill={colors.secondary} />
              <circle cx="45" cy="76" r="2.5" fill={colors.secondary} />
              <circle cx="70" cy="69" r="2.5" fill={colors.secondary} />
              <circle cx="95" cy="73" r="2.5" fill={colors.secondary} />
              <circle cx="120" cy="68" r="2.5" fill={colors.secondary} />
              <circle cx="145" cy="71" r="2.5" fill={colors.secondary} />
            </g>
          </g>

          {/* Professional Transformation Zone */}
          <g opacity="0.9">
            {/* Neural Data Streams */}
            <path d="M170 45 Q190 40, 210 45" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            <path d="M170 55 Q190 50, 210 55" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            <path d="M170 65 Q190 60, 210 65" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            <path d="M170 75 Q190 70, 210 75" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            <path d="M170 85 Q190 80, 210 85" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            <path d="M170 95 Q190 90, 210 95" stroke={colors.secondary} strokeWidth="4" fill="none" strokeDasharray="10,5" strokeLinecap="round" />
            
            {/* AI Processing Nodes */}
            <circle cx="180" cy="50" r="4" fill={colors.secondary} />
            <circle cx="190" cy="60" r="4" fill={colors.accent} />
            <circle cx="180" cy="70" r="4" fill={colors.secondary} />
            <circle cx="190" cy="80" r="4" fill={colors.accent} />
            <circle cx="180" cy="90" r="4" fill={colors.secondary} />
          </g>

          {/* Commercial-Grade Industrial Washer */}
          <g filter={`url(#enterprise-shadow-${variant}-${size})`}>
            {/* Heavy-Duty Chassis */}
            <rect
              x="210"
              y="25"
              width="85"
              height="90"
              rx="10"
              fill={`url(#machine-gradient-${variant}-${size})`}
              stroke={colors.primary}
              strokeWidth="3"
            />
            
            {/* Professional Control Panel */}
            <rect
              x="216"
              y="35"
              width="73"
              height="18"
              rx="5"
              fill={colors.primary}
              stroke={colors.secondary}
              strokeWidth="1.5"
            />
            
            {/* Digital Display Screen */}
            <rect
              x="222"
              y="39"
              width="30"
              height="10"
              rx="3"
              fill="#0F172A"
            />
            <text x="237" y="46" fontSize="5" fill={colors.secondary} textAnchor="middle" fontFamily="monospace">CYCLE: 12</text>
            
            {/* Control Button Array */}
            <circle cx="260" cy="44" r="4" fill={colors.secondary} />
            <circle cx="270" cy="44" r="4" fill={colors.accent} />
            <circle cx="280" cy="44" r="4" fill="#22C55E" />
            <circle cx="285" cy="39" r="3" fill="#EF4444" />
            
            {/* Commercial Loading Door */}
            <circle
              cx="252.5"
              cy="85"
              r="28"
              fill="none"
              stroke={colors.primary}
              strokeWidth="4"
            />
            <circle
              cx="252.5"
              cy="85"
              r="23"
              fill="none"
              stroke={colors.secondary}
              strokeWidth="2.5"
            />
            <circle
              cx="252.5"
              cy="85"
              r="18"
              fill={`url(#inner-glow-${variant}-${size})`}
            />
            
            {/* Professional Door Handle */}
            <rect
              x="279"
              y="80"
              width="6"
              height="12"
              rx="3"
              fill={colors.primary}
            />
            <circle cx="282" cy="86" r="2" fill={colors.secondary} />
            
            {/* Industrial Base Support */}
            <rect x="218" y="115" width="10" height="15" rx="3" fill={colors.primary} />
            <rect x="277" y="115" width="10" height="15" rx="3" fill={colors.primary} />
            
            {/* Brand Badge */}
            <rect
              x="230"
              y="60"
              width="45"
              height="12"
              rx="4"
              fill={colors.secondary}
              opacity="0.2"
            />
          </g>

          {/* Intelligence Flow Connections */}
          <g opacity="0.8">
            <path d="M155 50 Q175 47, 210 50" stroke={colors.accent} strokeWidth="2.5" fill="none" strokeDasharray="6,4" strokeLinecap="round" />
            <path d="M155 60 Q175 57, 210 60" stroke={colors.accent} strokeWidth="2.5" fill="none" strokeDasharray="6,4" strokeLinecap="round" />
            <path d="M155 70 Q175 67, 210 70" stroke={colors.accent} strokeWidth="2.5" fill="none" strokeDasharray="6,4" strokeLinecap="round" />
            <path d="M155 80 Q175 77, 210 80" stroke={colors.accent} strokeWidth="2.5" fill="none" strokeDasharray="6,4" strokeLinecap="round" />
            <path d="M155 90 Q175 87, 210 90" stroke={colors.accent} strokeWidth="2.5" fill="none" strokeDasharray="6,4" strokeLinecap="round" />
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
              fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 900,
              letterSpacing: '-0.03em'
            }}
          >
            Laundry<span style={{ color: colors.secondary }}>IQ</span>
          </div>
          <div 
            className={`${config.tagline} font-bold tracking-[0.25em] opacity-85 mt-2`}
            style={{ 
              color: colors.tagline,
              fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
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

export default EnterpriseLogo;