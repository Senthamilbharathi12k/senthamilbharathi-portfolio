import { useEffect, useState } from "react";

import {
  siReact,
  siPython,
  siDjango,
  siGithub,
  siGit,
  siN8n,
  siSupabase,
  siGooglegemini,
  siGooglesheets,
  siFigma,
  siWordpress,
  siVercel,
  siJavascript,
  siHtml5,
  siThreedotjs,
  siPostgresql,
} from "simple-icons";

import {
  Database,
  Network,
} from "lucide-react";

import antigravityLogo from "../assets/tool-logos/antigravity.svg";
import excelLogo from "../assets/tool-logos/excel.png";
import canvaLogo from "../assets/tool-logos/canva.ico";
import googleFlowLogo from "../assets/tool-logos/google-flow.svg";

import "./Hero.css";

const orbitItems = [
  { name: "ChatGPT", image: "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=128", x: 12, y: 30, size: 120, rotate: -12 },
  { name: "Google Gemini", icon: siGooglegemini, x: 23, y: 15, size: 115, rotate: 10 },
  { name: "Google Antigravity", image: antigravityLogo, x: 39, y: 10, size: 125, rotate: -8 },
  { name: "VS Code", image: "https://www.google.com/s2/favicons?domain=code.visualstudio.com&sz=128", x: 62, y: 12, size: 115, rotate: 8 },
  { name: "GitHub", icon: siGithub, x: 79, y: 18, size: 125, rotate: 12 },
  { name: "n8n", icon: siN8n, x: 90, y: 35, size: 120, rotate: -10 },
  { name: "Google Sheets", icon: siGooglesheets, x: 87, y: 68, size: 110, rotate: 9 },
  { name: "Power BI", image: "https://www.google.com/s2/favicons?domain=powerbi.microsoft.com&sz=128", x: 75, y: 84, size: 125, rotate: -8 },
  { name: "Excel", image: excelLogo, x: 56, y: 90, size: 115, rotate: 10 },
  { name: "Figma", icon: siFigma, x: 34, y: 86, size: 125, rotate: -12 },
  { name: "Canva", image: canvaLogo, x: 16, y: 74, size: 120, rotate: 8 },
  { name: "CapCut", image: "https://www.google.com/s2/favicons?domain=capcut.com&sz=128", x: 8, y: 52, size: 115, rotate: -9 },
  { name: "Google Flow", image: googleFlowLogo, x: 27, y: 34, size: 110, rotate: 12 },
  { name: "WordPress", icon: siWordpress, x: 74, y: 34, size: 110, rotate: -10 },
];

const roles = [
  "Full Stack Developer",
  "Data Analytics",
  "n8n Workflow Automation",
];

function HeroOrbitItem({ item, index }) {
  const Icon = item.lucide;

  return (
    <div
      className="hero-orbit-position" data-flow-index={index}
      style={{
        "--item-x": `${item.x}%`,
        "--item-y": `${item.y}%`,
        "--item-size": `${item.size}px`,
        "--item-rotate": `${item.rotate}deg`,
        "--float-delay": `${index * -2.2}s`,
      }}
    >
      <div className="hero-orbit-tile">
        {item.icon ? (
          <svg viewBox="0 0 24 24" aria-label={item.name}>
            <path d={item.icon.path} fill={`#${item.icon.hex}`} />
          </svg>
        ) : Icon ? (
          <Icon size={38} strokeWidth={1.7} aria-label={item.name} />
        ) : (
          <img src={item.image} alt={item.name} />
        )}
      </div>
    </div>
  );
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayedRole.length < currentRole.length) {
          setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else if (displayedRole.length > 0) {
        setDisplayedRole(displayedRole.slice(0, -1));
      } else {
        setDeleting(false);
        setRoleIndex((previous) => (previous + 1) % roles.length);
      }
    }, deleting ? 45 : 95);

    return () => clearTimeout(timeout);
  }, [displayedRole, deleting, roleIndex]);

  return (
    <section className="hero-section" id="home">
      <video
        className="hero-background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/src/assets/videos/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-overlay" aria-hidden="true"></div>
      <div className="hero-content">
        <h1 className="hero-name">I'm Senthamilbharathi</h1>

        <div className="hero-roles" aria-label="Professional roles">
          <span className="hero-typing-text">{displayedRole}</span>
          <span className="hero-typing-cursor" aria-hidden="true">|</span>
        </div>

        <p className="hero-description">
          Making everyday processes smarter through automation.
        </p>

        <a className="hero-cta" href="/projects">
          Explore My Work <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Hero;













