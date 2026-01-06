import React from 'react';

const UserItem = ({ user }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        borderRadius: '10px',
        marginBottom: '8px'
      }}
    >
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: '600',
        fontSize: '16px'
      }}>
        {user.username[0].toUpperCase()}
      </div>
      <span style={{ fontSize: '15px', fontWeight: '500', color: '#2d3748' }}>
        {user.username}
      </span>
    </div>
  );
};

export default UserItem;