export function ProjectCard({ project, onNavigate }) {
  return (
    <a className="proj" href="#book" onClick={(e) => onNavigate(e, '#book')}>
      <div className="shot">
        <div className="in" style={{ background: project.gradient }}>
          <div className="pg">
            <i className="h" style={{ background: project.accent }} />
            {project.widths.map((w, idx) => (
              <i key={idx} style={{ width: w }} />
            ))}
          </div>
        </div>
      </div>
      <div className="meta">
        <div>
          <b>{project.title}</b>
          <br />
          <small>{project.subtitle}</small>
        </div>
        <span className="pill">View live ↗</span>
      </div>
    </a>
  );
}
