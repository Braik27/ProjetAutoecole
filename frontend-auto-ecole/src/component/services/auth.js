import api from './api';

export const authAPI = {
  login: (email, password) => {
    return api.post('/auth/login', { email, password })
      .then(response => response.data);
  },

  register: (userData) => {
    return api.post('/auth/register', userData)
      .then(response => response.data);
  },

  verifyToken: (token) => {
    return api.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(response => response.data);
  }
};