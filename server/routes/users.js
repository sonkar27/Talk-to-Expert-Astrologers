/* eslint-disable no-console */
import express from 'express';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();
    const user = await db.get(`
      SELECT id, name, email, phone, birth_date, birth_time, birth_place, created_at 
      FROM users WHERE id = ?
    `, [req.user.userId]);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, phone, birth_date, birth_time, birth_place } = req.body;
    const db = await getDatabase();

    await db.run(`
      UPDATE users 
      SET name = ?, phone = ?, birth_date = ?, birth_time = ?, birth_place = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [name, phone, birth_date, birth_time, birth_place, req.user.userId]);

    const updatedUser = await db.get(`
      SELECT id, name, email, phone, birth_date, birth_time, birth_place, created_at 
      FROM users WHERE id = ?
    `, [req.user.userId]);

    res.json({ user: updatedUser, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user bookings
router.get('/bookings', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();
    const bookings = await db.all(`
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

    res.json({ bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 