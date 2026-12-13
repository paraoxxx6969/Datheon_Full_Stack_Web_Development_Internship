import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isAnchor = project.liveUrl.startsWith('#');

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="project-category">{project.category} · {project.year}</div>
            <h3 id="project-modal-title" className="project-title" style={{ marginTop: 4, marginBottom: 0 }}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
          {project.summary}
        </p>

        <div className="modal-highlights">
          {project.highlights.map((item) => (
            <div key={item} className="modal-highlight">
              <CheckCircle2 size={17} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: 3 }} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="project-stack" style={{ marginBottom: 22 }}>
          {project.stack.map((tech) => (
            <span key={tech} className="stack-chip">
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a
            href={project.liveUrl}
            className="btn btn-primary"
            target={isAnchor ? undefined : '_blank'}
            rel={isAnchor ? undefined : 'noopener noreferrer'}
            onClick={isAnchor ? onClose : undefined}
          >
            Open Live Project
            <ArrowUpRight size={16} />
          </a>
          <a
            href={project.repoUrl}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={16} />
            View Repository
          </a>
        </div>
      </div>
    </div>
  );
}
