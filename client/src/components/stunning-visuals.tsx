import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Advanced CSS-in-JS styling for award-winning visuals
const StunningVisuals = {
  // Holographic effect for cards
  holographicCard: {
    background: `
      linear-gradient(135deg, 
        rgba(255,255,255,0.1) 0%, 
        rgba(255,255,255,0.05) 50%, 
        rgba(255,255,255,0.1) 100%
      )
    `,
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: `
      0 8px 32px rgba(0,0,0,0.3),
      inset 0 1px 0 rgba(255,255,255,0.2),
      0 0 50px rgba(59,130,246,0.3)
    `,
    borderRadius: '20px',
    position: 'relative' as const,
    overflow: 'hidden' as const
  },

  // Animated gradient backgrounds
  animatedGradient: {
    background: `
      linear-gradient(-45deg, 
        #ee7752, #e73c7e, #23a6d5, #23d5ab, 
        #ff6b6b, #4ecdc4, #45b7d1, #96ceb4
      )
    `,
    backgroundSize: '400% 400%',
    animation: 'gradient 15s ease infinite'
  },

  // Neon glow effect
  neonGlow: (color: string) => ({
    textShadow: `
      0 0 5px ${color},
      0 0 10px ${color},
      0 0 15px ${color},
      0 0 20px ${color}
    `,
    filter: 'brightness(1.1)'
  }),

  // Premium glass morphism
  glassMorphism: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(30px) saturate(200%)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    boxShadow: '0 25px 45px rgba(0, 0, 0, 0.1)'
  },

  // 3D button effect
  button3D: {
    background: 'linear-gradient(145deg, #667eea 0%, #764ba2 100%)',
    boxShadow: `
      0 10px 20px rgba(102, 126, 234, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.2)
    `,
    transform: 'translateY(0)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: `
        0 15px 30px rgba(102, 126, 234, 0.6),
        inset 0 1px 0 rgba(255, 255, 255, 0.3)
      `
    }
  }
};

// Advanced keyframe animations
const advancedAnimations = `
  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-10px) rotate(1deg); }
    66% { transform: translateY(5px) rotate(-1deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { 
      box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
    }
    50% { 
      box-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
    }
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  @keyframes holographic {
    0% { background-position: 0% 50%; }
    25% { background-position: 100% 50%; }
    50% { background-position: 100% 100%; }
    75% { background-position: 0% 100%; }
    100% { background-position: 0% 50%; }
  }
`;

interface PremiumMetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  color: string;
  icon?: React.ReactNode;
  animated?: boolean;
}

export const PremiumMetricCard: React.FC<PremiumMetricCardProps> = ({
  title,
  value,
  subtitle,
  color,
  icon,
  animated = true
}) => {
  return (
    <div 
      className="relative group"
      style={{
        ...StunningVisuals.holographicCard,
        animation: animated ? 'float 6s ease-in-out infinite' : 'none'
      }}
    >
      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          {icon && (
            <div 
              className="p-3 rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${color}40, ${color}60)`,
                ...StunningVisuals.neonGlow(color)
              }}
            >
              {icon}
            </div>
          )}
          <h3 className="text-white font-semibold text-lg">{title}</h3>
        </div>
        
        <div 
          className="text-4xl font-bold mb-2"
          style={StunningVisuals.neonGlow(color)}
        >
          {value}
        </div>
        
        <p className="text-white/70 text-sm">{subtitle}</p>
        
        {/* Animated border */}
        <div 
          className="absolute inset-0 rounded-[20px] p-[1px] bg-gradient-to-r opacity-60"
          style={{
            background: `conic-gradient(from 0deg, ${color}, transparent, ${color})`,
            animation: 'holographic 3s linear infinite'
          }}
        >
          <div className="w-full h-full bg-black/20 rounded-[19px]" />
        </div>
      </CardContent>
    </div>
  );
};

interface HolographicButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const HolographicButton: React.FC<HolographicButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const variants = {
    primary: 'from-blue-600 to-purple-600',
    secondary: 'from-gray-600 to-gray-800',
    success: 'from-green-600 to-emerald-600',
    warning: 'from-orange-600 to-red-600'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={`
        bg-gradient-to-r ${variants[variant]} 
        ${sizes[size]}
        text-white font-bold rounded-xl
        shadow-lg hover:shadow-xl
        transform transition-all duration-300
        hover:scale-105 hover:-translate-y-1
        relative overflow-hidden
        border-0
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      style={{
        boxShadow: `
          0 10px 25px rgba(0,0,0,0.3),
          inset 0 1px 0 rgba(255,255,255,0.2)
        `
      }}
    >
      {/* Holographic overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 transform -translate-x-full hover:translate-x-full transition-transform duration-700" />
      
      <span className="relative z-10">{children}</span>
    </Button>
  );
};

interface AnimatedBadgeProps {
  children: React.ReactNode;
  color?: string;
  pulse?: boolean;
  glow?: boolean;
}

export const AnimatedBadge: React.FC<AnimatedBadgeProps> = ({
  children,
  color = '#3b82f6',
  pulse = false,
  glow = false
}) => {
  return (
    <Badge 
      className={`
        px-4 py-2 text-white font-semibold
        ${pulse ? 'animate-pulse' : ''}
        ${glow ? 'animate-pulse' : ''}
      `}
      style={{
        background: `linear-gradient(135deg, ${color}, ${color}80)`,
        boxShadow: glow ? `0 0 20px ${color}60` : 'none',
        border: `1px solid ${color}40`,
        animation: pulse ? 'pulse-glow 2s ease-in-out infinite' : 'none'
      }}
    >
      {children}
    </Badge>
  );
};

export const PremiumBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated gradient background */}
      <div 
        className="absolute inset-0 opacity-80"
        style={StunningVisuals.animatedGradient}
      />
      
      {/* Overlay pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Inject animations */}
      <style dangerouslySetInnerHTML={{ __html: advancedAnimations }} />
    </div>
  );
};

export const AwardWinningHeader: React.FC<{ title: string; subtitle: string }> = ({ 
  title, 
  subtitle 
}) => {
  return (
    <div className="text-center mb-12 relative">
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <h1 
        className="text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent"
        style={StunningVisuals.neonGlow('#ffffff')}
      >
        {title}
      </h1>
      
      <p className="text-2xl text-white/90 font-light">{subtitle}</p>
    </div>
  );
};

export { StunningVisuals, advancedAnimations };