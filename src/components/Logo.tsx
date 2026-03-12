import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 120" className="w-full h-full">
        <defs>
          <linearGradient id="vibrantGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#00b4d8' }} />
            <stop offset="50%" style={{ stopColor: '#0077b6' }} />
            <stop offset="100%" style={{ stopColor: '#7b2ff7' }} />
          </linearGradient>
          <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#00b4d8' }} />
            <stop offset="100%" style={{ stopColor: '#7b2ff7' }} />
          </linearGradient>
          <linearGradient id="iconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#00e5ff' }} />
            <stop offset="100%" style={{ stopColor: '#7b2ff7' }} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="strongglow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="52" cy="60" r="40" fill="url(#iconGrad)" opacity="0.12" />
        <circle cx="52" cy="60" r="32" fill="url(#iconGrad)" opacity="0.08" />

        <circle cx="52" cy="60" r="38" fill="none" stroke="url(#accentGrad)" strokeWidth="2" opacity="0.5" />

        <rect x="38" y="50" width="28" height="20" rx="5" fill="url(#vibrantGrad)" filter="url(#glow)" />
        <rect x="44" y="38" width="16" height="44" rx="5" fill="url(#vibrantGrad)" filter="url(#glow)" />

        <rect x="40" y="54" width="22" height="12" rx="3" fill="white" opacity="0.15" />

        <text x="108" y="76"
          fontFamily="'Trebuchet MS', 'Franklin Gothic Medium', sans-serif"
          fontSize="54"
          fontWeight="900"
          letterSpacing="-1"
          fill="url(#vibrantGrad)"
          filter="url(#strongglow)">Meditum</text>

        <rect x="108" y="83" width="258" height="3" rx="2" fill="url(#accentGrad)" />

        <text x="110" y="103"
          fontFamily="'Trebuchet MS', sans-serif"
          fontSize="9.5"
          letterSpacing="3"
          fill="url(#accentGrad)"
          opacity="0.85">RECETAS MÉDICAS DIGITALES</text>
      </svg>
    </div>
  );
}
