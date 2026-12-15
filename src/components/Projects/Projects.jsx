import { FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/portfolio";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <h2 className="section-title">Things I have built.</h2>
      <div className="project-list">
        {projects.map((p) => {
          const initials = p.name.split(" ").map((w) => w[0]).join("").slice(0, 3);
          const bar = (
            <div className="browser-bar">
              <i /><i /><i />
              <span>{p.live ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : "Source code on request"}</span>
            </div>
          );
          return (
            <article className="project" key={p.name} style={{ "--c": p.color }}>
              {p.live ? (
                <a className="browser" href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
                  {bar}<div className="browser-body">{initials}</div>
                </a>
              ) : (
                <div className="browser static">{bar}<div className="browser-body">{initials}</div></div>
              )}
              <div className="project-info">
                <p className="project-type">{p.type}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.live && (
                  <a className="btn btn-ghost" href={p.live} target="_blank" rel="noreferrer">
                    Open live site <FaExternalLinkAlt size={12} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
