/* eslint-disable no-console */
import express from 'express';
import { AIAssistant } from '../services/aiAssistant.js';
import { getDatabase } from '../database/init.js';
import { verifyToken } from './auth.js';

const router = express.Router();
const aiAssistant = new AIAssistant();

// Chat with AI Assistant
router.post('/chat', async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Process message with AI assistant
    const aiResponse = await aiAssistant.processMessage(message, userId);

    // Log the interaction (optional)
    if (userId) {
      try {
        const db = await getDatabase();
        await db.run(`
          INSERT INTO ai_chat_logs (user_id, user_message, ai_response, created_at)
          VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        `, [userId, message, aiResponse]);
      } catch (logError) {
        console.warn('Failed to log AI interaction:', logError);
        // Don't fail the request if logging fails
      }
    }

    res.json({
      message: aiResponse,
      type: 'ai_response',
      timestamp: new Date().toISOString(),
      assistant: 'AI Assistant'
    });

  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ 
      error: 'AI assistant temporarily unavailable',
      message: "🔮 I'm having a moment of cosmic interference! Please try again or connect with one of our human astrologers for immediate assistance. ✨"
    });
  }
});

// Check if message should trigger AI
router.post('/should-trigger', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const shouldTrigger = AIAssistant.shouldTriggerAI(message);
    
    res.json({
      shouldTrigger,
      introduction: shouldTrigger ? AIAssistant.getIntroduction() : null
    });

  } catch (error) {
    console.error('AI trigger check error:', error);
    res.status(500).json({ error: 'Failed to check AI trigger' });
  }
});

// Get AI assistant introduction
router.get('/introduction', (req, res) => {
  res.json({
    message: AIAssistant.getIntroduction(),
    type: 'ai_introduction'
  });
});

// Get AI chat history for a user (if logged in)
router.get('/history', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const db = await getDatabase();

    const history = await db.all(`
      SELECT user_message, ai_response, created_at
      FROM ai_chat_logs 
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT 50
    `, [userId]);

    res.json({ history });

  } catch (error) {
    console.error('AI history error:', error);
    res.status(500).json({ error: 'Failed to get chat history' });
  }
});

export default router;
