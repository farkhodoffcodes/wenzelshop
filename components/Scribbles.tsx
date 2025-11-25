import React from 'react';

export const ScribbleArrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M10,50 Q30,20 50,50 T90,50 M80,40 L90,50 L80,60" />
  </svg>
);

export const ScribbleCircle: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M50,10 C20,10 10,40 10,50 C10,70 30,90 50,90 C80,90 90,60 90,50 C90,30 70,10 55,12" />
  </svg>
);

export const ScribbleScratch: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 50" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10,25 L190,25 M20,15 L180,35 M30,35 L170,15 M15,20 L185,30" />
  </svg>
);

export const WashSymbol: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex space-x-2 opacity-70 ${className}`}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 6h18M3 6l2 12h14l2-12M3 6c0-2 2-3 9-3s9 1 9 3" />
      <path d="M6 11s2 2 6-2 6 2 6 2" />
    </svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="12" cy="12" r="5" />
    </svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 10l-9-7-9 7v11h18V10z" />
      <path d="M12 14l3 3 3-3" />
    </svg>
  </div>
);