import "./ProjectsPage.css";
import Contact from "../components/Contact";

import planoraImage from "../assets/projects/planora-home.png";
import learnovaImage from "../assets/projects/learnavo-home.png";
import walmartImage from "../assets/projects/walmart-home.jpg";
import salesImage from "../assets/projects/sales-home.png";
import taskImage from "../assets/projects/daily-task -home.jpg";
import emailImage from "../assets/projects/email-home.jpg";
import martverseImage from "../assets/projects/martverse-concept.svg";

const projects = [
  {
    id: "planora",
    name: "Planora",
    subtitle: "Smart Business Planning & 3D Design Platform",
    image: planoraImage,
    imageAlt: "Planora application screenshot",
    why: "I built Planora to bring essential business-planning activities together in one platform and make the early planning process easier.",
    how: "Users can explore suitable business locations, estimate investments and visualize their ideas through an interactive 3D design experience.",
    github: "https://github.com/Senthamilbharathi12k/Planora",
    live: "https://planora-woad-rho.vercel.app/",
  },
  {
    id: "learnova",
    name: "Learnova",
    subtitle: "Student Learning & Course Recommendation Platform",
    image: learnovaImage,
    imageAlt: "Learnova application screenshot",
    why: "I built Learnova to help students find learning opportunities and organize their learning journey in one place.",
    how: "The platform helps students discover courses, plan learning goals and keep track of their learning progress.",
    github: "https://github.com/Senthamilbharathi12k/Learnova",
    live: "https://learnova-three-delta.vercel.app/",
  },
  {
    id: "walmart",
    name: "Walmart Sales Analysis",
    subtitle: "Sales Analysis & Interactive Dashboard",
    image: walmartImage,
    imageAlt: "Walmart sales analysis dashboard screenshot",
    why: "I worked on this project to understand sales data and identify useful business insights from real-world-style retail data.",
    how: "I analyzed sales performance, revenue trends and customer purchasing patterns, then presented the findings through a Power BI dashboard.",
    github: "https://github.com/Senthamilbharathi12k/Walmart-Sales-Analysis",
  },
  {
    id: "sales-pipeline",
    name: "Sales Data Pipeline",
    subtitle: "Sales Data Pipeline Automation using n8n",
    image: salesImage,
    imageAlt: "Sales data pipeline workflow screenshot",
    why: "I built this workflow as part of the n8n Academy N8N101 course to learn how sales data processes can be automated.",
    how: "The workflow connects data-processing steps using n8n to create an automated sales data pipeline.",
    github: "https://github.com/Senthamilbharathi12k/n8n-sales-data-pipeline-automation",
  },
  {
    id: "daily-task",
    name: "Daily Task Reminder",
    subtitle: "Automated Task Tracking & Email Reminders",
    image: taskImage,
    imageAlt: "Daily task reminder workflow screenshot",
    why: "I built this automation to make it easier to keep track of tasks and avoid missing important due dates.",
    how: "It checks task due dates stored in Google Sheets and sends email reminders through Gmail using an n8n workflow.",
    github: "https://github.com/Senthamilbharathi12k/daily-task-reminder-automation",
  },
  {
    id: "email-management",
    name: "Smart Email Management",
    subtitle: "Automated Email Classification",
    image: emailImage,
    imageAlt: "Smart email management workflow screenshot",
    why: "I built this workflow to reduce the effort involved in organizing incoming emails and identifying important messages.",
    how: "It uses n8n to classify incoming emails into Job, Personal, Important and Other categories.",
    github: "https://github.com/Senthamilbharathi12k/smart-email-management-automation",
  },
  {
    id: "martverse",
    name: "MartVerse",
    subtitle: "3D Virtual Supermarket & E-Commerce Platform",
    image: martverseImage,
    imageAlt: "MartVerse virtual supermarket concept preview",
    why: "I'm planning MartVerse to explore immersive e-commerce and create a more interactive online grocery shopping experience.",
    how: "Customers will be able to shop through a regular online store or explore a 3D supermarket, with shared cart and checkout features.",
    upcoming: true,
  },
];

function ProjectsPage() {
  return (
    <main className="projects-page">
      <div className="projects-page-container">
        <header className="projects-page-heading">
          <span className="projects-page-label">Projects</span>
          <p>
           What I build after hours, and why
          </p>
        </header>

        <div className="projects-showcase-list">
          {projects.map((project, index) => (
            <article
              className={`project-showcase ${
                index % 2 === 1 ? "project-showcase-reverse" : ""
              }`}
              key={project.id}
            >
              <div className="project-showcase-image">
                <img src={project.image} alt={project.imageAlt} />
              </div>

              <div className="project-showcase-content">
                <h2>
                  {project.name}
                  {project.upcoming && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        marginLeft: "12px",
                        padding: "5px 11px",
                        border: "1px solid #22C55E",
                        borderRadius: "20px",
                        background: "rgba(34, 197, 94, 0.12)",
                        color: "#4ADE80",
                        fontSize: "11px",
                        fontWeight: 700,
                        lineHeight: 1.3,
                        verticalAlign: "middle",
                      }}
                    >
                      Upcoming Project
                    </span>
                  )}
                </h2>
                <p className="project-showcase-subtitle">
                  {project.subtitle}
                </p>

                <div className="project-showcase-detail">
                  <h3>Why I built it</h3>
                  <p>{project.why}</p>
                </div>

                <div className="project-showcase-detail">
                  <h3>How it works</h3>
                  <p>{project.how}</p>
                </div>

                <div className="project-showcase-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub <span>→</span>
                    </a>
                  )}

                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      Live <span>→</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Contact
        heading="Get the next one mail"
        description=""
        buttonText="Email me"
        showLabel={false}
      />
    </main>
  );
}

export default ProjectsPage;


