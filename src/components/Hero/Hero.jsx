import photo from "../../assets/jubiphoto.jpeg";
import { profile } from "../../data/portfolio";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-text">
        <p className="hero-hello">Hello, I'm</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-solid">See my projects</a>
          <a href="#contact" className="btn btn-ghost">Contact me</a>
        </div>
      </div>

      <article className="pass" aria-label="Boarding pass">
        <div className="pass-main">
          <div className="pass-route">
            <div><strong>{profile.from.code}</strong><small>{profile.from.city}</small></div>
            <div className="pass-path" aria-hidden="true"><span className="plane">✈</span></div>
            <div><strong>{profile.to.code}</strong><small>{profile.to.city}</small></div>
          </div>
          <dl className="pass-fields">
            <div><dt>Passenger</dt><dd>{profile.name}</dd></div>
            <div><dt>Role</dt><dd>{profile.role}</dd></div>
            <div><dt>Now in</dt><dd>{profile.based}</dd></div>
            <div><dt>Status</dt><dd className="ok">{profile.status}</dd></div>
          </dl>
        </div>
        <div className="pass-stub">
          <img src={photo} alt={profile.name} />
        </div>
      </article>
    </section>
  );
}
