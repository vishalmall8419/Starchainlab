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

  return (
    <section className="cta" id="book">
      <div className="cta-bgv" aria-hidden="true">
        <video muted playsInline loop autoPlay preload="none" src={BRAND.heroVideo} />
        <div className="cta-bgv-fade" />
      </div>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <h2 className="rv">
          Let&apos;s get your <em>idea built.</em>
        </h2>
        <p className="rv d1">
          Book a free 20-minute strategy call. We&apos;ll go through your idea and tell you
          exactly how we would build it.
        </p>

        <div className="ghlform rv d2">
          <div className="lform-tabs" role="tablist">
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

          {!submitted ? (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="lform-grid">
                <label>
                  Your name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'field-err' : ''}
                    placeholder="John Doe"
                    required
                  />
                  {errors.name && <span className="lform-err">{errors.name}</span>}
                </label>

                <label>
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                </label>

                <label>
                  Email *
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'field-err' : ''}
                    placeholder="you@company.com"
                    required
                  />
                  {errors.email && <span className="lform-err">{errors.email}</span>}
                </label>

                <label>
                  Company / Project
                  <input
                    name="biz"
                    value={form.biz}
                    onChange={handleChange}
                    placeholder="Your brand or platform"
                  />
                </label>

                <label className="full">
                  What are we building?
                  <select name="need" value={form.need} onChange={handleChange}>
                    {NEED_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="full">
                  Project details
                  <textarea
                    name="note"
                    rows={3}
                    value={form.note}
                    onChange={handleChange}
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
                  style={{ display: 'none' }}
                  aria-hidden="true"
                />
              </div>

              <div className="lform-actions">
                <button className="btn cy" type="submit">
                  {activeTab === 'call' ? 'Request Strategy Call →' : 'Send Project Inquiry →'}
                </button>
                <div className="lform-direct">
                  Call/Text <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone}</a> ·{' '}
                  <a href={`tel:${BRAND.phoneAltRaw}`}>{BRAND.phoneAlt}</a> ·{' '}
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </div>
            </form>
          ) : (
            <div className="lform-ok">
              <h3>Request received — thank you!</h3>
              <p>
                We&apos;ve got your inquiry for <strong>{form.need}</strong>. Our engineering lead
                will reach out within 24 hours, or call us directly at{' '}
                <a href={`tel:${BRAND.phoneRaw}`} style={{ color: 'var(--cy)' }}>
                  {BRAND.phone}
                </a>
                .
              </p>
              <button
                type="button"
                className="btn out"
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
