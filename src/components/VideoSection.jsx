import React, { useEffect, useRef, useState } from 'react';
import { OFFICIAL_LINKS, QUIZZES, SHORTS_UNIVERSE } from '../data/clidemyData';
import { speakText, stopSpeech } from '../utils/speech';
import { SectionDecorations } from './Illustrations';
import './VideoSection.css';

const OPTION_LETTERS = ['A', 'B', 'C'];

export default function VideoSection({ onPlayVideo }) {
  const carouselRef = useRef(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [speechNotice, setSpeechNotice] = useState('');

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const currentQuiz = QUIZZES[quizIndex] || QUIZZES[0];
  const selectedOption = answers[currentQuiz.id] || null;
  const chosenOption = currentQuiz.options.find((opt) => opt.id === selectedOption);

  const correctCount = QUIZZES.reduce((sum, q) => {
    const picked = q.options.find((opt) => opt.id === answers[q.id]);
    return picked?.isCorrect ? sum + 1 : sum;
  }, 0);

  const answeredCount = Object.keys(answers).length;

  const scrollShorts = (direction) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: direction * 300,
      behavior: 'smooth',
    });
  };

  const handleSelectOption = (optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuiz.id]: optionId,
    }));
    const picked = currentQuiz.options.find((opt) => opt.id === optionId);
    if (picked) {
      speakText(picked.isCorrect ? currentQuiz.explanation : currentQuiz.hint);
    }
  };

  const handleReadQuestion = () => {
    const choicesText = currentQuiz.options
      .map((opt, idx) => `Option ${OPTION_LETTERS[idx]}: ${opt.label}`)
      .join('. ');
    const ok = speakText(`${currentQuiz.question} ${choicesText}`, () =>
      setSpeechNotice('Read-aloud is not supported in this browser.')
    );
    if (ok) setSpeechNotice('');
  };

  const handleNextQuiz = () => {
    stopSpeech();
    if (quizIndex < QUIZZES.length - 1) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setQuizIndex(0);
      setAnswers({});
    }
  };

  return (
    <section id="videos" className="section-pad videos-section">
      <SectionDecorations variant="coral" />

      <div className="container videos-container">
        <div className="section-header reveal">
          <span className="section-eyebrow eyebrow-coral">Educational Videos &amp; Shorts</span>
          <h2 className="section-title">Shorts Universe &amp; Picture Planet Quiz</h2>
          <p className="section-subtitle">
            Watch quick 60-second stories with Riya, Tom, Roger, and Dr. Root, then try the fun
            5-question picture quiz!
          </p>
        </div>

        {/* Spotlight Episode + Interactive Visual 5-Question Quiz */}
        <div className="video-spotlight reveal">
          <div className="spotlight-card">
            <div className="spotlight-thumb">
              <img
                src="https://i.ytimg.com/vi/V8lT4P-3NBM/hqdefault.jpg"
                alt="Welcome to the World of Solar Power video preview"
                loading="lazy"
              />
              <button
                type="button"
                className="btn btn-coral spotlight-play-btn"
                aria-label="Play Welcome to the World of Solar Power"
                onClick={() =>
                  onPlayVideo({
                    id: 'V8lT4P-3NBM',
                    title: 'EP 0 — Welcome to the World of Solar Power',
                    tag: 'Solar City Spotlight',
                    url: 'https://youtu.be/V8lT4P-3NBM',
                  })
                }
              >
                ▶ Watch Episode
              </button>
            </div>
            <div className="spotlight-copy">
              <span className="spotlight-tag">☀️ Featured Lesson • Solar City</span>
              <h3>Welcome to the World of Solar Power</h3>
              <p>
                See how bright sunlight turns into clean electricity for rooftops and farms!
              </p>
            </div>
          </div>

          <div className="quiz-card">
            <div className="quiz-top-bar">
              <span className="quiz-badge">
                {currentQuiz.topicIcon} Question {quizIndex + 1} of {QUIZZES.length}
              </span>
              <div className="quiz-top-actions">
                <button
                  type="button"
                  className="quiz-read-btn"
                  onClick={handleReadQuestion}
                  aria-label="Read quiz question and answers aloud"
                >
                  🔊 Read to me
                </button>
                <span className="quiz-score-pill" aria-live="polite">
                  ⭐ {correctCount} / {QUIZZES.length}
                </span>
              </div>
            </div>

            <div className="quiz-steps-row" role="tablist" aria-label="Choose quiz question">
              {QUIZZES.map((q, idx) => {
                const picked = q.options.find((opt) => opt.id === answers[q.id]);
                const stateDot = picked
                  ? picked.isCorrect
                    ? 'is-done-good'
                    : 'is-done-try'
                  : '';
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={quizIndex === idx}
                    aria-label={`Question ${idx + 1}: ${q.topic}`}
                    className={`quiz-step-pill ${quizIndex === idx ? 'is-active' : ''} ${stateDot}`}
                    onClick={() => {
                      stopSpeech();
                      setQuizIndex(idx);
                    }}
                  >
                    <span aria-hidden="true">{q.topicIcon}</span> {idx + 1}. {q.topic}
                  </button>
                );
              })}
            </div>

            <div className="quiz-question-banner">
              <span className="quiz-topic-picture" aria-hidden="true">
                {currentQuiz.topicIcon}
              </span>
              <h3>{currentQuiz.question}</h3>
            </div>

            <div className="quiz-options">
              {currentQuiz.options.map((option, idx) => {
                const isPicked = selectedOption === option.id;
                let stateClass = '';
                if (isPicked) {
                  stateClass = option.isCorrect ? 'is-correct' : 'is-wrong';
                }
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`quiz-option ${stateClass}`}
                    onClick={() => handleSelectOption(option.id)}
                  >
                    <span className="option-picture" aria-hidden="true">
                      {option.icon}
                    </span>
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span className="option-text">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {speechNotice && (
              <p role="status" style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {speechNotice}
              </p>
            )}

            {chosenOption && (
              <div
                className={`quiz-feedback anim-pop-in ${
                  chosenOption.isCorrect ? 'feedback-good' : 'feedback-try'
                }`}
                aria-live="polite"
              >
                <p>
                  {chosenOption.isCorrect
                    ? `🌟 ${currentQuiz.explanation}`
                    : `💡 ${currentQuiz.hint}`}
                </p>
                <div className="quiz-next-row">
                  {answeredCount === QUIZZES.length && quizIndex === QUIZZES.length - 1 ? (
                    <button type="button" className="btn btn-primary quiz-next-btn" onClick={handleNextQuiz}>
                      🔄 Play Again ({correctCount}/{QUIZZES.length} Stars!)
                    </button>
                  ) : (
                    <button type="button" className="btn btn-sky quiz-next-btn" onClick={handleNextQuiz}>
                      {quizIndex < QUIZZES.length - 1 ? 'Next Question →' : 'Back to Question 1 →'}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Shorts Universe Carousel */}
        <div className="shorts-header-row reveal">
          <div>
            <h3>🎬 Shorts Universe</h3>
            <p>Quick climate wonders in 60 seconds or less</p>
          </div>
          <div className="shorts-controls">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Scroll Shorts left"
              onClick={() => scrollShorts(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Scroll Shorts right"
              onClick={() => scrollShorts(1)}
            >
              →
            </button>
            <a
              href={OFFICIAL_LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary shorts-all-link"
            >
              View All on YouTube ↗
            </a>
          </div>
        </div>

        <div className="shorts-strip reveal" ref={carouselRef}>
          {SHORTS_UNIVERSE.map((short) => (
            <button
              key={short.id}
              type="button"
              className={`short-card accent-${short.accent}`}
              onClick={() => onPlayVideo(short)}
            >
              <div className="short-poster">
                <img
                  src={`https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`}
                  alt={`${short.title} video thumbnail`}
                  loading="lazy"
                />
                <span className="short-play-circle" aria-hidden="true">
                  ▶
                </span>
                <span className="short-tag">{short.tag}</span>
              </div>
              <div className="short-body">
                <h4>{short.title}</h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
