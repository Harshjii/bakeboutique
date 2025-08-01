import React from 'react';
import Hero from './components/Hero';
import CakeShowcase from './components/CakeShowcase';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import InstagramFeed from './components/InstagramFeed';
import CustomOrderForm from './components/CustomOrderForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <Hero />
      <CakeShowcase />
      <WhyChooseUs />
      <Testimonials />
      <InstagramFeed />
      <CustomOrderForm />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;