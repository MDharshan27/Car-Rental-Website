import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Fleets from './components/Fleets';
import Whyus from './components/Whyus';
import OfferSection from './components/OfferSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero/>
      <Services/>
      <Fleets/>
      <Whyus/>
      <OfferSection/>
      <Footer/>
    </div>
  );
}

export default App;
