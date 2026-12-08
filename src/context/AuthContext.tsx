import { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import axios from 'axios';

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

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Token ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      axios.get('/api/auth/user/')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('access_token');
          setToken(null);
        });
    }
  }, [token]);

  const login = async (username: string, password: string) => {
    try {
      const response = await axios.post('/api/auth/login/', { username, password });
      const tokenValue = response.data.access || response.data.access_token || response.data.key;
      localStorage.setItem('access_token', tokenValue);
      setToken(tokenValue);
      axios.defaults.headers.common['Authorization'] = `Token ${tokenValue}`;

      const userResponse = await axios.get('/api/auth/user/');
      setUser(userResponse.data);

      const panierId = localStorage.getItem('panier_id');
      if (panierId) {
        try {
          await axios.post('/panier/api/fusion/', { panier_id: parseInt(panierId) });
          localStorage.removeItem('panier_id');
        } catch (err) {
          console.warn("Fusion échouée", err);
        }
      }
    } catch (error) {
      console.error("Échec de la connexion", error);
      throw error;
    }
  };

  const register = async (username: string, email: string, password1: string, password2: string) => {
    try {
      await axios.post('/api/auth/registration/', { username, email, password1, password2 });
    } catch (error) {
      console.error("Échec de l'inscription", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await axios.post('/api/auth/logout/');
    } catch (error) {
      console.warn("Erreur lors de la déconnexion", error);
    } finally {
      localStorage.removeItem('access_token');
      setToken(null);
      setUser(null);
      delete axios.defaults.headers.common['Authorization'];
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