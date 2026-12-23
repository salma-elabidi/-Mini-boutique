
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Panier() {
  const { state, dispatch } = useContext(CartContext);

  const total = state.panier.reduce(
    (somme, p) => somme + p.prix * p.quantite,
    0
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Mon Panier</h1>

      {state.panier.length === 0 ? (
        <h4 className="text-center">
          Votre panier est vide
        </h4>
      ) : (
        <>
          <table className="table table-bordered text-center">
            <thead>
              <tr>
                <th>Produit</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th>Sous-total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {state.panier.map((p) => (
                <tr key={p.id}>
                  <td>{p.nom}</td>

                  <td>{p.prix} DH</td>

                  <td>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() =>
                        dispatch({
                          type: 'DIMINUER',
                          payload: p.id
                        })
                      }
                    >
                      -
                    </button>

                    <span className="mx-3">
                      {p.quantite}
                    </span>

                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() =>
                        dispatch({
                          type: 'AUGMENTER',
                          payload: p.id
                        })
                      }
                    >
                      +
                    </button>
                  </td>

                  <td>{p.prix * p.quantite} DH</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        dispatch({
                          type: 'SUPPRIMER',
                          payload: p.id
                        })
                      }
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="text-end">
            Total : {total} DH
          </h3>
          <div className="text-end mt-3">
  <button
    className="btn btn-danger"
    onClick={() => dispatch({ type: 'VIDER' })}
  >
    Vider le panier
  </button>
</div>
        </>
      )}
    </div>
  );
}

export default Panier;
