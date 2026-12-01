import { BRAND } from '../../data/homeData';

export function Preloader({ preRef, barRef, pctRef }) {
  return (
    <div id="pre" ref={preRef}>
      <div className="logo">
        <span className="mark" aria-hidden="true" />
        <span>{BRAND.name}</span>
      </div>
      <div className="tag">LOADING THE WORK</div>
      <div className="bar">
        <i ref={barRef} />
      </div>
      <div className="pct" ref={pctRef}>
        0%
      </div>
    </div>
  );
}
