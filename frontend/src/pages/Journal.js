import React from 'react';
import { ExternalLink } from 'lucide-react';
import { journalEntries } from '../data/mock';
import '../styles/portfolio.css';

const Journal = () => {
  return (
    <div className="film-grain">
      <div className="portfolio-container section-spacing" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="text-display">Journal</h1>
          <p className="text-caption" style={{ marginTop: '1rem' }}>
            Reflections on light, grain, and digital permanence
          </p>
        </div>
        
        <div className="journal-list">
          {journalEntries.map((entry) => (
            <article key={entry.id} className="journal-entry">
              <div className="journal-date">{entry.date}</div>
              
              <h2 className="text-heading journal-title">{entry.title}</h2>
              
              <p className="text-body journal-excerpt">{entry.excerpt}</p>
              
              <a 
                href={entry.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="read-more-link"
              >
                Read on Paragraph
                <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journal;
