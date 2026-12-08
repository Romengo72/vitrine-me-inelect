import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card'; // Suppression des imports inutilisés

export default function PanierPage() {
  const { articles, total, modifierQuantite, supprimerArticle } = useCart();

  if (articles.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-3xl font-bold mb-6">🛒 Mon Panier</h1>
        <p className="text-gray-500">Votre panier est vide.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🛒 Mon Panier</h1>
      {articles.map((item) => (
        <Card key={item.id} className="mb-4 shadow-md">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <img
                src={item.produit.image}
                alt={item.produit.nom}
                className="w-16 h-16 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold">{item.produit.nom}</h3>
                <p className="text-sm text-gray-600">
                  {item.produit.prix} € x {item.quantite}
                </p>
                <p className="text-sm font-bold">{item.total_article} €</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => modifierQuantite(item.id, item.quantite - 1)}
              >
                -
              </Button>
              <span className="w-8 text-center">{item.quantite}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => modifierQuantite(item.id, item.quantite + 1)}
              >
                +
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => supprimerArticle(item.id)}
              >
                🗑️
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
      <div className="text-right text-2xl font-bold border-t pt-4">
        Total : {total} €
      </div>
    </div>
  );
}