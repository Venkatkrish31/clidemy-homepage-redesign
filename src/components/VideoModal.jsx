import React, { useEffect, useRef } from 'react';
import './VideoModal.css';

export default function VideoModal({ video, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!video) return undefined;
    const prevFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div className="video-modal-dialog anim-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="video-modal-header">
          <div>
            {video.tag && <span className="modal-tag">{video.tag}</span>}
            <h3>{video.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            aria-label="Close video player"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="video-frame-wrap">
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="video-modal-footer">
          <a
            href={video.url || `https://youtu.be/${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary modal-yt-link"
          >
            Watch directly on YouTube ↗
          </a>
        </div>
      </div>
    </div>
  );
}
