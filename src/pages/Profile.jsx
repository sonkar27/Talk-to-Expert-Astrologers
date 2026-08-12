import React, { useState, useEffect } from 'react';
/* eslint-disable no-console */
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { usersAPI, authAPI } from '../services/apiService';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchUserData();
  }, [navigate]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      
      // Fetch user profile and bookings in parallel
      const [profileResponse, bookingsResponse] = await Promise.all([
        usersAPI.getProfile(),
        usersAPI.getBookings()
      ]);

      setUser(profileResponse.user);
      setBookings(bookingsResponse.bookings || []);
      setFormData(profileResponse.user);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData(user);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await usersAPI.updateProfile(formData);
      setUser(response.user);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-400 mx-auto"></div>
          <p className="text-white mt-4">Loading your profile...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent mb-4">
              Your Profile
            </h1>
            <p className="text-gray-400">Manage your account and view your consultation history</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Profile Information */}
            <div className="bg-secondary-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Profile Information</h2>
                {!editing && (
                  <button
                    onClick={handleEdit}
                    className="bg-accent-400 text-secondary-900 px-4 py-2 rounded-lg hover:bg-accent-300 transition-colors"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {editing ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name || ''}
                      onChange={handleChange}
                      className="w-full bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleChange}
                      className="w-full bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Birth Date</label>
                    <input
                      type="date"
                      name="birth_date"
                      value={formData.birth_date || ''}
                      onChange={handleChange}
                      className="w-full bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Birth Time</label>
                    <input
                      type="time"
                      name="birth_time"
                      value={formData.birth_time || ''}
                      onChange={handleChange}
                      className="w-full bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Birth Place</label>
                    <input
                      type="text"
                      name="birth_place"
                      value={formData.birth_place || ''}
                      onChange={handleChange}
                      className="w-full bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
                    />
                  </div>
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-accent-400 text-secondary-900 px-4 py-2 rounded-lg hover:bg-accent-300 transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="bg-secondary-600 text-white px-4 py-2 rounded-lg hover:bg-secondary-500 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-400 text-sm">Name</span>
                    <p className="text-white font-medium">{user.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Email</span>
                    <p className="text-white font-medium">{user.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Phone</span>
                    <p className="text-white font-medium">{user.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Birth Date</span>
                    <p className="text-white font-medium">{user.birth_date || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Birth Time</span>
                    <p className="text-white font-medium">{user.birth_time || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Birth Place</span>
                    <p className="text-white font-medium">{user.birth_place || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Member Since</span>
                    <p className="text-white font-medium">{formatDate(user.created_at)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Booking History */}
            <div className="bg-secondary-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Recent Bookings</h2>
              
              {bookings.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-400/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <p className="text-gray-400 mb-4">No bookings yet</p>
                  <button
                    onClick={() => navigate('/booking')}
                    className="bg-accent-400 text-secondary-900 px-4 py-2 rounded-lg hover:bg-accent-300 transition-colors"
                  >
                    Book Your First Session
                  </button>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {bookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="bg-secondary-700/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{booking.astrologer_name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          booking.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">{booking.expertise}</p>
                      <p className="text-gray-400 text-sm">Session: {booking.session_type}</p>
                      <p className="text-gray-400 text-sm">Date: {formatDate(booking.session_date)}</p>
                      <p className="text-accent-400 font-semibold">${booking.amount}</p>
                    </div>
                  ))}
                  {bookings.length > 5 && (
                    <button
                      onClick={() => navigate('/chat')}
                      className="w-full bg-secondary-700 text-white py-2 rounded-lg hover:bg-secondary-600 transition-colors"
                    >
                      View All Bookings
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Logout Button */}
          <div className="text-center mt-8">
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;