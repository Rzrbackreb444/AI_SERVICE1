import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Brain, 
  Crown, 
  Flame,
  Star,
  Trophy,
  Target,
  Rocket,
  Shield,
  Diamond,
  Sparkles,
  Award
} from 'lucide-react';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ 
  value, 
  duration = 2000, 
  prefix = '', 
  suffix = '' 
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setDisplayValue(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <span className="font-bold">
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
};

interface PulsingBadgeProps {
  children: React.ReactNode;
  color: string;
  className?: string;
}

const PulsingBadge: React.FC<PulsingBadgeProps> = ({ children, color, className = "" }) => (
  <Badge 
    className={`${color} animate-pulse text-white px-4 py-2 text-lg shadow-lg ${className}`}
  >
    {children}
  </Badge>
);

interface GlowingCardProps {
  children: React.ReactNode;
  glowColor: string;
  className?: string;
}

const GlowingCard: React.FC<GlowingCardProps> = ({ children, glowColor, className = "" }) => (
  <Card 
    className={`bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-white/20 shadow-2xl relative overflow-hidden ${className}`}
    style={{
      boxShadow: `0 0 50px ${glowColor}40, inset 0 1px 0 rgba(255,255,255,0.1)`
    }}
  >
    <div 
      className="absolute inset-0 opacity-20"
      style={{
        background: `radial-gradient(circle at 50% 0%, ${glowColor}20 0%, transparent 50%)`
      }}
    />
    {children}
  </Card>
);

interface MetricDisplayProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  color: string;
  animated?: boolean;
}

const MetricDisplay: React.FC<MetricDisplayProps> = ({ 
  icon, 
  value, 
  label, 
  color,
  animated = false 
}) => (
  <div className="text-center space-y-2">
    <div className={`mx-auto w-16 h-16 rounded-full ${color} flex items-center justify-center shadow-lg`}>
      {icon}
    </div>
    <div className={`text-3xl font-bold ${color.replace('bg-', 'text-')}`}>
      {animated && typeof value === 'number' ? (
        <AnimatedNumber value={value} />
      ) : (
        value
      )}
    </div>
    <p className="text-white/80 text-sm font-medium">{label}</p>
  </div>
);

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  gradient: string;
  className?: string;
  disabled?: boolean;
}

const GradientButton: React.FC<GradientButtonProps> = ({ 
  children, 
  onClick, 
  gradient, 
  className = "",
  disabled = false 
}) => (
  <Button
    onClick={onClick}
    disabled={disabled}
    className={`${gradient} text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${className}`}
  >
    {children}
  </Button>
);

interface FloatingElementProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const FloatingElement: React.FC<FloatingElementProps> = ({ 
  children, 
  delay = 0, 
  className = "" 
}) => (
  <div 
    className={`animate-bounce ${className}`}
    style={{ animationDelay: `${delay}s`, animationDuration: '3s' }}
  >
    {children}
  </div>
);

export const AwardWinningHeader: React.FC = () => (
  <div className="relative text-center mb-12 overflow-hidden">
    {/* Background Effects */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-red-900/20 blur-3xl" />
    
    {/* Floating Elements */}
    <FloatingElement delay={0} className="absolute top-0 left-1/4">
      <Sparkles className="w-8 h-8 text-yellow-400 opacity-60" />
    </FloatingElement>
    <FloatingElement delay={1} className="absolute top-0 right-1/4">
      <Star className="w-6 h-6 text-blue-400 opacity-60" />
    </FloatingElement>
    <FloatingElement delay={2} className="absolute top-8 left-1/3">
      <Diamond className="w-5 h-5 text-purple-400 opacity-60" />
    </FloatingElement>

    {/* Main Header */}
    <div className="relative z-10">
      <div className="flex items-center justify-center gap-4 mb-6">
        <Crown className="w-16 h-16 text-yellow-400 animate-pulse" />
        <h1 className="text-7xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
          LaundryIQ™
        </h1>
        <Crown className="w-16 h-16 text-yellow-400 animate-pulse" />
      </div>
      
      <p className="text-3xl text-white/90 mb-6 font-light">
        The Industry Revolution Begins
      </p>
      
      <div className="flex flex-wrap justify-center gap-4">
        <PulsingBadge color="bg-gradient-to-r from-orange-600 to-red-600">
          Award-Winning Platform
        </PulsingBadge>
        <PulsingBadge color="bg-gradient-to-r from-blue-600 to-purple-600">
          Enterprise Excellence
        </PulsingBadge>
        <PulsingBadge color="bg-gradient-to-r from-green-600 to-teal-600">
          Industry Transformation
        </PulsingBadge>
      </div>
    </div>
  </div>
);

export const CompetitiveMetrics: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
    <GlowingCard glowColor="#f59e0b">
      <CardContent className="p-6">
        <MetricDisplay
          icon={<Trophy className="w-8 h-8 text-yellow-100" />}
          value={1500000}
          label="Curbside Annual Revenue"
          color="bg-gradient-to-r from-yellow-600 to-orange-600"
          animated={true}
        />
      </CardContent>
    </GlowingCard>

    <GlowingCard glowColor="#3b82f6">
      <CardContent className="p-6">
        <MetricDisplay
          icon={<Target className="w-8 h-8 text-blue-100" />}
          value="91%"
          label="Cost Savings vs Competitors"
          color="bg-gradient-to-r from-blue-600 to-indigo-600"
        />
      </CardContent>
    </GlowingCard>

    <GlowingCard glowColor="#10b981">
      <CardContent className="p-6">
        <MetricDisplay
          icon={<Brain className="w-8 h-8 text-green-100" />}
          value="3-5 Years"
          label="Technology Advantage"
          color="bg-gradient-to-r from-green-600 to-emerald-600"
        />
      </CardContent>
    </GlowingCard>

    <GlowingCard glowColor="#8b5cf6">
      <CardContent className="p-6">
        <MetricDisplay
          icon={<Rocket className="w-8 h-8 text-purple-100" />}
          value={120000000}
          label="5-Year Revenue Target"
          color="bg-gradient-to-r from-purple-600 to-violet-600"
          animated={true}
        />
      </CardContent>
    </GlowingCard>
  </div>
);

export const AwardWinningCTA: React.FC = () => (
  <GlowingCard glowColor="#ef4444" className="mt-12">
    <CardContent className="p-12 text-center">
      <div className="flex items-center justify-center gap-4 mb-6">
        <Award className="w-12 h-12 text-yellow-400" />
        <h2 className="text-5xl font-bold text-white">
          Start The Revolution
        </h2>
        <Award className="w-12 h-12 text-yellow-400" />
      </div>
      
      <p className="text-2xl text-white/90 mb-8">
        Join the movement that's transforming the commercial laundry industry
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <GradientButton
          gradient="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
          className="text-xl px-12 py-6"
        >
          <Flame className="w-6 h-6 mr-3" />
          Launch Platform
        </GradientButton>
        
        <GradientButton
          gradient="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          className="text-xl px-12 py-6"
        >
          <Shield className="w-6 h-6 mr-3" />
          Enterprise Demo
        </GradientButton>
      </div>
    </CardContent>
  </GlowingCard>
);

export {
  AnimatedNumber,
  PulsingBadge,
  GlowingCard,
  MetricDisplay,
  GradientButton,
  FloatingElement
};