import React, { useState } from 'react';
import { LEARNING_PROGRAMMES } from '../data/clidemyData';
import { ProgrammeIllustration, SectionDecorations } from './Illustrations';
import './ProgrammeCards.css';

const FILTERS = [
  { key: 'all', label: '✨ All Programmes' },
  { key: 'nature', label: '🌿 Nature & Bio' },
  { key: 'cleantech', label: '☀️ Clean Tech' },
  { key: 'quickbites', label: '🎬 Quick Bites' },
];

export default function ProgrammeCards({ onSelectRealm }) {
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(LEARNING_PROGRAMMES[0].id);
  const [failedImages, setFailedImages] = useState({});

  const visible =
    filter === 'all'
      ? LEARNING_PROGRAMMES
      : LEARNING_PROGRAMMES.filter((item) => item.category === filter);

  const handleExplore = (item) => {
    if (item.realmKey && onSelectRealm) {
      onSelectRealm(item.realmKey);
    }
    const target = document.querySelector(item.targetHref);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleImageError = (id) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section id="programmes" className="section-pad programmes-section">
      <SectionDecorations variant="sky" />

      <div className="container programmes-container">
        <div className="section-header reveal">
          <span className="section-eyebrow eyebrow-amber">Interactive Learning Programmes</span>
          <h2 className="section-title">Playful Pathways to Planet Science</h2>
          <p className="section-subtitle">
            Filter by topic and tap any card to peek inside what children aged 3–8 discover across
            CliDemy&apos;s animated series.
          </p>
        </div>

        <div className="programme-filters reveal" role="group" aria-label="Filter learning programmes">
          {FILTERS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`filter-pill ${filter === tab.key ? 'is-active' : ''}`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="programme-grid">
          {visible.map((item) => {
            const isExpanded = expandedId === item.id;
            const useImage = Boolean(item.imageSrc) && !failedImages[item.id];

            return (
              <article
                key={item.id}
                className={`programme-card accent-${item.accent} anim-pop-in`}
              >
                <div className="programme-top-row">
                  <div className="programme-illust-box">
                    {useImage ? (
                      <img
                        src={item.imageSrc}
                        alt={`${item.title} — ${item.categoryLabel}`}
                        className="programme-card-img"
                        onError={() => handleImageError(item.id)}
                      />
                    ) : (
                      <ProgrammeIllustration id={item.id} />
                    )}
                  </div>
                  <div className="programme-meta-badges">
                    <span className="programme-category">{item.categoryLabel}</span>
                    <span className="programme-count">{item.badge}</span>
                  </div>
                </div>

                <h3>{item.title}</h3>
                <p className="programme-subtitle">{item.subtitle}</p>
                <p className="programme-summary">{item.summary}</p>

                <button
                  type="button"
                  className="discover-toggle"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                >
                  <span>{isExpanded ? 'Hide discoveries' : 'What kids discover'}</span>
                  <span className="toggle-badge" aria-hidden="true">
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>

                {isExpanded && (
                  <ul className="discover-list anim-pop-in">
                    {item.discoveries.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                <div className="programme-footer">
                  <button
                    type="button"
                    className={`btn programme-cta-btn accent-${item.accent}`}
                    onClick={() => handleExplore(item)}
                  >
                    {item.realmKey ? 'Step Into This World →' : 'Watch Shorts →'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
