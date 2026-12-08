// src/api/client.ts
import axios from 'axios';

// On utilise l'URL de Render en production, et le proxy local en développement
const baseURL = import.meta.env.PROD 
  ? 'https://me-inelect-ecommerce-api-v2.onrender.com' 
  : 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important pour les sessions/panier
});

// Optionnel : Intercepteur pour ajouter le Token si l'utilisateur est connecté
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token && config.headers) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});