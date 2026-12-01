import { STORY_PANELS } from '../../data/homeData';

export function StorySection() {
  return (
    <section className="story" id="story">
      <div className="stage">
        {STORY_PANELS.map((panel) => (
          <div className="panel" key={panel.k}>
            <span className="k">{panel.k}</span>
            <h3>{panel.title}</h3>
            <p>{panel.desc}</p>
            <div className="ico" aria-hidden="true">
              {panel.icon}
            </div>
          </div>
        ))}
      </div>
      <div className="prog">
        {STORY_PANELS.map((panel) => (
          <i key={panel.k}>
            <b />
          </i>
        ))}
      </div>
    </section>
  );
}
