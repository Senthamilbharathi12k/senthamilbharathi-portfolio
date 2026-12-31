import { useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  ChartNoAxesCombined,
  ListChecks,
  Mail,
} from "lucide-react";
import "./Projects.css";
import planoraImage from "../assets/projects/planora-home.png";
import learnovaImage from "../assets/projects/learnavo-home.png";
import salesImage from "../assets/projects/sales-home.png";
import taskReminderImage from "../assets/projects/daily-task -home.jpg";
import emailManagementImage from "../assets/projects/email-home.jpg";
import walmartImage from "../assets/projects/walmart-home.jpg";

function N8nLogo() {
  return (
    <svg
      className="project-n8n-icon"
      viewBox="0 0 48 32"
      fill="none"
      aria-label="n8n logo"
    >
      <g
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 16 H17 C23 16 22 8 30 8 H39" />
        <path d="M17 16 C23 16 22 24 30 24 H39" />
      </g>
      <g fill="currentColor">
        <circle cx="7" cy="16" r="4.5" />
        <circle cx="17" cy="16" r="4.5" />
        <circle cx="39" cy="8" r="5" />
        <circle cx="39" cy="24" r="5" />
      </g>
    </svg>
  );
}

const projects = [
  {
    id: "planora",
    tabName: "Planora",
    name: "Planora",
    subtitle: "Smart Business Planning & 3D Design Platform",
    description: "Plan your business, discover the right location, calculate your investment and design your dream space with Planora.",
    image: planoraImage,
    liveUrl: "https://planora-woad-rho.vercel.app/",
    detailsPath: "/projects/planora",
    Icon: BriefcaseBusiness,
  },
  {
    id: "learnova",
    tabName: "Learnova",
    name: "Learnova",
    subtitle: "Student Learning & Course Recommendation Platform",
    description: "A learning platform that helps students discover courses, plan learning goals and track their progress.",
    image: learnovaImage,
    liveUrl: "https://learnova-three-delta.vercel.app/",
    detailsPath: "/projects/learnova",
    Icon: GraduationCap,
  },
  {
    id: "walmart",
    tabName: "Walmart",
    image: walmartImage,
    liveUrl: "https://github.com/Senthamilbharathi12k/Walmart-Sales-Analysis",
    name: "Walmart Sales Data Analysis",
    subtitle: "Sales Analysis & Interactive Dashboard",
    description: "Analyzed sales performance, revenue trends and customer purchasing patterns through an interactive Power BI dashboard.",
    detailsPath: "/projects/walmart",
    githubUrl: "https://github.com/Senthamilbharathi12k/Walmart-Sales-Analysis",
    Icon: ChartNoAxesCombined,
  },
  {
    id: "sales-pipeline",
    tabName: "Sales Pipeline",
    name: "Sales Data Pipeline Automation using n8n",
    subtitle: "Automated Sales Data Pipeline",
    description: "Developed a Sales Data Pipeline Automation workflow using n8n as part of the n8n Academy N8N101 course.",
    detailsPath: "/projects/sales-pipeline",
      image: salesImage,
      githubUrl: "https://github.com/Senthamilbharathi12k/n8n-sales-data-pipeline-automation",
    n8n: true,
  },
  {
    id: "task-reminder",
    tabName: "TaskFlow",
    name: "Daily Task Reminder Automation",
    subtitle: "Automated Task Tracking & Email Reminders",
    description: "An automated workflow that checks task due dates in Google Sheets and sends email reminders through Gmail.",
    detailsPath: "/projects/task-reminder",
      image: taskReminderImage,
      githubUrl: "https://github.com/Senthamilbharathi12k/daily-task-reminder-automation",
    Icon: ListChecks,
    n8n: true,
  },
  {
    id: "email-management",
    tabName: "MailFlow",
    name: "Smart Email Management Automation",
    subtitle: "Automated Email Classification",
    description: "Automatically classifies incoming emails into Job, Personal, Important and Other categories using an n8n workflow.",
    detailsPath: "/projects/email-management",
      image: emailManagementImage,
      githubUrl: "https://github.com/Senthamilbharathi12k/smart-email-management-automation",
    Icon: Mail,
    n8n: true,
  },
];

function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-label">projects</span>
          <h2>Things I build after hours</h2>
        </div>

        <div className="projects-tabs" role="tablist" aria-label="Projects">
          {projects.map((project) => {
            const Icon = project.Icon;

            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={activeProject.id === project.id}
                className={`project-tab ${activeProject.id === project.id ? "active" : ""}`}
                onMouseEnter={() => setActiveProject(project)}
                onFocus={() => setActiveProject(project)}
                onClick={() => setActiveProject(project)}
              >
                {project.n8n ? (
                  <N8nLogo />
                ) : (
                  Icon && <Icon size={16} strokeWidth={1.8} />
                )}
                <span>{project.tabName}</span>
              </button>
            );
          })}
        </div>

        <article
          className="project-preview-card"
          key={activeProject.id}
        >
          <div className="project-preview-header">
            <div className="project-preview-info">
              <h3>{activeProject.name}</h3>
              <p>{activeProject.subtitle}</p>
            </div>

            <a href="/projects" className="project-details-link">
              Why I built it <span>→</span>
            </a>
          </div>

          <div className="project-preview-divider" />

          <div className="project-image-container">
            {activeProject.image ? (
              <a
                href={activeProject.liveUrl || activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="project-image-link"
                aria-label={`Open ${activeProject.name} project link`}
              >
                <img
                  src={activeProject.image}
                  alt={`${activeProject.name} project preview`}
                  className="project-preview-image"
                />
                <span className="project-image-overlay">
                  Open {activeProject.tabName} <span>→</span>
                </span>
              </a>
            ) : (
              <div className="project-image-placeholder">
                <span>{activeProject.name}</span>
                <p>{activeProject.description}</p>
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-details-link"
                  >
                    Open Walmart <span>→</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;












