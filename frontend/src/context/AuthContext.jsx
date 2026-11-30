import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('civix_user');
    const token = localStorage.getItem('civix_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('civix_token', data.token);
      localStorage.setItem('civix_user', JSON.stringify(data.user));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      if (!err.response) {
        const isAdmin = email.toLowerCase().includes('admin');
        const demoUser = {
          id: isAdmin ? 'admin-1' : 'user-1',
          name: isAdmin ? 'Civic Admin' : email.split('@')[0],
          email,
          role: isAdmin ? 'ADMIN' : 'CITIZEN',
        };
        localStorage.setItem('civix_token', 'demo-jwt-token');
        localStorage.setItem('civix_user', JSON.stringify(demoUser));
        setUser(demoUser);
        return { success: true, demo: true };
      }
      return {
        success: false,
        message: err.response?.data?.message || 'Invalid credentials',
      };
    }
  };

  const register = async (userData) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      localStorage.setItem('civix_token', data.token);
      localStorage.setItem('civix_user', JSON.stringify(data.user));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      if (!err.response) {
        const demoUser = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          role: 'CITIZEN',
        };
        localStorage.setItem('civix_token', 'demo-jwt-token');
        localStorage.setItem('civix_user', JSON.stringify(demoUser));
        setUser(demoUser);
        return { success: true, demo: true };
      }
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('civix_token');
    localStorage.removeItem('civix_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);