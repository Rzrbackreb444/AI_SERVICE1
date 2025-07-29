import { useState, useEffect } from 'react';

const BrainWasherMorph = () => {
  // Static version - no animations

  return (
    <div className="flex items-center justify-center w-32 h-32 relative">
      <svg 
        width="120" 
        height="120" 
        viewBox="0 0 120 120" 
        className=""
      >
        {/* Static Brain-to-Washer Logo */}
        <g>
          {/* Final Washer Design */}
          <circle cx="60" cy="60" r="40" fill="#4a5568" stroke="#2d3748" strokeWidth="3" />
          <circle cx="60" cy="60" r="30" fill="#e2e8f0" stroke="#cbd5e0" strokeWidth="2" />
          <circle cx="60" cy="60" r="25" fill="rgba(173, 216, 230, 0.3)" stroke="#90cdf4" strokeWidth="1" />
          <circle cx="60" cy="60" r="3" fill="#4a5568" />
        </g>

      </svg>
    </div>
  );
};

export default BrainWasherMorph;