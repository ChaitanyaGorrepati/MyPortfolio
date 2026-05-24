import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import PageShell from "./PageShell";
import { projectsData } from "../data/projectsData.jsx";

function Projects() {
  const navigate = useNavigate();

  return (
    <PageShell
      className="projects-page"
      title="Projects"
      role="Things I have built"
    >
      <section className="project-stack" aria-label="Selected projects">
        {projectsData.map((project, index) => (
          <button
            className={`project-stack-card project-stack-card-${project.accent}`}
            key={project.slug}
            style={{
              "--stack-index": index,
              "--stack-z": index + 10,
            }}
            onClick={() => navigate(`/projects/${project.slug}`)}
            type="button"
          >
            <div className="project-logo" aria-hidden="true">
              {project.icon}
            </div>

            <div className="project-stack-copy">
              <span>{project.stack}</span>
              <h2>{project.title}</h2>
              <p>{project.shortDescription}</p>
            </div>
          </button>
        ))}

        <button
          className="project-stack-card project-stack-card-blue project-new-card"
          onClick={() => navigate("/contact")}
          style={{
            "--stack-index": projectsData.length,
            "--stack-z": projectsData.length + 10,
          }}
          type="button"
        >
          <div className="project-logo" aria-hidden="true">
            <FaPlus />
          </div>

          <div className="project-stack-copy">
            <h2>New Project</h2>
            <p>I am always exploring new ideas.</p>
            <span>Let's connect</span>
          </div>
        </button>
      </section>
    </PageShell>
  );
}

export default Projects;