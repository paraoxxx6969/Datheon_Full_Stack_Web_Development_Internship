import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../assets/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Engineering <span className="hero-serif">thoughtful</span> web products with clean architecture.
          </h1>

          <p className="hero-description">
            Hi, I&apos;m <strong>{PROFILE.name}</strong>, a {PROFILE.role}. {PROFILE.tagline}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Selected Work
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <Github size={17} />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <Linkedin size={17} />
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-link">
              <Mail size={17} />
              Email
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Developer summary">
          <div className="hero-card-header">
            <span className="hero-card-label">Developer Profile</span>
            <span className="hero-card-badge">{PROFILE.internshipBadge}</span>
          </div>

          <div className="spec-list">
            <div className="spec-item">
              <span className="spec-key">role</span>
              <span className="spec-val">{PROFILE.role}</span>
            </div>
            <div className="spec-item">
              <span className="spec-key">focus</span>
              <span className="spec-val">React, REST APIs, Clean UI</span>
            </div>
            <div className="spec-item">
              <span className="spec-key">location</span>
              <span className="spec-val">{PROFILE.location}</span>
            </div>
            <div className="spec-item">
              <span className="spec-key">deployment</span>
              <span className="spec-val">Vercel &amp; Git Workflows</span>
            </div>
          </div>

          <div className="hero-metrics">
            {PROFILE.metrics.map((metric) => (
              <div key={metric.label} className="metric-box">
                <div className="metric-num">{metric.value}</div>
                <div className="metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
