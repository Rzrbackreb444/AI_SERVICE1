import React from 'react';

interface ProfessionalLogoProps {
  variant?: 'primary' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const ProfessionalLogo: React.FC<ProfessionalLogoProps> = ({
  variant = 'primary',
  size = 'md',
  showText = true,
  className = ''
}) => {
  const sizeMap = {
    sm: { width: 120, height: 40, fontSize: 'text-lg', tagline: 'text-xs' },
    md: { width: 180, height: 60, fontSize: 'text-2xl', tagline: 'text-xs' },
    lg: { width: 240, height: 80, fontSize: 'text-3xl', tagline: 'text-sm' },
    xl: { width: 300, height: 100, fontSize: 'text-4xl', tagline: 'text-base' }
  };

  const dimensions = sizeMap[size];

  // Professional color schemes
  const colorSchemes = {
    primary: {
      primary: '#0A1F44',      // Navy
      secondary: '#00D4FF',    // Aqua  
      accent: '#A8E6CF',       // Mint
      text: '#0A1F44',
      bg: '#FFFFFF'
    },
    light: {
      primary: '#FFFFFF',
      secondary: '#00D4FF',
      accent: '#A8E6CF', 
      text: '#0A1F44',
      bg: '#F8FAFC'
    },
    dark: {
      primary: '#00D4FF',
      secondary: '#A8E6CF',
      accent: '#FFFFFF',
      text: '#FFFFFF',
      bg: '#0A1F44'
    }
  };

  const colors = colorSchemes[variant];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Enterprise-Grade Brain-to-Washer Icon */}
      <div className="mr-4">
        <svg
          width={dimensions.width * 0.6}
          height={dimensions.height}
          viewBox="0 0 240 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Professional gradients */}
            <linearGradient id={`brain-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.secondary} />
              <stop offset="50%" stopColor={colors.primary} />
              <stop offset="100%" stopColor={colors.primary} />
            </linearGradient>
            <linearGradient id={`machine-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.primary} />
              <stop offset="100%" stopColor={colors.accent} />
            </linearGradient>
            <radialGradient id={`highlight-${variant}`} cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor={colors.secondary} stopOpacity="0.2" />
              <stop offset="100%" stopColor={colors.primary} stopOpacity="0.1" />
            </radialGradient>
            
