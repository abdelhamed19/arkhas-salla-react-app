import axios from 'axios';

// Change this to your Laravel server IP when testing on a real device
// For Android emulator: http://10.0.2.2:8000
// For iOS simulator: http://127.0.0.1:8000
// For real device: http://YOUR_MACHINE_LOCAL_IP:8000
const BASE_URL = 'http://127.0.0.1:8000/api/v1';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor — add auth token when we add login later
client.interceptors.request.use(
  (config) => {
    // const token = useAuthStore.getState().token;
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor — normalize errors
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      console.warn('Rate limited — slow down requests');
    }
    return Promise.reject(error);
  },
);

export default client;