
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Navbar() {
  const { state } = useContext(CartContext);

  const nombreProduits = state.panier.reduce(
    (total, p) => total + p.quantite,
    0
  );

  const nombreFavoris = state.favoris.length;

  return (
    <>
      <div className="top-bar">
        Livraison disponible partout au Maroc
      </div>

      <nav className="navbar">
        <Link to="/" className="logo">
          MINISHOP
        </Link>

        <div className="nav-links">
          <Link to="/">Accueil</Link>
          <Link to="/produits?categorie=Femme">Femme</Link>
          <Link to="/produits?categorie=Homme">Homme</Link>
          <Link to="/produits?categorie=Électronique">
            Électronique
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/produits" title="Rechercher">
            ⌕
          </Link>

          <Link to="/favoris" title="Mes favoris">
            ♡ <span>{nombreFavoris}</span>
          </Link>

          <Link to="/panier" className="cart-link">
            🛒 <span>{nombreProduits}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
