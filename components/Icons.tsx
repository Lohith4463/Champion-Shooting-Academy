
import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#D1D5DB', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#9CA3AF', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <path d="M50 10 C 20 20, 20 80, 50 95 C 80 80, 80 20, 50 10 Z" className="text-gray-800" fill="currentColor" />
        <path d="M50 12 C 25 22, 25 78, 50 92 C 75 78, 75 22, 50 12 Z" stroke="#4B5563" strokeWidth="2" fill="none" />
        
        {/* Female Shooter Left */}
        <path d="M45 30 A 15 15 0 0 1 30 45 L 30 55 L 20 50 L 15 52 L 5 48 L 10 40 L 25 42 A 15 15 0 0 1 45 30 Z" fill="url(#silverGradient)" />
        <path d="M42 32 A 12 12 0 0 1 32 42 L 32 52 L 22 48 L 18 50 L 8 46 L 12 42 L 26 44 A 12 12 0 0 1 42 32 Z" className="text-gray-900" fill="currentColor" opacity="0.6"/>

        {/* Female Shooter Right */}
        <path d="M55 30 A 15 15 0 0 0 70 45 L 70 55 L 80 50 L 85 52 L 95 48 L 90 40 L 75 42 A 15 15 0 0 0 55 30 Z" fill="url(#silverGradient)" />
        <path d="M58 32 A 12 12 0 0 0 68 42 L 68 52 L 78 48 L 82 50 L 92 46 L 88 42 L 74 44 A 12 12 0 0 0 58 32 Z" className="text-gray-900" fill="currentColor" opacity="0.6"/>

        {/* Male Shooter Bottom */}
        <path d="M50 55 C 40 55, 35 65, 35 70 L 40 85 L 60 85 L 65 70 C 65 65, 60 55, 50 55 Z" className="text-gray-900" fill="currentColor" />
        <path d="M50 57 C 42 57, 38 66, 38 71 L 42 83 L 58 83 L 62 71 C 62 66, 58 57, 50 57 Z" fill="url(#silverGradient)" opacity="0.7"/>

        {/* Guns and flashes */}
        <path d="M5 48 L -5 47 L -3 49 Z" fill="#F87171" />
        <path d="M-5 47 l 2 -1 l -2 -1 Z" fill="#FECACA"/>
        <path d="M95 48 L 105 47 L 103 49 Z" fill="#F87171" />
        <path d="M105 47 l -2 -1 l 2 -1 Z" fill="#FECACA"/>
        <path d="M25 75 L 15 74 L 17 76 Z" fill="#F87171" />
        <path d="M15 74 l 2 -1 l -2 -1 Z" fill="#FECACA"/>
        
        {/* Rifle */}
        <rect x="18" y="73" width="30" height="3" rx="1" className="text-gray-600" fill="currentColor"/>
        
        {/* Target */}
        <circle cx="50" cy="82" r="6" stroke="#D1D5DB" strokeWidth="1" fill="none"/>
        <circle cx="50" cy="82" r="3" stroke="#D1D5DB" strokeWidth="1" fill="none"/>
        <line x1="50" y1="74" x2="50" y2="90" stroke="#D1D5DB" strokeWidth="1" />
        <line x1="42" y1="82" x2="58" y2="82" stroke="#D1D5DB" strokeWidth="1" />
    </svg>
);


export const TargetIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const RifleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13.2 3.391a3.31 3.31 0 0 0-4.4 0L3 9.172V12h18V9.172l-5.8-5.781zM3 12v6h18v-6H3zM12 12v6" />
  </svg>
);

export const PistolIcon: React.FC<{ className?: string }> = ({ className }) => (
 <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15-6-6" />
    <path d="M12.5 4.5 9 8" />
    <path d="m14 6-3 3" />
    <path d="m20 11-3 3" />
    <path d="m17 14-3 3" />
    <path d="M9.5 20.5 3 14" />
    <path d="M16 3h5v5" />
 </svg>
);

export const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export const QuoteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5.586l1.293-1.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414L9 9.586V4a1 1 0 011-1zM3 5a1 1 0 011-1h1a1 1 0 110 2H4a1 1 0 01-1-1zm1 4a1 1 0 100 2h1a1 1 0 100-2H4zm-1 5a1 1 0 011-1h1a1 1 0 110 2H4a1 1 0 01-1-1zm12-5a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
    <path d="M3 6a1 1 0 011-1h.01a1 1 0 110 2H4a1 1 0 01-1-1zM4 9a1 1 0 100 2h.01a1 1 0 100-2H4zM3 12a1 1 0 011-1h.01a1 1 0 110 2H4a1 1 0 01-1-1zm9-6a1 1 0 011-1h.01a1 1 0 110 2H13a1 1 0 01-1-1zm1 3a1 1 0 100 2h.01a1 1 0 100-2H13z" />
  </svg>
);

export const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);