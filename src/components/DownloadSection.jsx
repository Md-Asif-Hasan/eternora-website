import React from 'react';
import { Download, Monitor, Smartphone, Cpu, HardDrive, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function DownloadSection() {
  return (
    <section id="download" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Main CTA Container */}
        <div className="glass-panel" style={{
          padding: '60px 40px',
          borderRadius: '32px',
          background: 'linear-gradient(135deg, rgba(22, 27, 46, 0.9) 0%, rgba(157, 78, 221, 0.15) 100%)',
          border: '1px solid rgba(0, 242, 254, 0.4)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '60px'
        }}>
          <span className="section-tag">// ALPHA ACCESS</span>
          <h2 className="section-title" style={{ fontSize: '3rem' }}>
            Ready to Begin Your <span className="gradient-text">Second Life</span>?
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '36px' }}>
            Eternora is available for Windows PC and Android devices. Download the early access build or join our Discord community for continuous updates.
          </p>

          {/* Download Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
            
            <a href="#" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
              <Monitor size={22} /> Download for Windows (64-bit)
            </a>

            <a href="#" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
              <Smartphone size={22} color="#00f5d4" /> Get Android APK (Mobile)
            </a>

          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldCheck size={16} color="#00f5d4" /> Verified Clean Build</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={16} color="#00f2fe" /> Godot 4.4 Engine</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={16} color="#9d4edd" /> Offline Play Supported</span>
          </div>
        </div>

        {/* System Specs Table */}
        <div className="glass-panel" style={{ padding: '36px', borderRadius: '24px' }}>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', marginBottom: '24px', fontFamily: 'Space Grotesk' }}>
            System Requirements (PC / Desktop)
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="specs-grid">
            
            {/* Minimum Specs */}
            <div style={{ background: 'rgba(9, 10, 16, 0.6)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h4 style={{ color: 'var(--accent-cyan)', fontFamily: 'Press Start 2P', fontSize: '0.8rem', marginBottom: '16px' }}>
                MINIMUM REQUIREMENTS
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <li><strong>OS:</strong> Windows 10/11 (64-bit)</li>
                <li><strong>Processor:</strong> Dual Core 2.0 GHz+</li>
                <li><strong>Memory:</strong> 4 GB RAM</li>
                <li><strong>Graphics:</strong> OpenGL 3.3 compatible (Intel HD 4000)</li>
                <li><strong>Storage:</strong> 550 MB available space</li>
              </ul>
            </div>

            {/* Recommended Specs */}
            <div style={{ background: 'rgba(9, 10, 16, 0.6)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(157, 78, 221, 0.3)' }}>
              <h4 style={{ color: 'var(--accent-purple)', fontFamily: 'Press Start 2P', fontSize: '0.8rem', marginBottom: '16px' }}>
                RECOMMENDED SPECS
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <li><strong>OS:</strong> Windows 11 (64-bit)</li>
                <li><strong>Processor:</strong> Quad Core 3.0 GHz+</li>
                <li><strong>Memory:</strong> 8 GB RAM</li>
                <li><strong>Graphics:</strong> GTX 960 / RX 560 or equivalent</li>
                <li><strong>Storage:</strong> 1 GB available SSD space</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
      <style>{`
        @media (max-width: 768px) {
          .specs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
