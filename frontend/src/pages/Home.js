import React from 'react';
import { heroData } from '../data/mock';
import '../styles/portfolio.css';

const Home = () => {
  return (
    <div className="film-grain">
      <section className="hero-section">
        <img 
          src={heroData.heroImage} 
          alt="Studio CHAVIVI" 
          className="hero-image"
          loading="eager"
        />
        <div className="hero-overlay" />
        
        <div className="hero-content">
          <h1 className="text-hero">{heroData.name}</h1>
          <p className="text-subheading" style={{ marginTop: '1.5rem', opacity: 0.9 }}>
            {heroData.title}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
