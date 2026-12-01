import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let visible = false;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.classList.add('on');
        ring.classList.add('on');
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const isInput = !!target.closest('input, textarea, select');
      dot.classList.toggle('is-input', isInput);
      ring.classList.toggle('is-input', isInput);

      const isDark = !!target.closest('#work, #reviews, footer, .svc.n, #film, #mob.open');
      dot.classList.toggle('on-dark', isDark);
      ring.classList.toggle('on-dark', isDark);

      const cardEl = target.closest('.wk, .deal figure');
      const interactiveEl = target.closest('a, button, summary, [role="tab"]');
      const heroWheel = target.closest('#hero') && !interactiveEl;

      if (cardEl) {
        ring.classList.add('is-hover', 'has-label');
        label.textContent = 'VIEW';
      } else if (interactiveEl) {
        ring.classList.add('is-hover');
        ring.classList.remove('has-label');
        label.textContent = '';
      } else if (heroWheel) {
        ring.classList.remove('is-hover');
        ring.classList.add('has-label');
        label.textContent = 'DRAG';
      } else {
        ring.classList.remove('is-hover', 'has-label');
        label.textContent = '';
      }
    };

    const onDown = () => {
      dot.classList.add('is-down');
      ring.classList.add('is-down');
    };
    const onUp = () => {
      dot.classList.remove('is-down');
      ring.classList.remove('is-down');
    };
    const onLeave = () => {
      visible = false;
      dot.classList.remove('on');
      ring.classList.remove('on');
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div className="sc-cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="sc-cursor-orbit" />
        <span className="sc-cursor-label" ref={labelRef} />
      </div>
      <div className="sc-cursor-dot" ref={dotRef} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2Z" />
        </svg>
      </div>
    </>
  );
}
