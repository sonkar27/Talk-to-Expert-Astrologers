import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const VideoCall = () => {
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    // Simulate connection after 2 seconds
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Start call timer when connected
    if (isConnected) {
      const interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isConnected]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      {/* Floating Back Button */}
      <BackButton 
        variant="floating" 
        position="fixed"
        to="/#services"
        text="Back to Services"
      />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="text-4xl">📹</div>
              <h1 className="text-3xl font-bold text-gradient">
                Live Video Consultation
              </h1>
            </div>
            <div className="flex items-center justify-center gap-4 text-gray-400">
              <div className={`flex items-center gap-2 ${isConnected ? 'text-green-400' : 'text-yellow-400'}`}>
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-yellow-400'} animate-pulse`}></div>
                <span className="text-sm font-medium">
                  {isConnected ? 'Connected' : 'Connecting...'}
                </span>
              </div>
              {isConnected && (
                <>
                  <span>•</span>
                  <div className="text-accent-400 font-mono">
                    {formatDuration(callDuration)}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Video Container */}
          <div className="card p-6 mb-8">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-secondary-900 mb-6 border-2 border-accent-400/20">
              {/* Video Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                {isConnected ? (
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent-400/20 to-primary-400/20 flex items-center justify-center border-4 border-accent-400/30">
                      <div className="text-5xl">🔮</div>
                    </div>
                    <h3 className="text-xl font-bold text-gradient mb-2">
                      Dr. Priya Sharma
                    </h3>
                    <p className="text-gray-400">Vedic Astrology Expert</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent-400/10 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-400"></div>
                    </div>
                    <p className="text-gray-400">Connecting to your astrologer...</p>
                  </div>
                )}
              </div>

              {/* Call Info Overlay */}
              {isConnected && (
                <div className="absolute top-4 left-4 bg-secondary-800/90 backdrop-blur-md rounded-lg px-3 py-2 border border-white/10">
                  <div className="text-accent-400 text-sm font-medium">
                    Live Session
                  </div>
                </div>
              )}

              {/* Your Video (Picture-in-Picture) */}
              {isConnected && (
                <div className="absolute bottom-4 right-4 w-32 h-24 bg-secondary-800 rounded-lg border-2 border-accent-400/30 overflow-hidden">
                  {isVideoOn ? (
                    <div className="w-full h-full bg-gradient-to-br from-primary-400/20 to-accent-400/20 flex items-center justify-center">
                      <div className="text-2xl">👤</div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-secondary-700 flex items-center justify-center">
                      <div className="text-gray-500">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-center gap-4">
              {/* Mute Button */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className={`p-4 rounded-full transition-all duration-300 ${
                  isMuted 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-secondary-700 hover:bg-secondary-600 text-white'
                } shadow-lg hover:scale-105`}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15.414a2 2 0 002.828 0L10 13.828V19a2 2 0 104 0v-5.172l1.586 1.586a2 2 0 002.828-2.828L12 6.172 5.586 12.586z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0-4H3m15 0h3m-3-7a7 7 0 00-7-7m0 0a7 7 0 00-7 7m7-7v4m0-4h14m-7 4v4m0-4h14" />
                  </svg>
                )}
              </button>

              {/* Video Toggle Button */}
              <button 
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-4 rounded-full transition-all duration-300 ${
                  !isVideoOn 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-secondary-700 hover:bg-secondary-600 text-white'
                } shadow-lg hover:scale-105`}
                title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}
              >
                {isVideoOn ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636" />
                  </svg>
                )}
              </button>

              {/* End Call Button */}
              <button 
                onClick={handleEndCall}
                className="p-6 rounded-full bg-red-600 hover:bg-red-700 transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:scale-105 group"
                title="End Call"
              >
                <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Chat Button */}
              <button className="p-4 rounded-full bg-secondary-700 hover:bg-secondary-600 transition-all duration-300 text-white shadow-lg hover:scale-105">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>

              {/* Settings Button */}
              <button className="p-4 rounded-full bg-secondary-700 hover:bg-secondary-600 transition-all duration-300 text-white shadow-lg hover:scale-105">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Session Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">📋</div>
                <h3 className="text-xl font-bold text-gradient">Session Details</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Session Type:</span>
                  <span className="text-white">Video Consultation</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration:</span>
                  <span className="text-white">60 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Remaining:</span>
                  <span className="text-accent-400">{60 - Math.floor(callDuration / 60)} minutes</span>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">💡</div>
                <h3 className="text-xl font-bold text-gradient">Quick Tips</h3>
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                <p>• Ensure good lighting for better video quality</p>
                <p>• Have your birth details ready</p>
                <p>• Prepare your questions in advance</p>
                <p>• Recording will be available after session</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default VideoCall;