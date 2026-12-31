import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  UserRound,
  FolderKanban,
  Award,
  Sun,
  Moon,
  Hand,
} from "lucide-react";
import profileImage from "../assets/profile.png";
import "./Navbar.css";

const navigationItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Certifications", href: "/certifications", icon: Award },
];

function Navbar({ theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-profile" aria-label="Home">
          <img
            src={profileImage}
            alt="Senthamil Bharathi"
            className="profile-avatar"
          />
          <span className="profile-name">Senthamil Bharathi</span>
        </Link>

        <nav className="navbar-pill" aria-label="Main navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.href ||
              (item.href !== "/" && location.pathname.startsWith(item.href));

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                <Icon size={16} strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <span className="nav-divider" />

          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com"
          className="say-hello-button"
        >
          <span className="say-hello-text">Say Hello</span>
          <Hand size={18} className="hello-icon" />
        </a>
      </div>
    </header>
  );
}

export default Navbar;
