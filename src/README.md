# 🛍️ MINI-BOUTIQUE

### Application Web E-commerce avec React.js

## 1. Présentation du projet

Mini-Boutique est une application web e-commerce développée avec React.js. Elle permet aux utilisateurs de découvrir différents produits, consulter leurs détails et gérer leurs achats à travers un panier interactif.

L'application propose une interface moderne et responsive inspirée des boutiques de mode en ligne.

## 2. Objectifs du projet

- Créer une boutique en ligne interactive.
- Afficher différents produits.
- Organiser les produits par catégories.
- Consulter les détails des produits.
- Choisir les couleurs et les tailles disponibles.
- Ajouter des produits au panier.
- Modifier les quantités et supprimer des articles.
- Calculer le prix total des achats.

## 3. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React.js | Interface utilisateur |
| Vite | Création et lancement du projet |
| JavaScript | Gestion des fonctionnalités |
| React Router DOM | Navigation entre les pages |
| Bootstrap | Mise en forme |
| CSS | Design et personnalisation |
| Context API | Gestion globale du panier |
| JSX | Structure des composants |

## 4. Structure du projet

```text
Mini-boutique/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── Produits.jsx
│   │   ├── Details.jsx
│   │   └── Panier.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── produits.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
└── README.md
```

## 5. Les principales pages

### Page Accueil
- Présentation de la boutique.
- Mise en avant des produits.
- Accès aux différentes catégories.

### Page Produits
- Affichage des produits disponibles.
- Présentation des images et des prix.
- Accès aux détails des produits.

### Page Détails
- Affichage des informations du produit.
- Sélection des couleurs et des tailles.
- Choix de la quantité.
- Ajout au panier.

### Page Panier
- Affichage des articles ajoutés.
- Gestion des quantités.
- Suppression des articles.
- Calcul du prix total.

## 6. Fonctionnalités principales

- Navigation avec React Router DOM.
- Affichage dynamique des produits.
- Gestion des couleurs et des tailles.
- Gestion du panier avec Context API.
- Mise à jour des quantités.
- Calcul automatique du total.
- Interface responsive.
## 📸 7. Captures d'écran du projet

### 🏠 Page d'accueil
Présentation de la boutique et des produits.

![Page Accueil](src/docs/images/accueil.png)

### 🛍️ Page Produits
Affichage des différents produits disponibles.

![Page Produits](src/docs/images/produits.png)

### 👗 Page Détails
Consultation des informations, choix des couleurs et des tailles.

![Page Détails](src/docs/images/details.png)

### 🛒 Page Panier
Gestion des articles ajoutés et calcul du prix total.

![Page Panier](src/docs/images/panier.png)

## 8. Installation et lancement

### Prérequis
- Node.js
- npm
- Visual Studio Code

### Installation des dépendances

```bash
npm install
```

### Lancement du projet

```bash
npm run dev
```

### Adresse locale

```text
http://localhost:5173
```

## 9. Concepts React utilisés

- Components : création de composants réutilisables.
- Props : transmission des données.
- useState : gestion des états locaux.
- useContext : partage des données du panier.
- useReducer : gestion des actions du panier.
- useParams : récupération de l'identifiant du produit.
- BrowserRouter : gestion de la navigation.

## 10. Auteur

**Nom et prénom :** Salma Elabidi

**Formation :** Développement Digital

**Projet :** Mini-Boutique E-commerce

---

© 2026 - Mini-Boutique