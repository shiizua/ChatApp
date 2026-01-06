import React, { useState } from 'react';
import { Send, Mic } from 'lucide-react';

const ChatInput = ({ onSendMessage, onStartRecording, onStopRecording, isRecording, isConnected }) => {
  const [messageInput, setMessageInput] = useState('');

  const handleSend = () => {
    if (messageInput.trim()) {
      onSendMessage(messageInput);
      setMessageInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div style={{
      padding: '16px',
      borderTop: '1px solid #e2e8f0',
      display: 'flex',
      gap: '12px',
      alignItems: 'center'
    }}>
      <input
        type="text"
        placeholder="Type a message..."
        value={messageInput}
        onChange={(e) => setMessageInput(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={!isConnected}
        style={{
          flex: 1,
          padding: '12px 16px',
          border: '2px solid #e2e8f0',
          borderRadius: '12px',
          fontSize: '15px'
        }}
      />
      <button
        onClick={isRecording ? onStopRecording : onStartRecording}
        disabled={!isConnected}
        style={{
          padding: '12px',
          background: isRecording ? '#ef4444' : '#f1f5f9',
          color: isRecording ? 'white' : '#4a5568',
          border: 'none',
          borderRadius: '12px',
          cursor: isConnected ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Mic size={20} />
      </button>
      <button
        onClick={handleSend}
        disabled={!isConnected}
        style={{
          padding: '12px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          cursor: isConnected ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Send size={20} />
      </button>
    </div>
  );
};

export default ChatInput;