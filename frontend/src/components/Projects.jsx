import React from 'react';
import './Projects.css';

export default function Projects() {
  const projects = [
    {
      title: "Smart Travel & Booking System",
      description:
        "A full-stack platform for booking buses, trains, flights, hotels, and activities with real-time availability, secure payments, and user dashboard.",
      tags: ["React", "Node.js", "MongoDB", "JWT", "Stripe"],
      github: "#",
      live: "#"
    },
    {
      title: "Bus Seat Booking System (Upper/Lower Deck)",
      description:
        "Dynamic bus seat booking system with real-time seat selection, upper/lower deck UI, booking history, and admin panel management.",
      tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "#",
      live: "#"
    },
    {
      title: "E-Commerce PC Builder Platform",
      description:
        "Custom PC builder with compatibility checks, cart system, order tracking, and admin dashboard to manage products and users.",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">

              <div className="project-top">
                <span className="folder">📁</span>
              </div>

              <h3 className="project-title">{project.title}</h3>

              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}