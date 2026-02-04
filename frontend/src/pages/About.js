import React from 'react';
import { fragmentsData } from '../data/mock';
import '../styles/portfolio.css';

const Fragments = () => {
  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing-large" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="text-display" style={{ marginBottom: '3rem' }}>
            {fragmentsData.title}
          </h1>
        </div>
        
        <div className="about-content">
          <p className="about-bio">{fragmentsData.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default Fragments;
