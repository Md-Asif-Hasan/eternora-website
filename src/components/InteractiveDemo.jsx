import React, { useState } from 'react';
import { Gamepad2, Sparkles, RefreshCw, Trophy, Heart, Briefcase, Zap, Star } from 'lucide-react';

const TRAITS = [
  { id: 'tech', label: 'Tech Prodigy', icon: Zap, color: '#00f2fe' },
  { id: 'creative', label: 'Creative Artist', icon: Sparkles, color: '#9d4edd' },
  { id: 'business', label: 'Corporate Tycoon', icon: Briefcase, color: '#00f5d4' },
  { id: 'romantic', label: 'Hopeless Romantic', icon: Heart, color: '#ff2a85' }
];

const RANDOM_NAMES = ['Alex Vance', 'Elena Vance', 'Jordan Drake', 'Sophia Miller', 'Lucas Sterling', 'Maya Lin'];

export default function InteractiveDemo() {
  const [charName, setCharName] = useState('Alex Sterling');
  const [selectedTrait, setSelectedTrait] = useState('tech');
  const [simulated, setSimulated] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [timeline, setTimeline] = useState([]);

  const generateTimeline = () => {
    setIsSimulating(true);
    setSimulated(false);

    setTimeout(() => {
      let events = [];
      if (selectedTrait === 'tech') {
        events = [
          { age: 5, icon: '🚀', text: 'Built first basic computer script using toy block editor.' },
          { age: 14, icon: '🏆', text: 'Won 1st place in Eternora High Hackathon.' },
          { age: 20, icon: '🎓', text: 'Graduated Computer Science with Magna Cum Laude.' },
          { age: 25, icon: '💻', text: 'Founded "PixelTech Systems" in downtown Eternora.' },
          { age: 34, icon: '💍', text: 'Married partner at Sunset Beach Chapel.' },
          { age: 48, icon: '📈', text: 'Company went public on Eternora Exchange! Net worth: $12.5M.' },
          { age: 80, icon: '👑', text: 'Passed away peacefully as a renowned tech legend.' }
        ];
      } else if (selectedTrait === 'creative') {
        events = [
          { age: 7, icon: '🎨', text: 'Painted first masterpiece on living room wall.' },
          { age: 16, icon: '🎵', text: 'Formed an indie pixel synth band with classmates.' },
          { age: 22, icon: '🌟', text: 'Exhibited solo gallery in Grand Eternora Art Museum.' },
          { age: 30, icon: '🏡', text: 'Purchased a cozy lakeside cottage in Pine Woods.' },
          { age: 45, icon: '📚', text: 'Published bestselling memoir: "Life in Pixels".' },
          { age: 75, icon: '🏛️', text: 'Awarded Lifetime Achievement in Arts & Music.' }
        ];
      } else if (selectedTrait === 'business') {
        events = [
          { age: 10, icon: '🍋', text: 'Ran a lucrative lemonade stand franchise.' },
          { age: 18, icon: '👔', text: 'Admitted to Eternora School of Business.' },
          { age: 27, icon: '🏢', text: 'Promoted to Chief Operations Officer at Apex Corp.' },
          { age: 38, icon: '🌆', text: 'Purchased penthouse suite overlooking the city.' },
          { age: 52, icon: '🗳️', text: 'Elected Mayor of Eternora City on economic platform.' },
          { age: 85, icon: '🏰', text: 'Left behind a multi-generational real estate dynasty.' }
        ];
      } else {
        events = [
          { age: 8, icon: '💖', text: 'Made lifelong best friend on the neighborhood playground.' },
          { age: 17, icon: '💌', text: 'Met high school sweetheart at the summer festival.' },
          { age: 24, icon: '💒', text: 'Held a fairy-tale wedding in Pixel Park.' },
          { age: 29, icon: '👶', text: 'Welcomed twins into the family.' },
          { age: 50, icon: '✈️', text: 'Traveled the world with spouse on 25th anniversary.' },
          { age: 82, icon: '❤️', text: 'Celebrated 60 years of love surrounded by 8 grandchildren.' }
        ];
      }

      setTimeline(events);
      setIsSimulating(false);
      setSimulated(true);
    }, 800);
  };

  const handleRandomizeName = () => {
    const random = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    setCharName(random);
  };

  return (
    <section id="interactive-demo" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="section-tag">// WEB MINI-SIMULATOR</span>
          <h2 className="section-title">
            Test Your <span className="gradient-text">Destiny Generator</span>
          </h2>
          <p className="section-subtitle">
            Configure a mini life profile below and see how Eternora's dynamic event engine simulates a complete lifetime outcome!
          </p>
        </div>

        <div className="glass-panel" style={{
          padding: '36px',
          borderRadius: '24px',
          maxWidth: '900px',
          margin: '0 auto',
          border: '1px solid rgba(157, 78, 221, 0.3)'
        }}>
          {/* Controls Form */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            
            {/* Name Input */}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', display: 'block', marginBottom: '10px' }}>
                CHARACTER NAME
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text"
                  value={charName}
                  onChange={(e) => setCharName(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(9, 10, 16, 0.8)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'white',
                    fontSize: '1rem',
                    fontFamily: 'Space Grotesk'
                  }}
                />
                <button
                  onClick={handleRandomizeName}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'var(--accent-cyan)',
                    cursor: 'pointer'
                  }}
                  title="Randomize Name"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
            </div>

            {/* Trait Selection */}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', display: 'block', marginBottom: '10px' }}>
                CORE LIFE FOCUS
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {TRAITS.map(t => {
                  const IconComp = t.icon;
                  const isSel = selectedTrait === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTrait(t.id)}
                      style={{
                        padding: '10px',
                        borderRadius: '8px',
                        border: isSel ? `1px solid ${t.color}` : '1px solid rgba(255,255,255,0.1)',
                        background: isSel ? `${t.color}20` : 'rgba(255,255,255,0.03)',
                        color: isSel ? t.color : 'var(--text-muted)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <IconComp size={16} /> {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Action Trigger */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <button 
              onClick={generateTimeline}
              disabled={isSimulating}
              className="btn-primary"
              style={{ padding: '16px 36px', fontSize: '1.1rem' }}
            >
              {isSimulating ? (
                <> <RefreshCw size={20} className="animate-spin" /> Simulating Life Path... </>
              ) : (
                <> <Gamepad2 size={20} /> Generate Life Story </>
              )}
            </button>
          </div>

          {/* Simulated Timeline Output */}
          {simulated && (
            <div style={{
              background: 'rgba(9, 10, 16, 0.8)',
              borderRadius: '16px',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              padding: '28px',
              animation: 'fadeIn 0.5s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: '12px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'white', fontFamily: 'Space Grotesk' }}>
                  Life Chronicle of {charName}
                </h3>
                <span className="pixel-badge" style={{ background: 'rgba(157, 78, 221, 0.2)', borderColor: '#9d4edd', color: '#d8b4fe' }}>
                  SIMULATED TIMELINE
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {timeline.map((item, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    <span style={{
                      fontFamily: 'Press Start 2P',
                      fontSize: '0.75rem',
                      color: 'var(--accent-cyan)',
                      minWidth: '70px'
                    }}>
                      AGE {item.age}
                    </span>
                    <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                    <span style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #interactive-demo .glass-panel > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
