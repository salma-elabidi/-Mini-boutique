

import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Accueil from './pages/Accueil';
import Produits from './pages/Produits';
import Details from './pages/Details';
import Panier from './pages/Panier';
import Favoris from './pages/Favoris';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/produits" element={<Produits />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/favoris" element={<Favoris />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
