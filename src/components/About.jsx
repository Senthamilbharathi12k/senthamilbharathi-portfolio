import { Mail, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import profileImage from "../assets/profile.png";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-introduction">
          <span className="about-label">About</span>
          <h2>A little about me</h2>

          <p>
            I turn ideas into{" "}
            <span className="about-highlight">digital experiences</span>{" "}
            through code, creativity, and technology. Exploring full-stack
            development, data, and the possibilities of AI.
          </p>

          <Link className="about-more-link" to="/about">
            More about me <ArrowRight size={16} />
          </Link>
        </div>

        <div className="about-profile">
          <img
            className="about-profile-image"
            src={profileImage}
            alt="Senthamil Bharathi"
          />
          <div className="about-profile-caption">
            <span>Senthamil Bharathi</span>
            <span>Tamil Nadu, India</span>
          </div>
        </div>

        <div className="about-connect">
          <span className="about-label">Contact</span>
          <h2>Say hello</h2>

          <a className="about-contact-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com">
            <span className="about-contact-icon"><Mail size={17} /></span>
            <span>senthamilbharathi12@gmail.com</span>
            <ArrowUpRight className="about-contact-arrow" size={15} />
          </a>

          <a
            className="about-contact-link"
            href="https://www.linkedin.com/in/senthamil-bharathi-k-58a504410"
            target="_blank"
            rel="noreferrer"
          >
            <span className="about-contact-icon about-linkedin-icon">in</span>
            <span>LinkedIn</span>
            <ArrowUpRight className="about-contact-arrow" size={15} />
          </a>

          <a
            className="about-contact-link"
            href="https://github.com/Senthamilbharathi12k"
            target="_blank"
            rel="noreferrer"
          >
            <span className="about-contact-icon"><Code2 size={17} /></span>
            <span>GitHub</span>
            <ArrowUpRight className="about-contact-arrow" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;

