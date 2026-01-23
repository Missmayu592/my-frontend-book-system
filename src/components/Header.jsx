
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Search, RefreshCw, Eye, Edit, Trash2, X, ArrowLeft, Calendar, User, Book, Globe, FileText, BookOpen, Menu, ChevronRight } from 'lucide-react';

// API Configuration
const API_URL = 'http://localhost:5000/api/books';

// ============ Header Component ============
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <BookOpen size={28} />
          </div>
          <span className="logo-text">BookVault</span>
        </Link>
        
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Menu size={24} />
        </button>

        <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span>Home</span>
            <div className="nav-link-underline"></div>
          </Link>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span>Library</span>
            <div className="nav-link-underline"></div>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;