import React, { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { WaveDivider } from './components/Illustrations';
import MeetGuides from './components/MeetGuides';
import MiniatureWorlds from './components/MiniatureWorlds';
import Navbar from './components/Navbar';
import ParentSection from './components/ParentSection';
import ProgrammeCards from './components/ProgrammeCards';
import VideoModal from './components/VideoModal';
import VideoSection from './components/VideoSection';
import PlayZone from "./components/PlayZone";

const SECTION_IDS = ['hero', 'meet-riya', 'programmes', 'worlds', 'videos', 'play', 'parents'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeRealm, setActiveRealm] = useState('microbes');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <WaveDivider fill="#ffffff" bg="#effbf5" />
        <MeetGuides />
        <ProgrammeCards onSelectRealm={setActiveRealm} />
        <MiniatureWorlds
          activeRealm={activeRealm}
          onSelectRealm={setActiveRealm}
          onPlayVideo={setActiveVideo}
        />
        <VideoSection onPlayVideo={setActiveVideo} />
        <PlayZone />
        <ParentSection />
      </main>

      <Footer onSelectRealm={setActiveRealm} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
