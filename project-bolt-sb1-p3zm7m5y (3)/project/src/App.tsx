import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import NewProductsSection from './components/NewProductsSection';
import MomentsSection from './components/MomentsSection';
import DistributorFormSection from './components/DistributorFormSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import { LanguageProvider } from './components/LanguageContext'; // importer le provider

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        {/* HEADER FIXE */}
        <Header />

        {/* HERO / ACCUEIL */}
        <div id="home">
          <Hero />
        </div>

        {/* PRODUCTS SECTION */}
        <div id="products">
          <ProductsSection />
        </div>

        {/* NEW PRODUCTS SECTION */}
        <div id="new-products">
          <NewProductsSection />
        </div>

        {/* MOMENTS SECTION */}
        <div id="moments">
          <MomentsSection />
        </div>

        {/* DISTRIBUTOR FORM SECTION */}
        <div id="distributor">
          <DistributorFormSection />
        </div>

        {/* LOCATION SECTION */}
        <div id="location">
          <LocationSection />
        </div>

        {/* FOOTER */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
