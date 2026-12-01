import { HOW_STEPS } from '../../data/homeData';

const STEP_IMAGES = [
  { src: '/img/process/step-1.jpg', alt: 'Discovery call' },
  { src: '/img/process/step-2.jpg', alt: 'Fixed-scope blueprint' },
  { src: '/img/process/step-3.jpg', alt: 'Agile engineering' },
  { src: '/img/process/step-4.jpg', alt: 'Launch and scale' },
];

export function HowItWorksSection() {
  return (
    <section id="process" aria-label="How it works">
      <div className="stage">
        <div className="wrap">
          <div className="steps">
            <div>
              <span className="kick">How it works</span>
              <h2>
                From first call to
                <br />
                steady growth.
              </h2>
              <ol className="slist" id="slist">
                {HOW_STEPS.map((step, idx) => (
                  <li key={step.num} className={idx === 0 ? 'on' : ''}>
                    <b>{step.num}</b>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </li>
                ))}
              </ol>
              <div className="sbar">
                <i id="sbar" />
              </div>
            </div>

            <div className="sviz" id="sviz">
              {STEP_IMAGES.map((img, idx) => (
                <img
                  key={img.src}
                  className={idx === 0 ? 'on' : ''}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
