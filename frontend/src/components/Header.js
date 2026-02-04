import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wallet } from 'lucide-react';
import '../styles/portfolio.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`portfolio-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <Link to="/" className="brand-name">
          Studio CHAVIVI
        </Link>
        
        <nav className="nav-menu">
          <Link 
            to="/gallery" 
            className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
          >
            Gallery
          </Link>
          <Link 
            to="/series" 
            className={`nav-link ${isActive('/series') ? 'active' : ''}`}
          >
            Series
          </Link>
          <Link 
            to="/journal" 
            className={`nav-link ${isActive('/journal') ? 'active' : ''}`}
          >
            Journal
          </Link>
          <Link 
            to="/fragments" 
            className={`nav-link ${isActive('/fragments') ? 'active' : ''}`}
          >
            Fragments
          </Link>
          
          <button className="wallet-connect-btn">
            <Wallet size={16} />
            Connect
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
