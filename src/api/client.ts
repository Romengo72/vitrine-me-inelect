// src/api/client.ts
import axios from 'axios';

const baseURL = import.meta.env.PROD 
  ? 'https://me-inelect-ecommerce-api-v2.onrender.com' 
  : ''; // Vide en local pour laisser Vite faire le proxy

export const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, 
  timeout: 60000, 
});

// ⭐ L'intercepteur ajoute AUTOMATIQUEMENT le token s'il existe
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});