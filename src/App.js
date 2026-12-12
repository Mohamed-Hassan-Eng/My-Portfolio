import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

const skills = [
  {
    name: "HTML5",
    icon: "5",
    type: "HTML",
    description: "Building clean and semantic web structures."
  },
  {
    name: "CSS3",
    icon: "#",
    type: "STYLING",
    description: "Creating modern layouts, animations and visual experiences."
  },
  {
    name: "JavaScript",
    icon: "JS",
    type: "LANGUAGE",
    description: "Bringing interfaces to life with interactive functionality."
  },
  {
    name: "React",
    icon: "⚛",
    type: "FRAMEWORK",
    description: "Building reusable components and dynamic interfaces."
  },
  {
    name: "Bootstrap",
    icon: "B",
    type: "FRAMEWORK",
    description: "Developing responsive layouts with reusable UI components."
  },
  {
    name: "Git",
    icon: "⑂",
    type: "VERSION CONTROL",
    description: "Managing code changes and development workflows."
  },
  {
    name: "GitHub",
    icon: "GH",
    type: "COLLABORATION",
    description: "Hosting projects and managing source code."
  },
  {
    name: "Python",
    icon: "Py",
    type: "LANGUAGE",
    description: "Exploring programming concepts and problem solving."
  },
  {
    name: "Responsive Design",
    icon: "▣",
    type: "DESIGN",
    description: "Making websites look great on every screen size."
  },
  {
    name: "Web Security",
    icon: "⌑",
    type: "SECURITY",
    description: "Understanding web vulnerabilities and secure practices."
  }
];

