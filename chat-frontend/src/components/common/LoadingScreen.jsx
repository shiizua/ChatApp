import React from 'react';

const LoadingScreen = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: '#f7fafc' 
    }}>
      <div style={{ 
        padding: '20px', 
        borderRadius: '10px', 
        background: 'white', 
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
      }}>
        <p style={{ fontSize: '18px', color: '#667eea', margin: 0 }}>
          Loading...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;