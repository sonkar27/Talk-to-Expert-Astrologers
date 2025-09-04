import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaHome, FaUndo } from 'react-icons/fa';

const BackButton = ({ 
  to = null, 
  text = null, 
  className = '', 
  showIcon = true, 
  variant = 'default',
  position = 'inline' 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (to) {
      // Navigate to specific route
      navigate(to);
    } else {
      // Smart back navigation
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
    }
  };

  const getButtonText = () => {
    if (text) return text;
    
    // Smart text based on current location
    const currentPath = location.pathname;
    if (currentPath.includes('/booking')) return 'Back to Services';
    if (currentPath.includes('/chat')) return 'Back to Home';
    if (currentPath.includes('/videocall')) return 'Back to Services';
    if (currentPath.includes('/astrologers')) return 'Back to Home';
    return 'Go Back';
  };

  const getIcon = () => {
    if (!showIcon) return null;
    
    const currentPath = location.pathname;
    if (currentPath.includes('/chat') || currentPath.includes('/videocall')) {
      return <FaHome className="mr-2" />;
    }
    return <FaArrowLeft className="mr-2" />;
  };

  const baseClasses = `
    inline-flex items-center justify-center
    transition-all duration-300 relative overflow-hidden
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-400
    cursor-pointer transform-gpu
  `;

  const variantClasses = {
    default: `
      btn btn-secondary
      hover:scale-105 hover:glow-purple
    `,
    minimal: `
      text-gray-300 hover:text-white
      px-4 py-2 rounded-lg
      hover:bg-white/10 backdrop-blur-sm
      border border-white/20 hover:border-white/40
    `,
    floating: `
      fixed top-20 left-4 z-40
      bg-secondary-800/90 backdrop-blur-md
      border border-white/20 hover:border-accent-400/50
      text-white hover:text-accent-400
      px-4 py-3 rounded-xl shadow-lg
      hover:shadow-accent-400/25 hover:scale-105
    `,
    ghost: `
      text-accent-400 hover:text-accent-300
      hover:bg-accent-400/10
      px-3 py-2 rounded-lg
      border border-transparent hover:border-accent-400/30
    `
  };

  const positionClasses = {
    inline: '',
    fixed: 'fixed top-20 left-4 z-40',
    sticky: 'sticky top-4 z-30'
  };

  return (
    <button
      onClick={handleBack}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${positionClasses[position]}
        ${className}
      `}
      title={getButtonText()}
    >
      {getIcon()}
      <span className="font-medium">{getButtonText()}</span>
      
      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
    </button>
  );
};

export default BackButton; 