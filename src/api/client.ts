// src/api/client.ts
import axios from 'axios';

const baseURL = import.meta.env.PROD 
  ? 'https://api-shop.me-inelect-online.cm' 
  : '';

export const apiClient = axios.create({
  baseURL: baseURL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
  timeout: 60000,
});

apiClient.interceptors.request.use((config) => {
  const url = config.url || '';
  
  // ⭐ CRITIQUE : ne PAS ajouter de token sur les routes d'auth
  const isAuthRoute = 
    url.includes('/api/auth/login/') || 
    url.includes('/api/auth/registration/') ||
    url.includes('/api/auth/logout/');

  if (!isAuthRoute) {
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Token ${token}`;
    }
  }
  return config;
});