import React, { useState } from 'react';
import { X, Sun, Cloud, CloudRain, Snowflake, Info } from 'lucide-react';

// Curated selection of age + weather combos from the progression library
const GALLERY_ITEMS = [
  {
    src: '/assets/age_sprites/baby_female_rainy.png',
    stage: 'Infancy',
    weather: 'Rainy',
    weatherIcon: CloudRain,
    weatherColor: '#38bdf8',
    title: 'Infancy — Rainy Day',
    desc: 'Babies in Eternora are sheltered from weather, but the environment around them shifts with the seasons. Mood is primarily influenced by sleep and hunger at this stage.',
    tag: 'Stage 1 of 7'
  },
  {
    src: '/assets/age_sprites/child_female_cloudy.png',
    stage: 'Childhood',
    weather: 'Overcast',
    weatherIcon: Cloud,
    weatherColor: '#94a3b8',
    title: 'Childhood — Cloudy Afternoon',
    desc: 'Children explore the pixel city and form their first friendships. School performance affects future career options and social stats.',
    tag: 'Stage 2 of 7'
  },
  {
    src: '/assets/age_sprites/teen_male_snowy.png',
    stage: 'Teenage Years',
    weather: 'Snowy',
    weatherIcon: Snowflake,
    weatherColor: '#00f5d4',
    title: 'Teen — Winter Storm',
    desc: 'Teenage characters begin choosing elective classes, joining clubs, and entering the relationship system for the first time. Snowy weather reduces energy regeneration.',
    tag: 'Stage 3 of 7'
  },
  {
    src: '/assets/age_sprites/youngadult_female_sunny.png',
    stage: 'Young Adult',
    weather: 'Sunny',
    weatherIcon: Sun,
    weatherColor: '#ff9e00',
    title: 'Young Adult — Bright Summer',
    desc: 'The most dynamic stage. Characters can attend university, launch careers, enter romance, propose marriage, and purchase their first home.',
    tag: 'Stage 4 of 7'
  },
  {
    src: '/assets/age_sprites/middleaged_male_rainy.png',
    stage: 'Middle Age',
    weather: 'Rainy',
    weatherIcon: CloudRain,
    weatherColor: '#38bdf8',
    title: 'Middle Age — Stormy Evening',
    desc: 'Characters reach peak career ranks and family responsibilities grow. Rainy weather increases introspection — a bonus to creativity and writing skills.',
    tag: 'Stage 5 of 7'
  },
  {
    src: '/assets/age_sprites/senior_female_cloudy.png',
    stage: 'Senior',
    weather: 'Overcast',
    weatherIcon: Cloud,
    weatherColor: '#94a3b8',
    title: 'Senior — Quiet Overcast Day',
    desc: 'Seniors transition into retirement and mentorship roles. Social bonds deepen with children and grandchildren, unlocking legacy events.',
    tag: 'Stage 6 of 7'
  },
  {
    src: '/assets/age_sprites/veryelderly_female_snowy.png',
    stage: 'Very Elderly',
    weather: 'Snowy',
    weatherIcon: Snowflake,
    weatherColor: '#00f5d4',
    title: 'Very Elderly — First Snowfall',
    desc: 'The final stage. Characters reflect on a lifetime of choices. Their accumulated wealth, relationships, and reputation shape the legacy they leave behind.',
    tag: 'Stage 7 of 7'
  },
  {
    src: '/assets/age_sprites/teen_female_rainy.png',
    stage: 'Teen — Female',
    weather: 'Rainy',
    weatherIcon: CloudRain,
    weatherColor: '#38bdf8',
    title: 'Teen Girl — Rainy School Day',
    desc: 'Female teen characters have unique dialogue trees and exclusive relationship paths. Rain lowers the Fun stat unless you visit an indoor venue.',
    tag: 'Character Art'
  },
  {
    src: '/assets/age_sprites/middleaged_female_snowy.png',
    stage: 'Middle-Aged — Female',
    weather: 'Snowy',
    weatherIcon: Snowflake,
    weatherColor: '#00f5d4',
    title: 'Middle-Aged Woman — Winter',
    desc: 'Snowy weather in mid-life can trigger special seasonal events — winter festivals, family gatherings, and end-of-year career evaluations.',
    tag: 'Character Art'
  },
];

