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

      <div className="hero-visual">
        <div className="hero-ring" aria-hidden="true" />
        <img className="hero-photo" src={photo} alt={profile.name} />
      </div>
    </section>
  );
}