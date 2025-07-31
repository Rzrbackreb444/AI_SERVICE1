import React from 'react';

interface LaundryIQLogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'default' | 'white' | 'dark';
}

export function LaundryIQLogo({ className = '', showText = true, variant = 'default' }: LaundryIQLogoProps) {
  const colors = {
    default: {
      primary: '#0A1F44', // Navy
      secondary: '#00D4FF', // Aqua
      accent: '#A8E6CF', // Mint
      text: '#0A1F44'
    },
    white: {
      primary: '#FFFFFF',
      secondary: '#00D4FF',
      accent: '#A8E6CF',
      text: '#FFFFFF'
    },
    dark: {
      primary: '#333333',
      secondary: '#00D4FF',
      accent: '#A8E6CF',
      text: '#333333'
    }
  };

  const theme = colors[variant];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Professional Brain-to-Washer Logo */}
      <svg
        width="90"
        height="50"
        viewBox="0 0 180 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mr-4"
      >
        <defs>
          <linearGradient id={`brainGrad-${variant}`} x1="0%" y1="0%" x2="60%" y2="0%">
            <stop offset="0%" stopColor={theme.secondary} />
            <stop offset="70%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.primary} />
          </linearGradient>
          <linearGradient id={`washerGrad-${variant}`} x1="40%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.accent} />
          </linearGradient>
          <radialGradient id={`doorGrad-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={theme.secondary} stopOpacity="0.1" />
            <stop offset="100%" stopColor={theme.primary} stopOpacity="0.3" />
          </radialGradient>
          
          {/* Professional shadow */}
          <filter id={`shadow-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.2"/>
          </filter>
        </defs>

        {/* Anatomically Correct Brain */}
        <g filter={`url(#shadow-${variant})`}>
          {/* Main brain shape - cerebral cortex */}
          <path
            d="M15 50 C15 25, 25 10, 40 8 C50 6, 58 10, 65 18 C68 12, 75 10, 82 15 C88 20, 90 30, 88 40 C92 45, 90 55, 85 60 C88 70, 85 80, 78 85 C70 90, 60 88, 55 82 C50 90, 40 92, 30 88 C20 84, 15 70, 15 50 Z"
            fill={`url(#brainGrad-${variant})`}
            stroke={theme.primary}
            strokeWidth="1.5"
          />
          
          {/* Cerebral cortex folds (gyri and sulci) */}
          <g opacity="0.9">
            {/* Major sulci - realistic brain folds */}
            <path d="M22 35 C30 28, 40 32, 50 26 C60 30, 70 25, 78 30" 
                  stroke={theme.primary} strokeWidth="2" fill="none" />
            <path d="M25 45 C35 38, 45 42, 55 36 C65 40, 72 35, 78 40" 
                  stroke={theme.primary} strokeWidth="2" fill="none" />
            <path d="M22 55 C32 48, 42 52, 52 46 C62 50, 70 45, 78 50" 
                  stroke={theme.primary} strokeWidth="2" fill="none" />
            <path d="M25 65 C35 58, 45 62, 55 56 C65 60, 72 55, 78 60" 
                  stroke={theme.primary} strokeWidth="2" fill="none" />
            
            {/* Secondary folds */}
            <path d="M28 40 C38 37, 48 41, 58 37 C68 41, 75 38, 80 42" 
                  stroke={theme.primary} strokeWidth="1.2" fill="none" opacity="0.7" />
            <path d="M28 50 C38 47, 48 51, 58 47 C68 51, 75 48, 80 52" 
                  stroke={theme.primary} strokeWidth="1.2" fill="none" opacity="0.7" />
            <path d="M28 60 C38 57, 48 61, 58 57 C68 61, 75 58, 80 62" 
                  stroke={theme.primary} strokeWidth="1.2" fill="none" opacity="0.7" />
          </g>
          
          {/* Neural activity nodes */}
          <g opacity="0.8">
            <circle cx="30" cy="35" r="1.8" fill={theme.secondary} />
            <circle cx="42" cy="28" r="1.8" fill={theme.secondary} />
            <circle cx="55" cy="32" r="1.8" fill={theme.secondary} />
            <circle cx="67" cy="27" r="1.8" fill={theme.secondary} />
            <circle cx="32" cy="48" r="1.8" fill={theme.secondary} />
            <circle cx="44" cy="41" r="1.8" fill={theme.secondary} />
            <circle cx="56" cy="45" r="1.8" fill={theme.secondary} />
            <circle cx="68" cy="40" r="1.8" fill={theme.secondary} />
            <circle cx="30" cy="60" r="1.8" fill={theme.secondary} />
            <circle cx="42" cy="53" r="1.8" fill={theme.secondary} />
            <circle cx="54" cy="57" r="1.8" fill={theme.secondary} />
            <circle cx="66" cy="52" r="1.8" fill={theme.secondary} />
          </g>
        </g>

        {/* Seamless Morphing Transition */}
        <g opacity="0.85">
          {/* Neural pathways becoming data flows */}
          <path d="M82 30 Q95 25, 105 30" stroke={theme.secondary} strokeWidth="2.5" fill="none" strokeDasharray="6,3" />
          <path d="M82 40 Q95 35, 105 40" stroke={theme.secondary} strokeWidth="2.5" fill="none" strokeDasharray="6,3" />
          <path d="M82 50 Q95 45, 105 50" stroke={theme.secondary} strokeWidth="2.5" fill="none" strokeDasharray="6,3" />
          <path d="M82 60 Q95 55, 105 60" stroke={theme.secondary} strokeWidth="2.5" fill="none" strokeDasharray="6,3" />
          <path d="M82 70 Q95 65, 105 70" stroke={theme.secondary} strokeWidth="2.5" fill="none" strokeDasharray="6,3" />
          
          {/* Transformation nodes */}
          <circle cx="88" cy="35" r="2.5" fill={theme.secondary} opacity="0.9" />
          <circle cx="94" cy="45" r="2.5" fill={theme.accent} opacity="0.9" />
          <circle cx="88" cy="55" r="2.5" fill={theme.secondary} opacity="0.9" />
          <circle cx="94" cy="65" r="2.5" fill={theme.accent} opacity="0.9" />
        </g>

        {/* Professional Commercial Washer */}
        <g filter={`url(#shadow-${variant})`}>
          {/* Main washer chassis */}
          <rect
            x="105"
            y="15"
            width="65"
            height="70"
            rx="6"
            fill={`url(#washerGrad-${variant})`}
            stroke={theme.primary}
            strokeWidth="2"
          />
          
          {/* Professional control panel */}
          <rect
            x="108"
            y="20"
            width="59"
            height="12"
            rx="3"
            fill={theme.primary}
            stroke={theme.secondary}
            strokeWidth="1"
          />
          
          {/* Digital display */}
          <rect
            x="112"
            y="23"
            width="18"
            height="6"
            rx="1"
            fill="#000"
            opacity="0.8"
          />
          <text x="121" y="27.5" fontSize="3" fill={theme.secondary} textAnchor="middle">88:88</text>
          
          {/* Control buttons */}
          <circle cx="136" cy="26" r="2.5" fill={theme.secondary} />
          <circle cx="143" cy="26" r="2.5" fill={theme.accent} />
          <circle cx="150" cy="26" r="2.5" fill={theme.secondary} />
          <circle cx="157" cy="26" r="2.5" fill="#FF6B6B" />
          
          {/* Commercial washer door */}
          <circle
            cx="137"
            cy="57"
            r="22"
            fill="none"
            stroke={theme.primary}
            strokeWidth="3"
          />
          <circle
            cx="137"
            cy="57"
            r="18"
            fill="none"
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
          <circle
            cx="137"
            cy="57"
            r="14"
            fill={`url(#doorGrad-${variant})`}
          />
          
          {/* Door handle and latch */}
          <rect
            x="158"
            y="54"
            width="4"
            height="8"
            rx="2"
            fill={theme.primary}
          />
          <circle cx="160" cy="58" r="1" fill={theme.secondary} />
          
          {/* Professional base/legs */}
          <rect x="110" y="85" width="6" height="10" rx="1" fill={theme.primary} />
          <rect x="154" y="85" width="6" height="10" rx="1" fill={theme.primary} />
          
          {/* Brand badge area */}
          <rect
            x="145"
            y="38"
            width="20"
            height="8"
            rx="2"
            fill={theme.secondary}
            opacity="0.3"
          />
        </g>

        {/* Professional Intelligence Flow */}
        <g opacity="0.7">
          <path d="M78 35 Q92 32, 105 35" stroke={theme.accent} strokeWidth="1.8" fill="none" strokeDasharray="4,2" />
          <path d="M78 45 Q92 42, 105 45" stroke={theme.accent} strokeWidth="1.8" fill="none" strokeDasharray="4,2" />
          <path d="M78 55 Q92 52, 105 55" stroke={theme.accent} strokeWidth="1.8" fill="none" strokeDasharray="4,2" />
          <path d="M78 65 Q92 62, 105 65" stroke={theme.accent} strokeWidth="1.8" fill="none" strokeDasharray="4,2" />
        </g>
      </svg>

      {/* LaundryIQ Text */}
      {showText && (
        <div className="flex flex-col">
          <span 
            className="text-3xl font-bold tracking-tight leading-none"
            style={{ 
              color: theme.text,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 700
            }}
          >
            AlphAIOmegAI<span style={{ color: theme.secondary }}> Industrial</span>
          </span>
          <span 
            className="text-xs font-semibold tracking-widest opacity-80 mt-1"
            style={{ 
              color: theme.accent,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              letterSpacing: '0.15em'
            }}
          >
            EQUIPMENT INTELLIGENCE
          </span>
        </div>
      )}
    </div>
  );
}

