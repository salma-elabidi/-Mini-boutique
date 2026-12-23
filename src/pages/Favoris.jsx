
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

function Favoris() {
  const { state } = useContext(CartContext);
  const favoris = state.favoris;

  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center mb-3">Mes Favoris ♡</h1>

      <p className="text-center text-muted mb-5">
        Retrouvez ici vos produits préférés.
      </p>

      {favoris.length === 0 ? (
        <div className="empty-favorites">
          <h3>Votre liste est vide ♡</h3>
          <p>Ajoutez des produits à vos favoris pour les retrouver ici.</p>
        </div>
      ) : (
        <>
          <h5 className="mb-4">
            {favoris.length} produit(s) dans vos favoris
          </h5>

          <div className="products-container">
            {favoris.map(produit => (
              <ProductCard
                key={produit.id}
                produit={produit}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Favoris;

