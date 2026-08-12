/* eslint-disable no-console */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI, astrologersAPI, authAPI } from '../services/apiService';
import TimeSlotPicker from './TimeSlotPicker';

const BookSession = ({ astrologer: preselectedAstrologer }) => {
  const [sessionType, setSessionType] = useState('chat');
  const [astrologer, setAstrologer] = useState(preselectedAstrologer ? preselectedAstrologer.id : '');
  const [dateTime, setDateTime] = useState(null);
  const [astrologers, setAstrologers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchAstrologers();
  }, [navigate]);

  useEffect(() => {
    if (preselectedAstrologer) {
      setAstrologer(preselectedAstrologer.id);
    }
  }, [preselectedAstrologer]);

  const fetchAstrologers = async () => {
    try {
      const response = await astrologersAPI.getAll();
      setAstrologers(response.astrologers);
    } catch (error) {
      console.error('Error fetching astrologers:', error);
      setError('Failed to load astrologers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!astrologer || !dateTime) {
      setError('Please select an astrologer and time slot');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const bookingData = {
        astrologerId: parseInt(astrologer),
        sessionType,
        sessionDate: dateTime,
        durationMinutes: 60,
        notes: `Session type: ${sessionType}`
      };

      const response = await bookingsAPI.create(bookingData);
      
      setSuccess('Booking created successfully! Redirecting to payment...');
      
      // Redirect to payment page after 2 seconds
      setTimeout(() => {
        navigate(`/payment/${response.booking.id}`);
      }, 2000);

    } catch (error) {
      console.error('Booking error:', error);
      setError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedAstrologerData = astrologers.find(a => a.id === parseInt(astrologer));

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-4 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center">Book Your Session</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm sm:text-base">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-sm sm:text-base">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label className="block text-gray-700 text-sm sm:text-base font-bold mb-2" htmlFor="sessionType">
            Session Type
          </label>
          <select
            id="sessionType"
            value={sessionType}
            onChange={(e) => setSessionType(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 sm:py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline text-sm sm:text-base"
            disabled={loading}
          >
            <option value="chat">Chat</option>
            <option value="call">Call</option>
            <option value="videocall">Video Call</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 text-sm sm:text-base font-bold mb-2" htmlFor="astrologer">
            Astrologer
          </label>
          <select
            id="astrologer"
            value={astrologer}
            onChange={(e) => setAstrologer(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 sm:py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline text-sm sm:text-base"
            disabled={loading}
          >
            <option value="">Select an Astrologer</option>
            {astrologers.map(a => (
              <option key={a.id} value={a.id}>
                {a.name} - {a.expertise} (${a.hourly_rate}/hour)
              </option>
            ))}
          </select>
        </div>

        {selectedAstrologerData && (
          <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-800 text-sm sm:text-base mb-2">{selectedAstrologerData.name}</h4>
            <div className="space-y-1 text-xs sm:text-sm text-gray-600">
              <p>{selectedAstrologerData.expertise}</p>
              <p>Experience: {selectedAstrologerData.experience_years} years</p>
              <p>Rating: ⭐ {selectedAstrologerData.rating}</p>
              <p className="text-accent-400 font-semibold">Price: ${selectedAstrologerData.hourly_rate}/hour</p>
            </div>
            {selectedAstrologerData.bio && (
              <p className="text-xs sm:text-sm text-gray-600 mt-2">{selectedAstrologerData.bio}</p>
            )}
          </div>
        )}

        <div>
          <label className="block text-gray-700 text-sm sm:text-base font-bold mb-2">
            Select Date & Time
          </label>
          <TimeSlotPicker onSelectDateTime={setDateTime} />
        </div>

        <div className="flex items-center justify-center pt-4">
          <button
            type="submit"
            disabled={loading || !astrologer || !dateTime}
            className={`bg-primary-500 hover:bg-primary-700 text-white font-bold py-2 sm:py-3 px-4 sm:px-6 rounded focus:outline-none focus:shadow-outline transition-colors text-sm sm:text-base touch-target ${
              loading || !astrologer || !dateTime ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Creating Booking...' : 'Book Now'}
          </button>
        </div>
      </form>

      {selectedAstrologerData && dateTime && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">Booking Summary</h4>
          <div className="space-y-1 text-xs sm:text-sm text-blue-700">
            <p>Astrologer: {selectedAstrologerData.name}</p>
            <p>Session: {sessionType}</p>
            <p>Date: {new Date(dateTime).toLocaleDateString()}</p>
            <p>Time: {new Date(dateTime).toLocaleTimeString()}</p>
            <p className="font-semibold">Total: ${selectedAstrologerData.hourly_rate}</p>
          </div>
        </div>
      )}

      {/* Additional Information */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">What to Expect</h4>
        <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
          <li>• 60-minute personalized consultation</li>
          <li>• Detailed astrological analysis</li>
          <li>• Professional guidance and insights</li>
          <li>• Follow-up support available</li>
        </ul>
      </div>
    </div>
  );
};

export default BookSession;