// Standalone icon version for favicons, small spaces
export function LaundryIQIcon({ size = 32, variant = 'default' }: { size?: number; variant?: 'default' | 'white' | 'dark' }) {
  const colors = {
    default: { primary: '#0A1F44', secondary: '#00D4FF', accent: '#A8E6CF' },
    white: { primary: '#FFFFFF', secondary: '#00D4FF', accent: '#A8E6CF' },
    dark: { primary: '#333333', secondary: '#00D4FF', accent: '#A8E6CF' }
  };

  const theme = colors[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`iconGradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={theme.secondary} />
          <stop offset="100%" stopColor={theme.primary} />
        </linearGradient>
      </defs>

      {/* Simplified brain-to-washer icon */}
      <path
        d="M4 24 C4 12, 12 4, 22 4 C28 4, 32 6, 35 10 C38 8, 42 8, 44 12 C46 16, 44 20, 42 22 C42 26, 40 30, 35 32 L35 40 C35 42, 37 44, 39 44 L43 44 C45 44, 47 42, 47 40 L47 16 C47 14, 45 12, 43 12 L39 12 C37 12, 35 14, 35 16 L35 32 C30 34, 25 34, 20 32 C15 30, 10 26, 8 22 C6 22, 4 22, 4 24 Z"
        fill={`url(#iconGradient-${variant})`}
        stroke={theme.primary}
        strokeWidth="1"
      />

      {/* Brain patterns */}
      <g opacity="0.7">
        <path d="M12 18 Q16 16, 14 22" stroke={theme.primary} strokeWidth="1" fill="none" />
        <circle cx="14" cy="20" r="1" fill={theme.primary} />
        <circle cx="18" cy="16" r="1" fill={theme.primary} />
      </g>

      {/* Washer door */}
      <circle cx="40" cy="28" r="8" fill="none" stroke={theme.primary} strokeWidth="1.5" />
      <circle cx="40" cy="28" r="5" fill={theme.secondary} opacity="0.3" />

      {/* Connection */}
      <path d="M28 24 Q32 24, 32 28" stroke={theme.accent} strokeWidth="1" fill="none" strokeDasharray="2,1" />
    </svg>
  );
}