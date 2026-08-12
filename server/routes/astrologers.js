/* eslint-disable no-console */
import express from 'express';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get all astrologers
router.get('/', async (req, res) => {
  try {
    const db = await getDatabase();
    const astrologers = await db.all(`
      SELECT 
        id, name, expertise, experience_years, hourly_rate, 
        rating, total_sessions, bio, image_url, is_verified, is_available
      FROM astrologers 
      WHERE is_available = 1
      ORDER BY rating DESC, total_sessions DESC
    `);

    res.json({ astrologers });
  } catch (error) {
    console.error('Get astrologers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get astrologer by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDatabase();
    
    const astrologer = await db.get(`
      SELECT 
        id, name, expertise, experience_years, hourly_rate, 
        rating, total_sessions, bio, image_url, is_verified, is_available
      FROM astrologers 
      WHERE id = ?
    `, [id]);

    if (!astrologer) {
      return res.status(404).json({ error: 'Astrologer not found' });
    }

    res.json({ astrologer });
  } catch (error) {
    console.error('Get astrologer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get astrologer availability
router.get('/:id/availability', async (req, res) => {
  try {
    const { id } = req.params;
    const { date } = req.query;
    const db = await getDatabase();

    if (!date) {
      return res.status(400).json({ error: 'Date parameter is required' });
    }

    // Get booked time slots for the date
    const bookedSlots = await db.all(`
      SELECT session_date, duration_minutes
      FROM bookings 
      WHERE astrologer_id = ? 
        AND DATE(session_date) = DATE(?)
        AND status IN ('pending', 'confirmed')
    `, [id, date]);

    // Generate available time slots (9 AM to 9 PM, 1-hour slots)
    const availableSlots = [];
    const startHour = 9;
    const endHour = 21;

    for (let hour = startHour; hour < endHour; hour++) {
      const slotTime = `${date}T${hour.toString().padStart(2, '0')}:00:00`;
      const isBooked = bookedSlots.some(slot => 
        new Date(slot.session_date).getHours() === hour
      );

      if (!isBooked) {
        availableSlots.push({
          time: slotTime,
          available: true
        });
      }
    }

    res.json({ availableSlots });
  } catch (error) {
    console.error('Get availability error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new astrologer (admin only)
router.post('/', async (req, res) => {
  try {
    const { name, email, expertise, experience_years, hourly_rate, bio, image_url } = req.body;
    
    if (!name || !email || !expertise || !hourly_rate) {
      return res.status(400).json({ error: 'Name, email, expertise, and hourly_rate are required' });
    }

    const db = await getDatabase();
    
    // Check if email already exists
    const existingAstrologer = await db.get('SELECT id FROM astrologers WHERE email = ?', [email]);
    if (existingAstrologer) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const result = await db.run(`
      INSERT INTO astrologers (name, email, password, expertise, experience_years, hourly_rate, bio, image_url, rating, total_sessions, is_verified, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, email, '$2a$10$defaultpassword', expertise, experience_years || 0, hourly_rate, bio || '', image_url || null, 0.0, 0, 1, 1]);

    const newAstrologer = await db.get(`
      SELECT id, name, expertise, experience_years, hourly_rate, rating, total_sessions, bio, image_url, is_verified, is_available
      FROM astrologers WHERE id = ?
    `, [result.lastID]);

    res.status(201).json({ astrologer: newAstrologer, message: 'Astrologer created successfully' });
  } catch (error) {
    console.error('Create astrologer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update astrologer (admin)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, expertise, experience_years, hourly_rate, bio, image_url, is_available } = req.body;
    
    const db = await getDatabase();
    
    await db.run(`
      UPDATE astrologers 
      SET name = ?, expertise = ?, experience_years = ?, hourly_rate = ?, bio = ?, image_url = ?, is_available = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [name, expertise, experience_years, hourly_rate, bio, image_url, is_available, id]);

    const updatedAstrologer = await db.get(`
      SELECT id, name, expertise, experience_years, hourly_rate, rating, total_sessions, bio, image_url, is_verified, is_available
      FROM astrologers WHERE id = ?
    `, [id]);

    if (!updatedAstrologer) {
      return res.status(404).json({ error: 'Astrologer not found' });
    }

    res.json({ astrologer: updatedAstrologer, message: 'Astrologer updated successfully' });
  } catch (error) {
    console.error('Update astrologer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete astrologer (admin)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDatabase();
    
    const astrologer = await db.get('SELECT id FROM astrologers WHERE id = ?', [id]);
    if (!astrologer) {
      return res.status(404).json({ error: 'Astrologer not found' });
    }

    await db.run('DELETE FROM astrologers WHERE id = ?', [id]);
    
    res.json({ message: 'Astrologer deleted successfully' });
  } catch (error) {
    console.error('Delete astrologer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update astrologer profile (for astrologer)
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { bio, hourly_rate, is_available } = req.body;
    const db = await getDatabase();

    // Verify user is an astrologer
    const astrologer = await db.get('SELECT id FROM astrologers WHERE id = ?', [req.user.userId]);
    if (!astrologer) {
      return res.status(403).json({ error: 'Access denied. Astrologer only.' });
    }

    await db.run(`
      UPDATE astrologers 
      SET bio = ?, hourly_rate = ?, is_available = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [bio, hourly_rate, is_available, req.user.userId]);

    const updatedAstrologer = await db.get(`
      SELECT id, name, expertise, experience_years, hourly_rate, 
             rating, total_sessions, bio, image_url, is_verified, is_available
      FROM astrologers WHERE id = ?
    `, [req.user.userId]);

    res.json({ astrologer: updatedAstrologer, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update astrologer profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get astrologer earnings
router.get('/earnings', verifyToken, async (req, res) => {
  try {
    const db = await getDatabase();
    const { period = 'month' } = req.query;

    // Verify user is an astrologer
    const astrologer = await db.get('SELECT id FROM astrologers WHERE id = ?', [req.user.userId]);
    if (!astrologer) {
      return res.status(403).json({ error: 'Access denied. Astrologer only.' });
    }

    let dateFilter;
    switch (period) {
      case 'week':
        dateFilter = "AND session_date >= datetime('now', '-7 days')";
        break;
      case 'month':
        dateFilter = "AND session_date >= datetime('now', '-30 days')";
        break;
      case 'year':
        dateFilter = "AND session_date >= datetime('now', '-365 days')";
        break;
      default:
        dateFilter = "AND session_date >= datetime('now', '-30 days')";
    }

    const earnings = await db.get(`
      SELECT 
        COUNT(*) as total_sessions,
        SUM(amount) as total_earnings,
        AVG(amount) as avg_session_amount
      FROM bookings 
      WHERE astrologer_id = ? 
        AND status = 'completed'
        ${dateFilter}
    `, [req.user.userId]);

    res.json({ earnings });
  } catch (error) {
    console.error('Get earnings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 