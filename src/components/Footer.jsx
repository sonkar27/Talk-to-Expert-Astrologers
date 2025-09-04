import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'Chat Consultation', href: '/#services' },
      { name: 'Video Call', href: '/#services' },
      { name: 'Detailed Reports', href: '/#services' },
      { name: 'Live Sessions', href: '/#services' },
    ],
    company: [
      { name: 'About Us', href: '/#about' },
      { name: 'Our Astrologers', href: '/#astrologers' },
      { name: 'Testimonials', href: '/#testimonials' },
      { name: 'Contact', href: '/#contact' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'FAQ', href: '/faq' },
    ],
  };

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-secondary-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-400 to-primary-400"></div>
      </div>

      <div className="container mx-auto px-4 py-12 sm:py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent mb-4">
                AstroConnect
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Connect with expert astrologers for personalized guidance and spiritual insights. 
                Your journey to self-discovery starts here.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-accent-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">contact@astroconnect.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-accent-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-accent-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">Global Service</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-white">Services</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-accent-400 transition-colors text-sm sm:text-base block touch-target"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-white">Company</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-accent-400 transition-colors text-sm sm:text-base block touch-target"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-white">Support</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-accent-400 transition-colors text-sm sm:text-base block touch-target"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-gray-700">
          <div className="text-center">
            <h4 className="text-lg sm:text-xl font-semibold mb-4 text-white">Stay Connected</h4>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              Get the latest astrological insights and special offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 sm:py-3 rounded-lg bg-secondary-800 border border-gray-600 text-white placeholder-gray-400 focus:border-accent-400 focus:outline-none text-sm sm:text-base"
              />
              <button className="bg-accent-400 text-secondary-900 px-6 py-2 sm:py-3 rounded-lg hover:bg-accent-300 transition-colors font-semibold text-sm sm:text-base touch-target">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="mt-8 sm:mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-secondary-800 rounded-full flex items-center justify-center text-gray-300 hover:text-accent-400 hover:bg-secondary-700 transition-colors touch-target"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center sm:text-right">
              <p className="text-gray-400 text-sm sm:text-base">
                © {currentYear} AstroConnect. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Made with ❤️ for spiritual guidance
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>SSL Secured</span>
          </div>
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>24/7 Support</span>
          </div>
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Money Back Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;