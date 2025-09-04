import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { authAPI } from '../services/apiService';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('All fields are required.');
      setLoading(false);
      return;
    }

    try {
      await authAPI.login({ email, password });
      navigate('/profile');
    } catch (error) {
      setError(error.message || 'Login failed. Please try again.');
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
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="text-4xl">🔮</div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient">
                Welcome Back
              </h1>
            </div>
            <p className="text-gray-300 text-sm sm:text-base">
              Sign in to continue your astrological journey
            </p>
          </div>

          {/* Login Form */}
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

              {/* Email Field */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input pl-10"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className={`btn btn-primary w-full ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Signing In...
                  </div>
                ) : (
                  <>
                    🌟 Sign In
                  </>
                )}
              </button>
            </form>

            {/* Additional Links */}
            <div className="mt-6 sm:mt-8 text-center">
              <p className="text-gray-400 text-sm sm:text-base">
                Don't have an account?{' '}
                <Link 
                  to="/signup" 
                  className="text-accent-400 hover:text-accent-300 font-medium transition-colors"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-6 bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl border border-purple-500/30">
            <h3 className="text-lg font-semibold text-gradient mb-4 flex items-center gap-2">
              🔑 Demo Credentials
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <span className="text-gray-300">Admin Access:</span>
                <div className="text-right">
                  <div className="text-yellow-400 font-mono">admin@astro.com</div>
                  <div className="text-yellow-400 font-mono">admin123</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <span className="text-gray-300">Regular User:</span>
                <div className="text-right">
                  <div className="text-blue-400 font-mono">john@example.com</div>
                  <div className="text-blue-400 font-mono">password</div>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              💡 Use admin credentials to access the admin panel at /admin
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-6 glass-dark p-4 rounded-xl border border-accent-400/20">
            <p className="text-xs sm:text-sm text-accent-300 text-center">
              🔒 Your login information is secure and encrypted
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;