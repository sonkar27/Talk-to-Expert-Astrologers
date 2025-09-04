import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight, FaHeart, FaMagic } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "The astrologer I spoke with was incredibly insightful and accurate. The reading helped me understand my relationship patterns and gave me the confidence to make important life decisions.",
      service: "Love & Relationships Reading",
      location: "New York, USA",
      avatar: "👩‍💼",
      color: "from-pink-500 to-rose-500",
      bgGradient: "from-pink-900/20 to-rose-900/20"
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "I was skeptical at first, but the career guidance I received was spot-on. The astrologer predicted a job opportunity that came true within weeks. Highly recommended!",
      service: "Career Guidance",
      location: "California, USA",
      avatar: "👨‍💼",
      color: "from-blue-500 to-indigo-500",
      bgGradient: "from-blue-900/20 to-indigo-900/20"
    },
    {
      name: "Emma Williams",
      rating: 5,
      text: "The spiritual healing session was transformative. I felt a sense of peace and clarity that I hadn't experienced in years. The astrologer was compassionate and professional.",
      service: "Spiritual Healing",
      location: "London, UK",
      avatar: "👩‍🎨",
      color: "from-purple-500 to-violet-500",
      bgGradient: "from-purple-900/20 to-violet-900/20"
    },
    {
      name: "David Rodriguez",
      rating: 5,
      text: "The numerology reading opened my eyes to patterns in my life I never noticed. The insights helped me make better financial decisions and find my life path.",
      service: "Numerology Reading",
      location: "Miami, USA",
      avatar: "👨‍🎓",
      color: "from-green-500 to-emerald-500",
      bgGradient: "from-green-900/20 to-emerald-900/20"
    },
    {
      name: "Priya Sharma",
      rating: 5,
      text: "The Vedic astrology consultation was incredibly detailed and accurate. It helped me understand my dharma and make important decisions about my future.",
      service: "Vedic Astrology",
      location: "Mumbai, India",
      avatar: "👩‍🔬",
      color: "from-orange-500 to-yellow-500",
      bgGradient: "from-orange-900/20 to-yellow-900/20"
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-secondary-900 to-secondary-800 text-white relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-6xl opacity-10"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          ⭐
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-4xl opacity-10"
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        >
          🌙
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-20 text-5xl opacity-10"
          animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        >
          ✨
        </motion.div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaHeart className="text-pink-400 text-2xl animate-pulse" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-transparent bg-clip-text">
              What Our Clients Say
            </h2>
            <FaMagic className="text-purple-400 text-2xl animate-bounce" />
          </motion.div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Real experiences from people who found guidance through our services
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div
            className="overflow-hidden"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 300, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -300, scale: 0.8 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full"
              >
                <div className={`relative p-8 md:p-12 rounded-3xl border-2 bg-gradient-to-br ${testimonials[currentIndex].bgGradient} backdrop-blur-md border-white/20 shadow-2xl`}>
                  {/* Floating Quote Icon */}
                  <motion.div
                    className="absolute -top-6 left-8"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${testimonials[currentIndex].color} flex items-center justify-center shadow-lg`}>
                      <FaQuoteLeft className="text-white text-lg" />
                    </div>
                  </motion.div>

                  {/* Stars Animation */}
                  <motion.div
                    className="flex justify-center mb-6 gap-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        <FaStar className="text-yellow-400 text-xl hover:scale-125 transition-transform cursor-pointer" />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Testimonial Text */}
                  <motion.blockquote
                    className="text-lg md:text-xl text-gray-100 leading-relaxed text-center mb-8 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    "{testimonials[currentIndex].text}"
                  </motion.blockquote>

                  {/* Author Info */}
                  <motion.div
                    className="flex items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <div className="text-4xl">{testimonials[currentIndex].avatar}</div>
                    <div className="text-center">
                      <div className={`font-bold text-xl bg-gradient-to-r ${testimonials[currentIndex].color} text-transparent bg-clip-text`}>
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-yellow-400 text-sm font-semibold">
                        {testimonials[currentIndex].service}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {testimonials[currentIndex].location}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-500/25"
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-gradient-to-r from-yellow-400 to-pink-400 scale-125 shadow-lg' 
                  : 'bg-gray-600 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Enhanced Trust Indicators */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {[
            { number: "4.9/5", label: "Average Rating", icon: "⭐", color: "from-yellow-400 to-orange-400" },
            { number: "10K+", label: "Happy Clients", icon: "❤️", color: "from-pink-400 to-red-400" },
            { number: "24/7", label: "Support", icon: "🌙", color: "from-blue-400 to-indigo-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl mb-3 group-hover:animate-bounce">{stat.icon}</div>
              <div className={`text-3xl font-bold mb-2 bg-gradient-to-r ${stat.color} text-transparent bg-clip-text`}>
                {stat.number}
              </div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 mb-6 text-lg">
            Join thousands of satisfied clients who have found clarity and direction
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 rounded-full text-white font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ✨ Start Your Journey Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
