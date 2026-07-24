import React, { useState } from 'react';
import { Sparkles, Gamepad2, Play, Heart, ShieldCheck, ArrowRight, Zap, RefreshCw } from 'lucide-react';

const PREVIEW_IMAGES = [
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_11AM.png', title: 'Vibrant City Life & Exploration' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_32AM.png', title: 'Custom Character & Needs System' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_33AM.png', title: 'Career & University Progression' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_35AM.png', title: 'Romance & Marriage System' },
  { src: '/assets/previews/Generated Image July 24, 2026 - 11_38AM.png', title: 'Dynamic Weather & Seasons' }
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section style={{
      paddingTop: '150px',
      paddingBottom: '90px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Decorative Glow */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(157, 78, 221, 0.25) 0%, rgba(0, 242, 254, 0.1) 50%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />

      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 60px auto' }}>
          
          {/* Top Pill Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <span className="pixel-badge">
              <Zap size={14} color="#00f2fe" /> BUILT WITH GODOT 4
            </span>
            <span className="pixel-badge" style={{ background: 'rgba(0, 245, 212, 0.15)', borderColor: '#00f5d4', color: '#00f5d4' }}>
              <Sparkles size={14} /> 2D PIXEL-ART SIMULATOR
            </span>
          </div>

          {/* Main Headline */}
          <h1 style={{
            fontSize: 'calc(2.5rem + 1.8vw)',
            fontWeight: 900,
            lineHeight: 1.15,
            fontFamily: 'Space Grotesk, sans-serif',
            marginBottom: '20px',
            letterSpacing: '-1px'
          }}>
            Live a Thousand Lives in <br />
            <span className="gradient-text">ETERNORA</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '36px'
          }}>
            Experience a complete life from infancy to old age in a vibrant pixel-art city. 
            Forge relationships, climb corporate ladders, build a legacy, and navigate dynamic seasons.
          </p>

          {/* Hero CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '50px' }}>
            <a href="#interactive-demo" className="btn-primary">
              <Gamepad2 size={20} /> Try Interactive Demo
            </a>
            <a href="#age-preview" className="btn-secondary">
              <Sparkles size={20} color="#00f2fe" /> Explore Age Progression
            </a>
          </div>

          {/* Stats Banner */}
          <div className="glass-panel" style={{
            padding: '20px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            margin: '0 auto',
            maxWidth: '800px'
          }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>50+</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Career Paths</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-purple)', fontFamily: 'Space Grotesk' }}>7</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Life Stages</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-pink)', fontFamily: 'Space Grotesk' }}>100%</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sandbox Freedom</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'Space Grotesk' }}>Cross</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>PC & Mobile</div>
            </div>
          </div>
        </div>

        {/* Feature Preview Frame / Showcase Slider */}
        <div className="glass-panel" style={{
          padding: '16px',
          borderRadius: '24px',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 242, 254, 0.2)',
          position: 'relative'
        }}>
          {/* Top Mac-style bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justify: 'space-between',
            padding: '8px 16px 16px 16px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', letterSpacing: '1px' }}>
              ETERNORA PREVIEW - {PREVIEW_IMAGES[activeSlide].title}
            </span>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00f5d4', display: 'inline-block' }}></span> Live Preview
            </div>
          </div>

          {/* Image Display */}
          <div style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            aspectRatio: '16/9',
            marginTop: '12px',
            background: '#0d111a'
          }}>
            <img 
              src={PREVIEW_IMAGES[activeSlide].src} 
              alt={PREVIEW_IMAGES[activeSlide].title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'opacity 0.4s ease-in-out'
              }}
            />
            {/* Title Overlay */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '24px',
              background: 'linear-gradient(to top, rgba(9, 10, 16, 0.95), transparent)',
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between'
            }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'white' }}>{PREVIEW_IMAGES[activeSlide].title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Official gameplay screenshot preview from Godot 4 build</p>
              </div>

              {/* Navigation Dots */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {PREVIEW_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    style={{
                      width: idx === activeSlide ? '28px' : '10px',
                      height: '10px',
                      borderRadius: '5px',
                      background: idx === activeSlide ? 'var(--accent-cyan)' : 'rgba(255, 255, 255, 0.2)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
