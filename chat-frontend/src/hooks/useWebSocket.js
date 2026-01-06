import { useState, useEffect, useCallback } from 'react';
import { WS_BASE_URL, WS_ENDPOINTS } from '../constants/config';
import { getCookie } from '../utils/cookieUtils';

export const useWebSocket = (currentUser, onMessageReceived) => {
  const [stompClient, setStompClient] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (currentUser && window.SockJS && window.Stomp) {
      connectWebSocket();
    }

    return () => {
      if (stompClient && stompClient.connected) {
        stompClient.disconnect();
      }
    };
  }, [currentUser]);

  const connectWebSocket = () => {
    const socket = new window.SockJS(WS_BASE_URL);
    const client = window.Stomp.over(socket);
    
    client.debug = (str) => {
      if (!str.includes('>>> PING') && !str.includes('<<< PONG')) {
        console.log(str);
      }
    };

    const token = getCookie('accessToken');
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

    client.connect(headers, () => {
      console.log('Connected to WebSocket');
      setIsConnected(true);
      
      client.subscribe(WS_ENDPOINTS.PUBLIC_TOPIC, (message) => {
        try {
          const receivedMessage = JSON.parse(message.body);
          onMessageReceived(receivedMessage);
        } catch (e) {
          console.error('Error parsing message:', e);
        }
      });
      
      client.send(WS_ENDPOINTS.ADD_USER, {}, JSON.stringify({
        sender: currentUser.username,
        type: 'JOIN'
      }));
    }, (error) => {
      console.error('WebSocket connection error:', error);
      setIsConnected(false);
    });
    
    setStompClient(client);
  };

  const sendMessage = useCallback((message) => {
    if (stompClient && stompClient.connected) {
      stompClient.send(WS_ENDPOINTS.SEND_MESSAGE, {}, JSON.stringify(message));
    }
  }, [stompClient]);

  const sendUserEvent = useCallback((type) => {
    if (stompClient && stompClient.connected && currentUser) {
      stompClient.send(WS_ENDPOINTS.ADD_USER, {}, JSON.stringify({
        sender: currentUser.username,
        type: type
      }));
    }
  }, [stompClient, currentUser]);

  return {
    stompClient,
    isConnected,
    sendMessage,
    sendUserEvent,
  };
};