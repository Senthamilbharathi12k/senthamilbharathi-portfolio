import { useEffect, useState } from "react";
import {
  Mail, Download, ArrowUpRight, Database, FileSpreadsheet,
  ChartNoAxesCombined, Network, Workflow, Code2
} from "lucide-react";
import {
  siPython, siJavascript, siReact, siDjango, siHtml5, siCss,
  siThreedotjs, siPostgresql, siGit, siGithub, siN8n
} from "simple-icons";
import profileImage from "../assets/profile.png";
import "./AboutPage.css";

const experiences = [
  {
    id: "edu-tantr",
    organization: "EDU TANTR",
    period: "February 2025 - April 2025",
    domain: "Education & Student Analytics",
    location: "Bangalore - Tamil Nadu",
    mode: "Online",
    role: "Data Analyst Intern",
    description:
      "Worked on understanding student admission decisions and course preferences. Conducted student interactions and collected feedback through forms and interviews. Prepared interview-style questions to understand expectations and decision factors. Organized the collected information using Microsoft Excel. Gained practical exposure to student research, data collection and basic Python.",
  },
  {
    id: "jeevisoft",
    organization: "Jeevisoft",
    period: "June 2025 - July 2025",
    domain: "Data Analytics & Customer Acquisition",
    location: "Chennai - Tamil Nadu",
    mode: "Offline",
    role: "Data Analytics Intern",
    description:
      "Worked on understanding customer acquisition challenges. Designed forms and collected information from existing students and new enquiries. Interacted with students to understand course choices and expectations. Used Excel and SQL while working with collected information. Gained practical experience with Power BI and data analysis.",
  },
  {
    id: "refinement",
    organization: "Refinement Software Solutions Pvt. Ltd.",
    period: "September 2026 - October 2026",
    domain: "Python Development",
    location: "Salem - Tamil Nadu",
    mode: "Offline",
    role: "Python Internship Training",
    description:
      "Completed practical Python internship training. Worked with Python programming concepts and Jupyter Notebook. Applied the concepts through a Hostel Student Management System mini project. Developed program logic and implemented student management functionality. Strengthened practical understanding of Python through project-based learning.",
  },
];

const education = [
  {
    title: "Bachelor of Engineering",
    field: "Computer Science and Technology",
    institution: "Vivekanandha College of Engineering for Women",
    period: "2022 - 2026 | Completed",
  },
  {
    title: "Higher Secondary Education",
    field: "Computer Science",
    institution: "Government Higher Secondary School",
    period: "2021 - 2022 | Completed",
  },
  {
    title: "Secondary School Education",
    field: "General Studies",
    institution: "Government High School",
    period: "2019 - 2020 | Completed",
  },
];

const skillColumns = [
  [
    "Python",
    "JavaScript",
    "React.js",
    "Django",
    "Django REST Framework",
    "HTML & CSS",
    "Three.js",
  ],
  [
    "SQL",
    "PostgreSQL",
    "Excel",
    "Power BI",
    "Git & GitHub",
    "REST API Development",
    "n8n Workflow Automation",
  ],
];


const skillIcons = {
  "Python": siPython,
  "JavaScript": siJavascript,
  "React.js": siReact,
  "Django": siDjango,
  "Django REST Framework": siDjango,
  "HTML & CSS": siHtml5,
  "Three.js": siThreedotjs,
  "SQL": Database,
  "PostgreSQL": siPostgresql,
  "Excel": FileSpreadsheet,
  "Power BI": ChartNoAxesCombined,
  "Git & GitHub": siGithub,
  "REST API Development": Network,
  "n8n Workflow Automation": siN8n,
};

