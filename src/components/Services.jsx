import React, { useState } from 'react';
import { FaComments, FaPhone, FaFileAlt, FaVideo, FaHeart, FaMagic, FaArrowRight, FaStar, FaClock, FaUsers, FaCheckCircle } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [showServiceModal, setShowServiceModal] = useState(false);

  const services = [
    {
      id: 'chat',
      title: 'Chat with Astrologer',
      description: 'Get instant answers to your questions via chat. Our astrologers are available 24/7 to guide you through life\'s mysteries.',
      icon: '💬',
      reactIcon: <FaComments className="text-3xl" />,
      features: ['Instant Response', '24/7 Available', 'Text & Voice'],
      price: 'From $25/hour',
      basePrice: 25,
      color: 'gradient-cosmic',
      highlight: false,
      emoji: '🌟',
      route: '/chat',
      bookingType: 'chat'
    },
    {
      id: 'call',
      title: 'Call with Astrologer',
      description: 'Have a detailed conversation with an astrologer over a call for deeper insights and personalized guidance.',
      icon: '📞',
      reactIcon: <FaPhone className="text-3xl" />,
      features: ['Voice Call', 'Deep Analysis', 'Personal Touch'],
      price: 'From $45/hour',
      basePrice: 45,
      color: 'gradient-purple-gold',
      highlight: true,
      emoji: '⭐',
      route: '/booking',
      bookingType: 'call'
    },
    {
      id: 'report',
      title: 'Detailed Report',
      description: 'Get a comprehensive astrological report customized just for you with detailed charts and predictions.',
      icon: '📋',
      reactIcon: <FaFileAlt className="text-3xl" />,
      features: ['Complete Analysis', 'PDF Download', 'Lifetime Access'],
      price: 'From $75',
      basePrice: 75,
      color: 'gradient-sunset',
      highlight: false,
      emoji: '🔮',
      route: '/booking',
      bookingType: 'report'
    },
    {
      id: 'video',
      title: 'Live Video Sessions',
      description: 'Join our live video sessions with expert astrologers and interact in real-time for the best experience.',
      icon: '📹',
      reactIcon: <FaVideo className="text-3xl" />,
      features: ['HD Video', 'Screen Share', 'Recording Available'],
      price: 'From $65/hour',
      basePrice: 65,
      color: 'gradient-ocean',
      highlight: false,
      emoji: '🌙',
      route: '/videocall',
      bookingType: 'video'
    },
    {
      id: 'guidance',
      title: 'Personal Guidance',
      description: 'Get personalized guidance for career, relationships, and life decisions with our expert astrologers.',
      icon: '💖',
      reactIcon: <FaHeart className="text-3xl" />,
      features: ['Life Coaching', 'Career Advice', 'Relationship Tips'],
      price: 'From $55/hour',
      basePrice: 55,
      color: 'gradient-cosmic',
      highlight: false,
      emoji: '✨',
      route: '/booking',
      bookingType: 'guidance'
    },
    {
      id: 'healing',
      title: 'Spiritual Healing',
      description: 'Experience the power of spiritual healing and energy alignment to restore balance in your life.',
      icon: '🔯',
      reactIcon: <FaMagic className="text-3xl" />,
      features: ['Energy Healing', 'Chakra Alignment', 'Meditation Guide'],
      price: 'From $80/session',
      basePrice: 80,
      color: 'gradient-sunset',
      highlight: false,
      emoji: '🌟',
      route: '/booking',
      bookingType: 'healing'
    },
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setShowServiceModal(true);
  };

  const handleQuickBook = (service) => {
    // Store service selection in localStorage for booking page
    localStorage.setItem('selectedService', JSON.stringify({
      id: service.id,
      title: service.title,
      price: service.basePrice,
      type: service.bookingType
    }));
    
    // Navigate to appropriate page
    navigate(service.route);
  };

  const closeModal = () => {
    setShowServiceModal(false);
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-cosmic-pattern opacity-30"></div>
      
      <div className="container mx-auto text-center relative z-10">
        {/* Enhanced Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="text-4xl sm:text-5xl mb-4">🌟</div>
          </div>
          <h2 className="text-shadow-lg mb-6">
            Our Mystical Services
          </h2>
          <div className="divider-cosmic max-w-md mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed text-shadow">
            Discover the ancient wisdom of astrology through our comprehensive range of services. 
            Each service is designed to illuminate your path and unlock the secrets of your destiny.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid-beautiful mb-12 sm:mb-16 lg:mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card group cursor-pointer relative overflow-hidden ${
                service.highlight ? 'card-premium cosmic-border glow-cosmic' : ''
              }`}
            >
              {/* Popular Badge */}
              {service.highlight && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-accent-400 to-accent-500 text-secondary-900 px-3 py-1 rounded-full text-xs font-bold">
                  ⭐ POPULAR
                </div>
              )}

              {/* Service Icon */}
              <div className="mb-6 relative">
                <div className="text-6xl mb-4 float">
                  {service.icon}
                </div>
                <div className="absolute top-0 right-0 text-accent-400 opacity-20 float-delay-1">
                  {service.reactIcon}
                </div>
              </div>

              {/* Service Content */}
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-center gap-2 text-sm text-gray-400">
                      <FaCheckCircle className="text-accent-400 text-xs" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="text-2xl font-bold text-gradient mb-2">
                    {service.price}
                  </div>
                  <div className="text-xs text-gray-400">
                    Starting price
                  </div>
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="mt-auto space-y-3">
                <button 
                  onClick={() => handleQuickBook(service)}
                  className="btn btn-primary w-full group-hover:glow-cosmic transition-all duration-300"
                >
                  <span className="mr-2">{service.emoji}</span>
                  Book Now
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button 
                  onClick={() => handleServiceSelect(service)}
                  className="btn btn-secondary w-full text-sm py-2"
                >
                  Learn More & Compare
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Call to Action Section */}
        <div className="card-premium max-w-4xl mx-auto p-8 sm:p-12 cosmic-border">
          <div className="mb-6">
            <div className="text-5xl mb-4">🌟</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gradient mb-4">
              Ready to Unlock Your Destiny?
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Choose the service that resonates with your soul and embark on a transformative journey of self-discovery. 
              Our expert astrologers are here to guide you every step of the way.
            </p>
          </div>

          {/* Special Offer */}
          <div className="glass-dark p-6 rounded-xl mb-8 border border-accent-400/30">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FaStar className="text-yellow-400 text-2xl glow-gold" />
              <h4 className="text-xl font-bold text-gradient">Limited Time Offer</h4>
              <FaStar className="text-yellow-400 text-2xl glow-gold" />
            </div>
            <p className="text-accent-300 font-semibold mb-2">
              🎯 Get 50% OFF on your first consultation
            </p>
            <p className="text-gray-400 text-sm">
              Valid for new customers only. Use code: DESTINY50
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {[
              { icon: <FaUsers className="text-2xl text-primary-400" />, text: "10,000+ Happy Clients", emoji: "👥" },
              { icon: <FaClock className="text-2xl text-accent-400" />, text: "24/7 Availability", emoji: "🌙" },
              { icon: <FaStar className="text-2xl text-yellow-400" />, text: "Expert Astrologers", emoji: "⭐" }
            ].map((item, index) => (
              <div key={index} className="glass-dark p-4 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">{item.emoji}</div>
                <div className="text-sm text-gray-300 font-medium">{item.text}</div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/booking" className="w-full sm:w-auto">
              <button className="btn btn-primary w-full text-lg px-8 py-4">
                🌟 Book Now & Save 50%
              </button>
            </Link>
            <Link to="/astrologers" className="w-full sm:w-auto">
              <button className="btn btn-secondary w-full text-lg px-8 py-4">
                🔮 Meet Our Astrologers
              </button>
            </Link>
          </div>
        </div>

        {/* Decorative Bottom Element */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-4 text-accent-400/50">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-accent-400"></div>
            <div className="text-2xl float">✨</div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-accent-400"></div>
          </div>
        </div>
      </div>

      {/* Service Details Modal */}
      {showServiceModal && selectedService && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="card-premium max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
            >
              ×
            </button>
            
            {/* Modal Content */}
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="text-8xl mb-4">{selectedService.icon}</div>
                <h3 className="text-3xl font-bold text-gradient mb-4">{selectedService.title}</h3>
                <p className="text-gray-300 leading-relaxed">{selectedService.description}</p>
              </div>

              {/* Detailed Features */}
              <div className="mb-8">
                <h4 className="text-xl font-bold text-golden mb-4">What's Included:</h4>
                <div className="space-y-3">
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <FaCheckCircle className="text-accent-400" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Details */}
              <div className="glass-dark p-6 rounded-xl mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-2">{selectedService.price}</div>
                  <div className="text-gray-400 mb-4">Starting price</div>
                  <div className="text-accent-300 font-semibold">
                    🎯 First-time clients get 50% OFF!
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button 
                  onClick={() => handleQuickBook(selectedService)}
                  className="btn btn-primary w-full text-lg py-4"
                >
                  <span className="mr-2">{selectedService.emoji}</span>
                  Book {selectedService.title}
                  <FaArrowRight className="ml-2" />
                </button>
                
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/astrologers" className="w-full">
                    <button className="btn btn-secondary w-full">
                      Choose Astrologer
                    </button>
                  </Link>
                  <button 
                    onClick={closeModal}
                    className="glass-dark border border-gray-600 rounded-xl py-3 px-4 text-gray-300 hover:text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;