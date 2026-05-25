import { useEffect, useRef } from 'react';
import { Code2, Coffee, Rocket, Heart } from 'lucide-react';
import './About.css';

const highlights = [
  { icon: <Code2 size={20} />, label: 'Clean Code', desc: 'Writing readable, maintainable code' },
  { icon: <Rocket size={20} />, label: 'Fast Delivery', desc: 'Shipping products with speed' },
  { icon: <Coffee size={20} />, label: 'Problem Solver', desc: 'Turning ideas into reality' },
  { icon: <Heart size={20} />, label: 'Passionate', desc: 'Loving every line I write' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          {/* Left — Image / 3D Card */}
          <div className="about__visual reveal">
            <div className="about__card-wrapper">
              <div className="about__card glass">
                {/* Glowing ring */}
                <div className="about__card-ring" />
                {/* Avatar */}
                <div className="about__avatar">
                  <span className="about__avatar-initials">PK</span>
                  <div className="about__avatar-glow" />
                </div>
                {/* Info */}
                <div className="about__card-info">
                  <h3 className="about__card-name">Pramit Kulkarni</h3>
                  <p className="about__card-role gradient-text">Full Stack Developer</p>
                  <p className="about__card-location">📍 India</p>
                </div>
                {/* Status */}
                <div className="about__card-status">
                  <span className="about__status-dot" />
                  <span>Open to opportunities</span>
                </div>
                {/* Tech Tags */}
                <div className="about__card-tags">
                  {['React', 'Node.js', 'MongoDB', 'Python'].map((tag) => (
                    <span key={tag} className="about__tag">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Floating decoration */}
              <div className="about__deco about__deco--1 glass">
                <Code2 size={20} />
                <span>50+ components</span>
              </div>
              <div className="about__deco about__deco--2 glass">
                <Rocket size={20} />
                <span>10+ projects</span>
              </div>
            </div>
          </div>

          {/* Right — Bio */}
          <div className="about__bio">
            <div className="reveal">
              <span className="section-label">Who I Am</span>
              <h2 className="section-title">
                Passionate developer<br />
                <span className="gradient-text">building the future</span>
              </h2>
            </div>

            <p className="about__text reveal">
              Hi, I'm <strong>Pramit Kulkarni</strong> — a Full Stack Developer based in India with a deep
              passion for building beautiful, high-performance web applications that solve real-world problems.
            </p>

            <p className="about__text reveal">
              I've built end-to-end applications ranging from <strong>KisanSathi</strong>, a smart farming
              assistant helping Indian farmers make data-driven decisions, to <strong>LocalMart</strong>, a
              mobile-first local ecommerce platform connecting communities. I love taking ideas from zero to
              production.
            </p>

            <p className="about__text reveal">
              My stack of choice is the <strong>MERN stack</strong> (MongoDB, Express, React, Node.js), and I'm
              always exploring new technologies to stay at the cutting edge.
            </p>

            {/* Highlights */}
            <div className="about__highlights reveal">
              {highlights.map((h) => (
                <div key={h.label} className="about__highlight glass">
                  <div className="about__highlight-icon">{h.icon}</div>
                  <div>
                    <div className="about__highlight-label">{h.label}</div>
                    <div className="about__highlight-desc">{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about__actions reveal">
              <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Let's Talk <Rocket size={18} />
              </a>
              <a href="#projects" className="btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                See Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
