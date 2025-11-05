// API utility functions for consistent error handling

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text || 'An error occurred' };
      }
    }

    if (!response.ok) {
      throw {
        status: response.status,
        message: data.message || `HTTP error! status: ${response.status}`,
        data
      };
    }

    return { data, response };
  } catch (error) {
    if (error.status) {
      throw error;
    }
    throw {
      status: 0,
      message: error.message || 'Network error. Please check your connection.',
      error
    };
  }
};

// Helper functions for common HTTP methods
export const apiGet = (endpoint, options = {}) => 
  apiRequest(endpoint, { ...options, method: 'GET' });

export const apiPost = (endpoint, body, options = {}) => 
  apiRequest(endpoint, {
    ...options,
    method: 'POST',
    body: JSON.stringify(body),
  });

export const apiPut = (endpoint, body, options = {}) => 
  apiRequest(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(body),
  });

export const apiDelete = (endpoint, options = {}) => 
  apiRequest(endpoint, { ...options, method: 'DELETE' });

