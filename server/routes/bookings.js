/* eslint-disable no-console */
import express from 'express';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Create a new booking
router.post('/', verifyToken, async (req, res) => {
  try {
    const { astrologerId, sessionType, sessionDate, durationMinutes = 60, notes } = req.body;
    const db = await getDatabase();

    if (!astrologerId || !sessionType || !sessionDate) {
      return res.status(400).json({ error: 'Astrologer ID, session type, and date are required' });
    }

    // Get astrologer details for pricing
    const astrologer = await db.get('SELECT hourly_rate FROM astrologers WHERE id = ?', [astrologerId]);
    if (!astrologer) {
      return res.status(404).json({ error: 'Astrologer not found' });
    }

    // Calculate amount
    const amount = (astrologer.hourly_rate * durationMinutes) / 60;

    // Check if time slot is available
    const existingBooking = await db.get(`
      SELECT id FROM bookings 
      WHERE astrologer_id = ? AND session_date = ? AND status IN ('pending', 'confirmed')
    `, [astrologerId, sessionDate]);

    if (existingBooking) {
      return res.status(400).json({ error: 'This time slot is already booked' });
    }

    // Create booking
    const result = await db.run(`
      INSERT INTO bookings (user_id, astrologer_id, session_type, session_date, duration_minutes, amount, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [req.user.userId, astrologerId, sessionType, sessionDate, durationMinutes, amount, notes]);

    // Get the created booking with astrologer details
    const booking = await db.get(`
      SELECT 
        b.*,
        a.name as astrologer_name,
        a.expertise,
        a.image_url as astrologer_image
      FROM bookings b
      JOIN astrologers a ON b.astrologer_id = a.id
      WHERE b.id = ?
    `, [result.lastID]);

    res.status(201).json({ booking, message: 'Booking created successfully' });

  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all bookings (for admin or user)
router.get('/', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();
    const { role } = req.query;

    let bookings;
    if (role === 'astrologer') {
      // Get bookings for astrologer
      bookings = await db.all(`
        SELECT 
          b.*,
          u.name as user_name,
          u.email as user_email,
          u.phone as user_phone
        FROM bookings b
        JOIN users u ON b.user_id = u.id
        WHERE b.astrologer_id = ?
        ORDER BY b.session_date DESC
      `, [req.user.userId]);
    } else {
      // Get bookings for user
      bookings = await db.all(`
        SELECT 
          b.*,
          a.name as astrologer_name,
          a.expertise,
          a.image_url as astrologer_image
        FROM bookings b
        JOIN astrologers a ON b.astrologer_id = a.id
        WHERE b.user_id = ?
        ORDER BY b.session_date DESC
      `, [req.user.userId]);
    }

    res.json({ bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update booking status
router.put('/:bookingId/status', verifyToken, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;
    const db = await getDatabase();

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    // Verify user has access to this booking
    const booking = await db.get(`
      SELECT * FROM bookings 
      WHERE id = ? AND (user_id = ? OR astrologer_id = ?)
    `, [bookingId, req.user.userId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    // Update status
    await db.run('UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, bookingId]);

    res.json({ message: 'Booking status updated successfully' });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Cancel booking
router.delete('/:bookingId', verifyToken, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const db = await getDatabase();

    // Verify user has access to this booking
    const booking = await db.get(`
      SELECT * FROM bookings 
      WHERE id = ? AND user_id = ?
    `, [bookingId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    if (booking.status === 'completed') {
      return res.status(400).json({ error: 'Cannot cancel completed booking' });
    }

    // Cancel booking
    await db.run('UPDATE bookings SET status = "cancelled", updated_at = CURRENT_TIMESTAMP WHERE id = ?', [bookingId]);

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 