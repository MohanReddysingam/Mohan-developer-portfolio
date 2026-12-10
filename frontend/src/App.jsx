
import React from "react";
import "./App.css";
import Contact from "./components/Contact";

function App() {
  const skills = [
    "React JS",
    "JavaScript",
    "Python",
    "HTML5",
    "CSS3",
    "SQL",
    "Git & GitHub"
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">SMR.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="availability">
            ● Open to Work
          </span>

          <p className="intro">Hello, I'm</p>

          <h1>Singam Mohan Reddy</h1>

          <h2>Junior Full Stack Developer</h2>

          <p className="description">
            Passionate about building modern, responsive
            and user-friendly web applications using
            React, JavaScript and Python.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn primary">
              View Projects
            </a>

            <a href="#contact" className="btn secondary">
              Hire Me
            </a>

            <a
              href="/resume.pdf"
              download="Singam_Mohan_Reddy_Resume.pdf"
              className="btn secondary"
            >
              ↓ Download Resume
            </a>

          </div>

          {/* Social Media Links */}
          <div className="social-links">

            <a
              className="social-btn github-btn"
              href="https://github.com/MohanReddysingam"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.7 10.7 0 0 1 5.63 0c2.14-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/>
              </svg>

              GitHub ↗
            </a>

            <a
              className="social-btn linkedin-btn"
              href="https://www.linkedin.com/in/singam-mohan-reddy-167638425/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.3c0-1.3-.03-2.9-1.8-2.9-1.8 0-2.08 1.4-2.08 2.8V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56C17.92 8.81 19 10.8 19 13.4V19Z"/>
              </svg>

              LinkedIn ↗
            </a>

          </div>

        </div>

        {/* Profile Photo */}
        <div className="profile-circle">
          <img
            src="/profile.jpeg"
            alt="Singam Mohan Reddy"
            className="profile-photo"
          />
        </div>

      </section>

      {/* About Section */}
      <section className="section" id="about">

        <p className="section-label">
          GET TO KNOW ME
        </p>

        <h2 className="section-title">
          About Me
        </h2>

        <div className="about-card">

          <p>
            I am an aspiring Full Stack Developer and
            a Computer Science and Engineering graduate
            with a specialization in Artificial Intelligence.
          </p>

          <p>
            I enjoy learning new technologies, solving
            problems and developing applications that
            deliver meaningful user experiences.
          </p>

          <p>
            I am looking for opportunities where I can
            contribute my technical skills, learn from
            experienced developers and grow professionally.
          </p>

          <div className="about-details">

            <div>
              <span>Career</span>
              <h3>Fresher</h3>
            </div>

            <div>
              <span>Location</span>
              <h3>Hyderabad, India</h3>
            </div>

            <div>
              <span>Availability</span>
              <h3>Open to Work</h3>
            </div>

          </div>

        </div>

      </section>

      {/* Education Section */}
      <section className="section" id="education">

        <p className="section-label">
          ACADEMIC BACKGROUND
        </p>

        <h2 className="section-title">
          Education
        </h2>

        <div className="education-card">

          <div className="education-header">

            <div className="education-icon">
              🎓
            </div>

            <div className="education-info">

              <span className="education-badge">
                Graduated
              </span>

              <h3>
                Bachelor of Technology (B.Tech)
              </h3>

              <h4>
                Computer Science & Engineering (AI)
              </h4>

              <p>Ganpat University</p>

            </div>

          </div>

          <div className="education-details">

            <div>
              <span>Qualification</span>
              <h3>B.Tech</h3>
            </div>

            <div>
              <span>Graduation Year</span>
              <h3>2025</h3>
            </div>

            <div>
              <span>CGPA</span>
              <h3>5.92</h3>
            </div>

          </div>

          <p className="education-description">
            Completed my undergraduate studies in
            Computer Science and Engineering with a
            specialization in Artificial Intelligence.
            Interested in software development,
            web technologies and AI-based applications.
          </p>

        </div>

      </section>

      {/* Skills Section */}
      <section className="section" id="skills">

        <p className="section-label">
          WHAT I KNOW
        </p>

        <h2 className="section-title">
          Technical Skills
        </h2>

        <div className="skills-grid">

          {skills.map((skill) => (
            <div className="skill-card" key={skill}>

              <span className="skill-icon">
                &lt;/&gt;
              </span>

              <h3>{skill}</h3>

            </div>
          ))}

        </div>

      </section>

      {/* Projects Section */}
      <section className="section" id="projects">

        <p className="section-label">
          MY WORK
        </p>

        <h2 className="section-title">
          Featured Projects
        </h2>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">

            <div className="project-image">
              01 / WEB
            </div>

            <div className="project-content">

              <h3>Personal Developer Portfolio</h3>

              <p>
                A responsive personal portfolio website
                showcasing my technical skills,
                education and projects with a
                backend-integrated contact form.
              </p>

              <div className="tags">
                <span>React</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>FastAPI</span>
                <span>PostgreSQL</span>
              </div>

              <a
                href="https://github.com/MohanReddysingam/Mohan-developer-portfolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Repository ↗
              </a>

            </div>

          </div>

          {/* Project 2 */}
          <div className="project-card">

            <div className="project-image">
              02 / AI
            </div>

            <div className="project-content">

              <h3>AI Interview Automation</h3>

              <p>
                A project focused on resume-based
                interview questions and automated
                candidate evaluation.
              </p>

              <div className="tags">
                <span>Python</span>
                <span>FastAPI</span>
                <span>React</span>
              </div>

              <small>
                Project showcase — demo to be added
              </small>

            </div>

          </div>

          {/* Project 3 */}
          <div className="project-card">

            <div className="project-image">
              03 / AI
            </div>

            <div className="project-content">

              <h3>Job Recommendation System</h3>

              <p>
                A recommendation project designed
                to suggest relevant jobs based on
                candidate skills.
              </p>

              <div className="tags">
                <span>Python</span>
                <span>Machine Learning</span>
              </div>

              <small>
                Project showcase — demo to be added
              </small>

            </div>

          </div>

        </div>

      </section>

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer>

        <div className="footer-socials">

          <a
            href="https://github.com/MohanReddysingam"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/singam-mohan-reddy-167638425/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="#contact">Contact Me</a>

        </div>

        <p>
          © {new Date().getFullYear()} Singam Mohan Reddy.
          All rights reserved.
        </p>

        <p>
          Designed and developed using React JS.
        </p>

      </footer>

    </div>
  );
}

export default App;
