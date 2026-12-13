import { useState } from 'react';
import { Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { PROFILE } from '../assets/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Please enter a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please enter a short message.';
      if (trimmed.length < 15) return 'Message must be at least 15 characters.';
      return '';
    default:
      return '';
  }
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    Object.keys(INITIAL_FORM).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) nextErrors[key] = errorMsg;
    });

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setFormData(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 · Contact</div>
          <h2 className="section-title">Let&apos;s connect and build something reliable.</h2>
          <p className="section-subtitle">
            Open to full-stack internships, junior engineering roles, and collaborative web projects.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>Direct Channels</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Prefer email or GitHub? Reach out directly or send a message using the validated inquiry form.
              </p>
            </div>

            <div className="contact-channel">
              <div>
                <div className="channel-label">EMAIL</div>
                <div className="channel-value">{PROFILE.email}</div>
              </div>
              <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-channel">
              <div>
                <div className="channel-label">LOCATION</div>
                <div className="channel-value">{PROFILE.location}</div>
              </div>
            </div>

            <div className="contact-channel">
              <div>
                <div className="channel-label">GITHUB</div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-value"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  View Repositories
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="form-banner success" role="status">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Message validated &amp; recorded!</strong>
                  <p style={{ fontSize: '0.84rem', marginTop: 2 }}>
                    This static portfolio validates inputs client-side. Connect a form endpoint (e.g. Formspree or a serverless function) when deploying live.
                  </p>
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`field-input ${errors.name ? 'error' : ''}`}
                  placeholder="Alex Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`field-input ${errors.email ? 'error' : ''}`}
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject" className="field-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`field-input ${errors.subject ? 'error' : ''}`}
                placeholder="Internship opportunity / Project inquiry"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={800}
                className={`field-textarea ${errors.message ? 'error' : ''}`}
                placeholder="Share a brief note about your team, role, or project..."
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
              />
              <div className="form-meta">
                <span>{errors.message ? <span className="field-error">{errors.message}</span> : 'Minimum 15 characters'}</span>
                <span>{formData.message.length}/800</span>
              </div>
            </div>

            <div>
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
