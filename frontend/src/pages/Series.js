import React from 'react';
import { seriesData } from '../data/mock';
import '../styles/portfolio.css';

const Series = () => {
  const title = seriesData.title;
  const note = seriesData.curatorNote;
  const works = seriesData.featured;

  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing-large" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <h1 className="text-display" style={{ marginBottom: '1.5rem' }}>
            {title}
          </h1>
          <div className="series-subtitle">
            <p className="text-subheading" style={{ color: 'var(--color-gray-500)' }}>
              Curated Exhibition
            </p>
          </div>
        </div>
        
        <div className="curator-note">
          <div className="curator-label">
            <p className="text-metadata" style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
              CURATOR'S NOTE
            </p>
          </div>
          <p className="curator-text">
            {note}
          </p>
        </div>
        
        <div className="series-featured">
          <h2 className="text-heading" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            Featured Works
          </h2>
          
          {/* Desktop Grid */}
          <div className="series-grid desktop-series">
            {works.map((work) => (
              <div key={work.id} className="series-item">
                <div className="series-image-container">
                  <img 
                    src={work.url} 
                    alt={work.title}
                    className="series-image"
                    loading="lazy"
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

          {/* Mobile Horizontal Scroll */}
          <div className="series-scroll mobile-series">
            {works.map((work) => (
              <div key={work.id} className="series-item-mobile">
                <div className="series-image-container">
                  <img 
                    src={work.url} 
                    alt={work.title}
                    className="series-image"
                    loading="lazy"
                  />
                </div>
                <div className="series-info">
                  <h3 className="text-heading" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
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
