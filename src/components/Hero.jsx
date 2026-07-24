import React from 'react';
import { Sparkles, Zap, Gamepad2, Download } from 'lucide-react';

// Curated age progression characters to showcase the life journey
const LIFE_JOURNEY = [
  {
    src: '/assets/age_sprites/baby_male_sunny.png',
    stage: 'Infancy',
    age: 'Age 0–3',
    desc: 'Every life begins here — full of wonder and possibility.'
  },
  {
    src: '/assets/age_sprites/child_female_sunny.png',
    stage: 'Childhood',
    age: 'Age 4–12',
    desc: 'School friendships, first adventures, and boundless energy.'
  },
  {
    src: '/assets/age_sprites/teen_female_sunny.png',
    stage: 'Teenage Years',
    age: 'Age 13–19',
    desc: 'Identity, ambition, and relationships start to take shape.'
  },
  {
    src: '/assets/age_sprites/youngadult_male_sunny.png',
    stage: 'Young Adult',
    age: 'Age 20–35',
    desc: 'University, career launches, romance — the world opens up.'
  },
  {
    src: '/assets/age_sprites/middleaged_female_sunny.png',
    stage: 'Middle Age',
    age: 'Age 36–55',
    desc: 'Peak career, family milestones, and real estate empire.'
  },
  {
    src: '/assets/age_sprites/senior_male_sunny.png',
    stage: 'Senior',
    age: 'Age 56–70',
    desc: 'Wisdom earned, legacy built, grandchildren welcomed.'
  },
];

export default function Hero() {
  return (
    <section style={{
      paddingTop: '140px',
      paddingBottom: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Ambient background glows */}
      <div style={{
        position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '700px',
        background: 'radial-gradient(circle, rgba(157, 78, 221, 0.2) 0%, rgba(0, 242, 254, 0.08) 50%, transparent 70%)',
        filter: 'blur(90px)', zIndex: -1, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(255, 42, 133, 0.12) 0%, transparent 70%)',
        filter: 'blur(70px)', zIndex: -1, pointerEvents: 'none'
      }} />

      <div className="container">
        {/* Top section — logo + headline + badges */}
        <div style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto 72px auto' }}>

          {/* Logo */}
          <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'center' }}>
            <img
              src="/assets/logo.png"
              alt="Eternora Logo"
              style={{
                height: '110px',
                filter: 'drop-shadow(0 0 28px rgba(0, 242, 254, 0.6)) drop-shadow(0 0 60px rgba(157, 78, 221, 0.4))',
                objectFit: 'contain',
                animation: 'float 6s ease-in-out infinite'
              }}
            />
          </div>

          {/* Pill badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <span className="pixel-badge">
              <Zap size={13} color="#00f2fe" /> GODOT 4 ENGINE
            </span>
            <span className="pixel-badge" style={{ background: 'rgba(0, 245, 212, 0.12)', borderColor: '#00f5d4', color: '#00f5d4' }}>
              <Sparkles size={13} /> 2D PIXEL-ART LIFE SIM
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.12,
            fontFamily: 'Space Grotesk, sans-serif',
            marginBottom: '20px',
            letterSpacing: '-1.5px'
          }}>
            Live a Thousand Lives in<br />
            <span className="gradient-text">ETERNORA</span>
          </h1>

          {/* Subtext */}
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--text-muted)',
            lineHeight: 1.65,
            marginBottom: '36px',
            maxWidth: '680px',
            margin: '0 auto 36px auto'
          }}>
            A complete life-simulation experience — from your very first breath to your final legacy. 
            Build careers, forge relationships, raise a family, and navigate dynamic seasons 
            in a vibrant 2D pixel-art city.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '52px' }}>
            <a href="#interactive-demo" className="btn-primary">
              <Gamepad2 size={20} /> Try Interactive Demo
            </a>
            <a href="#age-preview" className="btn-secondary">
              <Sparkles size={20} color="#00f2fe" /> See Life Stages
            </a>
          </div>

          {/* Quick stats */}
          <div className="glass-panel" style={{
            padding: '20px 36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            maxWidth: '760px',
            margin: '0 auto'
          }}>
            {[
              { value: '7', label: 'Life Stages', color: 'var(--accent-cyan)' },
              { value: '50+', label: 'Career Paths', color: 'var(--accent-purple)' },
              { value: '4', label: 'Seasons', color: 'var(--accent-amber)' },
              { value: 'PC & Mobile', label: 'Platforms', color: 'var(--accent-emerald)' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: s.color, fontFamily: 'Space Grotesk' }}>{s.value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Life Journey Strip — age progression showcase */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{
            fontFamily: 'Press Start 2P',
            fontSize: '0.72rem',
            color: 'var(--accent-purple)',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            ✦ Your character grows with every choice you make ✦
          </span>
        </div>

        <div className="life-journey-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '14px'
        }}>
          {LIFE_JOURNEY.map((item, idx) => (
            <div key={idx} className="glass-panel" style={{
              padding: 0,
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              transition: 'all 0.3s ease',
              cursor: 'default'
            }}
              onMouseEnter={e => {
                e.currentTarget.style.border = '1px solid rgba(0, 242, 254, 0.5)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(0, 242, 254, 0.18)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.07)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Character art */}
              <div style={{ position: 'relative', aspectRatio: '3/4', background: 'rgba(9, 10, 16, 0.8)' }}>
                <img
                  src={item.src}
                  alt={`${item.stage} character art`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {/* Top stage badge */}
                <div style={{
                  position: 'absolute', top: '8px', left: '8px',
                  background: 'rgba(9, 10, 16, 0.82)',
                  backdropFilter: 'blur(6px)',
                  border: '1px solid rgba(0, 242, 254, 0.3)',
                  borderRadius: '6px',
                  padding: '3px 8px',
                  fontSize: '0.6rem',
                  fontFamily: 'Press Start 2P',
                  color: 'var(--accent-cyan)',
                  letterSpacing: '0.5px'
                }}>
                  {item.age}
                </div>
              </div>

              {/* Text beneath art */}
              <div style={{ padding: '14px 12px 16px' }}>
                <h4 style={{
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'white',
                  fontFamily: 'Space Grotesk',
                  marginBottom: '5px'
                }}>
                  {item.stage}
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer note */}
        <p style={{
          textAlign: 'center',
          marginTop: '18px',
          fontSize: '0.8rem',
          color: 'var(--text-dim)',
          fontStyle: 'italic'
        }}>
          * Character concept art — final in-game sprites may vary. Built with Godot 4.4.
        </p>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .life-journey-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .life-journey-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
