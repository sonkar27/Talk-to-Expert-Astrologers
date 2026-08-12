/* eslint-disable no-console */
import express from 'express';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get chat messages for a booking
router.get('/messages/:bookingId', verifyToken, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const db = await getDatabase();

    // Verify user has access to this booking
    const booking = await db.get(`
      SELECT * FROM bookings 
      WHERE id = ? AND (user_id = ? OR astrologer_id = ?)
    `, [bookingId, req.user.userId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    // Get messages
    const messages = await db.all(`
      SELECT 
        cm.id,
        cm.message,
        cm.sender_type,
        cm.sender_id,
        cm.message_type,
        cm.is_read,
        cm.created_at,
        CASE 
          WHEN cm.sender_type = 'user' THEN u.name
          WHEN cm.sender_type = 'astrologer' THEN a.name
        END as sender_name
      FROM chat_messages cm
      LEFT JOIN users u ON cm.sender_id = u.id AND cm.sender_type = 'user'
      LEFT JOIN astrologers a ON cm.sender_id = a.id AND cm.sender_type = 'astrologer'
      WHERE cm.booking_id = ?
      ORDER BY cm.created_at ASC
    `, [bookingId]);

    res.json({ messages });

  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Send a message
router.post('/messages', verifyToken, async (req, res) => {
  try {
    const { bookingId, message, messageType = 'text' } = req.body;
    const db = await getDatabase();

    if (!bookingId || !message) {
      return res.status(400).json({ error: 'Booking ID and message are required' });
    }

    // Verify user has access to this booking
    const booking = await db.get(`
      SELECT * FROM bookings 
      WHERE id = ? AND (user_id = ? OR astrologer_id = ?)
    `, [bookingId, req.user.userId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    // Determine sender type
    const senderType = booking.user_id === req.user.userId ? 'user' : 'astrologer';

    // Insert message
    const result = await db.run(`
      INSERT INTO chat_messages (booking_id, sender_type, sender_id, message, message_type)
      VALUES (?, ?, ?, ?, ?)
    `, [bookingId, senderType, req.user.userId, message, messageType]);

    // Get the inserted message with sender name
    const newMessage = await db.get(`
      SELECT 
        cm.id,
        cm.message,
        cm.sender_type,
        cm.sender_id,
        cm.message_type,
        cm.is_read,
        cm.created_at,
        CASE 
          WHEN cm.sender_type = 'user' THEN u.name
          WHEN cm.sender_type = 'astrologer' THEN a.name
        END as sender_name
      FROM chat_messages cm
      LEFT JOIN users u ON cm.sender_id = u.id AND cm.sender_type = 'user'
      LEFT JOIN astrologers a ON cm.sender_id = a.id AND cm.sender_type = 'astrologer'
      WHERE cm.id = ?
    `, [result.lastID]);

    res.status(201).json({ message: newMessage });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Mark messages as read
router.put('/messages/read/:bookingId', verifyToken, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const db = await getDatabase();

    // Verify user has access to this booking
    const booking = await db.get(`
      SELECT * FROM bookings 
      WHERE id = ? AND (user_id = ? OR astrologer_id = ?)
    `, [bookingId, req.user.userId, req.user.userId]);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or access denied' });
    }

    // Mark messages as read
    await db.run(`
      UPDATE chat_messages 
      SET is_read = 1 
      WHERE booking_id = ? AND sender_type != ? AND is_read = 0
    `, [bookingId, booking.user_id === req.user.userId ? 'user' : 'astrologer']);

    res.json({ message: 'Messages marked as read' });

  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get unread message count
router.get('/unread-count', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();

    // Get unread messages for user's bookings
    const unreadCount = await db.get(`
      SELECT COUNT(*) as count
      FROM chat_messages cm
      JOIN bookings b ON cm.booking_id = b.id
      WHERE b.user_id = ? 
        AND cm.sender_type = 'astrologer' 
        AND cm.is_read = 0
    `, [req.user.userId]);

    res.json({ unreadCount: unreadCount.count });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get chat history for user
router.get('/history', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();

    // Get user's chat history with astrologers
    const chatHistory = await db.all(`
      SELECT 
        b.id as booking_id,
        b.session_type,
        b.session_date,
        b.status,
        a.name as astrologer_name,
        a.expertise,
        a.image_url as astrologer_image,
        (SELECT COUNT(*) FROM chat_messages WHERE booking_id = b.id) as message_count,
        (SELECT COUNT(*) FROM chat_messages WHERE booking_id = b.id AND is_read = 0 AND sender_type = 'astrologer') as unread_count,
        (SELECT created_at FROM chat_messages WHERE booking_id = b.id ORDER BY created_at DESC LIMIT 1) as last_message_time
      FROM bookings b
      JOIN astrologers a ON b.astrologer_id = a.id
      WHERE b.user_id = ?
      ORDER BY b.session_date DESC
    `, [req.user.userId]);

    res.json({ chatHistory });

  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 