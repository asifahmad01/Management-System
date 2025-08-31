// frontEnd/src/api/client.js
import axios from 'axios';

const API = axios.create({
  baseURL: `https://code-sandbox-api.myanatomy.in/capstone/68a6f6d2c120a72d18f7edd3`,
  timeout: 10000,
  // withCredentials: true,
});

API.interceptors.request.use(cfg => {
  try {
    const token = localStorage.getItem('token');
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
  } catch {}
  return cfg;
});

export default API;
