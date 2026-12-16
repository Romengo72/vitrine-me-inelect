// src/context/AuthContext.tsx
import { createContext, useState, useContext, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { apiClient } from '@/api/client';

interface User {
  pk: number;        // ⭐ pk au lieu de id (format dj_rest_auth)
  username: string;
  email: string;
  is_staff?: boolean;
  is_superuser?: boolean;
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
  
  // ⭐ Verrou pour éviter le double fetch pendant le login
  const isLoggingIn = useRef(false);

  useEffect(() => {
    if (isLoggingIn.current) return;

    if (token) {
      apiClient.get('/api/auth/user/')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('access_token');
          setToken(null);
          setUser(null);
        });
    } else {
      setUser(null);
    }
  }, [token]);

  const login = async (username: string, password: string) => {
    isLoggingIn.current = true;
    try {
      const response = await apiClient.post('/api/auth/login/', { username, password });
      const tokenValue = response.data.key || response.data.access || response.data.access_token;
      
      localStorage.setItem('access_token', tokenValue);

      // Récupérer l'utilisateur AVANT de mettre à jour le token
      const userResponse = await apiClient.get('/api/auth/user/', {
        headers: { Authorization: `Token ${tokenValue}` },
      });
      setUser(userResponse.data);
      setToken(tokenValue);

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
    } finally {
      isLoggingIn.current = false;
    }
  };

  const register = async (username: string, email: string, password1: string, password2: string) => {
    await apiClient.post('/api/auth/registration/', { username, email, password1, password2 });
  };

  const logout = async () => {
    try {
      await apiClient.post('/api/auth/logout/');
    } catch (error) {
      console.warn("Erreur lors de la déconnexion", error);
    } finally {
      localStorage.removeItem('access_token');
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  return context;
}