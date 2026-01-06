import React from 'react';
import { formatTime } from '../../utils/dateUtils';

const MessageItem = ({ message, currentUsername }) => {
  const isSystem = message.type === 'JOIN' || message.type === 'LEAVE';
  const isOwn = message.sender === currentUsername;

  if (isSystem) {
    return (
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <span style={{
          padding: '6px 16px',
          background: '#e2e8f0',
          borderRadius: '20px',
          fontSize: '14px',
          color: '#4a5568'
        }}>
          {message.content}
        </span>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: isOwn ? 'flex-end' : 'flex-start',
      marginBottom: '16px'
    }}>
      <div style={{ maxWidth: '70%' }}>
        {!isOwn && (
          <div style={{
            fontSize: '12px',
            color: '#718096',
            marginBottom: '4px',
            marginLeft: '12px',
            fontWeight: '600'
          }}>
            {message.sender}
          </div>
        )}
        <div style={{
          padding: '12px 16px',
          borderRadius: isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          background: isOwn ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#f1f5f9',
          color: isOwn ? 'white' : '#1a202c',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          {message.type === 'TEXT' && (
            <p style={{ margin: 0, fontSize: '15px' }}>{message.content}</p>
          )}
          {message.type === 'AUDIO' && (
            <audio
              controls
              src={`http://localhost:8080${message.audioPath}`}
              style={{ maxWidth: '250px' }}
            />
          )}
        </div>
        {message.timestamp && (
          <div style={{
            fontSize: '11px',
            color: '#a0aec0',
            marginTop: '4px',
            marginLeft: isOwn ? '0' : '12px',
            textAlign: isOwn ? 'right' : 'left'
          }}>
            {formatTime(message.timestamp)}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageItem;