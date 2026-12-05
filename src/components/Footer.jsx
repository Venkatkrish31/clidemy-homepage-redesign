import React from 'react';
import { OFFICIAL_LINKS } from '../data/clidemyData';
import { BrandLogo, WaveDivider } from './Illustrations';
import './Footer.css';

function SocialIcon({ type }) {
  if (type === 'youtube') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer({ onSelectRealm }) {
  const jumpToRealm = (realmId) => {
    if (onSelectRealm) {
      onSelectRealm(realmId);
    }
    const target = document.getElementById('worlds');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer-wrap">
      <WaveDivider fill="#102b22" bg="#effbf5" />
      <div className="site-footer">
        {/* Subtle decorative environmental motifs */}
        <div className="footer-decor" aria-hidden="true">
          <svg className="footer-leaf-left" width="110" height="110" viewBox="0 0 110 110" fill="none">
            <path
              d="M18 86C18 42 52 16 94 20C90 62 64 94 26 94C21 94 18 91 18 86Z"
              fill="#22C55E"
              opacity="0.12"
            />
          </svg>
          <svg className="footer-sun-right" width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="70" cy="50" r="38" fill="#FBBF24" opacity="0.1" />
            <path
              d="M28 24L31 32L39 35L31 38L28 46L25 38L17 35L25 32Z"
              fill="#38BDF8"
              opacity="0.28"
            />
          </svg>
        </div>

        <div className="container footer-inner">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <a href="#hero" className="footer-brand">
                <BrandLogo size={42} />
                <div className="footer-brand-text">
                  <span className="footer-brand-name">CliDemy</span>
                  <span className="footer-brand-sub">The Climate Academy</span>
                </div>
              </a>
              <p className="footer-mission">
                CliDemy — The Climate Academy is on a mission to bring climate education, skilling,
                and action to 1 billion people by 2030 and 3 billion by 2035 through engaging
                stories and accessible science.
              </p>
              <div className="footer-badges" aria-label="Educational highlights">
                <span className="footer-pill pill-green">🌱 Ages 3–8</span>
                <span className="footer-pill pill-sun">☀️ Story-Led Science</span>
                <span className="footer-pill pill-sky">🌍 3 Living Worlds</span>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading heading-amber">Navigation</h4>
              <ul>
                <li>
                  <a href="#hero">Home</a>
                </li>
                <li>
                  <a href="#meet-riya">Meet the Crew</a>
                </li>
                <li>
                  <a href="#programmes">Learning Programmes</a>
                </li>
                <li>
                  <a href="#worlds">Miniature Worlds</a>
                </li>
                <li>
                  <a href="#videos">Shorts Universe</a>
                </li>
                <li>
                  <a href="#play">PlayZone Game</a>
                </li>
                <li>
                  <a href="#parents">For Parents</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading heading-emerald">Video Realms</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => jumpToRealm('microbes')}>
                    🦠 Microbes Forest &amp; Bio-Recycling
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => jumpToRealm('solar')}>
                    ☀️ Solar City &amp; Agrivoltaics
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => jumpToRealm('ev')}>
                    ⚡ EV Street &amp; Clean Mobility
                  </button>
                </li>
                <li>
                  <a href={OFFICIAL_LINKS.storyPage} target="_blank" rel="noopener noreferrer">
                    📖 The CliDemy Story ↗
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading heading-sky">Connect</h4>
              <ul className="footer-social-list">
                <li>
                  <a
                    href={OFFICIAL_LINKS.youtubeChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill social-youtube"
                  >
                    <SocialIcon type="youtube" />
                    <span>YouTube (@CliDemy)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill social-linkedin"
                  >
                    <SocialIcon type="linkedin" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill social-twitter"
                  >
                    <SocialIcon type="twitter" />
                    <span>X / Twitter (@clidemy)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 CliDemy - The Climate Academy. All rights reserved.</p>
            <p className="footer-hero-tag">🌿 Designed for 1 Billion Climate Heroes</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
