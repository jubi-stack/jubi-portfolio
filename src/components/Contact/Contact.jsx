import { profile } from "../../data/portfolio";
import { openAndDownload } from "../../utils/openAndDownload";
import "./Contact.css";

export default function Contact() {
  const handleResume = (e) => {
    e.preventDefault();
    openAndDownload(profile.resume, "Jubairiyath_Misriya_Resume.pdf");
  };

  return (
    <section id="contact" className="section contact">
      <h2 className="section-title">Hiring in the UAE? Let's talk.</h2>
      <p className="contact-text">I'm in Dubai and can start immediately as a developer, QA or technical support engineer.</p>
      <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="contact-row">
        <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
        <span>{profile.based}, UAE</span>
      </div>
      <div className="contact-actions">
        <a className="btn btn-solid" href={`mailto:${profile.email}`}>Email me</a>
        <a className="btn btn-ghost" href={profile.resume} onClick={handleResume}>View resume</a>
      </div>
    </section>
  );
}