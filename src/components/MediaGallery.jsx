import React, { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

const GALLERY_ITEMS = [
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_11AM.png', category: 'Gameplay', title: 'Pixel City Exploration & World' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_32AM.png', category: 'UI & Systems', title: 'Character Needs & Status HUD' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_33AM.png', category: 'Careers', title: 'Corporate & University Tracks' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_34AM.png', category: 'Environment', title: 'Dynamic Weather & Lighting' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_35AM.png', category: 'Social', title: 'Romance & Weddings in Eternora' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_38AM.png', category: 'Gameplay', title: 'Home Real Estate & Interiors' },
];

export default function MediaGallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" style={{ padding: '100px 0', background: 'rgba(9, 10, 16, 0.6)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="section-tag">// VISUAL SHOWCASE</span>
          <h2 className="section-title">
            Screenshots & <span className="gradient-text">Concept Art</span>
          </h2>
          <p className="section-subtitle">
            Explore high-definition previews of Eternora's pixel art environments, user interface, and sandbox gameplay.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedImg(item)}
              className="glass-panel"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
                aspectRatio: '16/10'
              }}
            >
              <img 
                src={item.src} 
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease'
                }}
              />

              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9,10,16,0.9), transparent 60%)',
                opacity: 0.9,
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end'
              }}>
                <span className="pixel-badge" style={{ alignSelf: 'flex-start', marginBottom: '6px', background: 'rgba(0, 242, 254, 0.15)', borderColor: '#00f2fe', color: '#00f2fe' }}>
                  {item.category}
                </span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white' }}>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedImg && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(6, 7, 10, 0.95)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}>
            <div style={{ position: 'relative', maxWidth: '1000px', width: '100%' }}>
              <button 
                onClick={() => setSelectedImg(null)}
                style={{
                  position: 'absolute',
                  top: '-50px',
                  right: 0,
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <X size={32} />
              </button>

              <img 
                src={selectedImg.src} 
                alt={selectedImg.title}
                style={{
                  width: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                  borderRadius: '16px',
                  border: '1px solid rgba(0, 242, 254, 0.3)'
                }}
              />

              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'white' }}>{selectedImg.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>Official Eternora Screenshot</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
