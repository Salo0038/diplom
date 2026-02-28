import React from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import Services from '../../components/Services/Services';
import InfoCards from '../../components/InfoCards/InfoCards';
import Footer from '../../components/Footer/Footer';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <Hero />
      <Services />
      <InfoCards />
      <Footer />
    </div>
  );
};

export default Home;