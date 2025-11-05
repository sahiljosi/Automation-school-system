import { createContext, useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        if (response.status === 401) {
          localStorage.removeItem('token');
        }
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      let data;
      try {
        data = await response.json();
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        toast.error('Invalid response from server');
        return { success: false, error: 'Invalid response from server' };
      }

      if (response.ok) {
        if (data.token && data.user) {
          localStorage.setItem('token', data.token);
          setUser(data.user);
          toast.success('Login successful!');
          return { success: true };
        } else {
          toast.error('Invalid response data');
          return { success: false, error: 'Invalid response data' };
        }
      } else {
        // Show specific error message from backend
        const errorMessage = data.message || data.error || 'Login failed';
        toast.error(errorMessage);
        console.error('Login failed:', errorMessage, 'Status:', response.status);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      console.error('Login network error:', error);
      toast.error('Network error. Please check if backend is running on port 5000.');
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

