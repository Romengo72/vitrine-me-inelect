// src/context/CartContext.tsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { apiClient } from '@/api/client'; // ⭐ Import de apiClient

interface ArticlePanier {
  id: number;
  produit: any;
  quantite: number;
  total_article: number;
}

interface CartContextType {
  articles: ArticlePanier[];
  nombreArticles: number;
  total: number;
  ajouterAuPanier: (produitId: number) => Promise<void>;
  modifierQuantite: (articleId: number, quantite: number) => Promise<void>;
  supprimerArticle: (articleId: number) => Promise<void>;
  chargerPanier: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<ArticlePanier[]>([]);
  const [nombreArticles, setNombreArticles] = useState(0);
  const [total, setTotal] = useState(0);

  const chargerPanier = useCallback(async () => {
    try {
      // ✅ Utilisation de apiClient
      const res = await apiClient.get('/panier/api/');
      const data = res.data;
      setArticles(data.articles || []);
      setNombreArticles(data.nombre_articles || 0);
      setTotal(data.total || 0);
      if (data.panier_id) {
        localStorage.setItem('panier_id', data.panier_id.toString());
      }
    } catch (err) {
      console.error("Erreur de chargement du panier", err);
    }
  }, []);

  const ajouterAuPanier = async (produitId: number) => {
    try {
      const panierId = localStorage.getItem('panier_id');
      // ✅ Utilisation de apiClient
      await apiClient.post('/panier/api/ajouter/', {
        produit_id: produitId,
        quantite: 1,
        panier_id: panierId ? parseInt(panierId) : undefined,
      });
      await chargerPanier();
    } catch (err) {
      console.error("Erreur lors de l'ajout", err);
    }
  };

  const modifierQuantite = async (articleId: number, quantite: number) => {
    try {
      // ✅ Utilisation de apiClient
      await apiClient.put(`/panier/api/modifier/${articleId}/`, { quantite });
      await chargerPanier();
    } catch (err) {
      console.error("Erreur lors de la modification", err);
    }
  };

  const supprimerArticle = async (articleId: number) => {
    try {
      // ✅ Utilisation de apiClient
      await apiClient.delete(`/panier/api/supprimer/${articleId}/`);
      await chargerPanier();
    } catch (err) {
      console.error("Erreur lors de la suppression", err);
    }
  };

  useEffect(() => {
    chargerPanier();
  }, [chargerPanier]);

  return (
    <CartContext.Provider value={{ articles, nombreArticles, total, ajouterAuPanier, modifierQuantite, supprimerArticle, chargerPanier }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart doit être utilisé à l'intérieur d'un CartProvider");
  }
  return context;
}