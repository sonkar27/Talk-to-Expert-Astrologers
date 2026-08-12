import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import BookSession from '../components/BookSession';
import BackButton from '../components/BackButton';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
/* eslint-disable no-console */

const astrologers = [
  {
    id: 'astrologer-1',
    name: 'Astrologer 1',
    image: 'https://via.placeholder.com/150',
    expertise: 'Vedic Astrology',
    rating: 4.9,
    price: '$50/session'
  },
  {
    id: 'astrologer-2',
    name: 'Astrologer 2',
    image: 'https://via.placeholder.com/150',
    expertise: 'Western Astrology',
    rating: 4.8,
    price: '$60/session'
  },
  {
    id: 'astrologer-3',
    name: 'Astrologer 3',
    image: 'https://via.placeholder.com/150',
    expertise: 'Numerology',
    rating: 4.9,
    price: '$45/session'
  }
];

const Booking = () => {
  const { astrologerId } = useParams();
  const [selectedService, setSelectedService] = useState(null);
  const astrologer = astrologers.find(a => a.id === astrologerId);
/* eslint-disable no-console */

  useEffect(() => {
    // Get selected service from localStorage if available
    const savedService = localStorage.getItem('selectedService');
    if (savedService) {
      try {
        setSelectedService(JSON.parse(savedService));
      } catch (error) {
        console.error('Error parsing selected service:', error);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header with Back Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div className="mb-4 sm:mb-0">
              <BackButton 
                to="/#services" 
                text="Back to Services"
                variant="minimal"
                className="mb-4 sm:mb-0"
              />
            </div>
            <div className="text-center sm:text-right">
              <h1 className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                Book Your Session
              </h1>
              <p className="text-gray-400">
                Choose your preferred astrologer and time
              </p>
            </div>
          </div>

          {/* Selected Service Display */}
          {selectedService && (
            <div className="card mb-8 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gradient mb-2">
                    Selected Service: {selectedService.title}
                  </h3>
                  <p className="text-gray-300">
                    Service Type: {selectedService.type} • Starting from ${selectedService.price}/hour
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl text-golden">
                    💫
                  </div>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('selectedService');
                      setSelectedService(null);
                    }}
                    className="text-gray-400 hover:text-white text-sm mt-2 underline"
                  >
                    Change Service
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Astrologer Info */}
          {astrologer && (
            <div className="card-premium mb-8 p-8 text-center cosmic-border">
              <div className="relative inline-block mb-6">
                <img 
                  src={astrologer.image} 
                  alt={astrologer.name} 
                  className="w-32 h-32 rounded-full mx-auto border-4 border-accent-400/30 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-accent-400 text-secondary-900 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  ⭐
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gradient mb-2">{astrologer.name}</h2>
              <p className="text-lg text-accent-300 mb-2">{astrologer.expertise}</p>
              <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  ⭐ {astrologer.rating}
                </span>
                <span>•</span>
                <span>{astrologer.price}</span>
              </div>
            </div>
          )}

          {/* No Astrologer Selected */}
          {!astrologer && (
            <div className="card mb-8 p-8 text-center">
              <div className="text-6xl mb-4">🔮</div>
              <h2 className="text-2xl font-bold text-gradient mb-4">
                Choose Your Astrologer
              </h2>
              <p className="text-gray-300 mb-6">
                Select from our expert astrologers to begin your cosmic journey
              </p>
              <Link to="/astrologers">
                <button className="btn btn-primary">
                  🌟 Browse Astrologers
                </button>
              </Link>
            </div>
          )}

          {/* Booking Form */}
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-3xl">📅</div>
              <h3 className="text-2xl font-bold text-gradient">
                Schedule Your Session
              </h3>
            </div>
            
            <BookSession 
              astrologer={astrologer} 
              selectedService={selectedService}
            />
          </div>

          {/* Additional Options */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h4 className="text-lg font-bold text-gradient mb-2">
                Need Help?
              </h4>
              <p className="text-gray-300 text-sm mb-4">
                Have questions about booking? Our support team is here to help.
              </p>
              <button className="btn btn-secondary text-sm py-2">
                Contact Support
              </button>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🎁</div>
              <h4 className="text-lg font-bold text-gradient mb-2">
                First Time?
              </h4>
              <p className="text-gray-300 text-sm mb-4">
                Get 50% off your first consultation with code DESTINY50
              </p>
              <button className="btn btn-primary text-sm py-2">
                Apply Discount
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Booking;
