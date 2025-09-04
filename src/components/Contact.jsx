import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email',
      content: 'contact@astroconnect.com',
      link: 'mailto:contact@astroconnect.com'
    },
    {
      icon: FaPhone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      content: 'Global Service - Available Worldwide',
      link: null
    }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-secondary-900 to-secondary-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions about our services? We're here to help you on your astrological journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-white">
                Let's Connect
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
                Ready to discover your destiny? Our expert astrologers are here to guide you through life's journey with personalized insights and spiritual wisdom.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">{info.title}</h4>
                    {info.link ? (
                      <a 
                        href={info.link}
                        className="text-gray-300 hover:text-accent-400 transition-colors text-sm sm:text-base"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm sm:text-base">{info.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-secondary-800/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Business Hours</h4>
              <div className="space-y-2 text-sm sm:text-base text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span>10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency Readings</span>
                  <span className="text-accent-400">24/7 Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
            
            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 sm:p-4 rounded-lg mb-6 text-sm sm:text-base">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-500/20 border border-green-500 text-green-300 p-3 sm:p-4 rounded-lg mb-6 text-sm sm:text-base">
                Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-secondary-700 text-white px-4 py-3 rounded-lg border border-secondary-600 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                  placeholder="Enter your full name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-secondary-700 text-white px-4 py-3 rounded-lg border border-secondary-600 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                  placeholder="Enter your email address"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-secondary-700 text-white px-4 py-3 rounded-lg border border-secondary-600 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                  placeholder="What's this about?"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-secondary-700 text-white px-4 py-3 rounded-lg border border-secondary-600 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base resize-none"
                  placeholder="Tell us how we can help you..."
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r from-primary-500 to-accent-400 text-white py-3 sm:py-4 px-6 rounded-lg font-semibold hover:from-primary-600 hover:to-accent-500 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base touch-target ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;