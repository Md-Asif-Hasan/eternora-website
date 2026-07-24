import React, { useState } from 'react';
import { Sun, CloudRain, Snowflake, Cloud, User, Sparkles, Heart, Activity, DollarSign, Award } from 'lucide-react';

const LIFE_STAGES = [
  { id: 'baby', label: 'Infancy (Age 0-3)', stats: { health: 95, energy: 60, social: 80, fun: 90, career: 'Toddler Care' } },
  { id: 'child', label: 'Childhood (Age 4-12)', stats: { health: 98, energy: 95, social: 85, fun: 95, career: 'Elementary School' } },
  { id: 'teen', label: 'Teens (Age 13-19)', stats: { health: 90, energy: 85, social: 75, fun: 80, career: 'High School Student' } },
  { id: 'youngadult', label: 'Young Adult (Age 20-35)', stats: { health: 95, energy: 90, social: 88, fun: 85, career: 'University / Jr. Exec' } },
  { id: 'middleaged', label: 'Middle-Aged (Age 36-55)', stats: { health: 80, energy: 75, social: 80, fun: 70, career: 'Senior Director' } },
  { id: 'senior', label: 'Senior (Age 56-70)', stats: { health: 70, energy: 65, social: 85, fun: 75, career: 'Retired / Consultant' } },
  { id: 'ancient', label: 'Ancient (Age 70+)', stats: { health: 60, energy: 50, social: 90, fun: 80, career: 'Family Elder / Legacy' } }
];

const WEATHER_OPTIONS = [
  { id: 'sunny', label: 'Sunny Day', icon: Sun, color: '#ff9e00' },
  { id: 'cloudy', label: 'Overcast', icon: Cloud, color: '#94a3b8' },
  { id: 'rainy', label: 'Rainstorm', icon: CloudRain, color: '#38bdf8' },
  { id: 'snowy', label: 'Snowfall', icon: Snowflake, color: '#00f5d4' }
];

