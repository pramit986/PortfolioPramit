import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Layers, ShoppingBag, Leaf } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    id: 'kisansathi',
    title: 'KisanSathi',
    subtitle: 'Smart Farming Assistant',
    description:
      'A comprehensive farming web application helping Indian farmers make data-driven decisions. Features personalized crop recommendations, weather integration, market price tracking, and a multilingual interface tailored for rural India.',
    icon: <Leaf size={28} />,
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'REST API'],
    gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
    accentColor: '#22c55e',
    status: 'Live',
    github: 'https://github.com',
    demo: '#',
    featured: true,
  },
  {
    id: 'localmart',
    title: 'LocalMart',
    subtitle: 'Local Ecommerce Platform',
    description:
      'A mobile-first, multi-vendor ecommerce platform connecting local sellers with nearby buyers. Features a TikTok-style snap-scroll product feed, real-time bargaining system, secure auth, and a seamless checkout flow.',
    icon: <ShoppingBag size={28} />,
    tags: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Socket.io'],
    gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
    accentColor: '#f43f5e',
    status: 'Live',
    github: 'https://github.com',
    demo: '#',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    subtitle: '3D Cinematic Portfolio',
    description:
      'A modern, cinematic portfolio website built with Vite + React featuring a full-screen video hero, floating particles, glassmorphism UI, 3D tilt cards, and fluid animations throughout.',
    icon: <Layers size={28} />,
    tags: ['Vite', 'React', 'CSS3', 'Animations', 'Responsive'],
    gradient: 'linear-gradient(135deg, #00f5ff, #7c3aed)',
    accentColor: '#00f5ff',
    status: 'In Progress',
    github: 'https://github.com',
    demo: '#',
    featured: false,
  },
];

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    }
  };

  return (
    <div
      ref={cardRef}
      className={`project-card glass ${project.featured ? 'project-card--featured' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id={`project-${project.id}`}
    >
      {/* Gradient top accent */}
      <div className="project-card__accent" style={{ background: project.gradient }} />

      {/* Header */}
      <div className="project-card__header">
        <div className="project-card__icon" style={{ background: `${project.accentColor}20`, color: project.accentColor }}>
          {project.icon}
        </div>
        <span className={`project-card__status ${project.status === 'Live' ? 'project-card__status--live' : ''}`}>
          {project.status === 'Live' && <span className="project-card__status-dot" />}
          {project.status}
        </span>
      </div>

      {/* Title */}
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__subtitle" style={{ color: project.accentColor }}>{project.subtitle}</p>

      {/* Description */}
      <p className="project-card__desc">{project.description}</p>

      {/* Tags */}
      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-card__tag">{tag}</span>
        ))}
      </div>

      {/* Links */}
      <div className="project-card__links">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link">
          <Github size={16} /> Code
        </a>
        <a href={project.demo} className="project-card__link project-card__link--demo" style={{ color: project.accentColor, borderColor: `${project.accentColor}40` }}>
          <ExternalLink size={16} /> Live Demo
        </a>
      </div>

      {/* Shimmer overlay */}
      <div className="project-card__shimmer" />
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section projects" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects__header reveal">
          <span className="section-label">What I've Built</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of real-world applications I've designed and built from scratch.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <div key={project.id} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="projects__cta reveal">
          <p className="projects__cta-text">Curious to see more?</p>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <Github size={18} /> View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
