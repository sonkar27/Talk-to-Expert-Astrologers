/* eslint-disable no-console */
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;

export async function initializeDatabase() {
  try {
    db = await open({
      filename: path.join(__dirname, 'astro.db'),
      driver: sqlite3.Database
    });

    console.log('📊 Database connected successfully');

    // Create tables
    await createTables();
    await insertSampleData();
    
    console.log('✅ Database initialized with tables and sample data');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
  }
}

async function createTables() {
  // Users table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      birth_date TEXT,
      birth_time TEXT,
      birth_place TEXT,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Add role column if it doesn't exist (for existing databases)
  try {
    await db.exec(`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'`);
  } catch (error) {
    // Column might already exist, ignore error
  }

  // Astrologers table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS astrologers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      expertise TEXT NOT NULL,
      experience_years INTEGER,
      hourly_rate DECIMAL(10,2) NOT NULL,
      rating DECIMAL(3,2) DEFAULT 0.0,
      total_sessions INTEGER DEFAULT 0,
      bio TEXT,
      image_url TEXT,
      is_verified BOOLEAN DEFAULT 0,
      is_available BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Bookings table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      astrologer_id INTEGER NOT NULL,
      session_type TEXT NOT NULL,
      session_date DATETIME NOT NULL,
      duration_minutes INTEGER DEFAULT 60,
      status TEXT DEFAULT 'pending',
      amount DECIMAL(10,2) NOT NULL,
      payment_status TEXT DEFAULT 'pending',
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (astrologer_id) REFERENCES astrologers (id)
    )
  `);

  // Chat messages table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER NOT NULL,
      sender_type TEXT NOT NULL,
      sender_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      message_type TEXT DEFAULT 'text',
      is_read BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (booking_id) REFERENCES bookings (id)
    )
  `);

  // Sessions table (for completed consultations)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER NOT NULL,
      start_time DATETIME,
      end_time DATETIME,
      duration_minutes INTEGER,
      notes TEXT,
      rating INTEGER,
      review TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (booking_id) REFERENCES bookings (id)
    )
  `);

  // User preferences table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS user_preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      preferred_astrology_type TEXT,
      notification_email BOOLEAN DEFAULT 1,
      notification_sms BOOLEAN DEFAULT 0,
      language TEXT DEFAULT 'en',
      timezone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // AI chat logs table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS ai_chat_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_message TEXT NOT NULL,
      ai_response TEXT NOT NULL,
      session_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  console.log('📋 All tables created successfully');
}

async function insertSampleData() {
  // Check if sample data already exists
  const userCount = await db.get('SELECT COUNT(*) as count FROM users');
  if (userCount.count > 0) {
    console.log('📝 Sample data already exists, skipping...');
    return;
  }

  // Insert sample astrologers
  await db.run(`
    INSERT INTO astrologers (name, email, password, expertise, experience_years, hourly_rate, bio, rating, total_sessions, is_verified)
    VALUES 
    ('Dr. Priya Sharma', 'priya@astro.com', '$2a$10$hashedpassword', 'Vedic Astrology', 15, 50.00, 'Expert in Vedic astrology with 15 years of experience', 4.9, 1250, 1),
    ('Master Rajesh Kumar', 'rajesh@astro.com', '$2a$10$hashedpassword', 'Western Astrology', 12, 60.00, 'Specialized in Western astrology and tarot reading', 4.8, 980, 1),
    ('Swami Lakshmi Devi', 'lakshmi@astro.com', '$2a$10$hashedpassword', 'Numerology', 20, 45.00, 'Renowned numerologist and spiritual guide', 4.9, 2100, 1),
    ('Professor Arjun Joshi', 'arjun@astro.com', '$2a$10$hashedpassword', 'Palmistry', 8, 40.00, 'Reads the lines of fate from your palms.', 4.7, 650, 1),
    ('Celestia Aurelia', 'celestia@astro.com', '$2a$10$hashedpassword', 'Crystal Healing', 10, 55.00, 'Aligns your chakras using the power of crystals.', 4.8, 820, 0)
  `);

  // Insert sample users
  await db.run(`
    INSERT INTO users (name, email, password, phone, birth_date, birth_time, birth_place)
    VALUES 
    ('John Doe', 'john@example.com', '$2a$10$hashedpassword', '+1234567890', '1990-05-15', '14:30', 'New York, USA'),
    ('Jane Smith', 'jane@example.com', '$2a$10$hashedpassword', '+1234567891', '1985-08-22', '09:15', 'Los Angeles, USA')
  `);

  // Insert admin user with bcrypt hashed password for 'admin123'
  await db.run(`
    INSERT OR IGNORE INTO users (name, email, password, phone, birth_date, birth_time, birth_place, role)
    VALUES 
    ('Admin User', 'admin@astro.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBfrzoQ/42L/.2', '+1234567892', '1980-01-01', '12:00', 'Admin City', 'admin')
  `);

  console.log('📝 Sample data inserted successfully');
}

export async function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
} 