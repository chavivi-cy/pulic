import React from 'react';
import { seriesData } from '../data/mock';
import '../styles/portfolio.css';

const Series = () => {
  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing-large" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="text-display" style={{ marginBottom: '2rem' }}>
            {seriesData.title}
          </h1>
          <div className="series-subtitle">
            <p className="text-subheading" style={{ color: 'var(--color-gray-500)' }}>
              Curated Exhibition
            </p>
          </div>
        </div>
        
        {/* Curator's Note */}
        <div className="curator-note">
          <div className="curator-label">
            <p className="text-metadata" style={{ color: 'var(--color-gray-500)', marginBottom: '1.5rem' }}>
              CURATOR'S NOTE
            </p>
          </div>
          <p className="curator-text">
            {seriesData.curatorNote}
          </p>
        </div>
        
        {/* Featured Works */}
        <div className="series-featured">
          <h2 className="text-heading" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Featured Works
          </h2>
          
          <div className="series-grid">
            {seriesData.featured.map((work) => (
              <div key={work.id} className="series-item">
                <div className="series-image-container">
                  <img 
                    src={work.url} 
                    alt={work.title}
                    className="series-image"
                  />
                </div>
                <div className="series-info">
                  <h3 className="text-heading" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                    {work.title}
                  </h3>
                  <p className="text-caption">
                    {work.medium}, {work.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Series;
