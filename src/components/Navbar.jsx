import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { authAPI } from '../services/apiService';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user from localStorage (set by API service)
    const user = authAPI.getStoredUser();
    setCurrentUser(user);

    // Handle scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.mobile-menu')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [navigate]);

  const handleLogout = () => {
    authAPI.logout();
    setCurrentUser(null);
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: '/#services', label: 'Services' },
    { href: '/#astrologers', label: 'Astrologers' },
    { href: '/#testimonials', label: 'Testimonials' },
    { href: '/#pricing', label: 'Pricing' },
    { href: '/booking', label: 'Book a Session', isLink: true },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-secondary-900/95 backdrop-blur-md shadow-lg' 
        : 'bg-secondary-800/90 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center touch-target">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-6 xl:space-x-8 items-center">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="relative group py-2 touch-target"
              >
                <span className="text-gray-300 hover:text-white transition-colors duration-300 text-sm xl:text-base">
                  {link.label}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex space-x-3 xl:space-x-4 items-center">
            {currentUser ? (
              <>
                <Link
                  to="/profile"
                  className="relative inline-flex items-center justify-center px-4 xl:px-6 py-2 overflow-hidden font-medium transition-all bg-primary-600 rounded-full hover:bg-primary-500 group touch-target"
                >
                  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-primary-700 group-hover:translate-x-0 ease">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </span>
                  <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease text-sm xl:text-base">Profile</span>
                  <span className="relative invisible text-sm xl:text-base">Profile</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="relative inline-flex items-center justify-center px-4 xl:px-6 py-2 overflow-hidden font-medium transition-all bg-red-600 rounded-full hover:bg-red-500 group touch-target"
                >
                  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-red-700 group-hover:translate-x-0 ease">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H3"></path>
                    </svg>
                  </span>
                  <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease text-sm xl:text-base">Logout</span>
                  <span className="relative invisible text-sm xl:text-base">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="relative inline-flex items-center justify-center px-4 xl:px-6 py-2 overflow-hidden font-medium transition-all bg-primary-600 rounded-full hover:bg-primary-500 group touch-target"
                >
                  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-primary-700 group-hover:translate-x-0 ease">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
                    </svg>
                  </span>
                  <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease text-sm xl:text-base">Login</span>
                  <span className="relative invisible text-sm xl:text-base">Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="relative inline-flex items-center justify-center px-4 xl:px-6 py-2 overflow-hidden font-medium transition-all bg-gradient-to-r from-accent-400 to-primary-400 rounded-full group hover:from-accent-300 hover:to-primary-300 touch-target"
                >
                  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-secondary-900 duration-300 -translate-x-full group-hover:translate-x-0 ease">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                    </svg>
                  </span>
                  <span className="absolute flex items-center justify-center w-full h-full text-secondary-900 transition-all duration-300 transform group-hover:translate-x-full ease font-semibold text-sm xl:text-base">Sign Up Free</span>
                  <span className="relative invisible text-sm xl:text-base">Sign Up Free</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={toggleMenu} 
              className="text-white focus:outline-none touch-target p-2"
              aria-label="Toggle mobile menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ease-in-out ${
                  isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'
                }`}></span>
                <span className={`block w-5 h-0.5 bg-current transition duration-300 ease-in-out ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ease-in-out ${
                  isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden mobile-menu transition-all duration-300 ease-in-out ${
        isMenuOpen 
          ? 'max-h-screen opacity-100 visible' 
          : 'max-h-0 opacity-0 invisible'
      }`}>
        <div className="bg-secondary-900/95 backdrop-blur-md border-t border-white/10">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Navigation Links */}
            <div className="space-y-2">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors touch-target"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Mobile Auth Buttons */}
            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
              {currentUser ? (
                <>
                  <Link
                    to="/profile"
                    className="block w-full text-center bg-primary-600 text-white px-4 py-3 rounded-lg hover:bg-primary-500 transition-colors touch-target"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-center bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-500 transition-colors touch-target"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block w-full text-center bg-primary-600 text-white px-4 py-3 rounded-lg hover:bg-primary-500 transition-colors touch-target"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="block w-full text-center bg-gradient-to-r from-accent-400 to-primary-400 text-secondary-900 px-4 py-3 rounded-lg hover:from-accent-300 hover:to-primary-300 transition-colors font-semibold touch-target"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;