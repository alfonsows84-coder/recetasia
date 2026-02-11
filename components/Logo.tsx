
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 80 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#f48c25" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Base del Gorro (Banda inferior) */}
        <rect x="25" y="65" width="50" height="12" rx="4" fill="url(#logoGradient)" />
        <rect x="25" y="65" width="50" height="12" rx="4" fill="black" fillOpacity="0.1" />
        
        {/* Parte Superior del Gorro (Nube) */}
        <path d="M20 50C20 33.4315 33.4315 20 50 20C66.5685 20 80 33.4315 80 50C80 58.2843 73.2843 65 65 65H35C26.7157 65 20 58.2843 20 50Z" fill="url(#logoGradient)" />
        
        {/* Núcleo IA (Brillo central) */}
        <circle cx="50" cy="42" r="8" fill="white" fillOpacity="0.3" filter="url(#glow)">
          <animate attributeName="r" values="7;9;7" dur="3s" repeatCount="indefinite" />
          <animate attributeName="fillOpacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite" />
        </circle>
        
        {/* Chispas de Magia IA */}
        <circle cx="75" cy="25" r="3" fill="#059669">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="25" cy="30" r="2" fill="#f48c25">
          <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite" />
        </circle>
        
        {/* Símbolo interior (Cruz de precisión) */}
        <path d="M46 42H54M50 38V46" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export default Logo;
