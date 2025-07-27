import React from 'react';

interface FootTrafficLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function FootTrafficLogo({ 
  className = "", 
  size = 120, 
  showText = true 
}: FootTrafficLogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 120 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Background Circle */}
        <circle 
          cx="60" 
          cy="60" 
          r="58" 
          fill="url(#backgroundGradient)" 
          stroke="url(#borderGradient)" 
          strokeWidth="2"
        />
        
        {/* Footprint Trail (behind magnifying glass) */}
        <g opacity="0.7">
          {/* First footprint - smallest, most faded */}
          <g transform="translate(25, 75) scale(0.6)" opacity="0.4">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#fbbf24" />
            <circle cx="-2" cy="-7" r="1.5" fill="#fbbf24" />
            <circle cx="0" cy="-8" r="1.5" fill="#fbbf24" />
            <circle cx="2" cy="-7" r="1.5" fill="#fbbf24" />
            <circle cx="3" cy="-5" r="1" fill="#fbbf24" />
            <circle cx="-3" cy="-5" r="1" fill="#fbbf24" />
          </g>
          
          {/* Second footprint - medium */}
          <g transform="translate(35, 65) scale(0.8)" opacity="0.6">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#f59e0b" />
            <circle cx="-2" cy="-7" r="1.5" fill="#f59e0b" />
            <circle cx="0" cy="-8" r="1.5" fill="#f59e0b" />
            <circle cx="2" cy="-7" r="1.5" fill="#f59e0b" />
            <circle cx="3" cy="-5" r="1" fill="#f59e0b" />
            <circle cx="-3" cy="-5" r="1" fill="#f59e0b" />
          </g>
          
          {/* Third footprint - larger */}
          <g transform="translate(45, 55) scale(1.0)" opacity="0.8">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#d97706" />
            <circle cx="-2" cy="-7" r="1.5" fill="#d97706" />
            <circle cx="0" cy="-8" r="1.5" fill="#d97706" />
            <circle cx="2" cy="-7" r="1.5" fill="#d97706" />
            <circle cx="3" cy="-5" r="1" fill="#d97706" />
            <circle cx="-3" cy="-5" r="1" fill="#d97706" />
          </g>
        </g>
        
        {/* Magnifying Glass */}
        <g transform="translate(60, 45)">
          {/* Handle */}
          <line 
            x1="15" 
            y1="15" 
            x2="25" 
            y2="25" 
            stroke="url(#handleGradient)" 
            strokeWidth="4" 
            strokeLinecap="round"
          />
          
          {/* Lens Ring */}
          <circle 
            cx="0" 
            cy="0" 
            r="18" 
            fill="none" 
            stroke="url(#lensGradient)" 
            strokeWidth="3"
          />
          
          {/* Lens Glass Effect */}
          <circle 
            cx="0" 
            cy="0" 
            r="15" 
            fill="url(#glassGradient)" 
            opacity="0.9"
          />
          
          {/* Lens Highlight */}
          <ellipse 
            cx="-5" 
            cy="-5" 
            rx="6" 
            ry="4" 
            fill="rgba(255,255,255,0.6)" 
            transform="rotate(-30)"
          />
          
          {/* Lens Reflection */}
          <circle 
            cx="0" 
            cy="0" 
            r="15" 
            fill="none" 
            stroke="rgba(255,255,255,0.3)" 
            strokeWidth="1"
          />
        </g>
        
        {/* Additional footprints continuing the trail */}
        <g opacity="0.5">
          <g transform="translate(55, 45) scale(1.2)" opacity="1.0">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#92400e" />
            <circle cx="-2" cy="-7" r="1.5" fill="#92400e" />
            <circle cx="0" cy="-8" r="1.5" fill="#92400e" />
            <circle cx="2" cy="-7" r="1.5" fill="#92400e" />
            <circle cx="3" cy="-5" r="1" fill="#92400e" />
            <circle cx="-3" cy="-5" r="1" fill="#92400e" />
          </g>
        </g>
        
        {/* Gradients */}
        <defs>
          <linearGradient id="backgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          
          <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          
          <linearGradient id="lensGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5e7eb" />
            <stop offset="100%" stopColor="#9ca3af" />
          </linearGradient>
          
          <linearGradient id="handleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6b7280" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          
          <radialGradient id="glassGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.2)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </radialGradient>
        </defs>
      </svg>
      
      {showText && (
        <div className="ml-4">
          <h3 className="text-xl font-bold text-white">Foot Traffic Intelligence</h3>
          <p className="text-yellow-400 text-sm">Location Analysis & Demographics</p>
        </div>
      )}
    </div>
  );
}