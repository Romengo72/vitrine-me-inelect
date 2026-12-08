// src/pages/Accueil.tsx
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { apiClient } from '@/api/client'; // ⭐ IMPORT AJOUTÉ

interface Produit {
  id: number;
  nom: string;
  prix: string;
  description: string;
  image: string | null;
}

export default function Accueil() {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const { ajouterAuPanier } = useCart();

  useEffect(() => {
    const fetchProduits = async () => {
      try {
        // ⭐ UTILISATION DE APICLIENT AU LIEU DE FETCH
        const response = await apiClient.get('/api/produits/');
        const articles = response.data.articles || response.data;
        const dataArray = Array.isArray(articles) ? articles : [articles];
        setProduits(dataArray);
      } catch (err: any) {
        console.error("Erreur de chargement :", err);
        setErreur(err.message || "Erreur de connexion au serveur.");
      } finally {
        setChargement(false);
      }
    };

    fetchProduits();
  }, []);

  if (chargement) {
    return <div className="text-center p-10 text-xl">⏳ Chargement de la boutique...</div>;
  }

  if (erreur) {
    return <div className="text-center p-10 text-xl text-red-500">❌ Erreur : {erreur}</div>;
  }

  if (produits.length === 0) {
    return <div className="text-center p-10 text-xl">🛒 Aucun produit trouvé.</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">🛍️ Ma Boutique</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {produits.map((produit) => (
          <Card key={produit.id} className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            {produit.image && (
              <div className="w-full h-48 overflow-hidden bg-gray-100">
                <img 
                  src={produit.image} 
                  alt={produit.nom} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle>{produit.nom}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{produit.description || "Aucune description"}</p>
              <p className="text-2xl font-bold text-green-600">{produit.prix} €</p>
              <Button 
                className="w-full mt-4" 
                onClick={() => ajouterAuPanier(produit.id)}
              >
                Ajouter au panier
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}