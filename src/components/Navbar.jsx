import React, { useEffect, useState } from 'react';
import { NAV_LINKS, OFFICIAL_LINKS } from '../data/clidemyData';
import { BrandLogo } from './Illustrations';
import './Navbar.css';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <BrandLogo size={40} />
          <div className="navbar-brand-text">
            <span className="brand-name">CliDemy</span>
            <span className="brand-tag">The Climate Academy</span>
          </div>
        </a>

        <nav className="navbar-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const id = item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={OFFICIAL_LINKS.storyPage}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Our Story
          </a>
        </nav>

        <div className="navbar-actions">
          <a
            href={OFFICIAL_LINKS.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary navbar-cta"
          >
            <span aria-hidden="true">▶</span> Watch Videos
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`hamburger ${menuOpen ? 'is-open' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar-mobile anim-pop-in" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={OFFICIAL_LINKS.storyPage}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            Our Story ↗
          </a>
          <a
            href={OFFICIAL_LINKS.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            ▶ Watch on YouTube
          </a>
        </nav>
      )}
    </header>
  );
}
