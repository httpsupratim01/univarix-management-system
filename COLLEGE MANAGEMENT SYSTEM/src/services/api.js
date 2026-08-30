import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (credentials) => api.post('/auth/login/', credentials);
export const getDashboard = () => api.get('/dashboard/');
export const endpoint = (module) => `/${module}/`;

export const listRecords = (module, params = {}) => api.get(endpoint(module), { params });
export const createRecord = (module, payload) => api.post(endpoint(module), payload);
export const updateRecord = (module, id, payload) => api.put(endpoint(module), payload, { params: { id } });
export const deleteRecord = (module, id) => api.delete(endpoint(module), { params: { id } });
export const getReport = (name) => api.get(`/reports/${name}/`);

export default api;
