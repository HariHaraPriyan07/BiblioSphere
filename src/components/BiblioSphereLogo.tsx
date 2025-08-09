import React from 'react';

interface BiblioSphereLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const BiblioSphereLogo: React.FC<BiblioSphereLogoProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <radialGradient id="orangeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#F97316" />
          </radialGradient>
        </defs>
        
        {/* Left page (blue gradient) */}
        <path
          d="M20 25 C20 25, 20 15, 35 15 C45 15, 50 20, 50 30 L50 75 C50 75, 45 70, 35 70 C25 70, 20 75, 20 75 Z"
          fill="url(#blueGradient)"
        />
        
        {/* Right page (pink gradient) */}
        <path
          d="M50 30 C50 20, 55 15, 65 15 C80 15, 80 25, 80 25 L80 75 C80 75, 75 70, 65 70 C55 70, 50 75, 50 75 Z"
          fill="url(#pinkGradient)"
        />
        
        {/* Orange circle (sun/dot) */}
        <circle
          cx="65"
          cy="25"
          r="8"
          fill="url(#orangeGradient)"
        />
      </svg>
    </div>
  );
};

export default BiblioSphereLogo;