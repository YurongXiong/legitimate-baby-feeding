import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: 64, height: 64 }}>
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-blue-600"
      >
        <rect x="4" y="8" width="56" height="40" rx="4" stroke="currentColor" strokeWidth="3" fill="white" />
        {/* Film strip holes */}
        <path d="M8 8V48" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M56 8V48" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        
        {/* Screen Content */}
        <rect x="14" y="14" width="36" height="20" fill="currentColor" fillOpacity="0.1" />
        
        {/* Subtitle Lines */}
        <rect x="18" y="38" width="28" height="2" rx="1" fill="currentColor" />
        <rect x="22" y="42" width="20" height="2" rx="1" fill="currentColor" opacity="0.6" />
        
        {/* Stitching effect at bottom */}
        <path d="M4 48L4 56C4 58.2091 5.79086 60 8 60H56C58.2091 60 60 58.2091 60 56V48" stroke="currentColor" strokeWidth="3" />
        <path d="M4 52H60" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      </svg>
    </div>
  );
};
