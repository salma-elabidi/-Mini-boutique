
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ produit }) {
  const { state, dispatch } = useContext(CartContext);

  const estFavori = state.favoris.some(
    p => p.id === produit.id
  );

  const ajouter = () => {
    dispatch({
      type: 'AJOUTER',
      payload: produit
    });
  };

  const toggleFavori = () => {
    dispatch({
      type: 'TOGGLE_FAVORI',
      payload: produit
    });
  };

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={produit.image} alt={produit.nom} />

        <button
          className={`favorite-btn ${estFavori ? 'active' : ''}`}
          onClick={toggleFavori}
          title="Ajouter aux favoris"
        >
          {estFavori ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-info">
        <h3>{produit.nom}</h3>
        <p>{produit.categorie}</p>
        <h4>{produit.prix} DH</h4>

        <Link
          to={`/details/${produit.id}`}
          className="btn-details"
        >
          Voir détails
        </Link>

        <button onClick={ajouter} className="btn btn-dark mt-2 w-100">
          Ajouter au panier
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
