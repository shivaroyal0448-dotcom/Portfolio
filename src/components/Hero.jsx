import React from 'react';
// import images from '../public/images'

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-split">
        <div className="hero-left">
          <span className="sub-heading-label">HELLO WORLD</span>
          <h1 className="hero-title fontFamily:'Outfit', Manrope">
            Hi, I'm <span className="highlight-text">Siva Prasad</span>
          </h1>
          <div className="typewriter-wrapper">
            I build <span style={{ color: '#0d9488' }}>Python Full Stack Projects</span>
          </div>
          <p className="hero-tagline">
            Crafting high-performance web applications, intuitive interfaces, and robust modern digital products with modern web technologies.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="cta-btn-primary">
              View Work
            </a>
            <a href="#contact" className="cta-btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: IMAGE SQUARE BOX */}
        <div className="hero-right">
          <div className="hero-image-box">
            <img src="./public/images/image.png" alt="Siva Prasad - Python Full Stack Developer" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
