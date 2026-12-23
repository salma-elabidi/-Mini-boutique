
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import produits from '../data/produits';
import ProductCard from '../components/ProductCard';

function Produits() {
  const [recherche, setRecherche] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const categorie = searchParams.get('categorie') || 'Tous';
  const sousCategorie = searchParams.get('sousCategorie') || 'Toutes';

  const categories = ['Tous', ...new Set(produits.map(p => p.categorie))];

  const sousCategories = [
    'Toutes',
    ...new Set(
      produits
        .filter(p => categorie === 'Tous' || p.categorie === categorie)
        .map(p => p.sousCategorie)
    )
  ];

  const produitsFiltres = produits.filter(produit => {
    const correspondNom = produit.nom
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const correspondCategorie =
      categorie === 'Tous' || produit.categorie === categorie;

    const correspondSousCategorie =
      sousCategorie === 'Toutes' ||
      produit.sousCategorie === sousCategorie;

    return correspondNom && correspondCategorie && correspondSousCategorie;
  });

  const changerCategorie = (valeur) => {
    setSearchParams(valeur === 'Tous' ? {} : { categorie: valeur });
  };

  const changerSousCategorie = (valeur) => {
    const params = {};

    if (categorie !== 'Tous') {
      params.categorie = categorie;
    }

    if (valeur !== 'Toutes') {
      params.sousCategorie = valeur;
    }

    setSearchParams(params);
  };

  return (
    <div className="shop-page">

      <div className="shop-heading">
        <span>MINISHOP COLLECTION</span>
        <h1>Notre Boutique</h1>
        <p>Découvrez notre collection de mode et technologie</p>
      </div>

      <div className="shop-filters">

        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={recherche}
          onChange={e => setRecherche(e.target.value)}
        />

        <select
          value={categorie}
          onChange={e => changerCategorie(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={sousCategorie}
          onChange={e => changerSousCategorie(e.target.value)}
        >
          {sousCategories.map(sousCat => (
            <option key={sousCat} value={sousCat}>
              {sousCat}
            </option>
          ))}
        </select>

      </div>

      <div className="shop-results">
        <h3>
          {produitsFiltres.length} produit(s) trouvé(s)
        </h3>

        {produitsFiltres.length === 0 ? (
          <div className="empty-results">
            <h3>Aucun produit trouvé</h3>
            <p>Essayez une autre recherche ou catégorie.</p>
          </div>
        ) : (
          <div className="products-container">
            {produitsFiltres.map(produit => (
              <ProductCard
                key={produit.id}
                produit={produit}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Produits;
