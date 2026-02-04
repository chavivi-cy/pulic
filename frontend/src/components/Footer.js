import React from 'react';
import { ExternalLink } from 'lucide-react';
import { socialLinks } from '../data/mock';
import '../styles/portfolio.css';

const Footer = () => {
  return (
    <footer className="portfolio-footer">
      <div className="footer-content">
        <div className="footer-social">
          <a 
            href={socialLinks.farcaster} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <ExternalLink size={16} />
            Farcaster
          </a>
          
          <a 
            href={socialLinks.twitter} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <ExternalLink size={16} />
            X (Twitter)
          </a>
          
          <a 
            href={socialLinks.paragraph} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <ExternalLink size={16} />
            Paragraph
          </a>
        </div>
        
        <div className="eth-domain">
          {socialLinks.ethDomain}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
