import { Send } from "lucide-react";
import profileImage from "../assets/profile.png";
import "./Footer.css";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/certifications" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-card">

        <div className="footer-top">
          <div className="footer-intro">
            <img
              src={profileImage}
              alt="Senthamil Bharathi"
              className="footer-profile-image"
            />

            <p className="footer-description">
              Always learning, continuously building, and transforming ideas into practical solutions through technology.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com"
              aria-label="Email"
              className="footer-social-link"
            >
              <Send size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/senthamil-bharathi-k-58a504410"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.01 18.46H5.02V9.03h2.99v9.43ZM6.52 7.74a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm11.95 10.72h-2.98v-4.59c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.18-1.75 2.41v4.67H9.24V9.03h2.86v1.29h.04c.4-.74 1.37-1.52 2.82-1.52 3.02 0 3.58 1.99 3.58 4.58v5.08Z"
                />
              </svg>
            </a>

            <a
              href="https://github.com/Senthamilbharathi12k"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <nav className="footer-navigation" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <p className="footer-copyright">
            © 2026 SENTHAMIL BHARATHI, TAMIL NADU
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

