export function ProjectCard({ project }) {
  return (
    <article className="project-card snap-start" aria-labelledby={`proj-${project.id}`} tabIndex={0}>
      <header>
        <h3 id={`proj-${project.id}`} className="project-title">
          {project.title}
        </h3>
        <p className="project-sub">{project.subtitle}</p>
      </header>
      <p className="project-desc">{project.description}</p>
      <div className="project-stack">
        <p className="project-stack-label" id={`stack-${project.id}`}>Tech stack</p>
        <ul className="project-tags" aria-labelledby={`stack-${project.id}`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="project-cta">
        <a
          href={project.cta.href}
          className={project.cta.variant === "accent" ? "btn-pill-accent" : "btn-pill"}
          rel="noopener noreferrer"
          target="_blank"
        >
          {project.cta.label}
        </a>
      </div>
    </article>
  );
}
