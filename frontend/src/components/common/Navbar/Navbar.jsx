/**
 * @fileoverview Navbar component - Main navigation bar 
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Subscribe from '../../../pages/AuthPage/Subscribe.jsx';
import { useLanguage } from '../../../context/LanguageContext';
import './Navbar.css';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { language, toggleLanguage, t } = useLanguage();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className="site-header">
            {/* Top Blue Navigation Bar */}
            <nav className="navbar-aseema">
                <div className="navbar-container">
                    <div className="navbar-logo">
                        <span style={{ color: 'white', fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, letterSpacing: '2px', textShadow: '0 1px 6px rgba(0,0,0,0.3)' }}>बिम्ब</span>
                    </div>

                    <button className="mobile-menu-toggle" onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>HOME</Link>
                        <Link to="/categories" onClick={() => setIsMenuOpen(false)}>CATEGORIES ▾</Link>
                        <Link to="/magazines" onClick={() => setIsMenuOpen(false)}>E-MAGAZINE</Link>
                        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>CONTACT</Link>
                        <Link to="/subscribe" onClick={() => setIsMenuOpen(false)}>SUBSCRIPTION</Link>
                        <Link to="/login" onClick={() => setIsMenuOpen(false)}>LOGIN</Link>
                    </div>

                    <div className="nav-actions">
                        <a href="#facebook" className="social-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                        <a href="#instagram" className="social-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        </a>
                        <a href="#twitter" className="social-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                        </a>
                        <button className="search-toggle">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </button>
                    </div>
                </div>
            </nav>

        </header>
    );
}

export default Navbar;
