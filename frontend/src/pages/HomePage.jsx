import React from 'react';
import Navbar from '../components/Navbar';
import FeaturedProperties from '../components/FeaturedProperties';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <Navbar />
      <main>
        <FeaturedProperties />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;