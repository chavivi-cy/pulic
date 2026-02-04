import React from 'react';
import { galleryImages } from '../data/mock';
import '../styles/portfolio.css';

const Gallery = () => {
  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="text-display">Gallery</h1>
          <p className="text-caption" style={{ marginTop: '1rem' }}>
            A collection of fragments captured on film
          </p>
        </div>
        
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.url} alt={image.title} />
              
              <div className="gallery-overlay">
                <div className="gallery-metadata">
                  <h3 className="text-heading" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {image.title}
                  </h3>
                  <p className="text-metadata" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    {image.camera} / {image.film}
                  </p>
                  <p className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.25rem' }}>
                    {image.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
