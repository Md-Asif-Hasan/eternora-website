import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureShowcase from './components/FeatureShowcase';
import AgeSpritePreviewer from './components/AgeSpritePreviewer';
import InteractiveDemo from './components/InteractiveDemo';
import MediaGallery from './components/MediaGallery';
import DownloadSection from './components/DownloadSection';
import CommunitySection from './components/CommunitySection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <FeatureShowcase />
        <AgeSpritePreviewer />
        <InteractiveDemo />
        <MediaGallery />
        <DownloadSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
