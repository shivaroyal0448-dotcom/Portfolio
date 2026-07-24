import React from 'react';

const Skills = () => {
  const skillList = [
    { name: 'HTML5', icon: '⚙️' },
    { name: 'CSS / Tailwind', icon: '🎨' },
    { name: 'Bootstrap/ Pre-Built UI', icon: '▲' },
    { name: 'JavaScript', icon: '🟨' },
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'MySQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Git & GitHub', icon: '🐙' },
    { name: 'REST APIs', icon: '🔌' },
    { name: 'UI/UX Design', icon: '✨' },
  ];

  return (
    <section id="skills" className="fade-in-section section">
      <span className="sub-heading-label">MY TECH STACK</span>
      <h2 className="section-title">Skills & Expertise</h2>
      <div className="skills-grid">
        {skillList.map((skill, index) => (
          <div key={index} className="skill-chip">
            <span className="skill-icon">
              {skill.icon}
            </span>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
