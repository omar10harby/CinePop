import React from 'react';

const LogoSVG = ({ className = "w-8 h-8", animate = true }) => {
  return (
    <svg
      className={`${className} ${animate ? 'hover:scale-110 hover:rotate-3 transition-transform duration-300 ease-in-out' : ''}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="popcornGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary-light)" />
        </linearGradient>

        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Popcorn Box */}
      <path
        d="M25 45 L30 90 C30 92.76 32.24 95 35 95 L65 95 C67.76 95 70 92.76 70 90 L75 45 Z"
        fill="url(#popcornGradient)"
        stroke="var(--bg-base)"
        strokeWidth="2"
      />
      
      {/* Box Stripes */}
      <path d="M35 45 L38 95 M50 45 L50 95 M65 45 L62 95" stroke="var(--bg-base)" strokeWidth="4" strokeLinecap="round" opacity="0.4"/>

      {/* Popcorn Kernels */}
      {/* Center Top */}
      <circle cx="50" cy="35" r="10" fill="url(#popcornGradient)" filter="url(#glow)"/>
      <circle cx="45" cy="30" r="8" fill="var(--primary-light)" />
      <circle cx="55" cy="30" r="7" fill="var(--bg-surface)" opacity="0.8" />
      
      {/* Left Top */}
      <circle cx="35" cy="40" r="9" fill="url(#popcornGradient)" filter="url(#glow)"/>
      <circle cx="30" cy="35" r="6" fill="var(--primary-light)" />
      <circle cx="40" cy="38" r="5" fill="var(--bg-surface)" opacity="0.8"/>
      
      {/* Right Top */}
      <circle cx="65" cy="40" r="9" fill="url(#popcornGradient)" filter="url(#glow)"/>
      <circle cx="70" cy="35" r="6" fill="var(--primary-light)" />
      <circle cx="60" cy="38" r="5" fill="var(--bg-surface)" opacity="0.8"/>

      {/* Extra floating kernels */}
      <circle cx="25" cy="25" r="4" fill="url(#popcornGradient)" />
      <circle cx="28" cy="22" r="2.5" fill="var(--primary-light)" />
      
      <circle cx="75" cy="20" r="5" fill="url(#popcornGradient)" />
      <circle cx="78" cy="17" r="3" fill="var(--primary-light)" />
      
      <circle cx="60" cy="15" r="3" fill="url(#popcornGradient)" />
    </svg>
  );
};

export default LogoSVG;
