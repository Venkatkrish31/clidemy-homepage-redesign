import React, { useEffect, useRef, useState } from 'react';
import { CHARACTER_CREW } from '../data/clidemyData';
import { speakText, stopSpeech } from '../utils/speech';
import { SectionDecorations } from './Illustrations';
import './MeetGuides.css';

export default function MeetGuides() {
  const [selectedCharId, setSelectedCharId] = useState(CHARACTER_CREW[0].id);
  const [playTrigger, setPlayTrigger] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [selectedQuestionId, setSelectedQuestionId] = useState(
    CHARACTER_CREW[0].questions[0].id
  );
  const [speechNotice, setSpeechNotice] = useState('');

  const mediaSlotRef = useRef(null);
  const videoRef = useRef(null);
  const answerPanelRef = useRef(null);
  const hasStartedRef = useRef(false);
  const videoCompletedRef = useRef(false);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    const slotEl = mediaSlotRef.current;
    if (!slotEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSectionVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(slotEl);
    return () => observer.disconnect();
  }, []);

  const currentChar =
    CHARACTER_CREW.find((c) => c.id === selectedCharId) || CHARACTER_CREW[0];

  const currentQuestion =
    currentChar.questions.find((q) => q.id === selectedQuestionId) ||
    currentChar.questions[0];

  const startPlayback = (videoEl, resetToStart) => {
    if (!videoEl) return;
    if (resetToStart) {
      videoEl.currentTime = 0;
    }
    videoEl.muted = false;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      });
    }
  };

  // Play from start whenever a character card is explicitly clicked
  useEffect(() => {
    if (playTrigger === 0) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoCompletedRef.current = false;
    hasStartedRef.current = true;
    startPlayback(videoEl, true);
  }, [selectedCharId, playTrigger]);

  // Handle section scroll visibility: start Riya on first view, pause on leave, resume if mid-play
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (!isSectionVisible) {
      if (!videoEl.paused) {
        videoEl.pause();
      }
      return;
    }

    if (videoCompletedRef.current || videoEl.ended) {
      return;
    }

    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      startPlayback(videoEl, true);
    } else if (videoEl.paused) {
      startPlayback(videoEl, false);
    }
  }, [isSectionVisible]);

  const handleSelectCharacter = (charId) => {
    stopSpeech();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    videoCompletedRef.current = false;
    hasStartedRef.current = true;
    setSelectedCharId(charId);
    setPlayTrigger((prev) => prev + 1);
    const nextChar = CHARACTER_CREW.find((c) => c.id === charId) || CHARACTER_CREW[0];
    setSelectedQuestionId(nextChar.questions[0].id);
  };

  const handleSelectQuestion = (questionId) => {
    stopSpeech();
    setSelectedQuestionId(questionId);

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 768px)').matches &&
      answerPanelRef.current
    ) {
      requestAnimationFrame(() => {
        const panelEl = answerPanelRef.current;
        if (!panelEl) return;
        const navbarEl = document.querySelector('.navbar-wrap');
        const navbarHeight = navbarEl ? navbarEl.getBoundingClientRect().height : 64;
        const targetTop =
          window.scrollY + panelEl.getBoundingClientRect().top - navbarHeight - 12;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        });
      });
    }
  };

  const handleReadAloud = () => {
    const ok = speakText(
      `${currentChar.name} says: ${currentQuestion.question} ${currentQuestion.answer} Fun fact: ${currentQuestion.funFact}`,
      () => setSpeechNotice('Read-aloud is not supported in this browser.')
    );
    if (ok) setSpeechNotice('');
  };

  const handleVideoEnded = () => {
    videoCompletedRef.current = true;
  };

  return (
    <section id="meet-riya" className="section-pad guides-section">
      <SectionDecorations variant="garden" />

      <div className="container guides-container">
        <div className="section-header reveal">
          <span className="section-eyebrow eyebrow-emerald">Meet the CliDemy Crew</span>
          <h2 className="section-title">Friendly Guides for Every Discovery</h2>
          <p className="section-subtitle">
            Tap a friend—<strong>Riya</strong>, <strong>Dr. Root</strong>, <strong>Tom</strong>,
            or <strong>Roger</strong>—then tap a question card!
          </p>
        </div>

        {/* 4-Character Interactive Strip */}
        <div className="crew-grid reveal" role="tablist" aria-label="Meet CliDemy characters">
          {CHARACTER_CREW.map((char) => {
            const isSelected = char.id === selectedCharId;
            return (
              <button
                key={char.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`crew-card accent-${char.accent} ${isSelected ? 'is-selected' : ''}`}
                onClick={() => handleSelectCharacter(char.id)}
              >
                <div className="crew-avatar">
                  <img
                    src={char.imageSrc}
                    alt={`${char.name} — ${char.role}`}
                    className="crew-avatar-img"
                  />
                </div>
                <div className="crew-meta">
                  <h3>{char.name}</h3>
                  <span className="crew-role">{char.role}</span>
                  <span className="crew-show">{char.appearance}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="guides-layout reveal">
          <div className="guide-portrait-card">
            <div className="guide-media-slot" ref={mediaSlotRef}>
              <video
                ref={videoRef}
                key={currentChar.id}
                src={currentChar.videoSrc}
                className="guide-intro-video"
                playsInline
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
                preload="auto"
                onEnded={handleVideoEnded}
                aria-label={`${currentChar.name} introduction video`}
              />
            </div>

            <div ref={answerPanelRef} className="guide-speech-box" aria-live="polite">
              <div className="speech-header">
                <span className={`speech-badge accent-${currentChar.accent}`}>
                  {currentChar.name} • {currentChar.role}
                </span>
                <button
                  type="button"
                  className="speech-read-btn"
                  onClick={handleReadAloud}
                  aria-label={`Read ${currentChar.name}'s answer aloud`}
                >
                  🔊 Read to me
                </button>
              </div>
              <p className="speech-quote">{currentChar.favoriteQuote}</p>
              <p className="speech-question">
                <strong>Q:</strong> {currentQuestion.question}
              </p>
              <p className="speech-desc">{currentQuestion.answer}</p>
              <div className="speech-fact">
                <strong>
                  {currentChar.name}&apos;s Fun Fact ({currentQuestion.badge}):
                </strong>{' '}
                {currentQuestion.funFact}
              </div>
              {speechNotice && (
                <p role="status" style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '8px' }}>
                  {speechNotice}
                </p>
              )}
            </div>
          </div>

          <div
            className="guide-pillars-grid"
            role="tablist"
            aria-label={`${currentChar.name}'s questions and answers`}
          >
            {currentChar.questions.map((item) => {
              const isSelected = item.id === currentQuestion.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`pillar-card accent-${item.accent} ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => handleSelectQuestion(item.id)}
                >
                  <span className="pillar-pill">{item.badge}</span>
                  <h3>{item.question}</h3>
                  <p>{item.teaser}</p>
                  <span className="pillar-tap-hint">
                    {isSelected ? '✓ Showing answer' : 'Tap to read answer →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
