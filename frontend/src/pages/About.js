import React from 'react';
import { aboutData } from '../data/mock';
import '../styles/portfolio.css';

const About = () => {
  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing-large" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="text-display" style={{ marginBottom: '3rem' }}>
            {aboutData.title}
          </h1>
        </div>
        
        <div className="about-content">
          <p className="about-bio">{aboutData.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default About;
