import { useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND } from '../../data/homeData';
import { Button } from '../common/Button';

const NEED_OPTIONS = [
  'Web3, Blockchain & Smart Contracts',
  'Trading Platform & Algo Bots',
  'MLM Software & Crypto Wallets',
  'CRM, ERP, POS & E-Commerce',
  'Mobile Apps & Gaming (Teen Patti / Colour Trading)',
  'Digital Marketing & Growth',
  'Not sure yet',
];

export function CtaSection() {
  const [activeTab, setActiveTab] = useState('msg');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    biz: '',
    need: NEED_OPTIONS[0],
    note: '',
    company: '',
  });
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.company) return;

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = true;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = true;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (formRef.current) {
        gsap.fromTo(formRef.current, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.3)' });
      }
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="book">
      <div className="bgv">
        <video muted playsInline loop autoPlay preload="none" src={BRAND.heroVideo} />
      </div>
      {BRAND.astroImage && (
        <img className="bastro" src={BRAND.astroImage} alt="" loading="lazy" decoding="async" />
      )}

      <div className="wrap bookg">
        <div className="rise">
          <span className="kick">Free strategy call</span>
          <h2>
            Let&apos;s get your
            <br />
            <em className="g">idea built.</em>
          </h2>
          <p className="lede" style={{ color: '#33404f' }}>
            Pick a time. In 20 minutes we&apos;ll go through your idea and tell you exactly how we
            would build it.
          </p>
          <ul>
            <li>Free, no obligation</li>
            <li>Fixed prices, no long-term contracts</li>
            <li>You own everything we build</li>
          </ul>
          <p className="callline">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              Call or text <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone}</a> ·{' '}
              <a href={`tel:${BRAND.phoneAltRaw}`}>{BRAND.phoneAlt}</a>
            </span>
          </p>
          <p style={{ fontWeight: 600 }}>
            Or email{' '}
            <a href={`mailto:${BRAND.email}`} style={{ color: 'var(--bl)' }}>
              {BRAND.email}
            </a>
          </p>
        </div>

        <div className="leadbox rise">
          <div className="ltabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'msg'}
              onClick={() => setActiveTab('msg')}
            >
              Send us a message
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'call'}
              onClick={() => setActiveTab('call')}
            >
              Book a call
            </button>
          </div>

          <div className="lpane">
            {!submitted ? (
              <form className="lform" ref={formRef} onSubmit={handleSubmit} noValidate>
                <label>
                  Your name
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'field-err' : ''}
                    required
                  />
                </label>
                <label>
                  Phone
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'field-err' : ''}
                    required
                  />
                </label>
                <label>
                  Business name
                  <input
                    name="biz"
                    placeholder="Optional"
                    value={form.biz}
                    onChange={handleChange}
                  />
                </label>
                <label className="full">
                  What do you need?
                  <select name="need" value={form.need} onChange={handleChange}>
                    {NEED_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  Anything we should know?
                  <textarea
                    name="note"
                    placeholder={
                      activeTab === 'call'
                        ? 'Preferred time slot, your goals, your timeline'
                        : 'Optional: your goals, your area, your timeline'
                    }
                    value={form.note}
                    onChange={handleChange}
                  />
                </label>
                <div className="hp" aria-hidden="true">
                  <input
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={handleChange}
                  />
                </div>
                <Button variant="cy" type="submit">
                  {activeTab === 'call' ? 'Request a call' : 'Send it'}
                </Button>
                <p className="fine">
                  A real person replies within one business day. Prefer to talk? Call or text{' '}
                  <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone}</a> or{' '}
                  <a href={`tel:${BRAND.phoneAltRaw}`}>{BRAND.phoneAlt}</a>.
                </p>
              </form>
            ) : (
              <div className="fmsg ok" role="status" aria-live="polite">
                <strong>Thanks, we got it.</strong> We&apos;ll reply within one business day.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
