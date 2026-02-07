import React, { useState } from 'react';
import Home from './Home';
import About from './About';
import Team from './Team';
import Contact from './Contact';
import './Garden.css';

const Garden = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'team': return <Team />;
      case 'contact': return <Contact />;
      default: return <Home />;
    }
  };

  return (
    <div className={`garden-container ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <nav className="sidebar">
        <div className="sidebar-brand" onClick={toggleSidebar} style={{ cursor: 'pointer' }}>
          <span className="garden-icon" title={isOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}>☰</span>
        </div>
        {isOpen && (
          <ul>
            <li><a href="#home" onClick={() => setCurrentPage('home')}>Home</a></li>
            <li><a href="#about" onClick={() => setCurrentPage('about')}>About</a></li>
            <li><a href="#team" onClick={() => setCurrentPage('team')}>Team</a></li>
            <li><a href="#contact" onClick={() => setCurrentPage('contact')}>Contact</a></li>
            <li><a href="#" onClick={onLogout}>Logout</a></li>
          </ul>
        )}
      </nav>
      
      <div className="main-content">
        <header>
          <h1>WELCOME TO MY PROJECT</h1>
        </header>
        
        <main>
          {renderPage()}
        </main>

        <footer className="garden-footer">
          <div className="footer-left">
            <div className="social-links">
              <a href="https://facebook.com" title="Facebook" target="_blank" rel="noopener noreferrer">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://instagram.com" title="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-center">
            <p>© 2024 Copyright by Aline</p>
          </div>
          <div className="footer-right">
            <p>Contact us: 250 794 372 027</p>
            <p>Email: uwiduhayealine09@gmail.com</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Garden;
