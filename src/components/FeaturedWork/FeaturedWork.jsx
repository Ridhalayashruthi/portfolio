import { useState } from "react";
import "./FeaturedWork.css";
import featuredWork from "../../data/FeaturedWork";
import personalProjects from "../../data/personalProjects";
import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const FeaturedWork = () => {
  const [openCard, setOpenCard] = useState(null);

  const toggleCard = (id) => {
    setOpenCard(openCard === id ? null : id);
  };

  return (
    <section className="featured-work" id="projects">

      <div className="section-header">
        <span>FEATURED WORK</span>
        <h2>Enterprise solutions I've helped build</h2>
      </div>

      <div className="work-grid">

        {featuredWork.map((project) => (

          <article className="work-card" key={project.id}>

            <div className="browser-header">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="work-content">

              <p className="company">
                {project.company}
              </p>

              <h3>{project.title}</h3>

              <p className="description">
                {project.description}
              </p>

              <div className="tech-stack">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <button
                className="view-btn"
                onClick={() => toggleCard(project.id)}
                aria-expanded={openCard === project.id}
              >
                {openCard === project.id
                  ? "Hide Contribution"
                  : "View Contribution"}
              </button>

              {openCard === project.id && (

                <div className="contribution">

                  <ul>
                    {project.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                </div>

              )}

            </div>

          </article>

        ))}

      </div>

      <section className="personal-projects" id="personal-projects" aria-labelledby="personal-projects-heading">
        <div className="section-header">
          <span>PERSONAL PROJECTS</span>
          <h2 id="personal-projects-heading">Applications I built independently</h2>
        </div>
        <div className="work-grid">
          {personalProjects.map((project) => (
            <article className="work-card personal-project-card" key={project.id}>
              <div className="browser-header" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <div className="work-content">
                <p className="company">Independent project</p>
                <h3>{project.title}</h3>
                <p className="description">{project.description}</p>
                <div className="tech-stack">
                  {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-links">
                  <a className="project-link project-demo" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title}`}>
                    Live Demo <FiExternalLink aria-hidden="true" />
                  </a>
                  <a className="project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

    </section>
  );
};

export default FeaturedWork;