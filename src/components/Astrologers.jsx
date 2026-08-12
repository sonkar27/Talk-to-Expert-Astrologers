import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { astrologersAPI } from '../services/apiService';

/* eslint-disable no-console */

const Astrologers = () => {
  const [astrologers, setAstrologers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth < 1024);

  useEffect(() => {
    console.log("Astrologers component mounted. Fetching data...");
    fetchAstrologers();

    // Handle window resize for responsive design
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchAstrologers = async () => {
    try {
      setLoading(true);
      setError('');
      console.log("Calling astrologersAPI.getAll()...");
      console.log("API URL being called:", 'http://localhost:3001/api/astrologers');
      
      // Test direct fetch as well
      try {
        const directResponse = await fetch('http://localhost:3001/api/astrologers');
        console.log("Direct fetch response status:", directResponse.status);
        const directData = await directResponse.json();
        console.log("Direct fetch data:", directData);
      } catch (directError) {
        console.error("Direct fetch error:", directError);
      }
      
      const response = await astrologersAPI.getAll();
      console.log("Response from astrologersAPI.getAll():", response);
      if (response && response.astrologers) {
        setAstrologers(response.astrologers);
        console.log("Astrologers data set:", response.astrologers);
      } else {
        setAstrologers([]);
        setError('No astrologers data received.');
        console.log("No astrologers data in response.", response);
      }
    } catch (error) {
      console.error('Error fetching astrologers:', error);
      console.error('Error details:', error.message, error.stack);
      setError('Failed to load astrologers. Please try again later.');
    } finally {
      setLoading(false);
      console.log("Finished fetching astrologers. Loading set to false.");
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#1a1b3a', 
      color: 'white', 
      padding: isMobile ? '40px 15px' : '60px 20px', 
      minHeight: '400px',
      width: '100%'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ 
          fontSize: isMobile ? '1.8rem' : '3rem', 
          fontWeight: 'bold', 
          marginBottom: '3rem',
          color: '#fbbf24'
        }}>
          Meet Our Astrologers
        </h2>
        
        {loading && (
          <div style={{ padding: '40px', fontSize: '1.2rem' }}>
            Loading astrologers...
          </div>
        )}

        {error && (
          <div style={{ 
            backgroundColor: 'rgba(239, 68, 68, 0.2)', 
            border: '1px solid #ef4444', 
            color: '#fca5a5', 
            padding: '20px', 
            borderRadius: '8px', 
            maxWidth: '400px', 
            margin: '0 auto 20px',
            fontSize: '1rem'
          }}>
            {error}
            <button 
              onClick={fetchAstrologers}
              style={{
                display: 'block',
                marginTop: '15px',
                backgroundColor: '#fbbf24',
                color: '#1a1b3a',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && astrologers.length > 0 && (
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : (isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)'),
            gap: '30px',
            marginBottom: '40px',
            padding: '20px 0'
          }}>
            {astrologers.map((astrologer) => (
              <div
                key={astrologer.id}
                style={{
                  backgroundColor: '#8b5cf6',
                  padding: '30px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%'
                }}
              >
                <div style={{ marginBottom: '20px' }}>
                  <img 
                    src={astrologer.image_url || `https://picsum.photos/seed/astrologer${astrologer.id}/150`} 
                    alt={astrologer.name} 
                    style={{
                      width: isMobile ? '100px' : '120px',
                      height: isMobile ? '100px' : '120px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      margin: '0 auto',
                      display: 'block'
                    }}
                  />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: isMobile ? '1.2rem' : '1.5rem', 
                    fontWeight: 'bold', 
                    marginBottom: '10px', 
                    color: 'white' 
                  }}>
                    {astrologer.name}
                  </h3>
                  <p style={{ 
                    color: '#fbbf24', 
                    marginBottom: '15px', 
                    fontSize: isMobile ? '0.9rem' : '1rem' 
                  }}>
                    {astrologer.expertise}
                  </p>
                  
                  <div style={{ marginBottom: '20px', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>
                    <p style={{ color: '#d1d5db', marginBottom: '5px' }}>
                      Experience: {astrologer.experience_years} years
                    </p>
                    <p style={{ color: '#d1d5db', marginBottom: '5px' }}>
                      Rating: ⭐ {astrologer.rating}
                    </p>
                    <p style={{ color: '#d1d5db', marginBottom: '5px' }}>
                      Sessions: {astrologer.total_sessions}
                    </p>
                    <p style={{ color: '#fbbf24', fontWeight: 'bold' }}>
                      Price: ${astrologer.hourly_rate}/hour
                    </p>
                  </div>
                  
                  {astrologer.bio && (
                    <p style={{ 
                      fontSize: isMobile ? '0.8rem' : '0.9rem', 
                      color: '#d1d5db', 
                      marginBottom: '20px',
                      lineHeight: '1.4'
                    }}>
                      {astrologer.bio}
                    </p>
                  )}
                  
                  <Link 
                    to={`/booking/${astrologer.id}`} 
                    style={{
                      backgroundColor: '#fbbf24',
                      color: '#1a1b3a',
                      padding: isMobile ? '10px 20px' : '12px 24px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      display: 'inline-block',
                      fontWeight: 'bold',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                      marginTop: 'auto'
                    }}
                  >
                    Book Session
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && astrologers.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
              No astrologers available at the moment.
            </p>
          </div>
        )}

        {!loading && !error && (
          <div style={{ marginTop: '60px', textAlign: 'center' }}>
            <p style={{ 
              color: '#d1d5db', 
              marginBottom: '20px', 
              fontSize: isMobile ? '1rem' : '1.1rem' 
            }}>
              Ready to start your astrological journey?
            </p>
            <Link 
              to="/booking" 
              style={{
                background: 'linear-gradient(to right, #fbbf24, #8b5cf6)',
                color: '#1a1b3a',
                padding: isMobile ? '12px 24px' : '15px 30px',
                borderRadius: '12px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: isMobile ? '1rem' : '1.1rem',
                display: 'inline-block'
              }}
            >
              Book Your First Session
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Astrologers;