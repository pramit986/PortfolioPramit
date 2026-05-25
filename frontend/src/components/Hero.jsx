import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import './Hero.css';

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 10,
}));

const ROLES = [
  'Full Stack Developer',
  'React Specialist',
  'Node.js Engineer',
  'UI/UX Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const videoRef = useRef(null);

  // Typewriter effect
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 80);
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* ── Background Video ── */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="hero__video"
      >
        <source
          src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4"
          type="video/mp4"
        />
      </video>

      {/* ── Gradient Overlays ── */}
      <div className="hero__overlay hero__overlay--radial" />
      <div className="hero__overlay hero__overlay--bottom" />
      <div className="hero__overlay hero__overlay--top" />

      {/* ── Floating Particles ── */}
      <div className="hero__particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="hero__particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ── Glowing orbs ── */}
      <div className="hero__orb hero__orb--cyan" aria-hidden="true" />
      <div className="hero__orb hero__orb--purple" aria-hidden="true" />

      {/* ── Content ── */}
      <div className="container">
        <div className="hero__content">
        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for hire
        </div>

        {/* Name */}
        <h1 className="hero__name">
          <span className="hero__name-first">Pramit</span>
          <span className="hero__name-last gradient-text">Kulkarni</span>
        </h1>

        {/* Typewriter Role */}
        <div className="hero__role">
          <span className="hero__role-text">{displayed}</span>
          <span className="hero__role-cursor" aria-hidden="true" />
        </div>

        {/* Tagline */}
        <p className="hero__tagline">
          Crafting immersive digital experiences with precision,<br className="hero__tagline-br" />
          passion, and pixel-perfect code.
        </p>

        {/* Social Icons */}
        <div className="hero__socials">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hero__social-link" id="hero-github" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hero__social-link" id="hero-linkedin" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="mailto:pramit@example.com" className="hero__social-link" id="hero-email" aria-label="Email">
            <Mail size={20} />
          </a>
          <div className="hero__social-divider" />
          <span className="hero__social-label">Let's connect</span>
        </div>

        {/* CTA Buttons */}
        <div className="hero__ctas">
          <a href="#projects" id="hero-view-work" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View My Work
            <ChevronDown size={18} />
          </a>
          <a href="#contact" id="hero-contact" className="btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <Download size={18} />
            Download CV
          </a>
        </div>

        {/* Stats Row */}
        <div className="hero__stats">
          {[
            { value: '2+', label: 'Years Experience' },
            { value: '10+', label: 'Projects Built' },
            { value: '5+', label: 'Happy Clients' },
          ].map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value gradient-text">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <button
        className="hero__scroll"
        id="hero-scroll-down"
        onClick={handleScrollDown}
        aria-label="Scroll down"
      >
        <div className="hero__scroll-line" />
        <ChevronDown size={18} className="hero__scroll-chevron" />
      </button>
    </section>
  );
}
