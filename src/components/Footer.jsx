import React from 'react';
import { Heart, Github, Twitter, Disc as Discord, Youtube, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      padding: '60px 0 30px 0',
      background: '#050608',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      position: 'relative'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '50px'
        }} className="footer-grid">
          
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <img src="/assets/logo.png" alt="Eternora" style={{ height: '36px' }} />
              <span style={{ fontSize: '1.4rem', fontWeight: 900, fontFamily: 'Space Grotesk', color: 'white' }}>
                ETERNORA
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '320px', lineHeight: 1.6, marginBottom: '20px' }}>
              A 2D pixel-art life simulation game built with Godot 4. Experience a complete life from infancy to old age in a vibrant sandbox world.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Github size={18} /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Twitter size={18} /></a>
              <a href="https://t.me/eternora_life_simulator" target="_blank" rel="noopener noreferrer" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(0,136,204,0.15)', color: '#29b6f6', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(0,180,255,0.3)', border: '1px solid rgba(0,180,255,0.25)' }}><Discord size={18} /></a>
              <a href="https://www.facebook.com/profile.php?id=61592330314261" target="_blank" rel="noopener noreferrer" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(24,119,242,0.15)', color: '#64a0ff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(100,140,255,0.3)', border: '1px solid rgba(100,140,255,0.25)' }}><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1rem', fontWeight: 700, marginBottom: '16px', fontFamily: 'Space Grotesk' }}>Exploration</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <li><a href="#features" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Gameplay Features</a></li>
              <li><a href="#age-preview" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Age Progression</a></li>
              <li><a href="#interactive-demo" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Interactive Demo</a></li>
              <li><a href="#gallery" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Concept Gallery</a></li>
            </ul>
          </div>

          {/* Game Info */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1rem', fontWeight: 700, marginBottom: '16px', fontFamily: 'Space Grotesk' }}>Engine & Specs</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Engine: Godot 4.4</li>
              <li>Art Style: 2D Pixel-Art</li>
              <li>Platforms: Windows / Android</li>
              <li>Deployment: Vercel Ready</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1rem', fontWeight: 700, marginBottom: '16px', fontFamily: 'Space Grotesk' }}>Community</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Discord Server</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Godot Community</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Report an Issue</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Press Kit</a></li>
            </ul>
          </div>

        </div>

        <div style={{
          paddingTop: '30px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.85rem',
          color: 'var(--text-dim)'
        }}>
          <div>
            © {new Date().getFullYear()} Eternora Life Simulator. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            Built with <Heart size={14} color="#ff2a85" fill="#ff2a85" /> for Life Sim Enthusiasts
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
