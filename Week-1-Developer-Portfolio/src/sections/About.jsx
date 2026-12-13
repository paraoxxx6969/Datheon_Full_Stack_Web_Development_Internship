import { Briefcase, Compass } from 'lucide-react';
import { ABOUT } from '../assets/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">01 · About Me</div>
          <h2 className="section-title">Grounded in fundamentals, focused on usability.</h2>
          <p className="section-subtitle">
            How I approach frontend structure, API integration, and maintainable engineering.
          </p>
        </div>

        <div className="about-grid">
          <div>
            <div className="about-copy">
              {ABOUT.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="principles-list">
              {ABOUT.principles.map((item) => (
                <div key={item.title} className="principle-item">
                  <Compass size={19} className="principle-icon" />
                  <div>
                    <h3 className="principle-title">{item.title}</h3>
                    <p className="principle-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-card">
            <h3 className="timeline-heading">
              <Briefcase size={18} style={{ color: 'var(--accent-primary)' }} />
              Experience &amp; Education
            </h3>

            <div className="timeline-items">
              {ABOUT.timeline.map((entry) => (
                <div key={entry.role} className="timeline-entry">
                  <div className="timeline-period">{entry.period}</div>
                  <div className="timeline-role">{entry.role}</div>
                  <div className="timeline-org">{entry.org}</div>
                  <p className="timeline-summary">{entry.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
