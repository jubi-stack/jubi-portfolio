import { profile } from "../../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="section-title">Landed in Dubai, ready to start.</h2>
      <div className="about-grid">
        <div className="about-text">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <p>Languages: {profile.languages}.</p>
        </div>
        <dl className="about-card">
          {profile.facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
