import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { chatAPI, aiAPI } from '../services/apiService';

const ChatInterface = ({ bookingId, astrologerName, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAIOptions, setShowAIOptions] = useState(false);
  const [aiTyping, setAITyping] = useState(false);
  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    initializeChat();
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [bookingId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = async () => {
    try {
      setLoading(true);
      
      // Load existing messages
      const response = await chatAPI.getMessages(bookingId);
      setMessages(response.messages);

      // Initialize Socket.io connection
      const newSocket = io('http://localhost:3001');
      setSocket(newSocket);

      newSocket.on('connect', () => {
        setIsConnected(true);
        console.log('Connected to chat server');
        
        // Join the chat room
        newSocket.emit('join-chat', {
          userId: currentUser.id,
          astrologerId: bookingId.split('_')[1] // Extract astrologer ID from booking
        });
      });

      newSocket.on('disconnect', () => {
        setIsConnected(false);
        console.log('Disconnected from chat server');
      });

      newSocket.on('new-message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      newSocket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
        setError('Failed to connect to chat server');
      });

    } catch (error) {
      console.error('Error initializing chat:', error);
      setError('Failed to load chat messages');
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket) return;

    const messageText = newMessage.trim();
    setNewMessage('');

    try {
      // Add user message to display immediately
      const userMessage = {
        id: Date.now(),
        message: messageText,
        sender_type: 'user',
        created_at: new Date().toISOString()
      };
      setMessages(prev => [...prev, userMessage]);

      // Check if AI should handle this message
      const shouldTriggerAI = await checkAITrigger(messageText);
      
      if (shouldTriggerAI) {
        await handleAIResponse(messageText);
      } else {
        // Send message through API
        await chatAPI.sendMessage(bookingId, messageText);
        
        // Emit to socket for real-time delivery
        socket.emit('send-message', {
          userId: currentUser.id,
          astrologerId: bookingId.split('_')[1],
          message: messageText,
          senderType: 'user'
        });
      }

    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message');
    }
  };

  const checkAITrigger = async (message) => {
    // Simple AI trigger patterns
    const aiTriggers = [
      /^(ai|assistant|bot|help)/i,
      /quick.*question/i,
      /simple.*question/i,
      /basic.*question/i,
      /general.*question/i,
      /what.*is.*my.*sign/i,
      /how.*much.*cost/i,
      /how.*to.*book/i,
      /compatible.*with/i,
      /career.*advice/i
    ];
    
    return aiTriggers.some(pattern => pattern.test(message));
  };

  const handleAIResponse = async (message) => {
    try {
      setAITyping(true);
      
      // Simulate typing delay
      setTimeout(async () => {
        try {
          const response = await aiAPI.chat(message, currentUser?.id);
          
          const aiMessage = {
            id: Date.now() + 1,
            message: response.message,
            sender_type: 'ai',
            created_at: new Date().toISOString(),
            assistant: '🤖 AI Assistant'
          };
          
          setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
          console.error('AI response error:', error);
          const errorMessage = {
            id: Date.now() + 1,
            message: "🔮 I'm having a moment of cosmic interference! Please try asking your question again or connect with one of our human astrologers for immediate assistance. ✨",
            sender_type: 'ai',
            created_at: new Date().toISOString(),
            assistant: '🤖 AI Assistant'
          };
          setMessages(prev => [...prev, errorMessage]);
        } finally {
          setAITyping(false);
        }
      }, 1000);
      
    } catch (error) {
      console.error('Error handling AI response:', error);
      setAITyping(false);
    }
  };

  const activateAI = async () => {
    try {
      const introduction = await aiAPI.getIntroduction();
      const aiMessage = {
        id: Date.now(),
        message: introduction.message,
        sender_type: 'ai',
        created_at: new Date().toISOString(),
        assistant: '🤖 AI Assistant'
      };
      setMessages(prev => [...prev, aiMessage]);
      setShowAIOptions(false);
    } catch (error) {
      console.error('Error activating AI:', error);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-secondary-800 p-6 rounded-lg">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-400 mx-auto"></div>
          <p className="text-white mt-2">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-secondary-800 rounded-lg shadow-xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Chat Header */}
        <div className="bg-secondary-700 p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div>
              <h3 className="text-white font-semibold">Chat with {astrologerName}</h3>
              <p className="text-gray-400 text-sm">
                {isConnected ? 'Connected' : 'Connecting...'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {/* AI Assistant Toggle */}
            <button
              onClick={() => setShowAIOptions(!showAIOptions)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm transition-colors flex items-center space-x-1"
              title="AI Assistant"
            >
              <span>🤖</span>
              <span>AI</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* AI Options Panel */}
        {showAIOptions && (
          <div className="bg-purple-900/20 border-b border-purple-500/30 p-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-purple-300 font-medium">🤖 AI Assistant</h4>
              <button
                onClick={() => setShowAIOptions(false)}
                className="text-purple-400 hover:text-purple-300"
              >
                ×
              </button>
            </div>
            <p className="text-purple-200 text-sm mb-3">
              Get instant answers to basic astrology questions!
            </p>
            <div className="flex space-x-2">
              <button
                onClick={activateAI}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded text-sm transition-colors"
              >
                ✨ Start AI Chat
              </button>
              <button
                onClick={() => setShowAIOptions(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm transition-colors"
              >
                Continue with {astrologerName}
              </button>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 mx-4 mt-2 rounded">
            {error}
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
              <p>Start your conversation with {astrologerName}</p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender_type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender_type === 'user'
                        ? 'bg-accent-400 text-secondary-900'
                        : message.sender_type === 'ai'
                        ? 'bg-purple-600 text-white border border-purple-400'
                        : 'bg-secondary-700 text-white'
                    }`}
                  >
                    {message.assistant && (
                      <div className="text-xs text-purple-200 mb-1">
                        {message.assistant}
                      </div>
                    )}
                    <div className="text-sm whitespace-pre-wrap">{message.message}</div>
                    <p className={`text-xs mt-1 ${
                      message.sender_type === 'user' 
                        ? 'text-secondary-700' 
                        : message.sender_type === 'ai'
                        ? 'text-purple-200'
                        : 'text-gray-400'
                    }`}>
                      {formatTime(message.created_at)}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* AI Typing Indicator */}
              {aiTyping && (
                <div className="flex justify-start">
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-lg border border-purple-400">
                    <div className="text-xs text-purple-200 mb-1">🤖 AI Assistant</div>
                    <div className="flex items-center space-x-1">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-purple-200 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-purple-200 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-purple-200 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-xs text-purple-200 ml-2">thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick AI Questions */}
        <div className="p-3 border-t border-secondary-600 bg-secondary-750">
          <div className="text-xs text-gray-400 mb-2">💡 Quick AI Questions:</div>
          <div className="flex flex-wrap gap-2">
            {['What is my zodiac sign?', 'How much does a reading cost?', 'How to book a session?', 'Career guidance basics'].map((question) => (
              <button
                key={question}
                onClick={() => setNewMessage(question)}
                className="text-xs bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 px-2 py-1 rounded border border-purple-500/30 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-secondary-600">
          <form onSubmit={sendMessage} className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message... (Try: 'AI help' for assistant)"
              className="flex-1 bg-secondary-700 text-white px-4 py-2 rounded-lg border border-secondary-600 focus:border-accent-400 focus:outline-none"
              disabled={!isConnected}
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || !isConnected}
              className="bg-accent-400 text-secondary-900 px-4 py-2 rounded-lg hover:bg-accent-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface; 