import {
  siGooglegemini,
  siGithub,
  siGit,
  siN8n,
  siGooglesheets,
  siFigma,
  siWordpress,
  siVercel,
  siSupabase,
} from "simple-icons";

import antigravityLogo from "../assets/tool-logos/antigravity.svg";
import excelLogo from "../assets/tool-logos/excel.png";
import canvaLogo from "../assets/tool-logos/canva.ico";
import googleFlowLogo from "../assets/tool-logos/google-flow.svg";

import "./Toolkit.css";

const tools = [
  { name: "ChatGPT", logo: "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { name: "Google Gemini", icon: siGooglegemini },
  { name: "Google Antigravity", image: antigravityLogo },
  { name: "VS Code", logo: "https://www.google.com/s2/favicons?domain=code.visualstudio.com&sz=64" },
  { name: "GitHub", icon: siGithub },
  { name: "Git", icon: siGit },
  { name: "n8n", icon: siN8n },
  { name: "Google Sheets", icon: siGooglesheets },
  { name: "Power BI", logo: "https://www.google.com/s2/favicons?domain=powerbi.microsoft.com&sz=64" },
  { name: "Excel", image: excelLogo },
  { name: "Figma", icon: siFigma },
  { name: "Canva", image: canvaLogo },
  { name: "CapCut", logo: "https://www.google.com/s2/favicons?domain=capcut.com&sz=64" },
  { name: "Google Flow", image: googleFlowLogo },
  { name: "WordPress", icon: siWordpress },
  { name: "Vercel", icon: siVercel },
  { name: "Supabase", icon: siSupabase },
];

function ToolLogo({ tool }) {
  if (tool.icon) {
    return (
      <svg
        className="toolkit-logo"
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ color: `#${tool.icon.hex}` }}
      >
        <path d={tool.icon.path} fill="currentColor" />
      </svg>
    );
  }

  return (
    <img
      className="toolkit-logo toolkit-image-logo"
      src={tool.image || tool.logo}
      alt=""
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

function Toolkit() {
  const marqueeTools = [...tools, ...tools];

  return (
    <section className="toolkit-section" aria-label="Tools and platforms">
      <div className="toolkit-container">
        <div className="toolkit-heading">
          <span className="toolkit-label">Toolkit</span>
          <h2>Tools I use</h2>
        </div>
      </div>

      <div className="toolkit-marquee">
        <div className="toolkit-track">
          {marqueeTools.map((tool, index) => (
            <div
              className="toolkit-item"
              key={`${tool.name}-${index}`}
              aria-hidden={index >= tools.length}
            >
              <ToolLogo tool={tool} />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Toolkit;
