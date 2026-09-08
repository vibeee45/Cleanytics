import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://cleanytics-1.onrender.com/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  const detail = error?.response?.data?.detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(', ');
  return detail || error?.message || fallback;
};

// Automatically inject JWT token into requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('cleanytics_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.data.access_token) {
      localStorage.setItem('cleanytics_token', response.data.access_token);
    }
    if (response.data.refresh_token) {
      localStorage.setItem('cleanytics_refresh_token', response.data.refresh_token);
    }
    return response.data;
  },

  register: async (email, password, fullName) => {
    const response = await apiClient.post('/auth/register', {
      email,
      password,
      full_name: fullName
    });
    return response.data;
  },

  getMe: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },

  updateMe: async (profile) => {
    const response = await apiClient.put('/users/me', profile);
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('cleanytics_token');
    localStorage.removeItem('cleanytics_refresh_token');
  }
};

export const datasetsApi = {
  upload: async (file, datasetName) => {
    const formData = new FormData();
    formData.append('file', file);
    if (datasetName) formData.append('name', datasetName);

    const response = await apiClient.post('/datasets/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  list: async () => {
    const response = await apiClient.get('/datasets/');
    return response.data;
  },

  clean: async (datasetId, config = {}) => {
    const response = await apiClient.post(`/datasets/${datasetId}/clean`, config);
    return response.data;
  },

  getDownloadUrl: (datasetId) => {
    return `${API_BASE_URL}/datasets/${datasetId}/download`;
  }
};

export const analyticsApi = {
  getDashboard: async () => {
    const response = await apiClient.get('/analytics/dashboard');
    return response.data;
  }
};

export const feedbackApi = {
  create: async (rating, message) => {
    const response = await apiClient.post('/feedback', { rating, message });
    return response.data;
  },

  list: async () => {
    const response = await apiClient.get('/feedback');
    return response.data;
  },
};
