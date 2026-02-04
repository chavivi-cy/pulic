import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wallet, Menu, X } from 'lucide-react';
import '../styles/portfolio.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu on route change
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`portfolio-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <Link to="/" className="brand-name">
          Studio CHAVIVI
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="nav-menu desktop-nav">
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

        {/* Mobile Hamburger */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <nav className="mobile-nav">
            <Link 
              to="/gallery" 
              className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`}
            >
              Gallery
            </Link>
            <Link 
              to="/series" 
              className={`mobile-nav-link ${isActive('/series') ? 'active' : ''}`}
            >
              Series
            </Link>
            <Link 
              to="/journal" 
              className={`mobile-nav-link ${isActive('/journal') ? 'active' : ''}`}
            >
              Journal
            </Link>
            <Link 
              to="/fragments" 
              className={`mobile-nav-link ${isActive('/fragments') ? 'active' : ''}`}
            >
              Fragments
            </Link>
            
            <button className="wallet-connect-btn mobile-wallet">
              <Wallet size={16} />
              Connect
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
