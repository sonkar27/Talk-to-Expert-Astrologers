import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialize Stripe (replace with your actual publishable key)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_stripe_key');

const PaymentFormContent = ({ bookingId, amount, astrologerName, sessionType, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create payment intent on the server
      const response = await fetch('/api/payments/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          bookingId: parseInt(bookingId),
          amount: parseFloat(amount),
          astrologerName,
          sessionType
        })
      });

      const { clientSecret, error: serverError } = await response.json();

      if (serverError) {
        throw new Error(serverError);
      }

      // Confirm payment with Stripe
      const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: 'Astrology Consultation',
          },
        }
      });

      if (paymentError) {
        throw new Error(paymentError.message);
      }

      if (paymentIntent.status === 'succeeded') {
        // Confirm payment on server
        await fetch('/api/payments/confirm-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            bookingId: parseInt(bookingId),
            paymentIntentId: paymentIntent.id
          })
        });

        onSuccess();
      }
    } catch (err) {
      setError(err.message);
      onError(err);
    } finally {
      setLoading(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#ffffff',
        '::placeholder': {
          color: '#aab7c4',
        },
        backgroundColor: 'transparent',
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a',
      },
    },
  };

  return (
    <div className="bg-secondary-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 p-4 sm:p-6 max-w-md mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center">Payment Details</h2>
      
      {/* Payment Summary */}
      <div className="bg-secondary-700/50 rounded-lg p-4 mb-4 sm:mb-6">
        <h3 className="text-lg font-semibold text-white mb-2">Booking Summary</h3>
        <div className="space-y-2 text-sm sm:text-base">
          <div className="flex justify-between">
            <span className="text-gray-300">Astrologer:</span>
            <span className="text-white font-medium">{astrologerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Session Type:</span>
            <span className="text-white font-medium capitalize">{sessionType}</span>
          </div>
          <div className="flex justify-between border-t border-gray-600 pt-2">
            <span className="text-gray-300 font-semibold">Total Amount:</span>
            <span className="text-accent-400 font-bold text-lg">${amount}</span>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg mb-4 text-sm sm:text-base">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label className="block text-gray-300 text-sm sm:text-base font-medium mb-2">
            Card Information
          </label>
          <div className="bg-secondary-700 border border-secondary-600 rounded-lg p-3">
            <CardElement options={cardElementOptions} />
          </div>
        </div>

        <div className="bg-accent-400/10 rounded-lg p-3 sm:p-4">
          <h3 className="text-accent-400 font-semibold mb-2 text-sm sm:text-base">Test Card Numbers:</h3>
          <div className="text-xs sm:text-sm text-gray-300 space-y-1">
            <p><strong>Success:</strong> 4242 4242 4242 4242</p>
            <p><strong>Decline:</strong> 4000 0000 0000 0002</p>
            <p><strong>Expiry:</strong> Any future date (e.g., 12/25)</p>
            <p><strong>CVC:</strong> Any 3 digits (e.g., 123)</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full bg-accent-400 text-secondary-900 py-3 sm:py-4 px-6 rounded-lg font-semibold hover:bg-accent-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base touch-target"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-secondary-900 mr-2"></div>
              Processing Payment...
            </div>
          ) : (
            `Pay $${amount}`
          )}
        </button>
      </form>

      <div className="mt-4 sm:mt-6 text-center">
        <div className="flex items-center justify-center space-x-2 text-gray-400 text-xs sm:text-sm">
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>Secured by Stripe</span>
        </div>
      </div>

      {/* Security Notice */}
      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <p className="text-xs sm:text-sm text-blue-300 text-center">
          🔒 Your payment information is encrypted and secure. We never store your card details.
        </p>
      </div>
    </div>
  );
};

const PaymentForm = (props) => {
  return (
    <Elements stripe={stripePromise}>
      <PaymentFormContent {...props} />
    </Elements>
  );
};

export default PaymentForm; 