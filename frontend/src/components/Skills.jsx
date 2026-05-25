import { useEffect, useRef, useState } from 'react';
import './Skills.css';

const skills = [
  { name: 'React.js', level: 90, color: '#00f5ff', category: 'Frontend' },
  { name: 'JavaScript / ES6+', level: 88, color: '#f7df1e', category: 'Frontend' },
  { name: 'HTML & CSS', level: 92, color: '#e34f26', category: 'Frontend' },
  { name: 'Node.js', level: 82, color: '#339933', category: 'Backend' },
  { name: 'Express.js', level: 80, color: '#7c3aed', category: 'Backend' },
  { name: 'MongoDB', level: 78, color: '#47a248', category: 'Backend' },
  { name: 'Python', level: 72, color: '#3776ab', category: 'Other' },
  { name: 'Git & GitHub', level: 85, color: '#f05032', category: 'Other' },
];

const tools = [
  'VS Code', 'Postman', 'Figma', 'Docker', 'Vercel', 'Netlify', 'GitHub Actions', 'Linux',
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (!animated) setAnimated(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section className="section skills" id="skills" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="skills__header reveal">
          <span className="section-label">What I Work With</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to build modern web applications.
          </p>
        </div>

        {/* Skill Bars */}
        <div className="skills__grid">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="skill-bar reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="skill-bar__header">
                <span className="skill-bar__name">{skill.name}</span>
                <span className="skill-bar__level">{skill.level}%</span>
              </div>
              <div className="skill-bar__track">
                <div
                  className="skill-bar__fill"
                  style={{
                    '--skill-width': `${skill.level}%`,
                    '--skill-color': skill.color,
                    animationDelay: animated ? `${i * 0.1}s` : '0s',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="skills__tools reveal">
          <h3 className="skills__tools-title">Tools &amp; Platforms</h3>
          <div className="skills__tools-grid">
            {tools.map((tool) => (
              <div key={tool} className="skills__tool glass">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
