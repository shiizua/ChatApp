import { API_BASE_URL, API_ENDPOINTS } from '../constants/config';

const fetchWithCredentials = (url, options = {}) => {
  return fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
};

export const authApi = {
  register: async (username, password) => {
    const response = await fetchWithCredentials(`${API_BASE_URL}${API_ENDPOINTS.REGISTER}`, {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Registration failed');
    }
    
    return response.json();
  },

  login: async (username, password) => {
    const response = await fetchWithCredentials(`${API_BASE_URL}${API_ENDPOINTS.LOGIN}`, {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Login failed');
    }
    
    return response.json();
  },

  logout: async () => {
    const response = await fetchWithCredentials(`${API_BASE_URL}${API_ENDPOINTS.LOGOUT}`, {
      method: 'POST',
    });
    
    if (!response.ok) {
      throw new Error('Logout failed');
    }
  },

  refreshToken: async () => {
    const response = await fetchWithCredentials(`${API_BASE_URL}${API_ENDPOINTS.REFRESH}`, {
      method: 'POST',
    });
    
    if (!response.ok) {
      throw new Error('Token refresh failed');
    }
  },

  getCurrentUser: async () => {
    const response = await fetchWithCredentials(`${API_BASE_URL}${API_ENDPOINTS.ME}`);
    
    if (!response.ok) {
      return null;
    }
    
    return response.json();
  },
};