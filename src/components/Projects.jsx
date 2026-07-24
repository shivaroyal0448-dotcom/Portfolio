import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: 'E-Commerce Dashboard',
      desc: 'Analytics platform providing real-time data visualization for store metrics and revenue tracking.',
      tech: ['React', 'Chart.js', 'Node.js'],
      color: '#0d9488',
      img: '',
      link: '#'   // 👈 Replace with your actual project URL
    },
    {
      title: 'Hotel-Booking Web Application',
      desc: 'Built a full-stack hotel booking web application with user authentication, hotel and room management, online booking, and an admin dashboard. Utilized React.js, Node.js, Express.js, MySQL, and REST APIs to deliver a scalable and responsive solution.',
      tech: ['Node.js', 'React.js+Vite', 'Tailwind', 'Clerk', 'Java Script'],
      color: '#f43f5e',
      img: './public/images/heroimage.png',
      link: 'https://hotel-bookingroyal.netlify.app/'   // 👈 Hotel booking project link
    },
    {
      title: 'Fintech Mobile Web App',
      desc: 'Sleek financial wallet for tracking expenses, managing investments, and instantly transferring funds.',
      tech: ['TypeScript', 'React Native', 'Express'],
      color: '#0d9488',
      img: '/images/project_fintech.jpg',
      link: '#'   // 👈 Replace with your actual project URL
    },
    // {
    //   title: 'AI Content Generator',
    //   desc: 'Modern web app integrating OpenAI APIs to help creators draft blog posts and social content fast.',
    //   tech: ['React', 'Python', 'FastAPI'],
    //   color: '#f43f5e',
    //   img: '/images/project_ai.jpg',
    //   link: '#'
    // },
  ];

  return (
    <section id="projects" className="fade-in-section section">
      <span className="sub-heading-label">MY WORK</span>
      <h2 className="section-title">Featured Projects</h2>
      <div className="project-grid">
        {projectList.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-img-container">
              <img
                src={project.img}
                alt={project.title}
                className="project-img"
              />
            </div>
            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="tech-tags">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
              {/* Each card uses its own link from the data above */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
