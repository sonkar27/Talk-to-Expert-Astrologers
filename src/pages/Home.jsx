import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaShieldAlt, FaClock, FaArrowDown, FaPlay, FaStar as FaSparkles, FaHeart, FaGem } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Services from '../components/Services';
import Astrologers from '../components/Astrologers';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Smooth scroll to top when component mounts
    window.scrollTo(0, 0);

    // Mouse move handler for parallax effects
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      {/* Hero Section */}
      <section id="hero" className="section-hero min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        {/* Cosmic Background Elements */}
        <div className="absolute inset-0 bg-cosmic-pattern">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-accent-400/10 rounded-full filter blur-3xl float" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-primary-400/10 rounded-full filter blur-3xl float-delay-1" />
          
          {/* Floating Mystical Elements */}
          <div className="absolute top-1/3 right-1/4 text-accent-400/30 float-delay-2">
            <FaSparkles className="text-4xl sm:text-6xl glow-gold" />
          </div>
          
          <div className="absolute bottom-1/3 left-1/4 text-primary-400/30 float">
            <FaHeart className="text-4xl sm:text-6xl glow-purple" />
          </div>
          
          <div className="absolute top-1/2 left-1/2 text-accent-400/30 float-delay-1">
            <FaGem className="text-3xl sm:text-5xl glow-cosmic" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Enhanced Main Heading */}
          <div className="mb-6 sm:mb-8 lg:mb-10">
            <h1 className="text-shadow-lg leading-tight mb-4">
              Talk to Expert Astrologers
            </h1>
            <div className="divider-cosmic max-w-md mx-auto"></div>
          </div>
          
          {/* Enhanced Subtitle */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-10 lg:mb-12 max-w-3xl mx-auto px-4 leading-relaxed text-shadow">
            ✨ Unlock Your Destiny with Personal Astrological Guidance, Available 24/7 ✨
          </p>
          
          {/* Beautiful Hero Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-8 sm:mb-12 lg:mb-16">
            <button 
              onClick={() => scrollToSection('services')}
              className="btn btn-primary text-white text-base sm:text-lg px-8 py-4 w-full sm:w-auto"
            >
              🌟 Start Your Journey
            </button>
            
            <Link to="/booking" className="w-full sm:w-auto">
              <button className="btn btn-secondary text-base sm:text-lg px-8 py-4 w-full">
                📅 Book a Session
              </button>
            </Link>
          </div>
          
          {/* Enhanced Special Offer Card */}
          <div className="mt-8 sm:mt-12 lg:mt-16 flex justify-center">
            <div className="card-premium p-6 sm:p-8 rounded-2xl max-w-sm sm:max-w-md w-full mx-4 cosmic-border">
              <div className="flex items-center justify-center mb-4">
                <FaStar className="text-yellow-400 text-2xl mr-2 glow-gold" />
                <h3 className="text-xl sm:text-2xl font-bold text-gradient">Special Offer</h3>
              </div>
              <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                🎯 Get your first consultation at <span className="text-gradient font-bold">50% off</span>. Limited time offer!
                </p>
                <Link to="/discount">
                <button className="btn btn-primary w-full py-3 text-base">
                  🎁 Claim Discount
                </button>
                </Link>
              </div>
            </div>

          {/* Enhanced Trust Indicators */}
          <div className="mt-8 sm:mt-12 lg:mt-16 flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm lg:text-base text-gray-400">
            {[
              { icon: <div className="w-3 h-3 bg-green-400 rounded-full glow-purple" />, text: "24/7 Available" },
              { icon: <FaUsers className="text-blue-400" />, text: "Expert Astrologers" },
              { icon: <FaShieldAlt className="text-purple-400" />, text: "Secure Payments" }
            ].map((item, index) => (
              <div
                key={index}
                className="glass-dark px-4 py-3 rounded-full hover:glow-purple transition-all duration-300 cursor-default"
              >
                <div className="flex items-center gap-2">
                {item.icon}
                  <span className="font-medium">{item.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button 
              onClick={() => scrollToSection('services')}
              className="glass-dark p-3 rounded-full hover:glow-cosmic transition-all duration-300 float"
            >
              <FaArrowDown className="text-2xl text-accent-400" />
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced Quick Stats Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-secondary-800/50 to-secondary-900/50 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "10K+", label: "Happy Clients", color: "text-primary-400", icon: "👥" },
              { number: "50+", label: "Expert Astrologers", color: "text-accent-400", icon: "🔮" },
              { number: "24/7", label: "Available", color: "text-green-400", icon: "🌙" },
              { number: "99%", label: "Satisfaction", color: "text-purple-400", icon: "⭐" }
            ].map((stat, index) => (
              <div key={index} className="card text-center hover:card-premium transition-all duration-300">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className={`text-3xl sm:text-4xl font-bold mb-2 ${stat.color} text-gradient`}>
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Sections with Beautiful Dividers */}
      <div>
        <section id="services" className="section-padding">
          <Services />
        </section>

        <div className="divider-cosmic max-w-2xl mx-auto"></div>

        <section id="astrologers" className="section-padding">
          <Astrologers />
        </section>

        <div className="divider-cosmic max-w-2xl mx-auto"></div>

        <section id="testimonials" className="section-padding">
          <Testimonials />
        </section>

        <div className="divider-cosmic max-w-2xl mx-auto"></div>

        <section id="pricing" className="section-padding">
          <Pricing />
        </section>

        <div className="divider-cosmic max-w-2xl mx-auto"></div>

        <section id="contact" className="section-padding">
          <Contact />
        </section>

        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Home;