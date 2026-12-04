export function StickyMobileBar({ isVisible, onNavigate }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[60] hidden max-[1080px]:flex gap-[10px] px-3 pt-[10px] pb-[calc(10px+env(safe-area-inset-bottom))] bg-black/92 backdrop-blur-[10px] border-t border-[#111] transition-transform duration-400 ${
        isVisible ? 'translate-y-0' : 'translate-y-[110%]'
      }`}
      id="mbar"
    >
      <a
        className="flex-1 inline-flex items-center justify-center gap-2 min-h-[50px] px-3 rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] transition-[transform,filter] duration-200 hover:brightness-[1.07] hover:-translate-y-0.5"
        href="#book"
        onClick={(e) => onNavigate(e, '#book')}
      >
        Book a Free Call
      </a>
    </div>
  );
}
