import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaPhone, FaCalendar, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { authAPI } from '../services/apiService';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    birth_date: '',
    birth_time: '',
    birth_place: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Name, email, and password are required.');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    try {
      // Create user data without confirmPassword
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        birth_date: formData.birth_date,
        birth_time: formData.birth_time,
        birth_place: formData.birth_place
      };
      await authAPI.register(userData);
      navigate('/profile');
    } catch (error) {
      setError(error.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white">
      <Navbar />
      
      {/* Floating Back Button */}
      <BackButton 
        variant="floating" 
        position="fixed"
        to="/"
        text="Back to Home"
      />
      
      <div className="container mx-auto px-4 py-12 sm:py-16 md:py-20">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="text-4xl">✨</div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient">
                Join the Journey
              </h1>
            </div>
            <p className="text-gray-300 text-sm sm:text-base">
              Create your account to unlock your astrological destiny
            </p>
          </div>

          {/* Sign Up Form */}
          <div className="card p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {error && (
                <div className="card p-4 border-red-500/50 bg-red-500/10">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">⚠️</div>
                    <div className="text-red-300 font-semibold">{error}</div>
                  </div>
                </div>
              )}
              
              {/* Full Name */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input pl-10"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input pl-10"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Password *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input pl-10 pr-12"
                    disabled={loading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors touch-target"
                  >
                    {showPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Confirm Password *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-input pl-10 pr-12"
                    disabled={loading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors touch-target"
                  >
                    {showConfirmPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaPhone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input pl-10"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Birth Information Section */}
              <div className="glass-dark p-6 rounded-xl border border-accent-400/20 mt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-2xl">🌟</div>
                  <h3 className="text-lg font-bold text-gradient">Birth Information (Optional)</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">This helps us provide more accurate astrological readings</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Birth Date */}
                  <div>
                    <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                      Birth Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaCalendar className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        name="birth_date"
                        value={formData.birth_date}
                        onChange={handleChange}
                        className="form-input pl-10"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Birth Time */}
                  <div>
                    <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                      Birth Time
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaClock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="time"
                        name="birth_time"
                        value={formData.birth_time}
                        onChange={handleChange}
                        className="form-input pl-10"
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>

                {/* Birth Place */}
                <div className="mt-4">
                  <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                    Birth Place
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaMapMarkerAlt className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="birth_place"
                      placeholder="Enter your birth place"
                      value={formData.birth_place}
                      onChange={handleChange}
                      className="form-input pl-10"
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className={`btn btn-primary w-full ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Creating Account...
                  </div>
                ) : (
                  <>
                    ✨ Create Account
                  </>
                )}
              </button>
            </form>

            {/* Additional Links */}
            <div className="mt-6 sm:mt-8 text-center">
              <p className="text-gray-400 text-sm sm:text-base">
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  className="text-accent-400 hover:text-accent-300 font-medium transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-6 glass-dark p-4 rounded-xl border border-accent-400/20">
            <p className="text-xs sm:text-sm text-accent-300 text-center">
              🔒 Your information is secure and will only be used for astrological readings
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SignUp;