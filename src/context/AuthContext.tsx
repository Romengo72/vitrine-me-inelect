// src/context/AuthContext.tsx
import { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import { apiClient } from '@/api/client'; // ⭐ Import de apiClient

interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password1: string, password2: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('access_token'));
  const [user, setUser] = useState<User | null>(null);

  // On vérifie si l'utilisateur est toujours valide au chargement
  useEffect(() => {
    if (token) {
      apiClient.get('/api/auth/user/')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('access_token');
          setToken(null);
          setUser(null);
        });
    }
  }, [token]);

  const login = async (username: string, password: string) => {
    try {
      // ✅ Utilisation de apiClient
      const response = await apiClient.post('/api/auth/login/', { username, password });
      const tokenValue = response.data.access || response.data.access_token || response.data.key;
      
      localStorage.setItem('access_token', tokenValue);
      setToken(tokenValue);

      const userResponse = await apiClient.get('/api/auth/user/');
      setUser(userResponse.data);

      // Fusion du panier anonyme si existant
      const panierId = localStorage.getItem('panier_id');
      if (panierId) {
        try {
          await apiClient.post('/panier/api/fusion/', { panier_id: parseInt(panierId) });
          localStorage.removeItem('panier_id');
        } catch (err) {
          console.warn("Fusion du panier échouée", err);
        }
      }
    } catch (error) {
      console.error("Échec de la connexion", error);
      throw error;
    }
  };

  const register = async (username: string, email: string, password1: string, password2: string) => {
    try {
      // ✅ Utilisation de apiClient
      await apiClient.post('/api/auth/registration/', { username, email, password1, password2 });
    } catch (error) {
      console.error("Échec de l'inscription", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // ✅ Utilisation de apiClient
      await apiClient.post('/api/auth/logout/');
    } catch (error) {
      console.warn("Erreur lors de la déconnexion", error);
    } finally {
      localStorage.removeItem('access_token');
      setToken(null);
      setUser(null);
    }
  };

  const value = { user, token, login, register, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  }
  return context;
}