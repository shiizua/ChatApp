export const API_BASE_URL = 'http://localhost:8080/api';
export const WS_BASE_URL = 'http://localhost:8080/ws';

export const API_ENDPOINTS = {
  REGISTER: '/users/register',
  LOGIN: '/users/login',
  LOGOUT: '/users/logout',
  REFRESH: '/users/refresh',
  ME: '/users/me',
  CONNECTED_USERS: '/users/connected',
  RECENT_MESSAGES: '/messages/recent',
  UPLOAD_AUDIO: '/files/upload/audio',
};

export const WS_ENDPOINTS = {
  SEND_MESSAGE: '/app/chat.sendMessage',
  ADD_USER: '/app/chat.addUser',
  PUBLIC_TOPIC: '/topic/public',
};

export const TOKEN_REFRESH_INTERVAL = 14 * 60 * 1000; // 14 minutes

export const SOCKJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/sockjs-client/1.5.1/sockjs.min.js';
export const STOMP_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/stomp.js/2.3.3/stomp.min.js';