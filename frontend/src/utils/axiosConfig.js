import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// ✅ Request interceptor: attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor: handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token available');

        // ✅ Attempt refresh
        const res = await axios.post('http://localhost:5000/api/auth/refresh', { refreshToken });
        const newToken = res.data.token;
        localStorage.setItem('token', newToken);

        // ✅ Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // ✅ If refresh fails → clear storage and redirect to session-expired
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('refreshToken');
        window.location.href = '/session-expired';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