const WEATHER_COLORS = {
  Sunny: '#ff9e00',
  Overcast: '#94a3b8',
  Rainy: '#38bdf8',
  Snowy: '#00f5d4',
};

export default function MediaGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" style={{ padding: '100px 0', background: 'rgba(9, 10, 16, 0.5)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-tag">// CHARACTER ART SHOWCASE</span>
          <h2 className="section-title">
            Meet the People of <span className="gradient-text">Eternora</span>
          </h2>
          <p className="section-subtitle">
            Every character in Eternora is visually represented through hand-crafted 2D concept art that changes with age, gender, and weather. 
            These are <strong style={{ color: 'white' }}>character art illustrations</strong> — not gameplay screenshots.
          </p>

          {/* Info callout */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 20px',
            borderRadius: '10px',
            background: 'rgba(157, 78, 221, 0.12)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            fontSize: '0.88rem',
            color: '#c4b5fd',
            maxWidth: '640px',
            margin: '0 auto'
          }}>
            <Info size={16} />
            Click any character to see their full stage description and game mechanic context.
          </div>
        </div>

        {/* Gallery Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px'
        }}>
          {GALLERY_ITEMS.map((item, idx) => {
            const WeatherIcon = item.weatherIcon;
            return (
              <div
                key={idx}
                onClick={() => setSelected(item)}
                className="glass-panel"
                style={{
                  padding: 0,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  border: '1px solid rgba(255, 255, 255, 0.07)'
                }}
              >
                {/* Image */}
                <div style={{ position: 'relative', aspectRatio: '3/4', background: '#06070a', overflow: 'hidden' }}>
                  <img
                    src={item.src}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />

                  {/* Top badges */}
                  <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{
                      background: 'rgba(9, 10, 16, 0.82)', backdropFilter: 'blur(6px)',
                      border: `1px solid ${item.weatherColor}55`,
                      borderRadius: '6px', padding: '3px 8px',
                      fontSize: '0.62rem', fontFamily: 'Press Start 2P',
                      color: item.weatherColor, display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                      <WeatherIcon size={10} /> {item.weather}
                    </span>
                  </div>

                  <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <span style={{
                      background: 'rgba(9, 10, 16, 0.82)', backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '6px', padding: '3px 8px',
                      fontSize: '0.6rem', fontFamily: 'Press Start 2P', color: 'var(--text-muted)'
                    }}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Bottom gradient overlay */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: '50%',
                    background: 'linear-gradient(to top, rgba(9,10,16,0.95), transparent)'
                  }} />
                </div>

                {/* Text block */}
                <div style={{ padding: '16px 18px 20px' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'white', fontFamily: 'Space Grotesk', marginBottom: '6px' }}>
                    {item.title}
                  </h4>
                  <p style={{
                    fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.55,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {selected && (
          <div
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 2000,
              background: 'rgba(6, 7, 10, 0.96)',
              backdropFilter: 'blur(24px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '24px'
            }}
          >
            <div
              onClick={e => e.stopPropagation()}
              style={{
                maxWidth: '900px', width: '100%',
                display: 'grid', gridTemplateColumns: '340px 1fr',
                gap: '32px', alignItems: 'start'
              }}
            >
              {/* Image */}
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: `1px solid ${WEATHER_COLORS[selected.weather] ?? '#ffffff33'}` }}>
                <img
                  src={selected.src}
                  alt={selected.title}
                  style={{ width: '100%', display: 'block', objectFit: 'cover' }}
                />
              </div>

              {/* Info */}
              <div>
                <button
                  onClick={() => setSelected(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }}
                >
                  <X size={18} /> Close
                </button>

                <span className="pixel-badge" style={{ marginBottom: '14px', display: 'inline-flex' }}>
                  {selected.tag}
                </span>

                <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'white', fontFamily: 'Space Grotesk', lineHeight: 1.2, marginBottom: '14px' }}>
                  {selected.title}
                </h2>

                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                  {selected.desc}
                </p>

                <div style={{
                  padding: '14px 18px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: '0.85rem', color: 'var(--text-dim)'
                }}>
                  <strong style={{ color: 'var(--text-muted)' }}>Note:</strong> This is concept art / character illustration used in the Eternora life sim. Final in-game sprite resolution and animations may differ.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 992px) {
          #gallery > .container > div:nth-child(3) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #gallery > .container > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
