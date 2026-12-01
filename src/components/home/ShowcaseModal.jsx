import { useEffect, useRef, useState } from 'react';
import { Button } from '../common/Button';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ShowcaseModal({ isOpen, chapters, activeIndex, onSelectTab, onClose, onNavigate }) {
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const [lang, setLang] = useState('en');
  const [progress, setProgress] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(120);
  const active = chapters[activeIndex] || chapters[0];

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!isOpen) {
      if (a) a.pause();
      return;
    }
    if (!v) return;
    v.muted = lang === 'hi';
    v.volume = 0.92;
    const targetStart = active.startTime ?? 0;
    if (Math.abs(v.currentTime - targetStart) > 2) {
      v.currentTime = targetStart;
    }
    v.play().catch(() => {});
    if (a) {
      if (lang === 'hi') {
        a.currentTime = v.currentTime;
        a.volume = 0.95;
        a.play().catch(() => {});
      } else {
        a.pause();
      }
    }
  }, [isOpen, activeIndex, active.startTime, lang]);

  if (!isOpen) return null;

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 120;
    setCurrentSec(t);
    setDurationSec(d);
    setProgress(Math.min(100, Math.max(0, (t / d) * 100)));

    const a = audioRef.current;
    if (a && lang === 'hi' && !v.paused && !v.ended) {
      if (Math.abs(a.currentTime - t) > 0.35) {
        a.currentTime = t;
      }
      if (a.paused) {
        a.play().catch(() => {});
      }
    }

    let nextIdx = 0;
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (t >= (chapters[i].startTime ?? 0)) {
        nextIdx = i;
        break;
      }
    }
    if (nextIdx !== activeIndex) {
      onSelectTab(nextIdx);
    }
  };

  const handleSeek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 120;
    const targetTime = ratio * d;
    v.currentTime = targetTime;
    if (audioRef.current && lang === 'hi') {
      audioRef.current.currentTime = targetTime;
    }
    setProgress(ratio * 100);
    setCurrentSec(targetTime);
  };

  return (
    <div
      className="sc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="StarchainLab Showcase Video"
      onClick={onClose}
    >
      <div className="sc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sc-modal-player">
          <video
            ref={videoRef}
            src={active.video}
            poster={active.poster}
            autoPlay
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => {
              if (audioRef.current) audioRef.current.pause();
            }}
            onLoadedMetadata={() => {
              if (videoRef.current?.duration) setDurationSec(videoRef.current.duration);
            }}
            onEnded={() => {
              if (videoRef.current) {
                videoRef.current.currentTime = 0;
                videoRef.current.play().catch(() => {});
              }
              onSelectTab(0);
            }}
          />

          <div className="sc-modal-overlay-bar">
            <div className="sc-tabs" role="tablist" aria-label="Showcase chapters">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`sc-tab${idx === activeIndex ? ' on' : ''}`}
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = ch.startTime ?? 0;
                      videoRef.current.play().catch(() => {});
                    }
                    onSelectTab(idx);
                  }}
                >
                  {ch.tab}
                </button>
              ))}
            </div>

          <div className="sc-modal-right-controls">
            <div className="sc-lang-switch" role="group" aria-label="Audio language">
              <button
                type="button"
                className={`sc-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`sc-lang-btn ${lang === 'hi' ? 'is-active' : ''}`}
                onClick={() => setLang('hi')}
              >
                हिंदी
              </button>
            </div>
            <button
              type="button"
              className="sc-modal-close"
              onClick={onClose}
              aria-label="Close showcase modal"
            >
              ✕
            </button>
          </div>
          </div>
          <audio ref={audioRef} src="/audio/showcase-hi.mp3" preload="auto" />

          <div className="sc-progress-dock">
            <div
              className="sc-progress-track"
              role="slider"
              aria-label="Video progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              tabIndex={0}
              onClick={handleSeek}
            >
              <span className="sc-progress-tick" style={{ left: '33.33%' }} />
              <span className="sc-progress-tick" style={{ left: '66.66%' }} />
              <div className="sc-progress-fill" style={{ width: `${progress}%` }}>
                <span className="sc-progress-orb" />
              </div>
            </div>
            <span className="sc-progress-time">
              {formatTime(currentSec)} / {formatTime(durationSec)}
            </span>
          </div>
        </div>

        <div className="sc-modal-foot">
          <div>
            <h3>{active.title}</h3>
            <p>{active.desc}</p>
            <div className="sc-modal-tags">
              {active.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </div>
          <Button
            variant="cy"
            href="#book"
            showArrow
            onClick={(e) => {
              onClose();
              onNavigate(e, '#book');
            }}
          >
            Build this with us
          </Button>
        </div>
      </div>
    </div>
  );
}
