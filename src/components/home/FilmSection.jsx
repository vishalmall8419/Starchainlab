import { useEffect, useRef } from 'react';
import { BRAND, FILM_CHAPTERS } from '../../data/homeData';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));

export function FilmSection() {
  const filmRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const whiteoutRef = useRef(null);
  const capRefs = useRef([]);
  const progRefs = useRef([]);

  useEffect(() => {
    const film = filmRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const wo = whiteoutRef.current;
    if (!film || !stage || !video || !wo) return undefined;

    let rafId = 0;

    // Keep video smoothly playing on all devices (especially mobile) while scroll drives zoom, captions & transitions
    video.play().catch(() => {});

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      const vh = window.innerHeight;
      const r = film.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, film.offsetHeight - vh));

      stage.style.visibility = r.top > 2 ? 'hidden' : 'visible';

      if (r.top < vh && r.bottom > 0) {
        if (video.paused) {
          video.play().catch(() => {});
        }
        video.style.transform = `scale(${1 + p * 0.18})`;

        FILM_CHAPTERS.forEach((chapter, idx) => {
          const el = capRefs.current[idx];
          const bar = progRefs.current[idx];
          const [a, b] = chapter.span;
          const w = Math.min(0.02, (b - a) / 4);
          const o = Math.min(seg(p, a, a + w), 1 - seg(p, b - w, b));
          if (el) {
            el.style.opacity = o;
            el.style.transform = `translateY(${(1 - o) * 16}px)`;
          }
          if (bar) {
            bar.classList.toggle('on', p >= a && p <= b);
          }
        });

        wo.style.opacity = Math.max(1 - seg(p, 0, 0.025), seg(p, 0.955, 0.995));
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="film" ref={filmRef} aria-label="How StarchainLab builds and scales">
      <div className="stage" ref={stageRef}>
        <video
          ref={videoRef}
          src={BRAND.filmVideo}
          poster={BRAND.heroPoster}
          muted
          playsInline
          autoPlay
          loop
          preload="auto"
          aria-hidden="true"
        />
        <div className="film-tint" />

        {FILM_CHAPTERS.map((chapter, idx) => (
          <div
            key={chapter.k}
            className={`cap${chapter.align === 'right' ? ' r' : ''}`}
            ref={(el) => {
              capRefs.current[idx] = el;
            }}
          >
            <small>{chapter.k}</small>
            <h3>{chapter.title}</h3>
            <p>{chapter.desc}</p>
          </div>
        ))}

        <div className="fprog" id="fprog">
          {FILM_CHAPTERS.map((chapter, idx) => (
            <i
              key={chapter.k}
              ref={(el) => {
                progRefs.current[idx] = el;
              }}
            />
          ))}
        </div>

        <div className="whiteout" id="whiteout" ref={whiteoutRef} />
      </div>
    </section>
  );
}
