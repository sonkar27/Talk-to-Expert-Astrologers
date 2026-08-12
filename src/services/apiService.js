/* eslint-disable no-console */
const API_BASE_URL = 'http://localhost:3001/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Authentication API calls
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    // Store token and user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    return response;
  },

  // Login user
  login: async (credentials) => {
    const response = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    // Store token and user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    return response;
  },

  // Get current user
  getCurrentUser: async () => {
    return await apiCall('/auth/me');
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Get stored user data
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// Users API calls
export const usersAPI = {
  // Get user profile
  getProfile: async () => {
    return await apiCall('/users/profile');
  },

  // Update user profile
  updateProfile: async (profileData) => {
    return await apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  // Get user bookings
  getBookings: async () => {
    return await apiCall('/users/bookings');
  },
};

// Astrologers API calls
export const astrologersAPI = {
  // Get all astrologers
  getAll: async () => {
    return await apiCall('/astrologers');
  },

  // Get astrologer by ID
  getById: async (id) => {
    return await apiCall(`/astrologers/${id}`);
  },

  // Create new astrologer (admin)
  create: async (astrologerData) => {
    return await apiCall('/astrologers', {
      method: 'POST',
      body: JSON.stringify(astrologerData),
    });
  },

  // Update astrologer (admin)
  update: async (id, astrologerData) => {
    return await apiCall(`/astrologers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(astrologerData),
    });
  },

  // Delete astrologer (admin)
  delete: async (id) => {
    return await apiCall(`/astrologers/${id}`, {
      method: 'DELETE',
    });
  },

  // Get astrologer availability
  getAvailability: async (id, date) => {
    return await apiCall(`/astrologers/${id}/availability?date=${date}`);
  },

  // Update astrologer profile
  updateProfile: async (profileData) => {
    return await apiCall('/astrologers/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  // Get astrologer earnings
  getEarnings: async (period = 'month') => {
    return await apiCall(`/astrologers/earnings?period=${period}`);
  },
};

// Bookings API calls
export const bookingsAPI = {
  // Create new booking
  create: async (bookingData) => {
    return await apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  // Get all bookings
  getAll: async (role = 'user') => {
    return await apiCall(`/bookings?role=${role}`);
  },

  // Update booking status
  updateStatus: async (bookingId, status) => {
    return await apiCall(`/bookings/${bookingId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Cancel booking
  cancel: async (bookingId) => {
    return await apiCall(`/bookings/${bookingId}`, {
      method: 'DELETE',
    });
  },
};

// Chat API calls
export const chatAPI = {
  // Get chat messages for a booking
  getMessages: async (bookingId) => {
    return await apiCall(`/chat/messages/${bookingId}`);
  },

  // Send a message
  sendMessage: async (bookingId, message, messageType = 'text') => {
    return await apiCall('/chat/messages', {
      method: 'POST',
      body: JSON.stringify({ bookingId, message, messageType }),
    });
  },

  // Mark messages as read
  markAsRead: async (bookingId) => {
    return await apiCall(`/chat/messages/read/${bookingId}`, {
      method: 'PUT',
    });
  },

  // Get unread message count
  getUnreadCount: async () => {
    return await apiCall('/chat/unread-count');
  },

  // Get chat history
  getHistory: async () => {
    return await apiCall('/chat/history');
  },
};

// Payment API calls
export const paymentAPI = {
  // Create payment intent
  createPaymentIntent: async (bookingId) => {
    return await apiCall('/payments/create-payment-intent', {
      method: 'POST',
      body: JSON.stringify({ bookingId }),
    });
  },

  // Confirm payment
  confirmPayment: async (bookingId, paymentIntentId) => {
    return await apiCall('/payments/confirm-payment', {
      method: 'POST',
      body: JSON.stringify({ bookingId, paymentIntentId }),
    });
  },

  // Get payment history
  getHistory: async () => {
    return await apiCall('/payments/history');
  },
};

// AI Assistant API calls
export const aiAPI = {
  // Chat with AI assistant
  chat: async (message, userId = null) => {
    return await apiCall('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, userId }),
    });
  },

  // Check if message should trigger AI
  shouldTrigger: async (message) => {
    return await apiCall('/ai/should-trigger', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },

  // Get AI introduction
  getIntroduction: async () => {
    return await apiCall('/ai/introduction');
  },

  // Get AI chat history
  getHistory: async () => {
    return await apiCall('/ai/history');
  },
};

export default {
  auth: authAPI,
  users: usersAPI,
  astrologers: astrologersAPI,
  bookings: bookingsAPI,
  chat: chatAPI,
  payments: paymentAPI,
  ai: aiAPI,
}; 