function AboutPage() {
  const [activeSection, setActiveSection] = useState("experience");

  useEffect(() => {
    const sections = ["experience", "education", "skills"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      <section className="about-page-intro">
        <div className="about-page-intro-copy">
          
          <h1>About me</h1>

          <p className="about-intro-opening">
            I'm a Computer Science and Technology graduate who enjoys building
            meaningful digital experiences and practical solutions.
          </p>
          <p className="about-intro-highlighted">
            I enjoy <span className="about-highlight">full-stack development</span>,
            <span className="about-highlight"> data analytics</span> and
            <span className="about-highlight"> automation</span>.
            I love exploring new technologies and turning ideas into
            <span className="about-highlight"> real-world projects</span>.
          </p>

          <div className="about-page-socials">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <Mail size={21} />
            </a>
            <a
              href="https://www.linkedin.com/in/senthamil-bharathi-k-58a504410"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.56v11.452H3.56zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
              </svg>
            </a>
            <a
              href="https://github.com/Senthamilbharathi12k"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.9 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0 0 12 .297" />
              </svg>
            </a>
            <a
              href="/Senthamil_Bharathi_Resume.pdf"
              download="Senthamil-Bharathi-Resume.pdf"
              aria-label="Download Resume"
              title="Download Resume"
            >
              <Download size={21} />
            </a>
          </div>
        </div>

        <div className="about-page-profile">
            <div className="about-page-photo-wrap">
              <img src={profileImage} alt="Senthamil Bharathi" />
              <div className="about-page-photo-caption">
                <span>Senthamilbharathi</span>
                <span>Tamil Nadu, India</span>
              </div>
            </div>
          </div>
      </section>

      <div className="about-page-divider" />

      <div className="about-page-body">
        <aside className="about-page-sidebar">
          <span className="about-page-sidebar-title">ON THIS PAGE</span>
          <nav aria-label="About page sections">
            {[
              { id: "experience", label: "Experience" },
              { id: "education", label: "Education" },
              { id: "skills", label: "Skills" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={
                  activeSection === item.id ? "active" : ""
                }
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="about-page-content">
          <section className="about-detail-section" id="experience">
            <span className="about-page-eyebrow">EXPERIENCE</span>
            <h2>Where I've worked</h2>
            

            <div className="about-experience-list">
              {experiences.map((item, index) => (
                <article
                  className="about-experience-item"
                  key={item.id}
                >
                  <div className="about-experience-heading">
                    <h3>{item.organization}</h3>
                    <h4>{item.role}</h4>
                  </div>

                  <div className="about-experience-meta">
                    <span>{item.period}</span>
                    <span>{item.domain}</span>
                    <span>{item.mode} � {item.location}</span>
                  </div>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-detail-section" id="education">
            <span className="about-page-eyebrow">EDUCATION</span>
            <h2>Where I've studied</h2>
            

            <div className="about-education-list">
              {education.map((item, index) => (
                <article className="about-education-item" key={item.title}>
                  <div>
                    <h3>{item.title}</h3>
                    <h4>{item.field}</h4>
                    <p>{item.institution}</p>
                    <span>{item.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="about-detail-section" id="skills">
            <span className="about-page-eyebrow">WHAT I WORK WITH</span>
            <h2>Skills</h2>
            <p className="about-detail-subtitle">
              Technologies and tools I use
            </p>

            <div className="about-skills-grid">
              {skillColumns.map((column, index) => (
                <div className="about-skills-column" key={index}>
                  {column.map((skill) => (
                    <div className="about-skill-row" key={skill}>
                      {(() => {
                        const SkillIcon = skillIcons[skill];
                        return SkillIcon?.path ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d={SkillIcon.path} />
                          </svg>
                        ) : (
                          <SkillIcon size={19} strokeWidth={1.7} />
                        );
                      })()}
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <div className="about-page-divider about-bottom-divider" />
          <section className="about-page-cta">
            <h2>Want to talk?</h2>
            <div className="about-page-cta-actions">
              <a className="about-projects-button" href="/projects">
                See My Projects <ArrowUpRight size={16} />
              </a>
              <a
                className="about-email-button"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com"
              >
                Email Me <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
        </div>
      </div>

      
    </main>
  );
}

export default AboutPage;











