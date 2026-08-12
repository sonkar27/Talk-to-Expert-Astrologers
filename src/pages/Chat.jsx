import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
/* eslint-disable no-console */
import ChatInterface from '../components/ChatInterface';
import { chatAPI, authAPI } from '../services/apiService';

const Chat = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showChatInterface, setShowChatInterface] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchChatHistory();
  }, [navigate]);

  const fetchChatHistory = async () => {
    try {
      setLoading(true);
      const response = await chatAPI.getHistory();
      setChatHistory(response.chatHistory || []);
    } catch (error) {
      console.error('Error fetching chat history:', error);
      setError('Failed to load chat history');
    } finally {
      setLoading(false);
    }
  };

  const openChat = (booking) => {
    setSelectedChat(booking);
    setShowChatInterface(true);
  };

  const closeChat = () => {
    setShowChatInterface(false);
    setSelectedChat(null);
    // Refresh chat history after closing
    fetchChatHistory();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-400 mx-auto"></div>
          <p className="text-white mt-4">Loading your conversations...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      {/* Floating Back Button */}
      <BackButton 
        variant="floating" 
        position="fixed"
        to="/"
        text="Back to Home"
      />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="text-4xl">💬</div>
              <h1 className="text-4xl font-bold text-gradient">
                Your Conversations
              </h1>
            </div>
            <p className="text-gray-400">Continue your consultations with our expert astrologers</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="card p-6 mb-6 border-red-500/50 bg-red-500/10">
              <div className="flex items-center gap-3">
                <div className="text-2xl">⚠️</div>
                <div>
                  <div className="text-red-300 font-semibold">{error}</div>
                  <button 
                    onClick={fetchChatHistory}
                    className="text-accent-400 hover:text-accent-300 underline text-sm mt-1"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Chat History */}
          <div className="card overflow-hidden">
            {chatHistory.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-8xl mb-6">💫</div>
                <h3 className="text-2xl font-bold text-gradient mb-4">No conversations yet</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Book a session with an astrologer to start your cosmic journey and begin meaningful conversations.
                </p>
                <div className="space-y-4">
                  <button
                    onClick={() => navigate('/booking')}
                    className="btn btn-primary"
                  >
                    🌟 Book Your First Session
                  </button>
                  <div className="text-gray-500 text-sm">
                    or
                  </div>
                  <button
                    onClick={() => navigate('/astrologers')}
                    className="btn btn-secondary"
                  >
                    🔮 Browse Astrologers
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-secondary-700">
                {chatHistory.map((chat) => (
                  <div
                    key={chat.booking_id}
                    className="p-6 hover:bg-secondary-700/30 transition-all duration-300 cursor-pointer group"
                    onClick={() => openChat(chat)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-400/20 to-primary-400/20 flex items-center justify-center border-2 border-accent-400/30">
                            <div className="text-2xl">🔮</div>
                          </div>
                          {chat.unread_count > 0 && (
                            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                              {chat.unread_count}
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="text-white font-bold text-lg group-hover:text-accent-300 transition-colors">
                            {chat.astrologer_name}
                          </h3>
                          <p className="text-accent-400 text-sm font-medium">{chat.expertise}</p>
                          <p className="text-gray-500 text-xs">
                            {chat.session_type} Session • {formatDate(chat.session_date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center justify-end space-x-2 mb-2">
                          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                            chat.status === 'completed' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                            chat.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                            'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          }`}>
                            {chat.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-xs">
                          💬 {chat.message_count} messages
                        </p>
                        {chat.last_message_time && (
                          <p className="text-gray-500 text-xs">
                            Last: {formatDate(chat.last_message_time)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real-time Chat Interface */}
      {showChatInterface && selectedChat && (
        <ChatInterface
          bookingId={selectedChat.booking_id}
          astrologerName={selectedChat.astrologer_name}
          onClose={closeChat}
        />
      )}

      <Footer />
    </div>
  );
};

export default Chat;