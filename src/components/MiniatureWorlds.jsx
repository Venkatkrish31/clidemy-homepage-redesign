import React, { useEffect, useRef, useState } from 'react';
import { MINIATURE_WORLDS } from '../data/clidemyData';
import { speakText, stopSpeech } from '../utils/speech';
import { SectionDecorations, WorldDioramaIllustration } from './Illustrations';
import './MiniatureWorlds.css';

const WORLD_ICONS = {
  microbes: '🦠',
  solar: '☀️',
  ev: '⚡',
};

export default function MiniatureWorlds({ activeRealm, onSelectRealm, onPlayVideo }) {
  const [speechNotice, setSpeechNotice] = useState('');
  const [failedVideos, setFailedVideos] = useState({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const videoRef = useRef(null);

  const world = MINIATURE_WORLDS.find((item) => item.id === activeRealm) || MINIATURE_WORLDS[0];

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
    if (!videoEl || prefersReducedMotion || failedVideos[world.id]) return undefined;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.volume = 0;
    videoEl.currentTime = 0;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }

    return () => {
      videoEl.pause();
    };
  }, [world.id, prefersReducedMotion, failedVideos]);

  const handleSelectRealm = (realmId) => {
    stopSpeech();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (onSelectRealm) onSelectRealm(realmId);
  };

  const handleReadWorld = () => {
    const ok = speakText(`${world.name}. ${world.description}`, () =>
      setSpeechNotice('Read-aloud is not supported in this browser.')
    );
    if (ok) setSpeechNotice('');
  };

  const handleVideoError = (worldId) => {
    setFailedVideos((prev) => (prev[worldId] ? prev : { ...prev, [worldId]: true }));
  };

  const showFallback = prefersReducedMotion || Boolean(failedVideos[world.id]) || !world.videoSrc;

  return (
    <section id="worlds" className="section-pad worlds-section">
      <SectionDecorations variant="garden" />

      <div className="container worlds-container">
        <div className="section-header reveal">
          <span className="section-eyebrow eyebrow-sky">Interactive Biome Map</span>
          <h2 className="section-title">Explore the Miniature Worlds of CliDemy</h2>
          <p className="section-subtitle">
            Tap a world below to explore cartoon scenes and watch real episodes!
          </p>
        </div>

        <div className="world-tabs reveal" role="tablist" aria-label="Choose a miniature learning world">
          {MINIATURE_WORLDS.map((item) => {
            const isSelected = item.id === world.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`world-tab accent-${item.accent} ${isSelected ? 'is-active' : ''}`}
                onClick={() => handleSelectRealm(item.id)}
              >
                <span className="world-tab-icon" aria-hidden="true">
                  {WORLD_ICONS[item.id] || '🌍'}
                </span>
                <span className="world-tab-title">{item.name}</span>
                <span className="world-tab-meta">{item.episodeCount}</span>
              </button>
            );
          })}
        </div>

        <div className="reveal">
          <div
            className={`world-stage accent-${world.accent}`}
            role="tabpanel"
            aria-label={`${world.name} details and episodes`}
          >
            <div className="world-diorama-col">
              <div className="diorama-frame anim-pop-in" key={world.id}>
                {showFallback ? (
                  <WorldDioramaIllustration worldId={world.id} />
                ) : (
                  <video
                    ref={videoRef}
                    key={world.id}
                    src={world.videoSrc}
                    className="world-bg-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                    preload="metadata"
                    aria-hidden="true"
                    onError={() => handleVideoError(world.id)}
                  />
                )}
              </div>

              <div className="world-info">
                <div className="world-meta-row">
                  <span className="world-realm-pill">{world.realmType}</span>
                  <span className="world-guides-tag">{world.guides}</span>
                </div>
                <h3>{world.name}</h3>
                <p>{world.description}</p>
                <div className="world-action-row">
                  <a
                    href={world.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary world-playlist-btn"
                  >
                    ▶ Watch All {world.episodeCount} on YouTube ↗
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReadWorld}
                    aria-label={`Read about ${world.name} aloud`}
                  >
                    🔊 Read to me
                  </button>
                </div>
                {speechNotice && (
                  <p role="status" style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '8px' }}>
                    {speechNotice}
                  </p>
                )}
              </div>
            </div>

            <div className="world-episodes-col">
              <div className="episodes-header">
                <h4>Episodes in {world.name}</h4>
                <span>Tap any episode to watch</span>
              </div>

              <ul className="episodes-list">
                {world.episodes.map((ep) => (
                  <li key={ep.videoId}>
                    <button
                      type="button"
                      className={`episode-row accent-${world.accent}`}
                      onClick={() =>
                        onPlayVideo({
                          id: ep.videoId,
                          title: `${ep.ep} — ${ep.title}`,
                          tag: world.name,
                          url: ep.url,
                        })
                      }
                    >
                      <span className="ep-code">{ep.ep}</span>
                      <span className="ep-title">{ep.title}</span>
                      <span className="ep-duration">{ep.duration}</span>
                      <span className="ep-play" aria-hidden="true">
                        ▶
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
