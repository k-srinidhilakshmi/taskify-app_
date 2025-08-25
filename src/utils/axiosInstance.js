import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000', // your backend URL
  // Do NOT add default params here
  // params: { status: '', priority: '' }  <-- DON'T DO THIS
});

// Optional: add Authorization header if token is present
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('token'); // or wherever you store token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;

