import React from 'react';

interface MinimalLogoProps {
  variant?: 'primary' | 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
}

const MinimalLogo: React.FC<MinimalLogoProps> = ({
  variant = 'primary',
  size = 'md',
  className = ''
}) => {
  const sizeConfig = {
    sm: { fontSize: 'text-lg', spacing: 'tracking-tight' },
    md: { fontSize: 'text-2xl', spacing: 'tracking-tight' },
    lg: { fontSize: 'text-3xl', spacing: 'tracking-tight' },
    xl: { fontSize: 'text-4xl', spacing: 'tracking-tight' },
    hero: { fontSize: 'text-6xl', spacing: 'tracking-tight' }
  };

  const colorThemes = {
    primary: {
      primary: '#1E40AF',
      accent: '#3B82F6',
      text: '#1F2937'
    },
    light: {
      primary: '#1E40AF',
      accent: '#3B82F6', 
      text: '#1F2937'
    },
    dark: {
      primary: '#60A5FA',
      accent: '#93C5FD',
      text: '#F9FAFB'
    },
    white: {
      primary: '#FFFFFF',
      accent: '#F8FAFC',
      text: '#FFFFFF'
    }
  };

  const config = sizeConfig[size];
  const colors = colorThemes[variant];

  return (
    <div className={`${className}`}>
      <div 
        className={`${config.fontSize} font-black ${config.spacing} leading-none`}
        style={{ 
          color: colors.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
          fontWeight: 900
        }}
      >
        LaundryIQ
      </div>
    </div>
  );
};

export default MinimalLogo;