/* eslint-disable no-console */
import express from 'express';
import Stripe from 'stripe';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Initialize Stripe with your secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_your_test_key_here');

// Create payment intent for a booking
router.post('/create-payment-intent', verifyToken, async (req, res) => {
  try {
    const { bookingId } = req.body;
    const db = await getDatabase();

    // Get booking details
    const booking = await db.get(`
      SELECT 
        b.*,
        a.name as astrologer_name,
        a.hourly_rate
      FROM bookings b
      JOIN astrologers a ON b.astrologer_id = a.id
      WHERE b.id = ? AND b.user_id = ?
    `, [bookingId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    if (booking.payment_status === 'paid') {
      return res.status(400).json({ error: 'Booking is already paid' });
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        bookingId: booking.id.toString(),
        userId: req.user.userId.toString(),
        astrologerId: booking.astrologer_id.toString(),
        astrologerName: booking.astrologer_name,
        sessionType: booking.session_type
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount: booking.amount,
      astrologerName: booking.astrologer_name,
      sessionType: booking.session_type
    });

  } catch (error) {
    console.error('Payment intent error:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

// Confirm payment and update booking status
router.post('/confirm-payment', verifyToken, async (req, res) => {
  try {
    const { bookingId, paymentIntentId } = req.body;
    const db = await getDatabase();

    // Verify payment intent
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ error: 'Payment not completed' });
    }

    // Update booking payment status
    await db.run(`
      UPDATE bookings 
      SET payment_status = 'paid', status = 'confirmed', updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND user_id = ?
    `, [bookingId, req.user.userId]);

    // Get updated booking
    const booking = await db.get(`
      SELECT 
        b.*,
        a.name as astrologer_name,
        a.expertise
      FROM bookings b
      JOIN astrologers a ON b.astrologer_id = a.id
      WHERE b.id = ?
    `, [bookingId]);

    res.json({
      message: 'Payment confirmed successfully',
      booking
    });

  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ error: 'Failed to confirm payment' });
  }
});

// Get payment history for user
router.get('/history', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();

    const payments = await db.all(`
      SELECT 
        b.id as booking_id,
        b.amount,
        b.payment_status,
        b.session_date,
        b.session_type,
        a.name as astrologer_name,
        a.expertise,
        b.created_at as payment_date
      FROM bookings b
      JOIN astrologers a ON b.astrologer_id = a.id
      WHERE b.user_id = ? AND b.payment_status = 'paid'
      ORDER BY b.created_at DESC
    `, [req.user.userId]);

    res.json({ payments });

  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ error: 'Failed to get payment history' });
  }
});

// Webhook to handle Stripe events (for production)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_your_webhook_secret';

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded': {
      const paymentIntent = event.data.object;
      console.log('Payment succeeded:', paymentIntent.id);
      
      // Update booking status in database
      try {
        const db = await getDatabase();
        const bookingId = paymentIntent.metadata.bookingId;
        
        await db.run(`
          UPDATE bookings 
          SET payment_status = 'paid', status = 'confirmed', updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [bookingId]);
        
        console.log('Booking updated successfully:', bookingId);
      } catch (error) {
        console.error('Error updating booking:', error);
      }
      break;
    }
      
    case 'payment_intent.payment_failed': {
      const failedPayment = event.data.object;
      console.log('Payment failed:', failedPayment.id);
      break;
    }
      
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

export default router; 