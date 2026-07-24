import React, { useState, useEffect } from 'react';
import { Sparkles, Download, Gamepad2, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '14px 0' : '22px 0',
      background: scrolled ? 'rgba(9, 10, 16, 0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img 
            src="/assets/logo.png" 
            alt="Eternora Logo" 
            style={{ 
              height: '44px', 
              filter: 'drop-shadow(0 0 12px rgba(0, 242, 254, 0.5))',
              objectFit: 'contain'
            }} 
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ 
              fontSize: '1.4rem', 
              fontWeight: 900, 
              letterSpacing: '1px',
              fontFamily: 'Space Grotesk, sans-serif',
              background: 'linear-gradient(135deg, #ffffff 0%, #00f2fe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              ETERNORA
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-purple)', fontFamily: 'Press Start 2P, cursive', letterSpacing: '0.5px' }}>
              LIFE SIMULATOR
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="desktop-links">
          <a href="#features" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Features</a>
          <a href="#age-preview" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Age Progression</a>
          <a href="#interactive-demo" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Interactive Demo</a>
          <a href="#gallery" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Gallery</a>
          <a href="#community" style={{
            color: '#29b6f6',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'color 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <span style={{ fontSize: '0.85em' }}>🌐</span> Community
          </a>
          <a href="#download" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
            <Download size={16} /> Get Alpha Build
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer'
          }}
          className="mobile-toggle"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(9, 10, 16, 0.95)',
          backdropFilter: 'blur(20px)',
          padding: '24px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <a href="#features" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem' }}>Features</a>
          <a href="#age-preview" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem' }}>Age Progression</a>
          <a href="#interactive-demo" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem' }}>Interactive Demo</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem' }}>Gallery</a>
          <a href="#download" onClick={() => setMobileMenuOpen(false)} className="btn-primary">
            <Download size={18} /> Get Alpha Build
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-links { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
