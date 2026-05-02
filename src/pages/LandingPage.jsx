import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Clients from '../components/Clients';
import Features from '../components/Features';
import WhyRentaty from '../components/WhyRentaty';
import GlobalNetwork from '../components/GlobalNetwork';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Features />
        <WhyRentaty />
        <GlobalNetwork />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
