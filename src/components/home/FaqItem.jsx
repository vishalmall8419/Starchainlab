import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function FaqItem({ question, answer, isOpen, onToggle }) {
  const answerRef = useRef(null);

  useEffect(() => {
    const el = answerRef.current;
    if (!el) return;
    gsap.to(el, {
      height: isOpen ? 'auto' : 0,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [isOpen]);

  return (
    <div className={`q${isOpen ? ' open' : ''}`}>
      <button type="button" onClick={onToggle} aria-expanded={isOpen}>
        <span>{question}</span>
        <i className="pm" aria-hidden="true" />
      </button>
      <div className="a" ref={answerRef}>
        <p>{answer}</p>
      </div>
    </div>
  );
}
