import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const Discount = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const discountCode = "DESTINY50";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(discountCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    // Store discount activation in localStorage
    localStorage.setItem('discountClaimed', 'true');
    localStorage.setItem('discountCode', discountCode);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      {/* Floating Back Button */}
      <BackButton 
        variant="floating" 
        position="fixed"
        to="/"
        text="Back to Home"
      />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Animation */}
          <div className="mb-8">
            <div className="text-8xl mb-6 animate-bounce">🎉</div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="text-4xl">🎁</div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gradient">
                Congratulations!
              </h1>
              <div className="text-4xl">✨</div>
            </div>
          </div>

          {/* Main Content */}
          <div className="card-premium p-8 sm:p-12 cosmic-border mb-8">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-4">
                🌟 50% Discount Claimed! 🌟
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                You have successfully unlocked your exclusive discount for your first astrological consultation! 
                Your cosmic journey begins with this special offer.
              </p>
            </div>

            {/* Discount Code */}
            <div className="glass-dark p-6 rounded-xl border border-accent-400/30 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl">🏷️</div>
                <h3 className="text-xl font-bold text-gradient">Your Discount Code</h3>
              </div>
              
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-3xl font-mono font-bold text-accent-300 bg-secondary-800/50 px-6 py-3 rounded-lg border border-accent-400/30">
                  {discountCode}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-secondary text-sm py-2 px-4"
                >
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
              </div>
              
              <p className="text-accent-400 text-sm font-medium">
                🎯 Save 50% on your first consultation
              </p>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gradient mb-4">✨ What You Get:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: "💰", text: "50% Off First Session" },
                  { icon: "🔮", text: "Expert Astrologer Consultation" },
                  { icon: "📊", text: "Personalized Reading" },
                  { icon: "⏰", text: "Valid for 30 Days" }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="text-2xl">{benefit.icon}</div>
                    <span className="font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <button
                onClick={() => navigate('/booking')}
                className="btn btn-primary w-full text-lg py-4"
              >
                🌟 Book Your Discounted Session Now
              </button>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate('/astrologers')}
                  className="btn btn-secondary flex-1"
                >
                  🔮 Choose Your Astrologer
                </button>
                <button
                  onClick={() => navigate('/#services')}
                  className="btn btn-secondary flex-1"
                >
                  📋 View Services
                </button>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="glass-dark p-6 rounded-xl border border-yellow-400/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-2xl">⚠️</div>
              <h4 className="text-lg font-bold text-yellow-300">Important Notice</h4>
            </div>
            <div className="text-sm text-gray-300 space-y-2">
              <p>• Discount valid for first-time customers only</p>
              <p>• Code expires in 30 days from activation</p>
              <p>• Cannot be combined with other offers</p>
              <p>• Enter code during checkout to apply discount</p>
            </div>
          </div>

          {/* Decorative Bottom Element */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-4 text-accent-400/50">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-accent-400"></div>
              <div className="text-3xl animate-pulse">🌟</div>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-accent-400"></div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Discount;