export default function AgeSpritePreviewer() {
  const [gender, setGender] = useState('male');
  const [selectedStage, setSelectedStage] = useState('youngadult');
  const [selectedWeather, setSelectedWeather] = useState('sunny');

  const currentStageObj = LIFE_STAGES.find(s => s.id === selectedStage) || LIFE_STAGES[3];

  // Map to asset filename format: e.g. youngadult_male_sunny.png
  const getImageSrc = () => {
    let stageKey = selectedStage;
    if (stageKey === 'senior') stageKey = 'senior';
    // Fallback logic for available files
    const filename = `${stageKey}_${gender}_${selectedWeather}.png`;
    return `/assets/age_sprites/${filename}`;
  };

  return (
    <section id="age-preview" style={{ padding: '100px 0', background: 'rgba(15, 18, 30, 0.4)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="section-tag">// CHARACTER PROGRESSION & ENVIRONMENT</span>
          <h2 className="section-title">
            Interactive <span className="gradient-text">Life & Weather Simulator</span>
          </h2>
          <p className="section-subtitle">
            Preview how your character's sprite artwork and mood stats transform across different life stages and weather conditions in Eternora.
          </p>
        </div>

        <div className="glass-panel" style={{
          padding: '32px',
          borderRadius: '24px',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          gap: '36px',
          alignItems: 'start'
        }}>
          {/* Controls Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            {/* Gender Toggle */}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', display: 'block', marginBottom: '10px' }}>
                SELECT GENDER
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  onClick={() => setGender('male')}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: gender === 'male' ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.1)',
                    background: gender === 'male' ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255,255,255,0.03)',
                    color: gender === 'male' ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.2s'
                  }}
                >
                  <User size={16} /> Male
                </button>
                <button
                  onClick={() => setGender('female')}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: gender === 'female' ? '1px solid var(--accent-pink)' : '1px solid rgba(255,255,255,0.1)',
                    background: gender === 'female' ? 'rgba(255, 42, 133, 0.15)' : 'rgba(255,255,255,0.03)',
                    color: gender === 'female' ? 'var(--accent-pink)' : 'var(--text-muted)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'center',
                    gap: '8px',
                    transition: 'all 0.2s'
                  }}
                >
                  <User size={16} /> Female
                </button>
              </div>
            </div>

            {/* Life Stage Selection */}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', display: 'block', marginBottom: '10px' }}>
                LIFE STAGE
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {LIFE_STAGES.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => setSelectedStage(stage.id)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: selectedStage === stage.id ? '1px solid var(--accent-purple)' : '1px solid transparent',
                      background: selectedStage === stage.id ? 'rgba(157, 78, 221, 0.2)' : 'rgba(255,255,255,0.03)',
                      color: selectedStage === stage.id ? '#d8b4fe' : 'var(--text-muted)',
                      textAlign: 'left',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'space-between',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span>{stage.label}</span>
                    {selectedStage === stage.id && <Sparkles size={14} color="#d8b4fe" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Weather Selection */}
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Press Start 2P', display: 'block', marginBottom: '10px' }}>
                ENVIRONMENT & WEATHER
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {WEATHER_OPTIONS.map((weather) => {
                  const WeatherIcon = weather.icon;
                  const isSelected = selectedWeather === weather.id;
                  return (
                    <button
                      key={weather.id}
                      onClick={() => setSelectedWeather(weather.id)}
                      style={{
                        padding: '10px',
                        borderRadius: '8px',
                        border: isSelected ? `1px solid ${weather.color}` : '1px solid rgba(255,255,255,0.1)',
                        background: isSelected ? `${weather.color}20` : 'rgba(255,255,255,0.03)',
                        color: isSelected ? weather.color : 'var(--text-muted)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <WeatherIcon size={16} /> {weather.label}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Display & Stats Panel */}
          <div style={{
            background: 'rgba(9, 10, 16, 0.7)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', pb: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', fontFamily: 'Space Grotesk' }}>
                  {gender === 'male' ? 'Male' : 'Female'} - {currentStageObj.label}
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)' }}>
                  Active Season: {selectedWeather.toUpperCase()} ATMOSPHERE
                </span>
              </div>
              <div className="pixel-badge" style={{ background: 'rgba(0, 245, 212, 0.1)', borderColor: '#00f5d4', color: '#00f5d4' }}>
                <Award size={14} /> STATUS: ACTIVE
              </div>
            </div>

            {/* Sprite Display Box */}
            <div style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              background: '#06070a',
              border: '1px solid rgba(0, 242, 254, 0.2)',
              minHeight: '320px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inner 0 0 30px rgba(0,0,0,0.8)'
            }}>
              <img 
                src={getImageSrc()} 
                alt={`${selectedStage} ${gender}`}
                onError={(e) => {
                  // Fallback image if specific combo filename differs
                  e.target.src = '/assets/previews/Generated Image July 24, 2026 - 11_32AM.png';
                }}
                style={{
                  maxHeight: '360px',
                  width: '100%',
                  objectFit: 'contain',
                  transition: 'transform 0.3s ease, opacity 0.3s ease'
                }}
              />

              {/* Overlay weather tag */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(9, 10, 16, 0.8)',
                backdropFilter: 'blur(8px)',
                padding: '6px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '0.75rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Sparkles size={12} color="#00f2fe" /> 2D Sprite Art
              </div>
            </div>

            {/* Sim Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff2a85', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                  <Heart size={14} /> HEALTH
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${currentStageObj.stats.health}%`, height: '100%', background: '#ff2a85', borderRadius: '4px' }} />
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff9e00', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                  <Activity size={14} /> ENERGY
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${currentStageObj.stats.energy}%`, height: '100%', background: '#ff9e00', borderRadius: '4px' }} />
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00f2fe', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                  <Sparkles size={14} /> SOCIAL
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${currentStageObj.stats.social}%`, height: '100%', background: '#00f2fe', borderRadius: '4px' }} />
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00f5d4', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                  <DollarSign size={14} /> CAREER
                </div>
                <div style={{ fontSize: '0.75rem', color: 'white', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentStageObj.stats.career}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
      <style>{`
        @media (max-width: 992px) {
          #age-preview .glass-panel {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
