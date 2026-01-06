import { API_BASE_URL, API_ENDPOINTS } from '../constants/config';

export const userApi = {
  getConnectedUsers: async () => {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.CONNECTED_USERS}`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch connected users');
    }
    
    return response.json();
  },
};