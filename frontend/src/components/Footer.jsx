import { Github, Linkedin, Mail, Heart, Zap } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-icon"><Zap size={16} /></span>
            <span className="footer__logo-text">PK</span>
          </div>
          <p className="footer__tagline">
            Building impactful digital experiences with<br />
            precision, passion, and pixel-perfect code.
          </p>
          <div className="footer__socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__social" id="footer-github" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social" id="footer-linkedin" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:pramit@example.com" className="footer__social" id="footer-email" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Nav */}
        <div className="footer__nav">
          <h4 className="footer__nav-title">Navigation</h4>
          <ul className="footer__nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="footer__nav-link"
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech */}
        <div className="footer__tech">
          <h4 className="footer__nav-title">Built With</h4>
          <ul className="footer__nav-list">
            {['React + Vite', 'Vanilla CSS', 'Lucide Icons', 'Hosted on Vercel'].map((t) => (
              <li key={t} className="footer__tech-item">{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {year} Pramit Kulkarni. All rights reserved.
          </p>
          <p className="footer__made">
            Made with <Heart size={13} className="footer__heart" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
