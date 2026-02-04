import React, { useState } from 'react';
import { analogCollection, digitalCollection, galleryImages } from '../data/mock';
import '../styles/portfolio.css';

const Gallery = () => {
  const [activeCollection, setActiveCollection] = useState('all');

  const getDisplayImages = () => {
    switch (activeCollection) {
      case 'analog':
        return analogCollection;
      case 'digital':
        return digitalCollection;
      default:
        return galleryImages;
    }
  };

  const displayImages = getDisplayImages();

  const renderMetadata = (image) => {
    if (image.collection === 'analog') {
      return (
        <>
          <p className="text-metadata" style={{ color: 'rgba(255,255,255,0.8)' }}>
            {image.camera} / {image.film}
          </p>
          <p className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.25rem' }}>
            {image.location}
          </p>
        </>
      );
    } else {
      return (
        <>
          <p className="text-metadata" style={{ color: 'rgba(255,255,255,0.8)' }}>
            {image.camera} / {image.lens}
          </p>
          <p className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.25rem' }}>
            {image.location}
          </p>
        </>
      );
    }
  };

  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="text-display">Gallery</h1>
          <p className="text-caption" style={{ marginTop: '1rem' }}>
            A collection of fragments captured through different mediums
          </p>
        </div>
        
        {/* Collection Filter */}
        <div className="collection-filter">
          <button 
            className={`filter-btn ${activeCollection === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCollection('all')}
          >
            All Works
          </button>
          <button 
            className={`filter-btn ${activeCollection === 'analog' ? 'active' : ''}`}
            onClick={() => setActiveCollection('analog')}
          >
            Analog Fragments
          </button>
          <button 
            className={`filter-btn ${activeCollection === 'digital' ? 'active' : ''}`}
            onClick={() => setActiveCollection('digital')}
          >
            Digital Remnants
          </button>
        </div>
        
        {/* Desktop Grid */}
        <div className="gallery-grid desktop-gallery">
          {displayImages.map((image) => (
            <div key={image.id} className="gallery-item">
              {/* Collection Badge */}
              <div className="collection-badge">
                {image.collection === 'analog' ? 'ANALOG' : 'DIGITAL'}
              </div>
              
              <img 
                src={image.url} 
                alt={image.title} 
                loading="lazy"
                style={image.collection === 'digital' ? { filter: 'contrast(1.1)' } : {}}
              />
              
              <div className="gallery-overlay">
                <div className="gallery-metadata">
                  <h3 className="text-heading" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {image.title}
                  </h3>
                  {renderMetadata(image)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="gallery-scroll mobile-gallery">
          {displayImages.map((image) => (
            <div key={image.id} className="gallery-item-mobile">
              {/* Collection Badge */}
              <div className="collection-badge">
                {image.collection === 'analog' ? 'ANALOG' : 'DIGITAL'}
              </div>
              
              <img 
                src={image.url} 
                alt={image.title} 
                loading="lazy"
                style={image.collection === 'digital' ? { filter: 'contrast(1.1)' } : {}}
              />
              
              <div className="gallery-overlay">
                <div className="gallery-metadata">
                  <h3 className="text-heading" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                    {image.title}
                  </h3>
                  {renderMetadata(image)}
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
