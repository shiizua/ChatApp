import React, { useRef, useEffect } from 'react';
import MessageItem from './MessageItem';

const ChatMessages = ({ messages, currentUsername }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
      {messages.map((msg, index) => (
        <MessageItem
          key={index}
          message={msg}
          currentUsername={currentUsername}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;