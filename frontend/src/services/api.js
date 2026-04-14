import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
};

// Bot APIs
export const botAPI = {
  getAll: () => api.get('/bots'),
  getById: (id) => api.get(`/bots/${id}`),
  getTrialBot: () => api.get('/bots/trial/free'),
};

// Order APIs
export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my-orders'),
  getById: (id) => api.get(`/orders/${id}`),
  processPayment: (orderId, paymentData) => api.post(`/orders/${orderId}/payment`, paymentData),
};

// Paystack APIs
export const paystackAPI = {
  initialize: (data) => api.post('/paystack/initialize', data),
  verify: (reference) => api.get(`/paystack/verify/${reference}`),
  verifyWebhook: (data) => api.post('/paystack/webhook', data),
};

// Trial APIs
export const trialAPI = {
  activate: () => api.post('/trial/activate'),
  getStatus: () => api.get('/trial/status'),
  download: () => api.get('/trial/download', { responseType: 'blob' }),
};

// Admin APIs
export const adminAPI = {
  // Bots
  createBot: (data) => api.post('/admin/bots', data),
  updateBot: (id, data) => api.put(`/admin/bots/${id}`, data),
  deleteBot: (id) => api.delete(`/admin/bots/${id}`),
  
  // Orders
  getAllOrders: () => api.get('/admin/orders'),
  updateOrderStatus: (id, status) => api.patch(`/admin/orders/${id}/status`, { status }),
  
  // Users
  getAllUsers: () => api.get('/admin/users'),
  updateUserRole: (id, role) => api.patch(`/admin/users/${id}/role`, { role }),
  
  // Stats
  getStats: () => api.get('/admin/stats'),
};

// Cart management (local storage)
export const cartAPI = {
  get: () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  },
  
  add: (bot) => {
    const cart = cartAPI.get();
    const exists = cart.find(item => item._id === bot._id);
    if (!exists) {
      cart.push(bot);
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    return cart;
  },
  
  remove: (botId) => {
    const cart = cartAPI.get().filter(item => item._id !== botId);
    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
  },
  
  clear: () => {
    localStorage.removeItem('cart');
    return [];
  },
  
  getTotal: () => {
    const cart = cartAPI.get();
    return cart.reduce((total, item) => total + item.price, 0);
  },
};

export default api;