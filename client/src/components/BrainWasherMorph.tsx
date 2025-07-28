import { useState, useEffect } from 'react';

const BrainWasherMorph = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center w-32 h-32 relative">
      <svg 
        width="120" 
        height="120" 
        viewBox="0 0 120 120" 
        className="transition-all duration-1000 ease-in-out"
      >
        {/* Brain Phase */}
        <g className={`transition-opacity duration-1000 ${phase === 0 ? 'opacity-100' : 'opacity-0'}`}>
          {/* Brain outline */}
          <path
            d="M30 40 Q25 25 40 25 Q50 15 65 25 Q80 15 95 25 Q100 35 95 50 Q105 60 95 75 Q90 90 75 85 Q60 95 45 85 Q25 90 25 75 Q15 60 25 50 Q20 35 30 40"
            fill="#ff6b6b"
            stroke="#e53e3e"
            strokeWidth="2"
            className="animate-pulse"
          />
          {/* Brain folds */}
          <path d="M35 35 Q45 30 55 35 M65 35 Q75 30 85 35 M30 50 Q50 45 70 50 Q85 45 95 50 M35 65 Q55 60 75 65" 
                stroke="#e53e3e" strokeWidth="1.5" fill="none" />
        </g>

        {/* Transition Phase 1 - Brain starts getting circular */}
        <g className={`transition-opacity duration-1000 ${phase === 1 ? 'opacity-100' : 'opacity-0'}`}>
          <circle cx="60" cy="60" r="35" fill="#ff6b6b" stroke="#e53e3e" strokeWidth="2" />
          <path d="M35 45 Q50 40 65 45 M35 60 Q60 55 85 60 M40 75 Q60 70 80 75" 
                stroke="#e53e3e" strokeWidth="1.5" fill="none" opacity="0.7" />
        </g>

        {/* Transition Phase 2 - Adding washer elements */}
        <g className={`transition-opacity duration-1000 ${phase === 2 ? 'opacity-100' : 'opacity-0'}`}>
          {/* Outer ring */}
          <circle cx="60" cy="60" r="40" fill="#4a5568" stroke="#2d3748" strokeWidth="3" />
          {/* Door frame */}
          <circle cx="60" cy="60" r="30" fill="#e2e8f0" stroke="#cbd5e0" strokeWidth="2" />
          {/* Glass door */}
          <circle cx="60" cy="60" r="25" fill="rgba(173, 216, 230, 0.3)" stroke="#90cdf4" strokeWidth="1" />
        </g>

        {/* Final Phase - Full Washer */}
        <g className={`transition-opacity duration-1000 ${phase === 3 ? 'opacity-100' : 'opacity-0'}`}>
          {/* Outer body */}
          <rect x="20" y="20" width="80" height="80" rx="8" fill="#4a5568" stroke="#2d3748" strokeWidth="3" />
          {/* Control panel */}
          <rect x="25" y="25" width="70" height="15" rx="3" fill="#2d3748" />
          {/* Control buttons */}
          <circle cx="35" cy="32" r="2" fill="#00d4ff" className="animate-pulse" />
          <circle cx="45" cy="32" r="2" fill="#00d4ff" className="animate-pulse" />
          <circle cx="55" cy="32" r="2" fill="#00d4ff" className="animate-pulse" />
          {/* Door frame */}
          <circle cx="60" cy="70" r="25" fill="#e2e8f0" stroke="#cbd5e0" strokeWidth="3" />
          {/* Glass door with water effect */}
          <circle cx="60" cy="70" r="20" fill="rgba(0, 212, 255, 0.2)" stroke="#00d4ff" strokeWidth="1" />
          {/* Water swirl animation */}
          <path 
            d="M50 70 Q60 60 70 70 Q60 80 50 70" 
            fill="none" 
            stroke="#00d4ff" 
            strokeWidth="2" 
            className="animate-spin"
            style={{transformOrigin: '60px 70px'}}
          />
          {/* Door handle */}
          <rect x="85" y="67" width="8" height="6" rx="2" fill="#a0aec0" />
        </g>
      </svg>
      
      {/* Phase labels */}
      <div className="absolute -bottom-8 text-center w-full">
        <span className="text-sm font-semibold text-gray-600">
          {phase === 0 && "AI Brain"}
          {phase === 1 && "Processing..."}
          {phase === 2 && "Transforming..."}
          {phase === 3 && "Smart Washer"}
        </span>
      </div>
    </div>
  );
};

export default BrainWasherMorph;