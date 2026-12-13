import { ArrowUpRight, Code2 } from 'lucide-react';
import ProjectVisual from '../assets/ProjectVisual';

export default function ProjectCard({ project, onInspect }) {
  const isAnchor = project.liveUrl.startsWith('#');

  return (
    <article className="project-card">
      <div className="project-visual">
        <ProjectVisual theme={project.visualTheme} title={project.title} />
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.summary}</p>

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech} className="stack-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-footer">
          <div className="project-links">
            <a
              href={project.liveUrl}
              className="project-link"
              target={isAnchor ? undefined : '_blank'}
              rel={isAnchor ? undefined : 'noopener noreferrer'}
            >
              Live Demo
              <ArrowUpRight size={15} />
            </a>
            <a
              href={project.repoUrl}
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={15} />
              Source
            </a>
          </div>

          <button
            type="button"
            className="details-btn"
            onClick={() => onInspect(project)}
          >
            Architecture
          </button>
        </div>
      </div>
    </article>
  );
}
