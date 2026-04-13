import React from 'react';
import './About.css';

export default function About() {
  const skills = [
    'JavaScript (ES6+)',
    'React',
    'Node.js',
    'Express',
    'HTML5 & CSS3',
    'Bootstrap',
    'Git & GitHub'
  ];

  return (
    <section id="about" className="section container">
      <h2 className="section-title gradient-text">About Me</h2>

      <div className="about-content">

        
        <div className="about-text">
          <p>
            Hi, I'm <strong>Harsh</strong>, a passionate web developer who loves building modern, responsive, and user-friendly web applications.
          </p>

          <p>
            I started my journey with HTML & CSS and gradually moved into full-stack development. I have built projects like Smart Attendance Systems, Management Systems, and portfolio websites.
          </p>

          <p>
            My focus is on creating fast, scalable, and visually appealing applications using modern technologies.
          </p>

          <p>Technologies I work with:</p>

          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill} className="skill-item">▹ {skill}</li>
            ))}
          </ul>
        </div>

        <div className="about-image-wrapper">
          <div className="about-image-glass glass-panel">


          </div>
        </div>

      </div>
    </section>
  );
}