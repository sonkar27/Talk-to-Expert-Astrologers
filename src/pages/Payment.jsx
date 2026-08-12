/* eslint-disable no-console */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PaymentForm from '../components/PaymentForm';
import { bookingsAPI, authAPI } from '../services/apiService';

const Payment = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        const response = await bookingsAPI.getAll();
        const userBooking = response.bookings.find(b => b.id === parseInt(bookingId));

        if (!userBooking) {
          setError('Booking not found or access denied');
          return;
        }

        if (userBooking.payment_status === 'paid') {
          setError('This booking has already been paid');
          return;
        }

        setBooking(userBooking);
      } catch (error) {
        console.error('Error fetching booking:', error);
        setError('Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    // Check if user is authenticated
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchBookingDetails();
  }, [bookingId, navigate]);

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    // Redirect to chat after 3 seconds
    setTimeout(() => {
      navigate('/chat');
    }, 3000);
  };

  const handlePaymentError = (error) => {
    setError(error.message || 'Payment failed. Please try again.');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-400 mx-auto"></div>
          <p className="text-white mt-4">Loading payment details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error && !paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="bg-red-500/20 border border-red-500 text-red-300 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-2">Payment Error</h2>
              <p className="mb-4">{error}</p>
              <button
                onClick={() => navigate('/booking')}
                className="bg-accent-400 text-secondary-900 px-6 py-2 rounded-lg hover:bg-accent-300 transition-colors"
              >
                Book Another Session
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="bg-green-500/20 border border-green-500 text-green-300 p-6 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-2">Payment Successful!</h2>
              <p className="mb-4">Your session has been confirmed. Redirecting to chat...</p>
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400 mx-auto"></div>
            </div>
          </div>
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
              Complete Your Payment
            </h1>
            <p className="text-gray-400">Secure payment for your astrology consultation</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Booking Summary */}
            <div className="bg-secondary-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Booking Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Astrologer:</span>
                  <span className="text-white font-semibold">{booking.astrologer_name}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Expertise:</span>
                  <span className="text-white">{booking.expertise}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Session Type:</span>
                  <span className="text-white capitalize">{booking.session_type}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Date & Time:</span>
                  <span className="text-white">
                    {new Date(booking.session_date).toLocaleDateString()} at{' '}
                    {new Date(booking.session_date).toLocaleTimeString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Duration:</span>
                  <span className="text-white">{booking.duration_minutes} minutes</span>
                </div>
                
                <div className="border-t border-secondary-700 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl text-white font-bold">Total Amount:</span>
                    <span className="text-2xl text-accent-400 font-bold">${booking.amount}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-accent-400/10 rounded-lg">
                <h3 className="text-accent-400 font-semibold mb-2">What's Included:</h3>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Professional astrology consultation</li>
                  <li>• Personalized guidance and insights</li>
                  <li>• Real-time chat or call session</li>
                  <li>• Session recording (if applicable)</li>
                  <li>• Follow-up support</li>
                </ul>
              </div>
            </div>

            {/* Payment Form */}
            <div>
              <PaymentForm
                bookingId={booking.id}
                amount={booking.amount}
                astrologerName={booking.astrologer_name}
                sessionType={booking.session_type}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-8 text-center">
            <div className="bg-secondary-800/50 rounded-lg p-4 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-2 text-gray-400 mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">Secure Payment</span>
              </div>
              <p className="text-sm text-gray-400">
                Your payment is processed securely by Stripe. We never store your card information.
                All transactions are encrypted and protected by industry-standard security measures.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Payment; 