import { useState, useEffect, useRef } from 'react';
import { authApi } from '../api/authApi';
import { TOKEN_REFRESH_INTERVAL } from '../constants/config';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const tokenRefreshInterval = useRef(null);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (currentUser) {
      setupTokenRefresh();
    } else {
      clearTokenRefresh();
    }

    return () => clearTokenRefresh();
  }, [currentUser]);

  const checkAuth = async () => {
    try {
      const userData = await authApi.getCurrentUser();
      if (userData) {
        setCurrentUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setupTokenRefresh = () => {
    tokenRefreshInterval.current = setInterval(async () => {
      try {
        await authApi.refreshToken();
        console.log('Token refreshed');
      } catch (error) {
        console.error('Token refresh failed:', error);
      }
    }, TOKEN_REFRESH_INTERVAL);
  };

  const clearTokenRefresh = () => {
    if (tokenRefreshInterval.current) {
      clearInterval(tokenRefreshInterval.current);
      tokenRefreshInterval.current = null;
    }
  };

  const login = async (username, password) => {
    const data = await authApi.login(username, password);
    setCurrentUser(data.user);
    return data;
  };

  const register = async (username, password) => {
    const data = await authApi.register(username, password);
    setCurrentUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setCurrentUser(null);
    }
  };

  return {
    currentUser,
    isLoading,
    login,
    register,
    logout,
  };
};