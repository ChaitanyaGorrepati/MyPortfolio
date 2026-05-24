import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCalendarAlt } from "react-icons/fa";
import PageShell from "./PageShell";
import { projectsData } from "../data/projectsData.jsx";
import "./ProjectDetail.css";

function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PageShell title="Project Not Found">
        <section className="about-section">
          <p>Sorry, that project doesn't exist.</p>
          <button
            className="back-button"
            onClick={() => navigate("/projects")}
            type="button"
          >
            <FaArrowLeft /> Back to Projects
          </button>
        </section>
      </PageShell>
    );
  }

  const otherProjects = projectsData.filter((p) => p.slug !== slug);

  return (
    <PageShell title={project.title}>
      <div className="project-detail-wrapper">
        {/* Back Button */}
        <button
          className="back-button"
          onClick={() => navigate("/projects")}
          type="button"
        >
          <FaArrowLeft /> Back to Projects
        </button>

        {/* Full Width Hero Section */}
        <div
          className={`project-hero-section project-hero-${project.accent}`}
          style={{ "--accent-glow": project.accentGlow }}
        >
          <div className="project-hero-icon">{project.icon}</div>
          <h1>{project.title}</h1>
          <p className="hero-subtitle">{project.shortDescription}</p>
          <div className="hero-meta">
            <span className="meta-badge">
              <FaCalendarAlt /> {project.year}
            </span>
            <span className="meta-badge">{project.status}</span>
          </div>
        </div>

        {/* About Section */}
        <section className="project-section-full">
          <div className="section-header">
            <h2>About</h2>
            <div className="section-line"></div>
          </div>
          <p className="section-text">{project.longDescription}</p>
        </section>

        {/* Two Column Section: Tech + Features + Links */}
        <div className="project-grid-2col">
          {/* Left: Features + Challenges */}
          <div>
            {/* Features */}
            <section className="project-section-card">
              <h3>Key Features</h3>
              <ul className="features-list">
                {project.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-bullet"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* Challenges */}
            <section className="project-section-card">
              <h3>Challenges Solved</h3>
              <p className="card-text">{project.challenges}</p>
            </section>
          </div>

          {/* Right: Tech Stack + Links + Learning */}
          <div>
            {/* Tech Stack */}
            <section className="project-section-card">
              <h3>Tech Stack</h3>
              <div className="tech-grid">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="tech-tag"
                    style={{ "--tech-color": tech.color }}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </section>

            {/* Project Links */}
            <section className="project-section-card">
              <h3>Links</h3>
              <div className="links-group">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </section>

            {/* Learning */}
            <section className="project-section-card">
              <h3>Key Learnings</h3>
              <p className="card-text">{project.learning}</p>
            </section>
          </div>
        </div>

        {/* More Projects Section */}
        {otherProjects.length > 0 && (
          <section className="more-projects-full">
            <div className="section-header">
              <h2>More Projects</h2>
              <div className="section-line"></div>
            </div>
            <div className="projects-carousel">
              {otherProjects.slice(0, 3).map((proj) => (
                <button
                  key={proj.slug}
                  className={`project-card-mini project-card-mini-${proj.accent}`}
                  onClick={() => navigate(`/projects/${proj.slug}`)}
                  type="button"
                >
                  <div className="mini-icon">{proj.icon}</div>
                  <div className="mini-title">{proj.title}</div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </PageShell>
  );
}

export default ProjectDetail;
