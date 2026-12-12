import React, { useEffect, useRef, useState } from "react";
import "./ProjectModal.css";

const CLOSE_DELAY = 260;

function pad(value) {
  return String(value).padStart(2, "0");
}

export default function ProjectModal({
  project,
  index,
  total,
  prevName,
  nextName,
  onClose,
  onNavigate
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [closing, setClosing] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const closeTimer = useRef(null);

  const images = project.images;
  const hasMany = images.length > 1;

  function requestClose() {
    if (closing) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, CLOSE_DELAY);
  }

  function next() {
    setActiveImage((current) => (current + 1) % images.length);
  }

  function prev() {
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  }

  function markBroken(image) {
    setBrokenImages((current) => Object.assign({}, current, { [image]: true }));
  }

  // Reset gallery + scroll when switching to another project
  useEffect(() => {
    setActiveImage(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [project.number]);

  // Lock page scroll, focus close button, clean timers
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (closeRef.current) closeRef.current.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Keyboard controls
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") requestClose();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing, images.length]);

  const currentImage = images[activeImage];
  const currentBroken = brokenImages[currentImage];
  const displayUrl = project.live
    ? project.live.replace(/^https?:\/\//, "")
    : project.name.toLowerCase().replace(/\s+/g, "-") + ".project";

  return (
    <div
      className={"pm-overlay" + (closing ? " is-closing" : "")}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        className={"pm-window pm-theme-" + project.theme}
        role="dialog"
        aria-modal="true"
        aria-label={project.name + " project details"}
      >
        {/* Browser-style top bar */}
        <div className="pm-bar">
          <div className="pm-bar-dots" aria-hidden="true">
            <button
              type="button"
              className="pm-dot pm-dot-close"
              onClick={requestClose}
              tabIndex={-1}
            />
            <span className="pm-dot" />
            <span className="pm-dot" />
          </div>

          <div className="pm-bar-url">
            <span className="pm-bar-lock">●</span>
            <span className="pm-bar-text">{displayUrl}</span>
          </div>

          <div className="pm-bar-count">
            {pad(index + 1)} / {pad(total)}
          </div>

          <button
            type="button"
            className="pm-close"
            onClick={requestClose}
            ref={closeRef}
            aria-label="Close project details"
          >
            <span>ESC</span>
            <i>×</i>
          </button>
        </div>

        <div className="pm-scroll" ref={scrollRef}>
          <div className="pm-content" key={project.number}>
            {/* Hero */}
            <header className="pm-hero">
              <div className="pm-hero-meta">
                <span className="pm-chip">PROJECT {project.number}</span>
                <span className="pm-category">{project.category}</span>
              </div>

              <h2 className="pm-name">
                {project.name}
                <span>.</span>
              </h2>
              <p className="pm-tagline">{project.title}</p>
            </header>

            {/* Gallery */}
            <section className="pm-gallery" aria-label="Project screenshots">
              <div className="pm-stage">
                {!currentBroken ? (
                  <img
                    key={currentImage}
                    className="pm-stage-img"
                    src={"/images/" + currentImage}
                    alt={project.name + " screenshot " + (activeImage + 1)}
                    onError={() => markBroken(currentImage)}
                  />
                ) : (
                  <div className="pm-stage-empty">
                    <strong>{project.name}</strong>
                    <small>SCREENSHOT COMING SOON</small>
                  </div>
                )}

                {hasMany && (
                  <>
                    <button
                      type="button"
                      className="pm-arrow pm-arrow-prev"
                      onClick={prev}
                      aria-label="Previous screenshot"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="pm-arrow pm-arrow-next"
                      onClick={next}
                      aria-label="Next screenshot"
                    >
                      ›
                    </button>
                  </>
                )}

                <span className="pm-stage-count">
                  {pad(activeImage + 1)} / {pad(images.length)}
                </span>
              </div>

              {hasMany && (
                <div className="pm-thumbs">
                  {images.map((image, i) => (
                    <button
                      type="button"
                      key={image}
                      className={"pm-thumb" + (i === activeImage ? " is-active" : "")}
                      onClick={() => setActiveImage(i)}
                      aria-label={"Show screenshot " + (i + 1)}
                    >
                      {!brokenImages[image] && (
                        <img
                          src={"/images/" + image}
                          alt=""
                          onError={() => markBroken(image)}
                        />
                      )}
                      <span>{pad(i + 1)}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Details */}
            <div className="pm-grid">
              <section className="pm-block pm-about">
                <span className="pm-label">ABOUT THE PROJECT</span>
                <p className="pm-lead">{project.description}</p>
                <p className="pm-text">{project.details}</p>

                <div className="pm-actions">
                  {project.live && (
                    <a
                      className="pm-btn pm-btn-primary"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>LIVE PREVIEW</span>
                      <strong>Visit Website ↗</strong>
                    </a>
                  )}
                  {project.github && (
                    <a
                      className="pm-btn"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>SOURCE CODE</span>
                      <strong>View on GitHub ↗</strong>
                    </a>
                  )}
                </div>

                <div className="pm-stack">
                  <span className="pm-label">BUILT WITH</span>
                  <div className="pm-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </section>

              <section className="pm-block pm-features">
                <span className="pm-label">KEY FEATURES</span>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>
                      <em>{pad(i + 1)}</em>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Prev / Next project */}
            <nav className="pm-pager" aria-label="Other projects">
              <button
                type="button"
                className="pm-pager-btn"
                onClick={() => onNavigate(-1)}
              >
                <small>← PREVIOUS</small>
                <strong>{prevName}</strong>
              </button>
              <button
                type="button"
                className="pm-pager-btn pm-pager-next"
                onClick={() => onNavigate(1)}
              >
                <small>NEXT →</small>
                <strong>{nextName}</strong>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
