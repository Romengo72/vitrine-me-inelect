import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom'; // BrowserRouter retiré
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { CartProvider, useCart } from '@/context/CartContext';
import Accueil from './pages/Accueil';
import PanierPage from './pages/Panier';
import Login from './pages/Login';
import Register from './pages/Register';
import { Button } from '@/components/ui/button';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function Navbar() {
  const { user, logout } = useAuth();
  const { nombreArticles } = useCart();

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center flex-wrap gap-2">
        <Link to="/" className="text-2xl font-bold hover:text-slate-300 transition">
          🛍️ Ma Boutique
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-slate-300 transition">Accueil</Link>
          <Link to="/panier" className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg hover:bg-slate-600 transition relative">
            🛒 Panier
            {nombreArticles > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center absolute -top-2 -right-2">
                {nombreArticles}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <span className="text-green-400">👋 {user.username}</span>
              <Button variant="destructive" size="sm" onClick={logout}>
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="secondary" size="sm">Connexion</Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="sm" className="border-white text-white hover:bg-white/20">
                  Inscription
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  const { user } = useAuth();
  const { chargerPanier } = useCart();

  useEffect(() => {
    if (user) chargerPanier();
  }, [user, chargerPanier]);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/panier" element={<PrivateRoute><PanierPage /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}