import React from 'react';

const Logo = ({ size = 64, showText = true, className = '', color = 'gradient' }) => {
  const textSizeClass = size >= 88 ? 'text-4xl' : size >= 64 ? 'text-3xl' : size >= 56 ? 'text-2xl' : 'text-xl';
  const colorClass = color === 'white' 
    ? 'text-white' 
    : 'bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent';

  return (
    <div className={`flex items-center ${className}`}>
      {showText && (
        <span className={`font-bold ${textSizeClass} ${colorClass}`}>Victim DAO</span>
      )}
    </div>
  );
};

export default Logo;