            {/* Enterprise shadow effects */}
            <filter id={`premium-shadow-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
              <feOffset dx="2" dy="4" result="offset"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.15"/>
              </feComponentTransfer>
              <feMerge> 
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/> 
              </feMerge>
            </filter>
          </defs>

          {/* Human Brain - Anatomically Accurate */}
          <g filter={`url(#premium-shadow-${variant})`}>
            {/* Cerebrum - main brain mass */}
            <path
              d="M20 60 C20 35, 30 15, 50 10 C65 5, 80 8, 90 20 C95 12, 105 8, 115 15 C125 22, 130 35, 128 50 C132 55, 130 70, 125 78 C128 88, 125 98, 115 105 C105 112, 90 110, 82 100 C75 108, 60 110, 45 105 C30 100, 20 85, 20 60 Z"
              fill={`url(#brain-${variant})`}
              stroke={colors.primary}
              strokeWidth="2"
            />
            
            {/* Cerebral cortex - detailed brain folds */}
            <g opacity="0.85">
              {/* Primary sulci (major brain grooves) */}
              <path d="M28 45 C40 38, 55 42, 70 35 C85 40, 100 35, 115 42" 
                    stroke={colors.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M30 55 C45 48, 60 52, 75 45 C90 50, 105 45, 118 52" 
                    stroke={colors.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M28 65 C43 58, 58 62, 73 55 C88 60, 103 55, 118 62" 
                    stroke={colors.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M30 75 C45 68, 60 72, 75 65 C90 70, 105 65, 118 72" 
                    stroke={colors.primary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              
              {/* Secondary folds - finer detail */}
              <path d="M32 50 C47 47, 62 51, 77 47 C92 51, 107 47, 120 50" 
                    stroke={colors.primary} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M32 60 C47 57, 62 61, 77 57 C92 61, 107 57, 120 60" 
                    stroke={colors.primary} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M32 70 C47 67, 62 71, 77 67 C92 71, 107 67, 120 70" 
                    stroke={colors.primary} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
            </g>
            
            {/* Neural networks - synaptic activity */}
            <g opacity="0.8">
              <circle cx="38" cy="45" r="2" fill={colors.secondary} />
              <circle cx="55" cy="38" r="2" fill={colors.secondary} />
              <circle cx="72" cy="42" r="2" fill={colors.secondary} />
              <circle cx="88" cy="37" r="2" fill={colors.secondary} />
              <circle cx="105" cy="40" r="2" fill={colors.secondary} />
              <circle cx="40" cy="58" r="2" fill={colors.secondary} />
              <circle cx="57" cy="51" r="2" fill={colors.secondary} />
              <circle cx="74" cy="55" r="2" fill={colors.secondary} />
              <circle cx="90" cy="50" r="2" fill={colors.secondary} />
              <circle cx="107" cy="53" r="2" fill={colors.secondary} />
              <circle cx="38" cy="70" r="2" fill={colors.secondary} />
              <circle cx="55" cy="63" r="2" fill={colors.secondary} />
              <circle cx="72" cy="67" r="2" fill={colors.secondary} />
              <circle cx="88" cy="62" r="2" fill={colors.secondary} />
              <circle cx="105" cy="65" r="2" fill={colors.secondary} />
            </g>
          </g>

          {/* Intelligence Transformation Zone */}
          <g opacity="0.9">
            {/* Data streams morphing from neural to digital */}
            <path d="M125 40 Q140 35, 155 40" stroke={colors.secondary} strokeWidth="3" fill="none" strokeDasharray="8,4" strokeLinecap="round" />
            <path d="M125 50 Q140 45, 155 50" stroke={colors.secondary} strokeWidth="3" fill="none" strokeDasharray="8,4" strokeLinecap="round" />
            <path d="M125 60 Q140 55, 155 60" stroke={colors.secondary} strokeWidth="3" fill="none" strokeDasharray="8,4" strokeLinecap="round" />
            <path d="M125 70 Q140 65, 155 70" stroke={colors.secondary} strokeWidth="3" fill="none" strokeDasharray="8,4" strokeLinecap="round" />
            <path d="M125 80 Q140 75, 155 80" stroke={colors.secondary} strokeWidth="3" fill="none" strokeDasharray="8,4" strokeLinecap="round" />
            
            {/* Transformation nodes */}
            <circle cx="132" cy="45" r="3" fill={colors.secondary} />
            <circle cx="140" cy="55" r="3" fill={colors.accent} />
            <circle cx="132" cy="65" r="3" fill={colors.secondary} />
            <circle cx="140" cy="75" r="3" fill={colors.accent} />
          </g>

          {/* Industrial Commercial Washer */}
          <g filter={`url(#premium-shadow-${variant})`}>
            {/* Main chassis - heavy duty commercial grade */}
            <rect
              x="155"
              y="20"
              width="75"
              height="80"
              rx="8"
              fill={`url(#machine-${variant})`}
              stroke={colors.primary}
              strokeWidth="2.5"
            />
            
            {/* Professional control interface */}
            <rect
              x="160"
              y="28"
              width="65"
              height="15"
              rx="4"
              fill={colors.primary}
              stroke={colors.secondary}
              strokeWidth="1"
            />
            
            {/* LCD Display */}
            <rect
              x="165"
              y="32"
              width="25"
              height="7"
              rx="2"
              fill="#001122"
            />
            <text x="177.5" y="37.5" fontSize="4" fill={colors.secondary} textAnchor="middle" fontFamily="monospace">CYCLE: 07</text>
            
            {/* Control buttons array */}
            <circle cx="200" cy="35.5" r="3" fill={colors.secondary} />
            <circle cx="208" cy="35.5" r="3" fill={colors.accent} />
            <circle cx="216" cy="35.5" r="3" fill="#4ADE80" />
            <circle cx="224" cy="35.5" r="3" fill="#EF4444" />
            
            {/* Commercial loading door */}
            <circle
              cx="192.5"
              cy="72"
              r="25"
              fill="none"
              stroke={colors.primary}
              strokeWidth="3.5"
            />
            <circle
              cx="192.5"
              cy="72"
              r="20"
              fill="none"
              stroke={colors.secondary}
              strokeWidth="2"
            />
            <circle
              cx="192.5"
              cy="72"
              r="15"
              fill={`url(#highlight-${variant})`}
            />
            
            {/* Industrial door handle */}
            <rect
              x="216"
              y="68"
              width="5"
              height="10"
              rx="2.5"
              fill={colors.primary}
            />
            <circle cx="218.5" cy="73" r="1.5" fill={colors.secondary} />
            
            {/* Heavy duty base */}
            <rect x="160" y="100" width="8" height="12" rx="2" fill={colors.primary} />
            <rect x="217" y="100" width="8" height="12" rx="2" fill={colors.primary} />
            
            {/* Brand nameplate */}
            <rect
              x="170"
              y="50"
              width="45"
              height="10"
              rx="3"
              fill={colors.secondary}
              opacity="0.2"
            />
          </g>

          {/* Intelligence Flow Visualization */}
          <g opacity="0.75">
            <path d="M115 45 Q130 42, 155 45" stroke={colors.accent} strokeWidth="2" fill="none" strokeDasharray="5,3" strokeLinecap="round" />
            <path d="M115 55 Q130 52, 155 55" stroke={colors.accent} strokeWidth="2" fill="none" strokeDasharray="5,3" strokeLinecap="round" />
            <path d="M115 65 Q130 62, 155 65" stroke={colors.accent} strokeWidth="2" fill="none" strokeDasharray="5,3" strokeLinecap="round" />
            <path d="M115 75 Q130 72, 155 75" stroke={colors.accent} strokeWidth="2" fill="none" strokeDasharray="5,3" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Enterprise Typography */}
      {showText && (
        <div className="flex flex-col">
          <div 
            className={`${dimensions.fontSize} font-black tracking-tight leading-none`}
            style={{ 
              color: colors.text,
              fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 900,
              letterSpacing: '-0.02em'
            }}
          >
            Laundry<span style={{ color: colors.secondary }}>IQ</span>
          </div>
          <div 
            className={`${dimensions.tagline} font-bold tracking-[0.2em] opacity-90 mt-1`}
            style={{ 
              color: colors.accent,
              fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 700,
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

export default ProfessionalLogo;