import React from 'react';

const Experience = () => {
  const experiences = [
    {
      role: 'Python Full Stack Intern',
      company: 'Hanumadakshita Evolving Skills',
      period: '2026 - Present',
      desc: 'Developed responsive web applications using HTML, CSS, JavaScript, and React.js. Integrated reusable React components and implemented responsive layouts. Gained hands-on experience with Git, version control, and debugging techniques.',
    },
    {
      role: 'Bachelor Of Computer Applications',
      company: 'Sri Venkateswara University',
      period: '2023 - 2026',
      desc: ' I am a passionate BCA graduate who loves transforming ideas into innovative digital experiences. With a solid foundation in web development and programming, I specialize in building clean, responsive, and user-focused applications using React.js, JavaScript, Python, HTML, CSS, and MySQL. I believe in continuous learning, writing clean code, and creating solutions that make a difference. My goal is to begin my career as a software engineer while contributing to meaningful and impactful projects.',
    },
    {
      role: 'Intermediate',
      company: 'Sri Krishna Reddy Siddartha Jr College',
      period: '2021 - 2023',
      desc: 'Completed Intermediate (CEC) with a foundation in Civics, Economics, and Commerce, developing analytical, communication, and business understanding skills.',
    },
  ];

  return (
    <section id="experience" className="fade-in-section section">
      <span className="sub-heading-label">CAREER PATH</span>
      <h2 className="section-title">Work Experience</h2>
      <div className="timeline-container">
        <div className="timeline-line" />
        {experiences.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-icon">
              ✦
            </div>
            <div className="timeline-content">
              <span className="timeline-period">{item.period}</span>
              <h3 className="timeline-role">{item.role}</h3>
              <h4 className="timeline-company">{item.company}</h4>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
