import { BRAND } from "../../data/homeData";

export function Navbar({ isSolid, onNavigate }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-[350ms] ${
        isSolid
          ? "bg-black/92 backdrop-blur-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
          : "bg-[linear-gradient(rgba(255,255,255,0.9),rgba(255,255,255,0))]"
      }`}
      id="nav"
    >
      <div className="mx-auto flex h-[74px] max-[620px]:h-[66px] w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)] items-center justify-between gap-5">
        <a
          className="flex items-center gap-[22px]"
          href="#hero"
          onClick={(e) => onNavigate(e, "#hero")}
          aria-label={`${BRAND.name} home`}
        >
          <img
            className={`block h-[28px] max-[760px]:h-[22px] w-auto ${
              isSolid ? "brightness-0 invert" : "brightness-0 saturate-100"
            }`}
            src={BRAND.logo}
            alt={BRAND.name}
          />
        </a>
        <a
          className="m-0 inline-flex items-center gap-[10px]"
          href="#hero"
          onClick={(e) => onNavigate(e, "#hero")}
          aria-label={BRAND.name}
        >
          <span
            className={`font-[family-name:var(--d)] text-[20px] max-[760px]:text-[17px] tracking-[0.04em] uppercase ${
              isSolid ? "text-white" : "text-[#0B0F14]"
            }`}
          >
            {BRAND.name}
          </span>
        </a>
        <div className="flex items-center justify-end gap-4">
          <a
            className={`font-semibold text-[14px] opacity-[0.88] transition-[opacity,color] duration-200 hover:opacity-100 max-[760px]:text-[13px] max-[760px]:px-3 max-[760px]:py-1.5 max-[760px]:rounded-full max-[760px]:border max-[760px]:border-current ${
              isSolid ? "text-white" : "text-[#0b0f14]"
            }`}
            href="/about"
            onClick={(e) => onNavigate(e, "/about")}
          >
            About
          </a>
          <a
            className="hidden min-[761px]:inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] font-semibold text-[14.5px] whitespace-nowrap transition-[transform,background,box-shadow,filter] duration-200 bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] hover:brightness-[1.07] hover:-translate-y-0.5"
            href="#book"
            onClick={(e) => onNavigate(e, "#book")}
          >
            Book a Free Call
          </a>
        </div>
      </div>
    </header>
  );
}
