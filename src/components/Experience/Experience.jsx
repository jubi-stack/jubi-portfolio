import { experience, education } from "../../data/portfolio";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <h2 className="section-title">Where I have worked and studied.</h2>

      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role}>
            <p className="when">{e.when}</p>
            <h3>{e.role}</h3>
            <p className="org">{e.org}</p>
            <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </li>
        ))}
      </ol>

      <div className="edu">
        <div>
          <p className="when">{education.when}</p>
          <h3>{education.degree}</h3>
          <p className="org">{education.school}</p>
        </div>
        <div>
          <h3>Certifications</h3>
          {education.certs.map(([n, w]) => (
            <p key={n} className="cert"><strong>{n}</strong><span>{w}</span></p>
          ))}
        </div>
      </div>
    </section>
  );
}
