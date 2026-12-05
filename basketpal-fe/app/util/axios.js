import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL
    ?? (process.env.NODE_ENV === "production"
        ? "https://basketpal-be.onrender.com"
        : "http://localhost:8001");

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
