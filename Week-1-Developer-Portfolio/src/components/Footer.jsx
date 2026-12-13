import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../assets/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · Built for Datheon Full Stack Web Development Internship
        </p>
        <a href="#top" className="social-link">
          Back to top
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
