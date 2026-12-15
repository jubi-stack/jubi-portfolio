import { skillGroups } from "../../data/portfolio";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <h2 className="section-title">What I pack in my bag.</h2>
      <div className="skill-groups">
        {skillGroups.map((g) => (
          <div className="skill-group" key={g.title}>
            <h3>{g.title}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
