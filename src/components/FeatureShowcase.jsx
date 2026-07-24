import React from 'react';
import { UserCheck, Heart, Briefcase, SunMedium, Smartphone, Building, ShieldAlert, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: UserCheck,
    color: '#00f2fe',
    title: 'Complete Aging & Life Stages',
    description: 'Experience 7 unique life stages: Baby, Child, Teen, Young Adult, Middle-Aged, Senior, and Ancient. Every stage brings new interactions, growth, and decisions.'
  },
  {
    icon: Heart,
    color: '#ff2a85',
    title: 'Deep Relationships & Romance',
    description: 'Build meaningful bonds with intelligent NPCs. Date, propose, hold weddings, and start your own family with offspring carrying inherited traits.'
  },
  {
    icon: Briefcase,
    color: '#9d4edd',
    title: 'Careers & Higher Education',
    description: 'Enroll in universities, earn degrees, and unlock over 50+ career tracks—from corporate executives and doctors to freelance artists and tech founders.'
  },
  {
    icon: SunMedium,
    color: '#ff9e00',
    title: 'Dynamic Time & Weather Systems',
    description: 'Watch the world transform with realistic day/night cycles, seasonal changes, and weather effects like rain and snow that directly impact character needs.'
  },
  {
    icon: Building,
    color: '#00f5d4',
    title: 'Economy & Real Estate',
    description: 'Manage your finances, open savings accounts, flip houses, buy vehicles, and upgrade your living environment to unlock bonus mood perks.'
  },
  {
    icon: Smartphone,
    color: '#38bdf8',
    title: 'Cross-Platform Mobile & PC',
    description: 'Designed natively for both desktop WASD controls and intuitive mobile virtual joysticks with smooth performance powered by Godot 4.'
  }
];

export default function FeatureShowcase() {
  return (
    <section id="features" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">// GAMEPLAY MECHANICS</span>
          <h2 className="section-title">
            Everything You Need for a <span className="gradient-text">Second Life</span>
          </h2>
          <p className="section-subtitle">
            Eternora combines deep life-simulation mechanics with clean 2D pixel-art aesthetics to create an immersive world of choices.
          </p>
        </div>

        <div className="grid-3">
          {FEATURES.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div key={idx} className="glass-panel" style={{
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Background icon glow */}
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '100px',
                  height: '100px',
                  background: `radial-gradient(circle, ${feat.color}25 0%, transparent 70%)`,
                  filter: 'blur(20px)',
                  pointerEvents: 'none'
                }} />

                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: `${feat.color}15`,
                  border: `1px solid ${feat.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'content: center',
                  color: feat.color,
                  marginBottom: '8px'
                }}>
                  <IconComponent size={28} />
                </div>

                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'white', fontFamily: 'Space Grotesk, sans-serif' }}>
                  {feat.title}
                </h3>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
