import { useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND } from '../../data/homeData';

const NEED_OPTIONS = [
  'Web3, Blockchain & Smart Contracts',
  'Trading Platform & Algo Bots',
  'MLM Software & Crypto Wallets',
  'CRM, ERP, POS & E-Commerce',
  'Mobile Apps & Gaming (Teen Patti / Colour Trading)',
  'Digital Marketing & Growth',
  'Not sure yet',
];

export function CtaSection({ selectedTrack }) {
  const [activeTab, setActiveTab] = useState('msg');
  const [submitted, setSubmitted] = useState(false);
  const [prevTrack, setPrevTrack] = useState(selectedTrack);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    biz: '',
    need: selectedTrack && NEED_OPTIONS.includes(selectedTrack) ? selectedTrack : NEED_OPTIONS[0],
    note: '',
    company: '',
  });
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  if (selectedTrack !== prevTrack) {
    setPrevTrack(selectedTrack);
    if (selectedTrack && NEED_OPTIONS.includes(selectedTrack)) {
      setForm((prev) => ({ ...prev, need: selectedTrack }));
      setSubmitted(false);
    }
  }

  const validateField = (name, value) => {
    if (name === 'name') return !value.trim() ? 'Please enter your name' : '';
    if (name === 'email') {
      return !value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? 'Please enter a valid email'
        : '';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'name' || name === 'email') {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.company) return;

    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
    };

    if (nextErrors.name || nextErrors.email) {
      setErrors(nextErrors);
      if (formRef.current) {
        gsap.fromTo(formRef.current, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.3)' });
      }
      return;
    }

    setSubmitted(true);
  };

  const labelCls = 'flex flex-col gap-1.5 text-[13.5px] font-semibold text-[#cfd8e2]';
  const inputCls =
    'w-full rounded-[6px] border border-white/16 bg-[#0B1626] px-3.5 py-3 text-[15px] text-white outline-none transition-colors duration-200 focus:border-[var(--cy)]';

  return (
    <section className="relative overflow-hidden bg-[#020609] py-[90px] text-center text-white" id="book">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          className="h-full w-full object-cover opacity-[0.28]"
          muted
          playsInline
          loop
          autoPlay
          preload="none"
          src={BRAND.heroVideo}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,9,0.85)_0%,rgba(2,6,9,0.7)_50%,rgba(2,6,9,0.94)_100%)]" />
      </div>
      <div className="relative z-[2] mx-auto w-[min(1300px,100%-40px)] max-[620px]:w-[calc(100%-32px)]">
        <h2 className="rv text-[clamp(42px,6vw,84px)]">
          Let&apos;s get your <em className="not-italic text-[#00D5E8]">idea built.</em>
        </h2>
        <p className="rv d1 mx-auto mt-[18px] mb-[30px] max-w-[52ch] text-[clamp(17px,1.5vw,20px)] font-medium text-[#d5dde6]">
          Book a free 20-minute strategy call. We&apos;ll go through your idea and tell you
          exactly how we would build it.
        </p>

        <div className="rv d2 mx-auto max-w-[820px] overflow-hidden rounded-[10px] border border-[rgba(0,213,232,0.32)] bg-[#06111C] p-8 max-[640px]:p-5 text-left shadow-[0_30px_90px_-40px_rgba(0,213,232,0.7)]">
          <div className="mb-6 flex gap-2 border-b border-[var(--line)] pb-4" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'msg'}
              onClick={() => setActiveTab('msg')}
              className={`rounded-[6px] px-[18px] py-2.5 text-[14.5px] font-semibold transition-[background,color] duration-200 ${
                activeTab === 'msg'
                  ? 'bg-[var(--cta-grad)] text-[#02121c]'
                  : 'bg-white/4 text-[var(--mut)]'
              }`}
            >
              Send us a message
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'call'}
              onClick={() => setActiveTab('call')}
              className={`rounded-[6px] px-[18px] py-2.5 text-[14.5px] font-semibold transition-[background,color] duration-200 ${
                activeTab === 'call'
                  ? 'bg-[var(--cta-grad)] text-[#02121c]'
                  : 'bg-white/4 text-[var(--mut)]'
              }`}
            >
              Book a call
            </button>
          </div>

          {!submitted ? (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-4">
                <label className={labelCls}>
                  Your name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`${inputCls}${errors.name ? ' !border-[#ff5b69]' : ''}`}
                    placeholder="John Doe"
                    required
                  />
                  {errors.name && <span className="text-[12px] font-medium text-[#ff6b78]">{errors.name}</span>}
                </label>

                <label className={labelCls}>
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="+91 98765 43210"
                  />
                </label>

                <label className={labelCls}>
                  Email *
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`${inputCls}${errors.email ? ' !border-[#ff5b69]' : ''}`}
                    placeholder="you@company.com"
                    required
                  />
                  {errors.email && <span className="text-[12px] font-medium text-[#ff6b78]">{errors.email}</span>}
                </label>

                <label className={labelCls}>
                  Company / Project
                  <input
                    name="biz"
                    value={form.biz}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Your brand or platform"
                  />
                </label>

                <label className={`${labelCls} col-span-full`}>
                  What are we building?
                  <select className={inputCls} name="need" value={form.need} onChange={handleChange}>
                    {NEED_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={`${labelCls} col-span-full`}>
                  Project details
                  <textarea
                    name="note"
                    rows={3}
                    value={form.note}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Tell us about your timeline, features, or goals..."
                  />
                </label>

                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-[22px] flex flex-wrap items-center justify-between gap-4">
                <button
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap bg-[var(--cy)] text-[#02121c] transition-[transform,background,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[var(--gl)] hover:shadow-[0_10px_30px_-10px_rgba(0,213,232,0.7)]"
                  type="submit"
                >
                  {activeTab === 'call' ? 'Request Strategy Call →' : 'Send Project Inquiry →'}
                </button>
                <div className="text-[14px] text-[var(--mut)]">
                  Call/Text <a className="font-semibold text-[var(--cy)]" href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone}</a> ·{' '}
                  <a className="font-semibold text-[var(--cy)]" href={`tel:${BRAND.phoneAltRaw}`}>{BRAND.phoneAlt}</a> ·{' '}
                  <a className="font-semibold text-[var(--cy)]" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </div>
            </form>
          ) : (
            <div className="px-4 py-[30px] text-center">
              <h3 className="mb-2.5 text-[26px]">Request received — thank you!</h3>
              <p className="mx-auto mb-5 max-w-[52ch] text-[clamp(17px,1.5vw,20px)] font-medium text-[#d5dde6]">
                We&apos;ve got your inquiry for <strong>{form.need}</strong>. Our engineering lead
                will reach out within 24 hours, or call us directly at{' '}
                <a href={`tel:${BRAND.phoneRaw}`} className="text-[var(--cy)]">
                  {BRAND.phone}
                </a>
                .
              </p>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap border-[1.5px] border-white/80 transition-[background,color] duration-200 hover:bg-white hover:text-[var(--ink)]"
                onClick={() => {
                  setSubmitted(false);
                  setForm((prev) => ({ ...prev, note: '' }));
                }}
              >
                Send another inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
