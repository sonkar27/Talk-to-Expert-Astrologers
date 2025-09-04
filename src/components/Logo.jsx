import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/ic_navgrah.png';

const Logo = ({ className = '', alt = 'Site logo' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to="/">
      <div className={`relative flex items-center space-x-3 ${className} group`}>
        {/* If user provided image is available in public folder use it, otherwise show fallback SVG */}
        {!imgError ? (
          <img
            src={logoImg}
            alt={alt}
            className="w-12 h-12 rounded-full object-cover border border-white/10 shadow-lg"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent-400 to-primary-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 animate-pulse-slow transition-opacity"></div>
            <div className="relative w-12 h-12 bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-full border border-white/10 shadow-lg flex items-center justify-center overflow-hidden">
              <svg className="w-7 h-7 text-transparent bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
          </div>
        )}

        <div className="relative">
          <div className="text-xl font-bold bg-gradient-to-r from-accent-400 to-primary-400 text-transparent bg-clip-text transition-all duration-300">
            Astrology
          </div>
          <div className="text-xs text-gray-400">Unlock Your Destiny</div>
        </div>
      </div>
    </Link>
  );
};

export default Logo;
