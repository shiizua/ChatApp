import React, { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { useWebSocket } from './hooks/useWebSocket';
import { useAudioRecorder } from './hooks/useAudioRecorder';
import { messageApi } from './api/messageApi';
import { userApi } from './api/userApi';
import LoadingScreen from './components/common/LoadingScreen';
import LoginForm from './components/auth/LoginForm';
import ChatHeader from './components/chat/ChatHeader';
import ChatMessages from './components/chat/ChatMessages';
import ChatInput from './components/chat/ChatInput';
import UsersSidebar from './components/sidebar/UsersSidebar';
import { SOCKJS_CDN, STOMP_CDN } from './constants/config';

function App() {
  const { currentUser, isLoading, login, register, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [scriptsLoaded, setScriptsLoaded] = useState(false);

  // Load external scripts
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    Promise.all([
      loadScript(SOCKJS_CDN),
      loadScript(STOMP_CDN)
    ])
      .then(() => {
        console.log('WebSocket libraries loaded');
        setScriptsLoaded(true);
      })
      .catch((error) => {
        console.error('Failed to load scripts:', error);
      });
  }, []);

  // Handle received messages
  const handleMessageReceived = (message) => {
    if (message.type === 'JOIN') {
      setMessages(prev => [...prev, {
        ...message,
        content: `${message.sender} joined the chat`,
        timestamp: Date.now()
      }]);
      fetchConnectedUsers();
    } else if (message.type === 'LEAVE') {
      setMessages(prev => [...prev, {
        ...message,
        content: `${message.sender} left the chat`,
        timestamp: Date.now()
      }]);
      fetchConnectedUsers();
    } else {
      setMessages(prev => [...prev, message]);
    }
  };

  const { isConnected, sendMessage, sendUserEvent } = useWebSocket(
    currentUser,
    handleMessageReceived
  );

  // Audio recording
  const handleAudioReady = (audioPath) => {
    if (currentUser) {
      const message = {
        sender: currentUser.username,
        audioPath: audioPath,
        type: 'AUDIO',
        timestamp: Date.now()
      };
      sendMessage(message);
    }
  };

  const { isRecording, startRecording, stopRecording } = useAudioRecorder(handleAudioReady);

  // Fetch data on login
  useEffect(() => {
    if (currentUser && scriptsLoaded) {
      fetchRecentMessages();
      fetchConnectedUsers();
    }
  }, [currentUser, scriptsLoaded]);

  const fetchRecentMessages = async () => {
    try {
      const data = await messageApi.getRecentMessages(100);
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const fetchConnectedUsers = async () => {
    try {
      const data = await userApi.getConnectedUsers();
      setConnectedUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleSendMessage = (content) => {
    if (currentUser) {
      const message = {
        sender: currentUser.username,
        content: content,
        type: 'TEXT',
        timestamp: Date.now()
      };
      sendMessage(message);
    }
  };

  const handleLogout = async () => {
    sendUserEvent('LEAVE');
    await logout();
    setMessages([]);
    setConnectedUsers([]);
  };

  // Loading state
  if (isLoading || !scriptsLoaded) {
    return <LoadingScreen />;
  }

  // Not authenticated
  if (!currentUser) {
    return <LoginForm onLogin={login} onRegister={register} />;
  }

  // Main chat interface
  return (
    <div style={{
      height: '100vh',
      background: '#f7fafc',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <ChatHeader username={currentUser.username} onLogout={handleLogout} />

      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: '0',
        overflow: 'hidden',
        minHeight: 0
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          background: 'white',
          overflow: 'hidden'
        }}>
          <ChatMessages
            messages={messages}
            currentUsername={currentUser.username}
          />
          <ChatInput
            onSendMessage={handleSendMessage}
            onStartRecording={startRecording}
            onStopRecording={stopRecording}
            isRecording={isRecording}
            isConnected={isConnected}
          />
        </div>

        <UsersSidebar connectedUsers={connectedUsers} />
      </div>
    </div>
  );
}

export default App;