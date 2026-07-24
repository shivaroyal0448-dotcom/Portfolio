import React from 'react';

const About = () => {
  return (
    <section id="about" className="fade-in-section section">
      <span className="sub-heading-label">GET TO KNOW</span>
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        <div className="about-text-container">
          <p className="paragraph">
            I'm a passionate Full-Stack Engineer who specializes in bringing complex web ideas to life. With an eye for pixel-perfect design and clean, scalable code architecture, I bridge the gap between front-end visuals and backend performance.
          </p>
          <p className="paragraph">
            Over the past few years, I've worked across modern frontend frameworks, backend microservices, and database systems, always striving to deliver fast, user-centered digital experiences.
          </p>
        </div>

        <div className="about-card">
          <div className="stat-box">
            <span className="stat-number">2+</span>
            <span className="stat-label">Front-End Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-box">
            <span className="stat-number">5+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-box">
            <span className="stat-number">100%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
