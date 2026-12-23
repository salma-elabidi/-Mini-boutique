
import { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import produits from '../data/produits';
import { CartContext } from '../context/CartContext';

function Details() {
  const { id } = useParams();
  const { dispatch } = useContext(CartContext);

  const produit = produits.find(p => p.id === Number(id));

  const [quantite, setQuantite] = useState(1);
  const [couleur, setCouleur] = useState(
    produit?.couleurs?.[0] || ''
  );
  const [taille, setTaille] = useState('');
  const [imageIndex, setImageIndex] = useState(0);

  if (!produit) {
    return <h2 className="text-center mt-5">Produit introuvable</h2>;
  }

  const couleurs = produit.couleurs || [];
  const tailles = produit.tailles || [];
  const commentaires = produit.commentaires || [];

  // الصور الخاصة باللون المختار
  const imagesBrutes = produit.imagesCouleurs?.[couleur];

  const galerie = Array.isArray(imagesBrutes)
    ? imagesBrutes.filter(Boolean)
    : imagesBrutes
      ? [imagesBrutes]
      : [];

  // الصورة الكبيرة
  const imageActuelle =
    galerie[imageIndex] || galerie[0] || produit.image;
    const imageSuivante = () => {
  setImageIndex(index =>
    (index + 1) % galerie.length
  );
};
const [zoomOuvert, setZoomOuvert] = useState(false); 

const imagePrecedente = () => {
  setImageIndex(index =>
    (index - 1 + galerie.length) % galerie.length
  );
};

  // اختيار لون آخر
  const choisirCouleur = (c) => {
    setCouleur(c);
    setImageIndex(0);
  };

  // إضافة المنتج للسلة
  const ajouterAuPanier = () => {
    if (couleurs.length > 0 && !couleur) {
      alert('Veuillez choisir une couleur.');
      return;
    }

    if (tailles.length > 0 && !taille) {
      alert('Veuillez choisir une taille.');
      return;
    }

    const produitChoisi = {
      ...produit,
      couleur,
      taille
    };

    for (let i = 0; i < quantite; i++) {
      dispatch({
        type: 'AJOUTER',
        payload: produitChoisi
      });
    }

    alert('Produit ajouté au panier !');
  };

  return (
    <div className="details-page">

      {/* GALERIE DES IMAGES */}
      <div className="details-gallery">

        {/* IMAGE PRINCIPALE */}
        
<div className="details-image">

  <img
  src={imageActuelle}
  alt={produit.nom}
  onClick={() => setZoomOuvert(true)}
  className="main-product-image"
/>


  {galerie.length > 1 && (
    <>
      <button
        type="button"
        className="gallery-arrow gallery-prev"
        onClick={imagePrecedente}
        aria-label="Image précédente"
      >
        &#10094;
      </button>

      <button
        type="button"
        className="gallery-arrow gallery-next"
        onClick={imageSuivante}
        aria-label="Image suivante"
      >
        &#10095;
      </button>
    </>
  )}

</div>


        {/* MINIATURES DES IMAGES */}
        <div className="gallery-thumbnails">

          {galerie.map((img, index) => (
            <button
              key={index}
              type="button"
              className={`gallery-thumb ${
                imageIndex === index ? 'active' : ''
              }`}
              onClick={() => setImageIndex(index)}
            >
              <img src={img} alt={`${produit.nom} ${index + 1}`} />
            </button>
          ))}

        </div>
      </div>

      {/* INFORMATIONS PRODUIT */}
      <div className="details-info">

        <p className="details-category">
          {produit.categorie} / {produit.sousCategorie}
        </p>

        <h1>{produit.nom}</h1>

        <h2>{produit.prix} DH</h2>

        <div className="details-line"></div>

        <h4>Description</h4>

        <p className="details-description">
          {produit.description}
        </p>

        {/* COULEURS AVEC PHOTOS */}
        {couleurs.length > 0 && (
          <div className="selection-option">

            <h4>
              Couleur :
              <span className="selected-color-name">
                {couleur}
              </span>
            </h4>

            <div className="color-images-list">

              {couleurs.map(c => {
                const images = produit.imagesCouleurs?.[c];

                const premiereImage = Array.isArray(images)
                  ? images[0]
                  : images;

                return (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    className={`color-image-option ${
                      couleur === c ? 'selected' : ''
                    }`}
                    onClick={() => choisirCouleur(c)}
                  >

                    {premiereImage ? (
                      <img src={premiereImage} alt={c} />
                    ) : (
                      <span className="image-placeholder">
                        {c}
                      </span>
                    )}

                  </button>
                );
              })}

            </div>
          </div>
        )}

        {/* TAILLES */}
        {tailles.length > 0 && (
          <div className="selection-option">

            <h4>
              Taille : {taille || 'Choisir une taille'}
            </h4>

            <div className="sizes-list">

              {tailles.map(t => (
                <button
                  key={t}
                  type="button"
                  className={`size-option ${
                    taille === t ? 'selected' : ''
                  }`}
                  onClick={() => setTaille(t)}
                >
                  {t}
                </button>
              ))}

            </div>
          </div>
        )}

        {/* QUANTITE */}
        <div className="quantity-area">

          <span>Quantité :</span>

          <div className="quantity-control">

            <button
              onClick={() =>
                setQuantite(q => Math.max(1, q - 1))
              }
            >
              -
            </button>

            <span>{quantite}</span>

            <button onClick={() => setQuantite(q => q + 1)}>
              +
            </button>

          </div>
        </div>

        {/* PANIER */}
        <button
          className="details-cart-btn"
          onClick={ajouterAuPanier}
        >
          Ajouter au panier
        </button>

        <Link to="/produits" className="back-shop">
          ← Continuer mes achats
        </Link>

      </div>
        

      {/* FENETRE ZOOM */}
      {zoomOuvert && (
        <div
          className="zoom-overlay"
          onClick={() => setZoomOuvert(false)}
        >
          <button
            type="button"
            className="zoom-close"
            onClick={() => setZoomOuvert(false)}
          >
            ×
          </button>

          <img
            src={imageActuelle}
            alt={produit.nom}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      {/* COMMENTAIRES */}
      <section className="comments-section">

        <h2>Avis des clients</h2>

        {commentaires.length === 0 ? (
          <p>Aucun commentaire pour le moment.</p>
        ) : (
          commentaires.map((avis, index) => (
            <div className="comment-card" key={index}>

              <h4>{avis.nom}</h4>

              <p className="comment-stars">
                {'★'.repeat(avis.note)}
                {'☆'.repeat(5 - avis.note)}
              </p>

              <p>{avis.texte}</p>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default Details;
