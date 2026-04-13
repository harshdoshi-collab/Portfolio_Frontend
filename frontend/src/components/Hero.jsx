import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <p className="hero-greeting">Hi, my name is</p>

          <h1 className="hero-name gradient-text">
            Harsh Harilal
          </h1>

          

          <p className="hero-description">
            I'm a full-stack developer focused on creating fast, accessible,
            and user-friendly web applications. I enjoy turning ideas into
            real-world digital products.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-circle"></div>

          <div className="hero-glass glass-panel">
            <code className="hero-code">
              {"<"}<span className="code-highlight">Developer</span> {"/>"}
            </code>
          </div>
        </div>

      </div>
    </section>
  );
}