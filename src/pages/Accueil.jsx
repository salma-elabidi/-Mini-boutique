
import { Link } from 'react-router-dom';
import produits from '../data/produits';
import ProductCard from '../components/ProductCard';

function Accueil() {
  const categories = [
    {
      nom: "Femme",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
      lien: "/produits?categorie=Femme"
    },
    {
      nom: "Homme",
      image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
      lien: "/produits?categorie=Homme"
    },
    {
      nom: "Électronique",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
      lien: "/produits?categorie=Électronique"
    }
  ];

  const nouveautes = produits.slice(0, 4);
  const selection = [produits[4], produits[8], produits[10], produits[2]];

  return (
    <div className="home-page">

      {/* HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-content">
          <span>COLLECTION 2026</span>
          <h1>
            Découvrez votre
            <br />
            nouveau style
          </h1>
          <p>
            Mode, accessoires et technologie.
            Tout ce que vous aimez au même endroit.
          </p>
          <Link to="/produits" className="hero-button">
            ACHETER MAINTENANT
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="home-categories">
        <div className="section-heading">
          <h2>Explorez nos catégories</h2>
          <p>Découvrez nos différentes collections</p>
        </div>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={cat.lien}
              className="category-card"
              key={cat.nom}
            >
              <img src={cat.image} alt={cat.nom} />
              <div className="category-overlay">
                <h3>{cat.nom}</h3>
                <span>Découvrir →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NOUVEAUTES */}
      <section className="home-products">
        <div className="section-heading">
          <h2>Nouveautés</h2>
          <p>Découvrez nos derniers produits</p>
        </div>

        <div className="products-container">
          {nouveautes.map((produit) => (
            <ProductCard
              key={produit.id}
              produit={produit}
            />
          ))}
        </div>
      </section>

      {/* SELECTION */}
      <section className="home-products">
        <div className="section-heading">
          <h2>Notre sélection</h2>
          <p>Une sélection de produits à découvrir</p>
        </div>

        <div className="products-container">
          {selection.map((produit) => (
            <ProductCard
              key={produit.id}
              produit={produit}
            />
          ))}
        </div>
      </section>

      {/* VOIR TOUT */}
      <div className="text-center my-5">
        <Link to="/produits" className="promotion-button">
          Voir tous les produits
        </Link>
      </div>

      {/* PROMOTION */}
      <section className="promotion-section">
        <h2>Votre shopping, notre passion !</h2>
        <p>
          Découvrez nos nouveautés et trouvez vos produits préférés.
        </p>
        <Link to="/produits" className="promotion-button">
          Découvrir la boutique
        </Link>
      </section>

    </div>
  );
}

export default Accueil;
