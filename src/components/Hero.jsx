import React from 'react';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1>Welcome to Flux Creative Technologies</h1>
          <p>We craft innovative web solutions that empower your business to thrive in the digital age. From stunning designs to robust development and expert consulting.</p>
          <button className="cta-button">Get Started</button>
        </div>
        {heroImg && <img src={heroImg} alt="Hero" className="hero-image" />}
      </div>
    </section>
  );
};

export default Hero;

