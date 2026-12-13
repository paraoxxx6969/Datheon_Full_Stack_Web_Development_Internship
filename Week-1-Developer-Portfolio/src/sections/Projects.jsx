import { useMemo, useState } from 'react';
import { PROJECTS } from '../assets/portfolioData';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const CATEGORIES = ['All', 'Fintech', 'Civic & EdTech', 'Interactive'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inspectedProject, setInspectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">03 · Selected Work</div>
          <h2 className="section-title">Applications built during the internship.</h2>
          <p className="section-subtitle">
            Each project is independently architected, built, and deployed with its own repository root and documentation.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setInspectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </section>
  );
}
