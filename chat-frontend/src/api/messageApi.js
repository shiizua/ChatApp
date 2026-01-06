import { API_BASE_URL, API_ENDPOINTS } from '../constants/config';

export const messageApi = {
  getRecentMessages: async (limit = 100) => {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.RECENT_MESSAGES}?limit=${limit}`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch messages');
    }
    
    return response.json();
  },

  uploadAudio: async (audioBlob) => {
    const formData = new FormData();
    formData.append('file', audioBlob, 'audio.webm');
    
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.UPLOAD_AUDIO}`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Audio upload failed');
    }
    
    return response.json();
  },
};