// src/components/ProductList.tsx
import { useEffect, useState } from 'react';
import { apiClient } from '../api/client';

// Types basés sur le sérialiseur par défaut de Django
interface Produit {
  model: string;
  pk: number;
  fields: {
    nom: string;
    prix: number;
    description: string;
  };
}

export default function ProductList() {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduits = async () => {
      try {
        // Appel à l'API
        const response = await apiClient.get('/api/produits/');
        setProduits(response.data);
      } catch (err: any) {
        console.error("Erreur lors de la récupération:", err);
        setError("Impossible de charger les produits. Vérifiez la console.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduits();
  }, []);

  if (loading) return <div className="text-center p-4">Chargement des produits...</div>;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Nos Produits</h2>
      {produits.length === 0 ? (
        <p className="text-gray-500">Aucun produit disponible pour le moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {produits.map((produit) => (
            <div key={produit.pk} className="border p-4 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg">{produit.fields.nom}</h3>
              <p className="text-gray-700">{produit.fields.prix} €</p>
              <p className="text-sm text-gray-500 mt-2">{produit.fields.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}