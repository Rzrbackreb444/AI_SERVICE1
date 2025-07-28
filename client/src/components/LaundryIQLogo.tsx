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
      {/* Brain morphing into washer logo */}
      <svg
        width="60"
        height="48"
        viewBox="0 0 120 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mr-3"
      >
        {/* Brain section (left side) morphing into washer */}
        <defs>
          <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.secondary} />
            <stop offset="60%" stopColor={theme.secondary} />
            <stop offset="100%" stopColor={theme.primary} />
          </linearGradient>
          <linearGradient id="washerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.primary} />
            <stop offset="40%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.accent} />
          </linearGradient>
        </defs>

        {/* Brain outline morphing into washer body */}
        <path
          d="M8 48 C8 20, 25 8, 45 8 C55 8, 65 12, 70 20 C75 15, 85 15, 95 20 C105 25, 110 35, 108 45 C108 55, 105 65, 95 70 C90 75, 85 75, 80 73 L80 85 C80 88, 83 91, 86 91 L102 91 C105 91, 108 88, 108 85 L108 25 C108 22, 105 19, 102 19 L86 19 C83 19, 80 22, 80 25 L80 73 C75 75, 70 75, 65 73 C55 78, 45 78, 35 73 C25 68, 15 58, 12 48 C10 48, 8 48, 8 48 Z"
          fill="url(#brainGradient)"
          stroke={theme.primary}
          strokeWidth="2"
        />

        {/* Brain neural patterns transitioning to washer elements */}
        <g opacity="0.8">
          {/* Left brain patterns */}
          <path d="M20 35 Q30 30, 25 45 Q35 40, 30 55" stroke={theme.primary} strokeWidth="2" fill="none" />
          <path d="M35 25 Q45 20, 40 35 Q50 30, 45 45" stroke={theme.primary} strokeWidth="2" fill="none" />
          <circle cx="22" cy="40" r="2" fill={theme.primary} />
          <circle cx="38" cy="30" r="2" fill={theme.primary} />
          <circle cx="42" cy="50" r="2" fill={theme.primary} />
          
          {/* Transition patterns becoming washer elements */}
          <path d="M55 30 L75 30" stroke={theme.secondary} strokeWidth="3" fill="none" />
          <path d="M60 25 L70 25" stroke={theme.secondary} strokeWidth="2" fill="none" />
          <circle cx="85" cy="27" r="3" fill={theme.secondary} />
          <circle cx="95" cy="27" r="3" fill={theme.secondary} />
        </g>

        {/* Washer door (main feature) */}
        <circle
          cx="94"
          cy="55"
          r="20"
          fill="none"
          stroke={theme.primary}
          strokeWidth="3"
        />
        <circle
          cx="94"
          cy="55"
          r="15"
          fill="none"
          stroke={theme.secondary}
          strokeWidth="2"
        />
        <circle
          cx="94"
          cy="55"
          r="8"
          fill={theme.secondary}
          opacity="0.3"
        />

        {/* Washer control panel */}
        <rect
          x="82"
          y="19"
          width="24"
          height="8"
          rx="2"
          fill={theme.primary}
          stroke={theme.secondary}
          strokeWidth="1"
        />

        {/* Intelligence connection lines */}
        <g opacity="0.6">
          <path d="M65 45 Q75 45, 74 55" stroke={theme.accent} strokeWidth="1.5" fill="none" strokeDasharray="3,2" />
          <path d="M60 55 Q70 55, 74 55" stroke={theme.accent} strokeWidth="1.5" fill="none" strokeDasharray="3,2" />
          <path d="M55 65 Q65 65, 74 60" stroke={theme.accent} strokeWidth="1.5" fill="none" strokeDasharray="3,2" />
        </g>
      </svg>

      {/* LaundryIQ Text */}
      {showText && (
        <div className="flex flex-col">
          <span 
            className="text-2xl font-bold tracking-tight"
            style={{ color: theme.text }}
          >
            Laundry<span style={{ color: theme.secondary }}>IQ</span>
          </span>
          <span 
            className="text-xs font-medium tracking-wider opacity-75"
            style={{ color: theme.accent }}
          >
            INTELLIGENT OPERATIONS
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