import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaCalendar, FaComments, FaDollarSign, FaStar, FaUser, FaClock } from 'react-icons/fa';
import { authAPI, usersAPI } from '../services/apiService';
/* eslint-disable no-console */
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch user profile and bookings in parallel
      const [profileResponse, bookingsResponse] = await Promise.all([
        usersAPI.getProfile(),
        usersAPI.getBookings()
      ]);

      setUser(profileResponse.user);
      setBookings(bookingsResponse.bookings || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getUpcomingBookings = () => {
    return bookings.filter(booking => 
      new Date(booking.session_date) > new Date() && 
      booking.status === 'confirmed'
    );
  };

  const getRecentBookings = () => {
    return bookings
      .filter(booking => booking.status === 'completed')
      .sort((a, b) => new Date(b.session_date) - new Date(a.session_date))
      .slice(0, 3);
  };

  const calculateTotalSpent = () => {
    return bookings
      .filter(booking => booking.status === 'completed')
      .reduce((total, booking) => total + parseFloat(booking.amount || 0), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-400 mx-auto"></div>
          <p className="text-white mt-4">Loading your dashboard...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header with Back Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div className="mb-4 sm:mb-0">
              <BackButton 
                to="/"
                text="Back to Home"
                variant="minimal"
                className="mb-4 sm:mb-0"
              />
            </div>
            <div className="text-center sm:text-right">
              <div className="flex items-center justify-center sm:justify-end gap-3 mb-2">
                <div className="text-4xl">📊</div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gradient">
                  Dashboard
                </h1>
              </div>
              <p className="text-gray-400">
                Welcome back, {user?.name || 'User'}! Here's your cosmic overview.
              </p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="card p-4 mb-6 border-red-500/50 bg-red-500/10">
              <div className="flex items-center gap-3">
                <div className="text-2xl">⚠️</div>
                <div className="text-red-300 font-semibold">{error}</div>
              </div>
            </div>
          )}

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">📅</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {bookings.length}
              </div>
              <div className="text-gray-300 text-sm">Total Sessions</div>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">⏳</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {getUpcomingBookings().length}
              </div>
              <div className="text-gray-300 text-sm">Upcoming</div>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">✅</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {getRecentBookings().length}
              </div>
              <div className="text-gray-300 text-sm">Completed</div>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">💰</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                ${calculateTotalSpent().toFixed(2)}
              </div>
              <div className="text-gray-300 text-sm">Total Spent</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upcoming Bookings */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">📅</div>
                <h2 className="text-2xl font-bold text-gradient">Upcoming Sessions</h2>
              </div>
              
              {getUpcomingBookings().length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🌟</div>
                  <h3 className="text-xl font-bold text-gradient mb-2">No upcoming sessions</h3>
                  <p className="text-gray-400 mb-6">Book a session to start your cosmic journey</p>
                  <Link to="/booking">
                    <button className="btn btn-primary">
                      📅 Book a Session
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {getUpcomingBookings().map((booking) => (
                    <div key={booking.id} className="glass-dark p-4 rounded-xl border border-accent-400/20">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-bold">{booking.astrologer_name}</h3>
                        <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-accent-400 text-sm font-medium">{booking.expertise}</p>
                      <p className="text-gray-400 text-sm">Session: {booking.session_type}</p>
                      <p className="text-gray-400 text-sm">📅 {formatDate(booking.session_date)}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-accent-400 font-bold">${booking.amount}</span>
                        <Link to="/chat">
                          <button className="btn btn-secondary text-sm py-1 px-3">
                            Join Session
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">⭐</div>
                <h2 className="text-2xl font-bold text-gradient">Recent Sessions</h2>
              </div>
              
              {getRecentBookings().length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🔮</div>
                  <h3 className="text-xl font-bold text-gradient mb-2">No completed sessions</h3>
                  <p className="text-gray-400 mb-6">Your session history will appear here</p>
                  <Link to="/astrologers">
                    <button className="btn btn-secondary">
                      🔮 Meet Our Astrologers
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {getRecentBookings().map((booking) => (
                    <div key={booking.id} className="glass-dark p-4 rounded-xl border border-accent-400/20">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-bold">{booking.astrologer_name}</h3>
                        <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                          Completed
                        </span>
                      </div>
                      <p className="text-accent-400 text-sm font-medium">{booking.expertise}</p>
                      <p className="text-gray-400 text-sm">Session: {booking.session_type}</p>
                      <p className="text-gray-400 text-sm">📅 {formatDate(booking.session_date)}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-accent-400 font-bold">${booking.amount}</span>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <FaStar key={i} className="w-3 h-3 text-yellow-400" />
                            ))}
                          </div>
                          <span className="text-xs text-gray-400">5.0</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {bookings.filter(b => b.status === 'completed').length > 3 && (
                    <Link to="/chat">
                      <button className="w-full glass-dark border border-accent-400/30 text-accent-400 hover:text-accent-300 hover:border-accent-400/50 py-3 rounded-xl transition-all duration-300">
                        View All Sessions
                      </button>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 card-premium p-8 cosmic-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-3xl">🚀</div>
              <h2 className="text-2xl font-bold text-gradient">Quick Actions</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link to="/booking" className="group">
                <div className="glass-dark p-6 rounded-xl border border-accent-400/20 hover:border-accent-400/50 transition-all duration-300 text-center group-hover:scale-105">
                  <div className="text-4xl mb-3">📅</div>
                  <h3 className="text-lg font-bold text-gradient mb-2">Book Session</h3>
                  <p className="text-gray-400 text-sm">Schedule a new consultation</p>
                </div>
              </Link>

              <Link to="/chat" className="group">
                <div className="glass-dark p-6 rounded-xl border border-accent-400/20 hover:border-accent-400/50 transition-all duration-300 text-center group-hover:scale-105">
                  <div className="text-4xl mb-3">💬</div>
                  <h3 className="text-lg font-bold text-gradient mb-2">Chat History</h3>
                  <p className="text-gray-400 text-sm">View your conversations</p>
                </div>
              </Link>

              <Link to="/profile" className="group">
                <div className="glass-dark p-6 rounded-xl border border-accent-400/20 hover:border-accent-400/50 transition-all duration-300 text-center group-hover:scale-105">
                  <div className="text-4xl mb-3">👤</div>
                  <h3 className="text-lg font-bold text-gradient mb-2">Edit Profile</h3>
                  <p className="text-gray-400 text-sm">Update your information</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;