import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function CommunitySection() {
  return (
    <section id="community" style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>

      {/* Ambient glows behind the cards */}
      <div style={{
        position: 'absolute', left: '15%', top: '50%', transform: 'translateY(-50%)',
        width: '380px', height: '380px',
        background: 'radial-gradient(circle, rgba(0,180,255,0.22) 0%, transparent 70%)',
        filter: 'blur(70px)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', right: '15%', top: '50%', transform: 'translateY(-50%)',
        width: '380px', height: '380px',
        background: 'radial-gradient(circle, rgba(66,103,178,0.22) 0%, transparent 70%)',
        filter: 'blur(70px)', pointerEvents: 'none'
      }} />

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-tag">// JOIN THE COMMUNITY</span>
          <h2 className="section-title">
            Stay Connected with <span className="gradient-text">Eternora</span>
          </h2>
          <p className="section-subtitle">
            Follow us for early access announcements, developer updates, community events, and behind-the-scenes content.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '28px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>

          {/* Telegram Card */}
          <a
            href="https://t.me/eternora_life_simulator"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div
              className="community-card"
              style={{
                padding: '40px 32px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, rgba(0,136,204,0.18) 0%, rgba(0,180,255,0.08) 100%)',
                border: '1.5px solid rgba(0,180,255,0.4)',
                boxShadow: '0 0 24px rgba(0,180,255,0.3), 0 0 60px rgba(0,136,204,0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                animation: 'telegramGlow 3s ease-in-out infinite',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 0 40px rgba(0,180,255,0.65), 0 0 80px rgba(0,136,204,0.3)';
                e.currentTarget.style.border = '1.5px solid rgba(0,180,255,0.8)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 0 24px rgba(0,180,255,0.3), 0 0 60px rgba(0,136,204,0.12)';
                e.currentTarget.style.border = '1.5px solid rgba(0,180,255,0.4)';
              }}
            >
              {/* Corner shimmer */}
              <div style={{
                position: 'absolute', top: 0, right: 0, width: '120px', height: '120px',
                background: 'radial-gradient(circle at top right, rgba(0,180,255,0.25), transparent 70%)',
                pointerEvents: 'none'
              }} />

              {/* Icon */}
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #0088cc, #29b6f6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 24px rgba(0,180,255,0.7), 0 0 50px rgba(0,136,204,0.3)',
                flexShrink: 0
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
              </div>

              {/* Text */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '1.4rem', fontWeight: 800, color: '#29b6f6',
                  fontFamily: 'Space Grotesk', marginBottom: '8px'
                }}>
                  Telegram Channel
                </div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '4px' }}>
                  Get instant game updates, patch notes, early access drops, and connect with the Eternora community in real time.
                </div>
              </div>

              {/* CTA */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #0088cc, #29b6f6)',
                color: 'white', fontWeight: 700, fontSize: '0.95rem',
                boxShadow: '0 4px 18px rgba(0,180,255,0.4)',
                width: '100%', justifyContent: 'center'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Join Telegram
                <ExternalLink size={15} />
              </div>
            </div>
          </a>

          {/* Facebook Card */}
          <a
            href="https://www.facebook.com/profile.php?id=61592330314261"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div
              className="community-card"
              style={{
                padding: '40px 32px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, rgba(24,119,242,0.18) 0%, rgba(100,160,255,0.08) 100%)',
                border: '1.5px solid rgba(100,140,255,0.4)',
                boxShadow: '0 0 24px rgba(66,103,178,0.35), 0 0 60px rgba(24,119,242,0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                animation: 'facebookGlow 3s ease-in-out infinite 1.5s',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 0 40px rgba(100,140,255,0.65), 0 0 80px rgba(24,119,242,0.3)';
                e.currentTarget.style.border = '1.5px solid rgba(100,140,255,0.8)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 0 24px rgba(66,103,178,0.35), 0 0 60px rgba(24,119,242,0.12)';
                e.currentTarget.style.border = '1.5px solid rgba(100,140,255,0.4)';
              }}
            >
              {/* Corner shimmer */}
              <div style={{
                position: 'absolute', top: 0, right: 0, width: '120px', height: '120px',
                background: 'radial-gradient(circle at top right, rgba(100,140,255,0.25), transparent 70%)',
                pointerEvents: 'none'
              }} />

              {/* Icon */}
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #1877f2, #64a0ff)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 24px rgba(100,140,255,0.7), 0 0 50px rgba(24,119,242,0.3)',
                flexShrink: 0
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>

              {/* Text */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '1.4rem', fontWeight: 800, color: '#64a0ff',
                  fontFamily: 'Space Grotesk', marginBottom: '8px'
                }}>
                  Facebook Page
                </div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '4px' }}>
                  Like our page for news, community events, player spotlights, and feature reveals leading up to launch.
                </div>
              </div>

              {/* CTA */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #1877f2, #64a0ff)',
                color: 'white', fontWeight: 700, fontSize: '0.95rem',
                boxShadow: '0 4px 18px rgba(100,140,255,0.4)',
                width: '100%', justifyContent: 'center'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Follow on Facebook
                <ExternalLink size={15} />
              </div>
            </div>
          </a>

        </div>
      </div>

      <style>{`
        @keyframes telegramGlow {
          0%, 100% { box-shadow: 0 0 24px rgba(0,180,255,0.3), 0 0 60px rgba(0,136,204,0.12); }
          50% { box-shadow: 0 0 36px rgba(0,180,255,0.55), 0 0 80px rgba(0,136,204,0.25); }
        }
        @keyframes facebookGlow {
          0%, 100% { box-shadow: 0 0 24px rgba(66,103,178,0.35), 0 0 60px rgba(24,119,242,0.12); }
          50% { box-shadow: 0 0 36px rgba(100,140,255,0.6), 0 0 80px rgba(24,119,242,0.25); }
        }
        @media (max-width: 640px) {
          #community .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
