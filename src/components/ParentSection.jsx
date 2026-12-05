import React, { useState } from 'react';
import { OFFICIAL_LINKS, PARENT_FAQS, PARENT_PILLARS } from '../data/clidemyData';
import { SectionDecorations } from './Illustrations';
import './ParentSection.css';

const PILLAR_ICONS = {
  'age-fit': '🌱',
  'positive-science': '☀️',
  'short-format': '⏱️',
  'co-learn': '🏡',
};

export default function ParentSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="parents" className="section-pad parents-section">
      <SectionDecorations variant="garden" />

      <div className="container parents-container">
        <div className="section-header reveal">
          <span className="section-eyebrow eyebrow-emerald">Parents Corner • For Families</span>
          <h2 className="section-title">Calm, Hopeful Climate Learning You Can Trust</h2>
          <p className="section-subtitle">
            Made for children aged 3–8 with positive, science-backed stories families can enjoy
            together.
          </p>
        </div>

        <div className="parent-pillars-grid reveal">
          {PARENT_PILLARS.map((item) => (
            <article key={item.id} className={`parent-card accent-${item.accent}`}>
              <div className="parent-icon-badge" aria-hidden="true">
                {PILLAR_ICONS[item.id] || '✨'}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="parent-bottom-grid reveal">
          <div className="parent-colearn-box">
            <span className="colearn-badge">👨‍👩‍👧 Home Co-Learning Guide</span>
            <h3>3 Easy Ways to Explore Together</h3>
            <ol className="colearn-steps">
              <li>
                <span className="step-num" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Watch one 2-minute episode together</strong> from Microbes Forest, Solar
                  City, or EV Street.
                </div>
              </li>
              <li>
                <span className="step-num" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Ask Riya&apos;s favourite question:</strong> “Why does this happen, and
                  how does it help our planet?”
                </div>
              </li>
              <li>
                <span className="step-num" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Spot science around your home</strong>—sunlight on rooftops, kitchen food
                  scraps, or electric vehicles on your street.
                </div>
              </li>
            </ol>

            <div className="parent-cta-row">
              <a
                href={OFFICIAL_LINKS.storyPage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Read the Full CliDemy Story ↗
              </a>
            </div>
          </div>

          <div className="parent-faq-box">
            <h3>Parent Questions, Answered</h3>
            <div className="faq-list">
              {PARENT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="faq-answer anim-pop-in">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
