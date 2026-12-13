import { Code, Database, Layers, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../assets/portfolioData';

const ICONS = {
  frontend: Code,
  backend: Database,
  state: Layers,
  tooling: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 · Skills &amp; Stack</div>
          <h2 className="section-title">Technologies I work with every day.</h2>
          <p className="section-subtitle">
            A pragmatic toolkit centered on modern JavaScript, React, REST APIs, and production deployment.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.id] || Code;
            return (
              <div key={group.id} className="skill-card">
                <div className="skill-card-head">
                  <div className="skill-icon-wrap">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{group.title}</h3>
                    <p className="skill-card-sub">{group.subtitle}</p>
                  </div>
                </div>

                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
