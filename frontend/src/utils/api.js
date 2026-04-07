import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Users
export const userAPI = {
  getMe: () => api.get('/users/me'),
  updateMe: (data) => api.put('/users/me', data),
  getById: (id) => api.get(`/users/${id}`),
};

// Providers
export const providerAPI = {
  getAll: () => api.get('/providers'),
  getAvailable: () => api.get('/providers/available'),
  getByCategory: (cat) => api.get(`/providers/category/${cat}`),
  getNearby: (lat, lng, category) => api.get('/providers/nearby', { params: { lat, lng, category } }),
  getById: (id) => api.get(`/providers/${id}`),
  getMe: () => api.get('/providers/me'),
  register: (data) => api.post('/providers/register', data),
  update: (data) => api.put('/providers/me', data),
};

// Bookings
export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getMy: () => api.get('/bookings/my'),
  getProviderBookings: () => api.get('/bookings/provider'),
  getById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
  cancel: (id) => api.delete(`/bookings/${id}`),
};

// Marketplace
export const marketplaceAPI = {
  getAll: () => api.get('/marketplace'),
  search: (keyword) => api.get('/marketplace/search', { params: { keyword } }),
  getMy: () => api.get('/marketplace/my'),
  getById: (id) => api.get(`/marketplace/${id}`),
  create: (data) => api.post('/marketplace', data),
  markSold: (id) => api.put(`/marketplace/${id}/mark-sold`),
  delete: (id) => api.delete(`/marketplace/${id}`),
};

// Emergency
export const emergencyAPI = {
  getOpen: () => api.get('/emergency'),
  getMy: () => api.get('/emergency/my'),
  create: (data) => api.post('/emergency', data),
  respond: (id) => api.put(`/emergency/${id}/respond`),
  fulfill: (id) => api.put(`/emergency/${id}/fulfill`),
};

// Chat
export const chatAPI = {
  getConversation: (partnerId) => api.get(`/chat/conversation/${partnerId}`),
  send: (data) => api.post('/chat/send', data),
  getPartners: () => api.get('/chat/partners'),
};

// Reviews
export const reviewAPI = {
  getProviderReviews: (providerId) => api.get(`/reviews/provider/${providerId}`),
  create: (data) => api.post('/reviews', data),
};

// Admin
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  deactivateUser: (id) => api.put(`/admin/users/${id}/deactivate`),
  getBookings: () => api.get('/admin/bookings'),
  removeItem: (id) => api.delete(`/admin/marketplace/${id}`),
};