function ScrollGlowText({ children }) {
  const words = children.trim().split(/\s+/);

  return (
    <p className="about-paragraph about-reveal">
      {words.map((word, index) => (
        <React.Fragment key={index}>
          <span className="about-glow-word">{word}</span>
          {index < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </p>
  );
}

const projects = [
  {
    number: "01",
    name: "MEDORA",
    category: "HEALTHCARE PLATFORM",
    title: "A Smarter Healthcare Experience.",
    description:
      "A bilingual hospital platform connecting patients, doctors, and branch teams through one seamless experience.",
    details:
      "A frontend-only healthcare platform featuring doctor discovery, appointment booking, patient accounts, branch management, and live reception queues.",
    technologies: [
      "React 18", "Vite", "React Router 6",
      "i18next", "Framer Motion", "Recharts"
    ],
    images: ["medora1.png", "medora2.png", "medora3.png", "medora4.png"],
    live: "https://medora-ochre.vercel.app/login",
    github: "https://github.com/Mohamed-Hassan-Eng/MEDORA",
    theme: "medora"
  },
  {
    number: "02",
    name: "NET FILMS",
    category: "MOVIE STREAMING PLATFORM",
    title: "Your Movies. Your Experience.",
    description:
      "A movie streaming platform designed to make discovering, watching, and downloading movies simple and enjoyable.",
    details:
      "A responsive movie platform with a clean interface, smooth navigation, and an easy browsing experience.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    images: ["net1.png", "net2.png", "net3.png"],
    live: "https://net-films-ten.vercel.app",
    github: "https://github.com/Mohamed-Hassan-Eng/NET-FILMS",
    theme: "net"
  },
  {
    number: "03",
    name: "HIRFA",
    category: "HANDMADE MARKETPLACE",
    title: "Where Handmade Meets Opportunity.",
    description:
      "A digital marketplace connecting customers, artisans, suppliers, and delivery partners in one integrated platform.",
    details:
      "Designed to support handmade businesses through product discovery, custom orders, material sourcing, order management, and delivery workflows.",
    technologies: [
      "HTML5", "CSS3", "JavaScript",
      "LocalStorage", "Responsive Design", "RTL / LTR"
    ],
    images: ["hirfa1.png", "hirfa2.png", "hirfa3.png"],
    live: "https://hirfa-neon.vercel.app",
    github: "https://github.com/Mohamed-Hassan-Eng/HIRFA",
    theme: "hirfa"
  },
  {
    number: "04",
    name: "HABIT TRACKER",
    category: "PRODUCTIVITY & LIFESTYLE",
    title: "Build Better Habits. Every Day.",
    description:
      "A simple and interactive habit tracker that helps users build consistency and stay focused on their daily goals.",
    details:
      "A frontend project focused on tracking daily habits, organizing routines, and making personal progress easier to follow.",
    technologies: ["HTML", "CSS", "JavaScript"],
    images: ["habit1.png", "habit2.png", "habit3.png"],
    theme: "habit"
  }
];

const projectModalStyles = `
.project-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 35px;
  background: rgba(3, 4, 7, .88);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  animation: projectOverlayIn .3s ease both;
}

.project-modal {
  position: relative;
  display: grid;
  grid-template-columns: 1.12fr .88fr;
  width: 100%;
  max-width: 1180px;
  max-height: calc(100vh - 70px);
  overflow: hidden;
  border: 1px solid rgba(194,199,208,.36);
  border-radius: 20px;
  background:
    radial-gradient(ellipse at 15% 0%, rgba(194,199,208,.10), transparent 48%),
    linear-gradient(145deg, #17191e, #0b0c0f 65%, #111318);
  box-shadow:
    0 35px 110px rgba(0,0,0,.75),
    0 0 35px rgba(194,199,208,.09),
    inset 0 1px 0 rgba(255,255,255,.09);
  animation: projectModalIn .45s cubic-bezier(.2,.8,.2,1) both;
}

.project-modal::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  border-radius: inherit;
  background: linear-gradient(
    125deg,
    rgba(255,255,255,.07),
    transparent 25%,
    transparent 75%,
    rgba(194,199,208,.035)
  );
}

.project-modal-close {
  position: absolute;
  top: 17px;
  right: 17px;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(194,199,208,.25);
  border-radius: 50%;
  color: #e8ebf0;
  background: rgba(10,11,14,.72);
  font-size: 23px;
  cursor: pointer;
  transition: .3s ease;
}

.project-modal-close:hover {
  color: #0b0b0d;
  background: #dce1e9;
  border-color: #dce1e9;
  transform: rotate(90deg);
  box-shadow: 0 0 22px rgba(194,199,208,.22);
}

.project-modal-gallery {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 13px;
  padding: 35px;
  background: rgba(0,0,0,.17);
  border-right: 1px solid rgba(194,199,208,.12);
}

.project-modal-image {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: min(58vh, 520px);
  overflow: hidden;
  border: 1px solid rgba(194,199,208,.25);
  border-radius: 12px;
  background: #090a0d;
  box-shadow:
    0 18px 45px rgba(0,0,0,.4),
    inset 0 0 25px rgba(0,0,0,.3);
}

.project-modal-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  animation: projectImageIn .35s ease both;
}

.project-modal-image-fallback {
  color: #dce1e9;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 3px;
}

.project-modal-image-count {
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 7px 11px;
  border: 1px solid rgba(194,199,208,.25);
  border-radius: 5px;
  color: #e1e4e9;
  background: rgba(8,9,12,.75);
  font-size: 10px;
  letter-spacing: 1px;
  backdrop-filter: blur(10px);
}

.project-modal-thumbnails {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 3px 2px 7px;
}

.project-modal-thumbnail {
  position: relative;
  flex: 0 0 95px;
  height: 65px;
  overflow: hidden;
  padding: 0;
  border: 1px solid rgba(194,199,208,.2);
  border-radius: 7px;
  background: #0b0c0f;
  opacity: .55;
  cursor: pointer;
  transition: .3s ease;
}

.project-modal-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-modal-thumbnail:hover,
.project-modal-thumbnail.active {
  opacity: 1;
  border-color: #dce1e9;
  box-shadow: 0 0 15px rgba(194,199,208,.18);
}

.project-modal-thumbnail.active::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #dce1e9;
  border-radius: inherit;
  pointer-events: none;
}

.project-modal-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 65px 38px 35px;
  scrollbar-width: thin;
  scrollbar-color: #69717e transparent;
}

.project-modal-content::-webkit-scrollbar {
  width: 5px;
}

.project-modal-content::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background: #69717e;
}

.project-modal-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #aeb5c1;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.project-modal-eyebrow::before {
  content: "";
  width: 23px;
  height: 1px;
  background: #c2c7d0;
  box-shadow: 0 0 9px rgba(194,199,208,.6);
}

.project-modal-number {
  display: block;
  margin-top: 24px;
  color: rgba(194,199,208,.48);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
}

.project-modal-title {
  margin: 9px 0 10px;
  color: #f0f1f4;
  font-size: clamp(35px, 4vw, 53px);
  line-height: 1;
  letter-spacing: -2.5px;
  font-weight: 800;
  overflow-wrap: anywhere;
}

.project-modal-category {
  margin: 0 0 25px;
  color: #aeb5c1;
  font-size: 10px;
  letter-spacing: 1.8px;
  line-height: 1.7;
}

.project-modal-divider {
  width: 100%;
  height: 1px;
  margin: 4px 0 23px;
  background: linear-gradient(90deg, rgba(194,199,208,.45), rgba(194,199,208,.06));
}

.project-modal-section-label {
  display: block;
  margin-bottom: 12px;
  color: #dce1e9;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.project-modal-description {
  margin: 0 0 15px;
  color: #c4c9d2;
  font-size: 13px;
  line-height: 1.95;
}

.project-modal-details {
  margin: 0;
  color: #858d99;
  font-size: 12px;
  line-height: 1.9;
}

.project-modal-tech-section {
  margin-top: 28px;
}

.project-modal-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-modal-tech span {
  padding: 9px 11px;
  border: 1px solid rgba(194,199,208,.2);
  border-radius: 5px;
  color: #dce1e9;
  background: rgba(194,199,208,.055);
  font-size: 10px;
  font-weight: 600;
  transition: .25s ease;
}

.project-modal-tech span:hover {
  border-color: rgba(225,230,239,.65);
  background: rgba(194,199,208,.13);
  box-shadow: 0 0 14px rgba(194,199,208,.08);
}

.project-modal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
  padding-top: 30px;
}

.project-modal-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  min-width: 145px;
  padding: 13px 17px;
  border: 1px solid rgba(194,199,208,.42);
  border-radius: 6px;
  color: #101216;
  background: #cbd0d9;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .4px;
  transition: .3s ease;
}

.project-modal-link:hover {
  color: #0b0b0d;
  background: #f0f2f6;
  border-color: #f0f2f6;
  transform: translateY(-3px);
  box-shadow: 0 9px 25px rgba(194,199,208,.17);
}

.project-modal-link.secondary {
  color: #e2e6ed;
  background: rgba(194,199,208,.07);
}

.project-modal-link.secondary:hover {
  color: #0b0b0d;
  background: #dce1e9;
}

.project-modal-link span {
  font-size: 15px;
}

.project-modal-hint {
  margin-top: 22px;
  color: #626b78;
  font-size: 9px;
  letter-spacing: 1px;
}

.project-card {
  cursor: pointer;
}

.project-card:focus-visible {
  outline: 2px solid #c2c7d0;
  outline-offset: 5px;
}

@keyframes projectOverlayIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes projectModalIn {
  from {
    opacity: 0;
    transform: translateY(25px) scale(.975);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes projectImageIn {
  from { opacity: .35; }
  to { opacity: 1; }
}

@media (max-width: 850px) {
  .project-modal-overlay {
    padding: 14px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .project-modal {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 650px;
    height: calc(100vh - 28px);
    max-height: calc(100vh - 28px);
    min-height: 0;
    overflow: hidden;
  }

  .project-modal-gallery {
    flex: 0 0 auto;
    min-width: 0;
    padding: 22px 22px 13px;
    border-right: 0;
    border-bottom: 1px solid rgba(194,199,208,.12);
  }

  .project-modal-image {
    height: clamp(190px, 34vh, 340px);
    min-height: 0;
  }

  .project-modal-content {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: 25px 27px 25px;
  }

  .project-modal-number {
    margin-top: 15px;
  }

  .project-modal-title {
    font-size: 39px;
  }

  .project-modal-links {
    margin-top: 0;
  }
}

@media (max-width: 520px) {
  .project-modal-overlay {
    padding: 8px;
    align-items: center;
  }

  .project-modal {
    height: calc(100vh - 16px);
    max-height: calc(100vh - 16px);
    border-radius: 14px;
  }

  .project-modal-close {
    top: 9px;
    right: 9px;
    width: 35px;
    height: 35px;
    font-size: 20px;
  }

  .project-modal-gallery {
    gap: 8px;
    padding: 15px 11px 10px;
  }

  .project-modal-image {
    height: clamp(155px, 26vh, 230px);
    min-height: 0;
    border-radius: 9px;
  }

  .project-modal-thumbnail {
    flex-basis: 68px;
    height: 48px;
  }

  .project-modal-content {
    padding: 20px 16px 19px;
  }

  .project-modal-title {
    font-size: 31px;
    letter-spacing: -1.2px;
  }

  .project-modal-category {
    margin-bottom: 15px;
    font-size: 8px;
  }

  .project-modal-description {
    font-size: 12px;
  }

  .project-modal-details {
    font-size: 11px;
  }

  .project-modal-tech {
    gap: 6px;
  }

  .project-modal-tech span {
    padding: 7px 8px;
    font-size: 9px;
  }

  .project-modal-links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .project-modal-link {
    min-width: 0;
    padding: 11px 7px;
    gap: 6px;
    font-size: 9px;
  }

  .project-modal-hint {
    font-size: 8px;
  }
}

@media (max-height: 650px) and (max-width: 850px) {
  .project-modal-gallery {
    padding-top: 10px;
    padding-bottom: 8px;
  }

  .project-modal-image {
    height: 25vh;
    min-height: 120px;
  }

  .project-modal-content {
    padding-top: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-modal-overlay,
  .project-modal,
  .project-modal-image img {
    animation-duration: .01ms !important;
  }
}
`;

function ProjectModal({ project, activeImage, setActiveImage, onClose }) {
  if (!project) return null;

  const currentImage = project.images[activeImage];

  return (
    <div
      className="project-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <style>{projectModalStyles}</style>

      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} project details`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="project-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>

        <div className="project-modal-gallery">
          <div className="project-modal-image">
            <img
              key={currentImage}
              src={`/images/${currentImage}`}
              alt={`${project.name} screenshot ${activeImage + 1}`}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="project-modal-image-fallback">
              {project.name}
            </div>

            <span className="project-modal-image-count">
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(project.images.length).padStart(2, "0")}
            </span>
          </div>

          <div className="project-modal-thumbnails">
            {project.images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={
                  "project-modal-thumbnail" +
                  (activeImage === index ? " active" : "")
                }
                onClick={() => setActiveImage(index)}
                aria-label={`Show screenshot ${index + 1}`}
              >
                <img
                  src={`/images/${image}`}
                  alt={`${project.name} thumbnail ${index + 1}`}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="project-modal-content">
          <span className="project-modal-eyebrow">
            PROJECT DETAILS
          </span>

          <span className="project-modal-number">
            PROJECT / {project.number}
          </span>

          <h2 className="project-modal-title">
            {project.name}
          </h2>

          <p className="project-modal-category">
            {project.category}
          </p>

          <div className="project-modal-divider" />

          <span className="project-modal-section-label">
            OVERVIEW
          </span>

          <p className="project-modal-description">
            {project.description}
          </p>

          <p className="project-modal-details">
            {project.details}
          </p>

          <div className="project-modal-divider" />

          <div className="project-modal-tech-section">
            <span className="project-modal-section-label">
              TECHNOLOGIES USED
            </span>

            <div className="project-modal-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          {(project.live || project.github) && (
            <div className="project-modal-links">
              {project.live && (
                <a
                  className="project-modal-link"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  Live Demo <span>↗</span>
                </a>
              )}

              {project.github && (
                <a
                  className="project-modal-link secondary"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  Source Code <span>↗</span>
                </a>
              )}
            </div>
          )}

          <p className="project-modal-hint">
            USE THE THUMBNAILS TO EXPLORE THE PROJECT
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  function openProject(project) {
    setSelectedProject(project);
    setActiveImage(0);
  }

  function closeProject() {
    setSelectedProject(null);
    setActiveImage(0);
  }

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeProject();
      }

      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          (current + 1) % selectedProject.images.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          (current - 1 + selectedProject.images.length) %
          selectedProject.images.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <h2>
            Projects<span>.</span>
          </h2>

          <p>
            A collection of things I've designed, built,
            and brought to life.
          </p>
        </div>

        <div className="projects-stack">
          {projects.map((project, index) => (
            <article
              className={`project-card project-${project.theme}`}
              key={project.number}
              style={{ "--project-index": index }}
              onClick={(event) => {
                if (event.target.closest("a")) return;
                openProject(project);
              }}
              onKeyDown={(event) => {
                if (
                  event.target === event.currentTarget &&
                  (event.key === "Enter" || event.key === " ")
                ) {
                  event.preventDefault();
                  openProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${project.name} project details`}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>

                <span className="project-dots">•••</span>
              </div>

              <div className="project-card-content">
                <div className="project-visual">
                  <div className="project-image-main">
                    <img
                      src={`/images/${project.images[0]}`}
                      alt={`${project.name} website preview`}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <div className="project-image-placeholder">
                      <span>{project.name}</span>
                      <small>PROJECT PREVIEW</small>
                    </div>
                  </div>

                  <div className="project-image-thumbs">
                    {project.images.slice(1).map((image, imageIndex) => (
                      <div className="project-thumb" key={image}>
                        <img
                          src={`/images/${image}`}
                          alt={`${project.name} screenshot ${imageIndex + 2}`}
                          onError={(event) => {
                            event.currentTarget.parentElement.style.display =
                              "none";
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-description">
                    <span className="project-small-label">
                      FEATURED PROJECT
                    </span>

                    <h3>{project.name}</h3>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-extra">
                    <p>{project.details}</p>

                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {(project.live || project.github) && (
                      <div className="project-links">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live Demo <span>↗</span>
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Source Code <span>↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        activeImage={activeImage}
        setActiveImage={setActiveImage}
        onClose={closeProject}
      />
    </section>
  );
}


function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "Responsive Website Development",
      description: "Modern websites that adapt smoothly to mobile, tablet and desktop screens, with a consistent experience on every device.",
      tags: ["Responsive Layouts", "HTML & CSS", "Mobile First"]
    },
    {
      number: "02",
      title: "React Front-End Development",
      description: "Interactive, component-based web interfaces built with React and JavaScript, focused on performance and maintainable code.",
      tags: ["React", "JavaScript", "Reusable Components"]
    },
    {
      number: "03",
      title: "Landing Pages & Business Websites",
      description: "Professional pages that present your brand clearly, explain your offer and guide visitors toward taking action.",
      tags: ["Landing Pages", "Business Websites", "Clear CTAs"]
    },
    {
      number: "04",
      title: "Website UI & Redesign",
      description: "Clean, polished interfaces that improve the look and feel of an existing website while keeping usability at the center.",
      tags: ["UI Implementation", "Visual Polish", "User Experience"]
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-heading">
          <span className="services-eyebrow">02 — WHAT I CAN DO</span>
          <h2>Services<span>.</span></h2>
          <p>
            From a clear online presence to interactive web experiences,
            I help turn your ideas into websites people enjoy using.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="service-mark" aria-hidden="true">✦</span>
              </div>

              <div className="service-card-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="services-bottom">
          <span>HAVE AN IDEA IN MIND?</span>
          <a href="#contact">LET'S DISCUSS IT <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

function SkillsTicker() {
  const tickerSkills = [...skills, ...skills];

  return (
    <div className="skills-ticker" aria-label="Technologies and skills">
      <div className="skills-ticker-track">
        {tickerSkills.map((skill, index) => (
          <span className="skills-ticker-item" key={`${skill.name}-${index}`}>
            <span className="skills-ticker-star" aria-hidden="true">✦</span>
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillsSection() {
  return (
    <section className="skills-strip" id="skills">
      <div className="skills-heading">
        <span className="skills-eyebrow">03 — MY EXPERTISE</span>
        <h2>
          Skills<span>.</span>
        </h2>
        <p>
          Technologies and tools I use to bring ideas to life.
        </p>
      </div>

      <div className="skills-journey">
        <div className="skills-center-line" aria-hidden="true">
          <span className="skills-center-line-fill" />
        </div>

        <div className="skills-list">
          {skills.map((skill, index) => (
            <article
              className={
                "skill-item " +
                (index % 2 === 0 ? "skill-item-left" : "skill-item-right")
              }
              key={skill.name}
              data-skill-index={index}
            >
              <span className="skill-branch" aria-hidden="true" />

              <div className="skill-card">
                <div className="skill-icon-box">
                  <span className="skill-icon-mark">
                    {skill.icon}
                  </span>
                </div>

                <div className="skill-card-content">
                  <span className="skill-card-type">
                    {skill.type}
                  </span>

                  <h3>{skill.name}</h3>
                </div>

                <span className="skill-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="skill-card-status" aria-hidden="true">
                  <span />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="skills-footer">
        <span>ALWAYS LEARNING</span>
        <span>ALWAYS BUILDING</span>
      </div>
    </section>
  );
}

function ContactSection() {
  useEffect(() => {
    const section = document.querySelector(".contact-section");
    if (!section) return undefined;

    const items = section.querySelectorAll(".contact-reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-heading contact-reveal">
            <h2>LET'S WORK<br />TOGETHER<span>.</span></h2>
            <p>
              Have a project in mind, an opportunity, or just want to say hello?
              I'm always open to meaningful conversations and new challenges.
            </p>
          </div>

          <div className="contact-panel contact-reveal">
            <div className="contact-panel-top">
              <span className="contact-panel-index">MH / 2026</span>
            </div>

            <div className="contact-panel-main">
              <span className="contact-small-label">START A CONVERSATION</span>
              <h3>Let's turn your idea<br />into something real.</h3>
              <p>
                Choose the easiest way to reach me. I'll be happy to hear from you.
              </p>

              <div className="contact-methods">
                <a className="contact-method" href="mailto:mohamedhassan.deve@gmail.com">
                  <span className="contact-method-icon" aria-hidden="true">@</span>
                  <span className="contact-method-copy">
                    <small>EMAIL</small>
                    <strong>mohamedhassan.deve@gmail.com</strong>
                  </span>
                </a>

                <a className="contact-method" href="https://github.com/Mohamed-Hassan-Eng">
                  <span className="contact-method-icon" aria-hidden="true">G</span>
                  <span className="contact-method-copy">
                    <small>GitHub</small>
                    <strong>Mohamed-Hassan-Eng</strong>
                  </span>
                </a>

                <a
                  className="contact-method"
                  href="https://wa.me/201159019205"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-method-icon contact-whatsapp-icon" aria-hidden="true">W</span>
                  <span className="contact-method-copy">
                    <small>WHATSAPP</small>
                    <strong>Message me directly</strong>
                  </span>
                </a>
              </div>
            </div>

            <div className="contact-panel-bottom">
              <span>BASED IN EGYPT</span>
              <span>DESIGNED & BUILT BY MOHAMED HASSAN</span>
            </div>
          </div>

          <div className="contact-bottom-row contact-reveal">
            <span>HAVE A GOOD IDEA? LET'S MAKE IT REAL.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>© 2026 MOHAMED HASSAN</span>
        <span>BUILT WITH PASSION & PRECISION</span>
      </footer>
    </>
  );
}

function App() {
  const [roleText, setRoleText] = useState("");


  useEffect(() => {
    const roles = [
      "Front-End Developer",
      "React Developer",
      "Creative Thinker"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function typeRole() {
      const currentWord = roles[wordIndex];

      charIndex += deleting ? -1 : 1;
      setRoleText(currentWord.substring(0, charIndex));

      let speed = deleting ? 42 : 85;

      if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roles.length;
        speed = 350;
      }

      timer = window.setTimeout(typeRole, speed);
    }

    timer = window.setTimeout(typeRole, 1300);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".about-reveal");
    let observer;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      }, {
        threshold: 0.04,
        rootMargin: "0px 0px -5% 0px"
      });

      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    const glowWords = Array.from(
      document.querySelectorAll(".about-glow-word")
    );

    let ticking = false;

    function updateLineGlow() {
      const focusLine = window.innerHeight * 0.68;
      const lines = {};

      glowWords.forEach((word) => {
        const top = Math.round(word.getBoundingClientRect().top / 3) * 3;

        if (!lines[top]) {
          lines[top] = [];
        }

        lines[top].push(word);
      });

      Object.keys(lines).forEach((top) => {
        if (Number(top) < focusLine) {
          lines[top].forEach((word) => {
            word.classList.add("line-is-lit");
          });
        }
      });

      ticking = false;
    }

    function requestLineGlow() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateLineGlow);
      }
    }

    window.addEventListener("scroll", requestLineGlow, {
      passive: true
    });

    window.addEventListener("resize", requestLineGlow);
    updateLineGlow();

    return () => {
      if (observer) observer.disconnect();

      window.removeEventListener("scroll", requestLineGlow);
      window.removeEventListener("resize", requestLineGlow);
    };
  }, []);

  useEffect(() => {
    const section = document.querySelector(".skills-strip");
    if (!section) return undefined;

    const skillCards = Array.from(
      section.querySelectorAll(".skill-item")
    );

    let ticking = false;

    function updateSkillsLine() {
      const rect = section.getBoundingClientRect();
      const focusPoint = window.innerHeight * 0.68;

      const progress = Math.max(
        0,
        Math.min(1, (focusPoint - rect.top) / rect.height)
      );

      section.style.setProperty(
        "--skill-progress",
        (progress * 100) + "%"
      );

      ticking = false;
    }

    function requestSkillsLine() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateSkillsLine);
      }
    }

    let cardObserver;

    if ("IntersectionObserver" in window) {
      cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-lit");
            cardObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: "-25% 0px -25% 0px"
      });

      skillCards.forEach((card) => cardObserver.observe(card));
    } else {
      skillCards.forEach((card) => card.classList.add("is-lit"));
    }

    window.addEventListener("scroll", requestSkillsLine, {
      passive: true
    });

    window.addEventListener("resize", requestSkillsLine);

    updateSkillsLine();

    return () => {
      if (cardObserver) cardObserver.disconnect();

      window.removeEventListener("scroll", requestSkillsLine);
      window.removeEventListener("resize", requestSkillsLine);
    };
  }, []);

  const stars = Array.from({ length: 32 }, (_, i) => ({
    x: (i * 37 + 13) % 100,
    y: (i * 61 + 7) % 100,
    delay: (i % 8) * 0.8,
    duration: 5 + (i % 6),
    size: i % 4 === 0 ? 2 : 1.5
  }));

  return (
    <div className="app">
      <Navbar />

      <main className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-grid" />

        <div className="stars-background" aria-hidden="true">
          {stars.map((star, index) => (
            <span
              className="star"
              key={index}
              style={{
                left: star.x + "%",
                top: star.y + "%",
                width: star.size + "px",
                height: star.size + "px",
                animationDelay: star.delay + "s",
                animationDuration: star.duration + "s"
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <h1 className="hero-name">
            MOHAMED HASSAN
          </h1>

          <div className="hero-role">
            <span className="role-prefix">I'm a</span>
            <span className="typing-text">{roleText}</span>
            <span className="typing-cursor" />
          </div>

          <p className="hero-description">
            I design and develop modern, responsive websites and interactive
            web experiences using React, JavaScript, HTML and CSS — helping
            businesses present their ideas professionally and connect with
            their customers online.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn hero-btn-primary">
              View My Work
            </a>

            <a href="#contact" className="hero-btn hero-btn-secondary">
              Let's Talk
            </a>
          </div>

          <div className="hero-bottom">
            <span>BASED IN EGYPT</span>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </main>

      <SkillsTicker />

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-content">
            <h2 className="about-heading about-reveal">
              About Me
            </h2>

            <ScrollGlowText>
              I'm Mohamed Hassan, a 17-year-old front-end developer who enjoys
              turning ideas into clean, responsive digital experiences.
            </ScrollGlowText>

            <ScrollGlowText>
              I'm studying Programming at WE Applied Technology School, where
              I'm building a strong foundation in software development.
            </ScrollGlowText>

            <ScrollGlowText>
              My everyday tools include HTML, CSS, JavaScript and React. I care
              about the details: thoughtful layouts, smooth interactions and
              interfaces that feel great to use.
            </ScrollGlowText>

            <ScrollGlowText>
              I'm here to keep learning, challenge myself and turn every new
              idea into something real.
            </ScrollGlowText>

            <div className="about-facts about-reveal">
              <div className="about-fact">
                <strong>17</strong>
                <span>YEARS OLD</span>
              </div>

              <div className="about-fact">
                <strong>WE</strong>
                <span>PROGRAMMING</span>
              </div>

              <div className="about-fact">
                <strong>FE</strong>
                <span>DEVELOPMENT</span>
              </div>
            </div>
          </div>

          <div className="about-image-side about-reveal">
            <div className="profile-showcase-card">
              <div className="profile-card-photo">
                <img
                  src="/images/portfolio.jpeg"
                  alt="Mohamed Hassan"
                  className="about-image"
                />
              </div>

              <div className="profile-card-shine" />
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />

      <ProjectsSection />

      <SkillsSection />

      <ContactSection />
    </div>
  );
}

export default App;
