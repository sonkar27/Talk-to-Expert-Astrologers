/* eslint-disable no-console */
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { initializeDatabase } from './database/init.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import chatRoutes from './routes/chat.js';
import bookingRoutes from './routes/bookings.js';
import astrologerRoutes from './routes/astrologers.js';
import paymentRoutes from './routes/payments.js';
import aiRoutes from './routes/ai.js';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize database
initializeDatabase();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/astrologers', astrologerRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/ai', aiRoutes);

// Socket.io for real-time chat
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-chat', (data) => {
    const { userId, astrologerId } = data;
    const roomId = `chat_${userId}_${astrologerId}`;
    socket.join(roomId);
    console.log(`User ${userId} joined chat room: ${roomId}`);
  });

  socket.on('send-message', (data) => {
    const { userId, astrologerId, message, senderType } = data;
    const roomId = `chat_${userId}_${astrologerId}`;
    
    // Save message to database (you'll implement this)
    // saveMessageToDatabase(userId, astrologerId, message, senderType);
    
    // Broadcast message to room
    io.to(roomId).emit('new-message', {
      userId,
      astrologerId,
      message,
      senderType,
      timestamp: new Date().toISOString()
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:5173`);
  console.log(`🔧 API: http://localhost:${PORT}/api`);
});

export { io }; 