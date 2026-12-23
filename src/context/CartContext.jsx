
import { createContext, useReducer, useEffect } from 'react';

export const CartContext = createContext();

const initialState = {
  panier: [],
  favoris: []
};

function cartReducer(state, action) {
  switch (action.type) {
   case 'AJOUTER': {
  const existe = state.panier.find(
    p =>
      p.id === action.payload.id &&
      p.couleur === action.payload.couleur &&
      p.taille === action.payload.taille
  );

  if (existe) {
    return {
      ...state,
      panier: state.panier.map(p =>
        p.id === action.payload.id &&
        p.couleur === action.payload.couleur &&
        p.taille === action.payload.taille
          ? { ...p, quantite: p.quantite + 1 }
          : p
      )
    };
  }

  return {
    ...state,
    panier: [
      ...state.panier,
      { ...action.payload, quantite: 1 }
    ]
  };
}

    case 'SUPPRIMER':
      return {
        ...state,
        panier: state.panier.filter(
          p => p.id !== action.payload
        )
      };

    case 'AUGMENTER':
      return {
        ...state,
        panier: state.panier.map(p =>
          p.id === action.payload
            ? { ...p, quantite: p.quantite + 1 }
            : p
        )
      };

    case 'DIMINUER':
      return {
        ...state,
        panier: state.panier
          .map(p =>
            p.id === action.payload
              ? { ...p, quantite: p.quantite - 1 }
              : p
          )
          .filter(p => p.quantite > 0)
      };

    case 'VIDER':
      return { ...state, panier: [] };

    case 'TOGGLE_FAVORI': {
      const existe = state.favoris.some(
        p => p.id === action.payload.id
      );

      return {
        ...state,
        favoris: existe
          ? state.favoris.filter(p => p.id !== action.payload.id)
          : [...state.favoris, action.payload]
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    try {
      const donnees = localStorage.getItem('minishop');

      return donnees ? JSON.parse(donnees) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem('minishop', JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
 