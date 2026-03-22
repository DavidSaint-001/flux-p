import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import Footer from './components/Footer';
import './App.css';

function App() {
  const services = [
    {
      title: 'Web Design',
      description: 'Stunning UI/UX designs that captivate users and reflect your brand identity perfectly.'
    },
    {
      title: 'Development',
      description: 'Robust, scalable web applications built with modern technologies and best practices.'
    },
    {
      title: 'Consulting',
      description: 'Expert strategic advice to transform your digital presence and achieve business goals.'
    }
  ];

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <section className="services">
        <div className="services-container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;

