import React, { useEffect, useRef, useState } from 'react';
import { HERO_HIGHLIGHTS } from '../data/clidemyData';
import { speakText, stopSpeech } from '../utils/speech';
import './Hero.css';

export default function Hero() {
  const [speechNotice, setSpeechNotice] = useState('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const videoRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e) => setPrefersReducedMotion(e.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      stopSpeech();
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || prefersReducedMotion) return;

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [prefersReducedMotion]);

  const handleReadWelcome = () => {
    const ok = speakText(
      'Welcome to CliDemy! Explore happy stories about nature, sunshine power, and clean cars with Riya, Dr. Root, Tom, and Roger.',
      () => setSpeechNotice('Read-aloud is not supported in this browser.')
    );
    if (ok) setSpeechNotice('');
  };

  return (
    <section id="hero" className="hero-section">
      {/* Full-bleed Hero Background Video or Reduced-Motion Static Fallback */}
      {!prefersReducedMotion ? (
        <video
          ref={videoRef}
          className="hero-bg-video"
          src="/videos/riya-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          preload="auto"
          aria-hidden="true"
        />
      ) : (
        <div className="hero-reduced-fallback" aria-hidden="true" />
      )}

      {/* Subtle Gradient Scrim for Text Contrast */}
      <div className="hero-video-overlay" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="pill-dot" aria-hidden="true" />
            <span>Climate Fun for Kids • Ages 3–8</span>
          </div>

          <h1 className="hero-title">
            Big Climate Adventures for <span className="title-highlight">Curious Little Minds</span>
          </h1>

          <p className="hero-subtitle">
            Explore happy stories with <strong>Riya</strong>, <strong>Dr. Root</strong>,{' '}
            <strong>Tom</strong>, and <strong>Roger</strong>! Meet friendly microbes, sunshine power,
            and clean electric cars.
          </p>

          <div className="hero-actions">
            <a href="#worlds" className="btn btn-primary">
              <span aria-hidden="true">🌍</span> Explore Worlds
            </a>
            <a href="#videos" className="btn btn-secondary">
              <span aria-hidden="true">🎬</span> Watch Shorts
            </a>
            <button
              type="button"
              className="btn btn-sky"
              onClick={handleReadWelcome}
              aria-label="Read welcome message aloud"
            >
              <span aria-hidden="true">🔊</span> Read to Me
            </button>
          </div>

          {speechNotice && (
            <p role="status" className="hero-speech-notice">
              {speechNotice}
            </p>
          )}

          <div className="hero-highlights" aria-label="CliDemy key facts">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className={`highlight-chip accent-${item.accent}`}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
